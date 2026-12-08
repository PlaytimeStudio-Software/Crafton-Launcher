import type { ContentApi } from '@crafton/api-client'

import { defineMessage, defineMessages, type MessageDescriptor } from '../composables/i18n'

export const commonMessages = defineMessages({
	alpha: {
		id: 'badge.alpha',
		defaultMessage: 'Alpha',
	},
	beta: {
		id: 'badge.beta',
		defaultMessage: 'Beta',
	},
	release: {
		id: 'badge.release',
		defaultMessage: 'Release',
	},
	allProjectType: {
		id: 'project-type.all',
		defaultMessage: 'All',
	},
	backButton: {
		id: 'button.back',
		defaultMessage: 'Back',
	},
	cancelButton: {
		id: 'button.cancel',
		defaultMessage: 'Cancel',
	},
	clearButton: {
		id: 'button.clear',
		defaultMessage: 'Clear',
	},
	closeButton: {
		id: 'button.close',
		defaultMessage: 'Close',
	},
	confirmButton: {
		id: 'button.confirm',
		defaultMessage: 'Confirm',
	},
	deleteLabel: {
		id: 'label.delete',
		defaultMessage: 'Delete',
	},
	deleteImmediatelyLabel: {
		id: 'label.delete-immediately',
		defaultMessage: 'Delete immediately',
	},
	descriptionLabel: {
		id: 'label.description',
		defaultMessage: 'Description',
	},
	detailsLabel: {
		id: 'label.details',
		defaultMessage: 'Details',
	},
	downloadButton: {
		id: 'button.download',
		defaultMessage: 'Download',
	},
	editButton: {
		id: 'button.edit',
		defaultMessage: 'Edit',
	},
	loadingLabel: {
		id: 'label.loading',
		defaultMessage: 'Loading...',
	},
	moreOptionsButton: {
		id: 'button.more-options',
		defaultMessage: 'More options',
	},
	openFolderButton: {
		id: 'button.open-folder',
		defaultMessage: 'Open folder',
	},
	orLabel: {
		id: 'label.or',
		defaultMessage: 'or',
	},
	playButton: {
		id: 'button.play',
		defaultMessage: 'Play',
	},
	refreshButton: {
		id: 'button.refresh',
		defaultMessage: 'Refresh',
	},
	removeButton: {
		id: 'button.remove',
		defaultMessage: 'Remove',
	},
	removeImageButton: {
		id: 'button.remove-image',
		defaultMessage: 'Remove image',
	},
	reportButton: {
		id: 'button.report',
		defaultMessage: 'Report',
	},
	resetButton: {
		id: 'button.reset',
		defaultMessage: 'Reset',
	},
	retryButton: {
		id: 'button.retry',
		defaultMessage: 'Retry',
	},
	saveButton: {
		id: 'button.save',
		defaultMessage: 'Save',
	},
	saveChangesButton: {
		id: 'button.save-changes',
		defaultMessage: 'Save changes',
	},
	savedLabel: {
		id: 'label.saved',
		defaultMessage: 'Saved',
	},
	savingButton: {
		id: 'button.saving',
		defaultMessage: 'Saving',
	},
	settingsLabel: {
		id: 'label.settings',
		defaultMessage: 'Settings',
	},
	singleplayerLabel: {
		id: 'label.singleplayer',
		defaultMessage: 'Singleplayer',
	},
	sortByLabel: {
		id: 'label.sort-by',
		defaultMessage: 'Sort by: ',
	},
	stopButton: {
		id: 'button.stop',
		defaultMessage: 'Stop',
	},
	platformLabel: {
		id: 'label.platform',
		defaultMessage: 'Platform',
	},
	gameVersionLabel: {
		id: 'label.game-version',
		defaultMessage: 'Game version',
	},
	selectVersionPlaceholder: {
		id: 'input.select-version.placeholder',
		defaultMessage: 'Select version',
	},
	searchVersionPlaceholder: {
		id: 'input.search-version.placeholder',
		defaultMessage: 'Search version...',
	},
	unknownLabel: {
		id: 'label.unknown',
		defaultMessage: 'Unknown',
	},
	modpackLabel: {
		id: 'label.modpack',
		defaultMessage: 'Modpack',
	},
	repairButton: {
		id: 'button.repair',
		defaultMessage: 'Repair',
	},
	repairingButton: {
		id: 'button.repairing',
		defaultMessage: 'Repairing...',
	},
	showAllVersionsButton: {
		id: 'button.show-all-versions',
		defaultMessage: 'Show all versions',
	},
	hideSnapshotsButton: {
		id: 'button.hide-snapshots',
		defaultMessage: 'Hide snapshots',
	},
	installationInfoTitle: {
		id: 'label.installation-info',
		defaultMessage: 'Installation info',
	},
	installButton: {
		id: 'button.install',
		defaultMessage: 'Install',
	},
	installedLabel: {
		id: 'label.installed',
		defaultMessage: 'Installed',
	},
	installingContentLabel: {
		id: 'label.installing-content',
		defaultMessage: 'Installing content',
	},
	hideInstalledContentLabel: {
		id: 'label.hide-installed-content',
		defaultMessage: 'Hide content already installed',
	},
	installedModpackTitle: {
		id: 'label.installed-modpack',
		defaultMessage: 'Installed modpack',
	},
	changeVersionButton: {
		id: 'button.change-version',
		defaultMessage: 'Change version',
	},
	unlinkModpackButton: {
		id: 'button.unlink-modpack',
		defaultMessage: 'Unlink modpack',
	},
	reinstallModpackButton: {
		id: 'button.reinstall-modpack',
		defaultMessage: 'Reinstall modpack',
	},
	resetServerButton: {
		id: 'button.reset-server',
		defaultMessage: 'Reset server',
	},
	clientOnlyWarning: {
		id: 'label.client-only-mod-on-server-warning',
		defaultMessage:
			'This client-only mod is installed on the server and may prevent the server from starting.',
	},
	clientRetainedWarning: {
		id: 'label.client-only-dependency-on-server-warning',
		defaultMessage:
			'This client-only mod was installed on the server as a dependency and may prevent the server from starting.',
	},
	clientDependsWarning: {
		id: 'label.requires-client-only-dependency-warning',
		defaultMessage:
			'This mod requires a client-only dependency and may prevent the server from starting.',
	},
	selectAllLabel: {
		id: 'label.select-all',
		defaultMessage: 'Select all',
	},
	selectionActionsLabel: {
		id: 'label.selection-actions',
		defaultMessage: 'Selection actions',
	},
	updateAvailableLabel: {
		id: 'label.update-available',
		defaultMessage: 'Update available',
	},
	installingLabel: {
		id: 'label.installing',
		defaultMessage: 'Installing...',
	},
	changelogLabel: {
		id: 'label.changelog',
		defaultMessage: 'Changelog',
	},
	updateButton: {
		id: 'button.update',
		defaultMessage: 'Update',
	},
	versionLabel: {
		id: 'label.version',
		defaultMessage: 'Version',
	},
	viewLabel: {
		id: 'label.view',
		defaultMessage: 'View',
	},
	projectLabel: {
		id: 'label.project',
		defaultMessage: 'Project',
	},
	actionsLabel: {
		id: 'label.actions',
		defaultMessage: 'Actions',
	},
	noItemsLabel: {
		id: 'label.no-items',
		defaultMessage: 'No items',
	},
	switchToVersionButton: {
		id: 'button.switch-to-version',
		defaultMessage: 'Switch to version',
	},
	switchVersionButton: {
		id: 'button.switch-version',
		defaultMessage: 'Switch version',
	},
	updatingLabel: {
		id: 'label.updating',
		defaultMessage: 'Updating...',
	},
	deleteFailedLabel: {
		id: 'label.delete-failed',
		defaultMessage: 'Delete failed',
	},
	uploadFailedLabel: {
		id: 'label.upload-failed',
		defaultMessage: 'Upload failed',
	},
	renameFailedLabel: {
		id: 'label.rename-failed',
		defaultMessage: 'Rename failed',
	},
	moveFailedLabel: {
		id: 'label.move-failed',
		defaultMessage: 'Move failed',
	},
	createFailedLabel: {
		id: 'label.create-failed',
		defaultMessage: 'Create failed',
	},
	extractFailedLabel: {
		id: 'label.extract-failed',
		defaultMessage: 'Extract failed',
	},
	showFileButton: {
		id: 'button.show-file',
		defaultMessage: 'Show file',
	},
	enableButton: {
		id: 'button.enable',
		defaultMessage: 'Enable',
	},
	disableButton: {
		id: 'button.disable',
		defaultMessage: 'Disable',
	},
	renameButton: {
		id: 'button.rename',
		defaultMessage: 'Rename',
	},
	moveButton: {
		id: 'button.move',
		defaultMessage: 'Move',
	},
	extractButton: {
		id: 'button.extract',
		defaultMessage: 'Extract',
	},
	copyFilenameButton: {
		id: 'button.copy-filename',
		defaultMessage: 'Copy filename',
	},
	copyFullPathButton: {
		id: 'button.copy-full-path',
		defaultMessage: 'Copy full path',
	},
	copiedFilenameLabel: {
		id: 'label.copied-filename',
		defaultMessage: 'Copied filename',
	},
	copiedPathLabel: {
		id: 'label.copied-path',
		defaultMessage: 'Copied path',
	},
	openInFolderButton: {
		id: 'button.open-in-folder',
		defaultMessage: 'Open in folder',
	},
	projectCreated: {
		id: 'project.about.details.created',
		defaultMessage: 'Created {date}',
	},
	projectSubmitted: {
		id: 'project.about.details.submitted',
		defaultMessage: 'Submitted {date}',
	},
	projectPublished: {
		id: 'project.about.details.published',
		defaultMessage: 'Published {date}',
	},
	projectUpdated: {
		id: 'project.about.details.updated',
		defaultMessage: 'Updated {date}',
	},
	projectDownloads: {
		id: 'project.download-count-tooltip',
		defaultMessage: '{count, number} {count, plural, one {download} other {downloads}}',
	},
})

