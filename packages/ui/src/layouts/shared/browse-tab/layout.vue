<script setup lang="ts">
import type { ContentApi } from '@crafton/api-client'
import { RotateCounterClockwiseIcon, SearchIcon } from '@crafton/assets'
import { computed, ref, toValue } from 'vue'

import Admonition from '#ui/components/base/Admonition.vue'
import { Button, IconButton } from '#ui/components/base/buttons'
import Combobox, { type ComboboxOption } from '#ui/components/base/Combobox.vue'
import Input from '#ui/components/base/inputs/Input.vue'
import LoadingIndicator from '#ui/components/base/LoadingIndicator.vue'
import NavTabs from '#ui/components/base/NavTabs.vue'
import Pagination from '#ui/components/base/Pagination.vue'
import ProjectCard from '#ui/components/project/card/ProjectCard.vue'
import ProjectCardList from '#ui/components/project/ProjectCardList.vue'
import SearchFilterControl from '#ui/components/search/SearchFilterControl.vue'
import { defineMessages, useVIntl } from '#ui/composables/i18n'
import { useStickyObserver } from '#ui/composables/sticky-observer'
import { commonMessages, formatProjectTypeSentence } from '#ui/utils/common-messages'
import type { SortType } from '#ui/utils/search'

import SelectedProjectsFloatingBar from './components/SelectedProjectsFloatingBar.vue'
import BrowseInstallHeader from './header.vue'
import { injectBrowseManager } from './providers/browse-manager'
import type { CardAction } from './types'

const ctx = injectBrowseManager()
const { formatMessage } = useVIntl()
const lockedMessages = computed(() => toValue(ctx.lockedFilterMessages))
const stickyInstallHeaderRef = ref<HTMLElement | null>(null)
const { isStuck: isInstallHeaderStuck } = useStickyObserver(
	stickyInstallHeaderRef,
	'BrowseInstallHeader',
)

const activeFilterTypes = computed(() => ctx.filters.value.filter((f) => f.display !== 'none'))

const sortOptions = computed<ComboboxOption<SortType>[]>(() =>
	ctx.effectiveSortTypes.value.map((st) => ({
		value: st,
		label: st.display,
	})),
)

const maxResultsOptions = computed<ComboboxOption<number>[]>(() =>
	[5, 10, 15, 20, 50, 100].map((n) => ({
		value: n,
		label: String(n),
	})),
)

const messages = defineMessages({
	searchPlaceholder: {
		id: 'browse.search.placeholder',
		defaultMessage: 'Search {projectType}...',
	},
	viewPrefix: {
		id: 'browse.view-prefix',
		defaultMessage: 'View:',
	},
	offline: {
		id: 'browse.offline',
		defaultMessage: 'You are currently offline. Connect to the internet to browse content!',
	},
	noResults: {
		id: 'browse.no-results',
		defaultMessage: 'No results found for your query!',
	},
	linkOverridingPreferences: {
		id: 'browse.advanced-filters.link-overriding-preferences',
		defaultMessage: "This link's filters differ from your saved advanced exclusions",
	},
	applySavedPreferences: {
		id: 'browse.advanced-filters.apply-saved-preferences',
		defaultMessage: 'Apply saved preferences',
	},
})

function cardActionType(action: CardAction) {
	if (action.type === 'transparent') return 'quiet'
	if (action.type === 'outlined') return 'outlined'
	return action.color ? 'colored' : 'base'
}

function cardActionColor(action: CardAction) {
	const type = cardActionType(action)
	return type === 'colored' || type === 'quiet' ? action.color : undefined
}

function cardActionClass(action: CardAction) {
	if (action.type !== 'outlined' || !action.color) return undefined

	return {
		brand: '!text-brand [&>svg]:!text-brand !shadow-[inset_0_0_0_1px_var(--color-brand)]',
		red: '!text-red [&>svg]:!text-red !shadow-[inset_0_0_0_1px_var(--color-red)]',
		green: '!text-green [&>svg]:!text-green !shadow-[inset_0_0_0_1px_var(--color-green)]',
	}[action.color]
}

function getLoaderFieldValues(
	result: ContentApi.Search.v3.ResultSearchProject,
	field: string,
): string[] {
	return (result.project_loader_fields?.[field] ?? []).filter(
		(value): value is string => typeof value === 'string',
	)
}

function getProjectCardTags(
	result: ContentApi.Search.v3.ResultSearchProject,
	displayOnly: boolean,
) {
	const tags = new Set(displayOnly ? result.display_categories : result.categories)

	for (const loader of result.loaders) {
		if (loader !== 'mrpack') {
			tags.add(loader)
		}
	}

	if (result.loaders.includes('mrpack')) {
		for (const loader of getLoaderFieldValues(result, 'mrpack_loaders')) {
			tags.add(loader)
		}
	}

	return Array.from(tags)
}
</script>

