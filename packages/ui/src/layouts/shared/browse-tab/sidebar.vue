<script setup lang="ts">
import { InfoIcon } from '@crafton/assets'
import { computed, toValue } from 'vue'

import Toggle from '#ui/components/base/Toggle.vue'
import SearchSidebarFilter from '#ui/components/search/SearchSidebarFilter.vue'
import { useVIntl } from '#ui/composables/i18n'
import { commonMessages } from '#ui/utils/common-messages'
import { LOADER_FILTER_TYPES } from '#ui/utils/search'

import AdvancedFiltersPersistenceNote from './components/AdvancedFiltersPersistenceNote.vue'
import { injectBrowseManager } from './providers/browse-manager'

const ctx = injectBrowseManager()
const { formatMessage } = useVIntl()

const lockedMessages = computed(() => toValue(ctx.lockedFilterMessages))
const visibleFilters = computed(() => {
	const priority = (id: string) =>
		id === 'game_version' ? 2 : LOADER_FILTER_TYPES.some((type) => type === id) ? 1 : 0
	return ctx.filters.value
		.filter((filter) => filter.display !== 'none')
		.sort((a, b) => priority(b.id) - priority(a.id))
})

const advancedFiltersCollapsed = computed(() => ctx.advancedFiltersCollapsed?.value ?? true)

function setAdvancedFiltersCollapsed(collapsed: boolean) {
	if (ctx.advancedFiltersCollapsed) {
		ctx.advancedFiltersCollapsed.value = collapsed
	}
}

function hasProvidedFilter(filterId: string): boolean {
	return (ctx.providedFilters?.value ?? []).some((filter) => filter.type === filterId)
}

function getFilterOpenByDefault(filterId: string): boolean {
	if (filterId === 'advanced') {
		return !advancedFiltersCollapsed.value
	}
	if (hasProvidedFilter(filterId)) {
		return true
	}
	if (filterId === 'compatible_dependency_project_ids') {
		return true
	}
	return filterId.startsWith('category') || filterId === 'environment' || filterId === 'license'
}
</script>

<template>
	<slot name="prepend" />

	<div class="flex flex-col">
		<div
			v-if="ctx.showHideInstalled?.value"
			class="flex flex-col gap-3 border-0 border-b-[1px] p-4 last:border-b-0 border-[--brand-gradient-border] border-solid"
		>
			<label
				class="flex cursor-pointer items-center justify-between gap-3 text-contrast font-medium"
			>
				{{
					ctx.hideInstalledLabel?.value ?? formatMessage(commonMessages.hideInstalledContentLabel)
				}}
				<Toggle
					v-model="ctx.hideInstalled!.value"
					small
					class="shrink-0"
					@update:model-value="ctx.onFilterChange()"
				/>
			</label>
		</div>

		<SearchSidebarFilter
			v-for="filter in visibleFilters"
			:key="`filter-${filter.id}`"
			v-model:selected-filters="ctx.currentFilters.value"
			v-model:toggled-groups="ctx.toggledGroups.value"
			v-model:overridden-provided-filter-types="ctx.overriddenProvidedFilterTypes.value"
			:provided-filters="ctx.providedFilters?.value ?? []"
			:filter-type="filter"
			:project-type="ctx.projectType.value"
			dropdown-direction="up"
			:result-count="ctx.totalHits.value"
			:loading="ctx.loading.value"
			:refreshing="ctx.refreshing.value"
			class="border-0 border-b-[1px] [&:first-child>button]:pt-4 last:border-b-0 border-[--brand-gradient-border] border-solid"
			button-class="button-animation flex flex-col gap-1 px-3 py-3 w-full bg-transparent cursor-pointer border-none hover:bg-button-bg"
			content-class="mt-2 mb-3"
			inner-panel-class="ml-2 mr-3"
			selected-project-class="bg-surface-4 border border-solid border-surface-5"
			:open-by-default="getFilterOpenByDefault(filter.id)"
			@on-open="() => filter.id === 'advanced' && setAdvancedFiltersCollapsed(false)"
			@on-close="() => filter.id === 'advanced' && setAdvancedFiltersCollapsed(true)"
		>
			<template #header>
				<h3 class="text-base m-0">
					{{ filter.formatted_name }}
				</h3>
			</template>
			<template v-if="filter.id === 'advanced'" #prefix>
				<AdvancedFiltersPersistenceNote />
			</template>
			<template
				v-else-if="
					lockedMessages?.gameVersionShaderMessage &&
					ctx.projectType.value === 'shader' &&
					filter.id === 'game_version'
				"
				#prefix
			>
				<div class="mb-4 grid grid-cols-[auto_1fr] gap-2 px-3 text-sm font-medium text-blue">
					<InfoIcon class="mt-1 size-4" />
					<span>{{ lockedMessages?.gameVersionShaderMessage }}</span>
				</div>
			</template>
			<template v-if="lockedMessages?.gameVersion" #locked-game_version>
				{{ lockedMessages.gameVersion }}
			</template>
			<template v-if="lockedMessages?.modLoader" #locked-mod_loader>
				{{ lockedMessages.modLoader }}
			</template>
			<template v-if="lockedMessages?.modLoader" #locked-shader_loader>
				{{ lockedMessages.modLoader }}
			</template>
			<template v-if="lockedMessages?.environment" #locked-environment>
				{{ lockedMessages.environment }}
			</template>
			<template v-if="lockedMessages?.syncButton" #sync-button>
				{{ lockedMessages.syncButton }}
			</template>
		</SearchSidebarFilter>
	</div>
</template>