const PROJECT_TYPE_ALIASES: Record<string, string> = {
	shaderpack: 'shader',
	minecraft_java_server: 'server',
}

export function normalizeProjectType(type: string): string {
	return PROJECT_TYPE_ALIASES[type] ?? type
}

type FormatMessage = (descriptor: MessageDescriptor, values?: Record<string, unknown>) => string

export const commonProjectTypeCategoryMessages = defineMessages({
	datapack: {
		id: 'project-type.datapack.category',
		defaultMessage: 'Data Packs',
	},
	mod: {
		id: 'project-type.mod.category',
		defaultMessage: 'Mods',
	},
	modpack: {
		id: 'project-type.modpack.category',
		defaultMessage: 'Modpacks',
	},
	plugin: {
		id: 'project-type.plugin.category',
		defaultMessage: 'Plugins',
	},
	resourcepack: {
		id: 'project-type.resourcepack.category',
		defaultMessage: 'Resource Packs',
	},
	shader: {
		id: 'project-type.shader.category',
		defaultMessage: 'Shaders',
	},
	server: {
		id: 'project-type.server.category',
		defaultMessage: 'Servers',
	},
	project: {
		id: 'project-type.project.category',
		defaultMessage: 'Projects',
	},
})

export const commonProjectTypeTitleMessages = defineMessages({
	datapack: {
		id: 'project-type.datapack.capital',
		defaultMessage: '{count, plural, one {Data Pack} other {Data Packs}}',
	},
	mod: {
		id: 'project-type.mod.capital',
		defaultMessage: '{count, plural, one {Mod} other {Mods}}',
	},
	modpack: {
		id: 'project-type.modpack.capital',
		defaultMessage: '{count, plural, one {Modpack} other {Modpacks}}',
	},
	plugin: {
		id: 'project-type.plugin.capital',
		defaultMessage: '{count, plural, one {Plugin} other {Plugins}}',
	},
	resourcepack: {
		id: 'project-type.resourcepack.capital',
		defaultMessage: '{count, plural, one {Resource Pack} other {Resource Packs}}',
	},
	shader: {
		id: 'project-type.shader.capital',
		defaultMessage: '{count, plural, one {Shader} other {Shaders}}',
	},
	server: {
		id: 'project-type.server.capital',
		defaultMessage: '{count, plural, one {Server} other {Servers}}',
	},
	project: {
		id: 'project-type.project.capital',
		defaultMessage: '{count, plural, one {Project} other {Projects}}',
	},
})