<template>
	<template v-if="ctx.installContext?.value">
		<div
			ref="stickyInstallHeaderRef"
			class="sticky top-0 z-20 -mx-6 -mt-6 mb-4 rounded-tl-[--radius-xl] border-0 border-b border-solid bg-surface-1 px-6 py-4 border-surface-5"
			:class="[isInstallHeaderStuck ? 'border-t' : '']"
		>
			<BrowseInstallHeader />
		</div>
	</template>
	<SelectedProjectsFloatingBar v-if="ctx.installContext?.value" />

	<NavTabs
		v-if="ctx.showProjectTypeTabs.value"
		:links="ctx.selectableProjectTypes.value"
		replace
		animate-collapse
	/>

	<Input
		v-model="ctx.query.value"
		:icon="SearchIcon"
		type="text"
		autocomplete="off"
		:placeholder="
			formatMessage(messages.searchPlaceholder, {
				projectType: formatProjectTypeSentence(formatMessage, ctx.projectType.value, 2),
			})
		"
		clearable
		wrapper-class="w-full"
		size="large"
		@clear="ctx.clearSearch()"
	/>

	<Admonition
		v-if="ctx.linkOverridesAdvancedPrefs.value"
		type="info"
		:header="formatMessage(messages.linkOverridingPreferences)"
		inline-actions
		center-content
	>
		<template #actions>
			<Button type="colored" color="blue" @click="ctx.applySavedAdvancedPrefs()">
				<RotateCounterClockwiseIcon />
				{{ formatMessage(messages.applySavedPreferences) }}
			</Button>
		</template>
	</Admonition>

	<div class="flex flex-wrap items-center gap-2">
		<Combobox
			:model-value="ctx.effectiveCurrentSortType.value"
			:options="sortOptions"
			trigger-type="base"
			class="!w-[16rem] min-w-max max-w-full"
			@update:model-value="(val: SortType) => (ctx.effectiveCurrentSortType.value = val)"
		>
			<template #prefix>
				<span class="font-semibold text-primary">{{
					formatMessage(commonMessages.sortByLabel)
				}}</span>
			</template>
		</Combobox>

		<Combobox
			:model-value="ctx.maxResults.value"
			:options="maxResultsOptions"
			trigger-type="base"
			class="!w-[9rem] min-w-max max-w-full"
			:placeholder="formatMessage(commonMessages.viewLabel)"
			@update:model-value="(val: number) => (ctx.maxResults.value = val)"
		>
			<template #prefix>
				<span class="font-semibold text-primary">{{ formatMessage(messages.viewPrefix) }}</span>
			</template>
		</Combobox>

		<Pagination
			:page="ctx.currentPage.value"
			:count="ctx.pageCount.value"
			class="ml-auto"
			@switch-page="ctx.setPage"
		/>
	</div>

	<SearchFilterControl
		v-model:selected-filters="ctx.currentFilters.value"
		:filters="activeFilterTypes"
		:project-type="ctx.projectType.value"
		:provided-filters="ctx.providedFilters?.value ?? []"
		:overridden-provided-filter-types="ctx.overriddenProvidedFilterTypes.value"
		:provided-message="lockedMessages?.providedBy"
	/>

	<div class="search mt-1 [overflow-anchor:none]">
		<section v-if="ctx.loading.value" class="offline">
			<LoadingIndicator />
		</section>
		<section v-else-if="ctx.offline?.value && ctx.totalHits.value === 0" class="offline">
			{{ formatMessage(messages.offline) }}
		</section>
		<section v-else-if="ctx.projectHits.value.length === 0" class="offline text-center">
			<p>{{ formatMessage(messages.noResults) }}</p>
		</section>

		<ProjectCardList v-else :layout="ctx.effectiveLayout.value">
			<ProjectCard
				v-for="result in ctx.projectHits.value"
				:key="result.project_id"
				:link="ctx.getProjectLink(result)"
				:title="result.name"
				:icon-url="result.icon_url ?? undefined"
				:author="{ name: result.author }"
				:date-updated="result.date_modified"
				:date-published="result.date_created"
				:displayed-date="
					ctx.effectiveCurrentSortType.value.name === 'newest' ? 'published' : 'updated'
				"
				:downloads="result.downloads"
				:summary="result.summary"
				:tags="getProjectCardTags(result, true)"
				:all-tags="getProjectCardTags(result, false)"
				:deprioritized-tags="ctx.deprioritizedTags.value"
				:exclude-loaders="ctx.excludeLoaders.value"
				:banner="result.featured_gallery ?? undefined"
				:color="result.color ?? undefined"
				:environment="
					['mod', 'modpack'].includes(ctx.projectType.value)
						? result.project_loader_fields?.environment?.[0]
						: undefined
				"
				:layout="ctx.effectiveLayout.value"
			>
				<template v-if="ctx.getCardActions?.(result, ctx.projectType.value)?.length" #actions>
					<div class="flex gap-2">
						<template
							v-for="action in ctx.getCardActions(result, ctx.projectType.value)"
							:key="action.key"
						>
							<IconButton
								v-if="action.circular"
								v-tooltip="action.tooltip"
								:type="cardActionType(action)"
								:color="cardActionColor(action)"
								:class="cardActionClass(action)"
								:label="action.label || action.tooltip || action.key"
								:disabled="action.disabled"
								@click.stop="action.onClick"
							>
								<component :is="action.icon" :class="action.iconClass" />
							</IconButton>
							<Button
								v-else
								v-tooltip="action.tooltip"
								:type="cardActionType(action)"
								:color="cardActionColor(action)"
								:class="cardActionClass(action)"
								:disabled="action.disabled"
								@click.stop="action.onClick"
							>
								<component :is="action.icon" :class="action.iconClass" />
								{{ action.label }}
							</Button>
						</template>
					</div>
				</template>
			</ProjectCard>
		</ProjectCardList>

		<div class="flex justify-end mt-3">
			<Pagination
				:page="ctx.currentPage.value"
				:count="ctx.pageCount.value"
				class="pagination-after"
				@switch-page="ctx.setPage"
			/>
		</div>
	</div>

	<slot name="after" />
</template>