export const commonProjectTypeSentenceMessages = defineMessages({
	datapack: {
		id: 'project-type.datapack.lowercase',
		defaultMessage: '{count, plural, one {data pack} other {data packs}}',
	},
	mod: {
		id: 'project-type.mod.lowercase',
		defaultMessage: '{count, plural, one {mod} other {mods}}',
	},
	modpack: {
		id: 'project-type.modpack.lowercase',
		defaultMessage: '{count, plural, one {modpack} other {modpacks}}',
	},
	plugin: {
		id: 'project-type.plugin.lowercase',
		defaultMessage: '{count, plural, one {plugin} other {plugins}}',
	},
	resourcepack: {
		id: 'project-type.resourcepack.lowercase',
		defaultMessage: '{count, plural, one {resource pack} other {resource packs}}',
	},
	shader: {
		id: 'project-type.shader.lowercase',
		defaultMessage: '{count, plural, one {shader} other {shaders}}',
	},
	server: {
		id: 'project-type.server.lowercase',
		defaultMessage: '{count, plural, one {server} other {servers}}',
	},
	project: {
		id: 'project-type.project.lowercase',
		defaultMessage: '{count, plural, one {project} other {projects}}',
	},
})

type ProjectTypeMessageKey = keyof typeof commonProjectTypeSentenceMessages

function getProjectTypeMessageKey(type: string | undefined): ProjectTypeMessageKey {
	const normalized = normalizeProjectType(type ?? 'project')
	return normalized in commonProjectTypeSentenceMessages
		? (normalized as ProjectTypeMessageKey)
		: 'project'
}

export function getProjectTypeCategoryMessage(type: string | undefined): MessageDescriptor {
	return commonProjectTypeCategoryMessages[getProjectTypeMessageKey(type)]
}

export function getProjectTypeTitleMessage(type: string | undefined): MessageDescriptor {
	return commonProjectTypeTitleMessages[getProjectTypeMessageKey(type)]
}

export function getProjectTypeSentenceMessage(type: string | undefined): MessageDescriptor {
	return commonProjectTypeSentenceMessages[getProjectTypeMessageKey(type)]
}

export function formatProjectTypeSentence(
	formatMessage: FormatMessage,
	type: string | undefined,
	count = 1,
): string {
	return formatMessage(getProjectTypeSentenceMessage(type), { count })
}

export const contentItemTypeMessages = defineMessages({
	item: {
		id: 'content-type.item.lowercase',
		defaultMessage: '{count, plural, one {item} other {items}}',
	},
	content: {
		id: 'content-type.content.lowercase',
		defaultMessage: 'content',
	},
})

export function formatContentTypeSentence(
	formatMessage: FormatMessage,
	type: string | undefined,
	count = 1,
	fallback: keyof typeof contentItemTypeMessages = 'item',
): string {
	if (type) {
		return formatProjectTypeSentence(formatMessage, type, count)
	}

	return formatMessage(contentItemTypeMessages[fallback], { count })
}

export const fileItemTypeMessages = defineMessages({
	file: {
		id: 'files.item-type.file',
		defaultMessage: 'file',
	},
	files: {
		id: 'files.item-type.files',
		defaultMessage: 'files',
	},
	folder: {
		id: 'files.item-type.folder',
		defaultMessage: 'folder',
	},
	folders: {
		id: 'files.item-type.folders',
		defaultMessage: 'folders',
	},
})

export function formatFileItemType(
	formatMessage: FormatMessage,
	type: string | undefined,
	plural = false,
): string {
	if (type === 'directory') {
		return formatMessage(plural ? fileItemTypeMessages.folders : fileItemTypeMessages.folder)
	}

	return formatMessage(plural ? fileItemTypeMessages.files : fileItemTypeMessages.file)
}

export const commonSettingsMessages = defineMessages({
	featureFlags: {
		id: 'settings.feature-flags.title',
		defaultMessage: 'Feature flags',
	},
})

export const commonProjectSettingsMessages = defineMessages({
	environment: {
		id: 'project.settings.environment.title',
		defaultMessage: 'Environment',
	},
})

export const projectCompatibilityMessages = defineMessages({
	title: {
		id: `project.about.compatibility.title`,
		defaultMessage: 'Compatibility',
	},
	minecraftJava: {
		id: `project.about.compatibility.game.minecraftJava`,
		defaultMessage: 'Minecraft: Java Edition',
	},
	platforms: {
		id: `project.about.compatibility.platforms`,
		defaultMessage: 'Platforms',
	},
	platformsPlural: {
		id: `project.about.compatibility.platforms-plural`,
		defaultMessage: '{count, plural, one {Platform} other {Platforms}}',
	},
	environments: {
		id: `project.about.compatibility.environments`,
		defaultMessage: 'Supported environments',
	},
})

export const fileTypeMessages: Record<
	ContentApi.Versions.v3.FileType | 'primary',
	MessageDescriptor
> = {
	primary: defineMessage({
		id: 'version.file-type.primary',
		defaultMessage: 'Primary',
	}),
	unknown: defineMessage({
		id: 'version.file-type.unknown',
		defaultMessage: 'Other',
	}),
	'required-resource-pack': defineMessage({
		id: 'version.file-type.required-resource-pack',
		defaultMessage: 'Required resource pack',
	}),
	'optional-resource-pack': defineMessage({
		id: 'version.file-type.optional-resource-pack',
		defaultMessage: 'Optional resource pack',
	}),
	'sources-jar': defineMessage({
		id: 'version.file-type.sources-jar',
		defaultMessage: 'Sources jar',
	}),
	'dev-jar': defineMessage({
		id: 'version.file-type.dev-jar',
		defaultMessage: 'Dev jar',
	}),
	'javadoc-jar': defineMessage({
		id: 'version.file-type.javadoc-jar',
		defaultMessage: 'Javadocs jar',
	}),
	signature: defineMessage({
		id: 'version.file-type.signature',
		defaultMessage: 'Signature file',
	}),
}
