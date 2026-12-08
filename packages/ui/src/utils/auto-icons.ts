import {
	ArchiveIcon,
	BoxIcon,
	BracesIcon,
	CalendarIcon,
	CheckCircleIcon,
	CircleAlertIcon,
	FileArchiveIcon,
	FileCodeIcon,
	FileIcon,
	FileImageIcon,
	FileTextIcon,
	FolderOpenIcon,
	GlassesIcon,
	GlobeIcon,
	InfoIcon,
	IssuesIcon,
	LinkIcon,
	LockIcon,
	PackageOpenIcon,
	PaintbrushIcon,
	PlugIcon,
	ScaleIcon,
	ServerIcon,
	UnknownIcon,
	UpdatedIcon,
	XCircleIcon,
	XIcon,
} from '@crafton/assets'
import type { ProjectStatus, ProjectType } from '@crafton/utils'
import type { Component } from 'vue'

import {
	FILE_ARCHIVE_EXTENSIONS,
	FILE_CODE_EXTENSIONS,
	FILE_IMAGE_EXTENSIONS,
	FILE_TEXT_EXTENSIONS,
} from './file-extensions'

export const PROJECT_TYPE_ICONS: Record<ProjectType, Component> = {
	mod: BoxIcon,
	modpack: PackageOpenIcon,
	resourcepack: PaintbrushIcon,
	shader: GlassesIcon,
	plugin: PlugIcon,
	datapack: BracesIcon,
	project: BoxIcon,
	server: ServerIcon,
	minecraft_java_server: ServerIcon,
}

export const SEVERITY_ICONS: Record<string, Component> = {
	info: InfoIcon,
	warning: IssuesIcon,
	error: XCircleIcon,
	critical: XCircleIcon,
	success: CheckCircleIcon,
	moderation: ScaleIcon,
	'circle-warning': CircleAlertIcon,
}

export const PROJECT_STATUS_ICONS: Record<ProjectStatus, Component> = {
	approved: GlobeIcon,
	unlisted: LinkIcon,
	withheld: LinkIcon,
	private: LockIcon,
	scheduled: CalendarIcon,
	draft: FileTextIcon,
	archived: ArchiveIcon,
	rejected: XIcon,
	processing: UpdatedIcon,
	unknown: UnknownIcon,
}

export const DIRECTORY_ICONS: Record<string, Component> = {
	config: FolderOpenIcon,
	world: FolderOpenIcon,
	resourcepacks: PaintbrushIcon,
	_default: FolderOpenIcon,
}

export function getProjectTypeIcon(projectType: ProjectType): Component {
	return PROJECT_TYPE_ICONS[projectType] ?? BoxIcon
}

export function getSeverityIcon(severity: string): Component {
	return SEVERITY_ICONS[severity] ?? InfoIcon
}

export function getDirectoryIcon(name: string): Component {
	return DIRECTORY_ICONS[name.toLowerCase()] ?? DIRECTORY_ICONS._default
}

export function getFileExtensionIcon(extension: string): Component {
	const ext: string = extension.toLowerCase()

	if ((FILE_CODE_EXTENSIONS as readonly string[]).includes(ext)) {
		return FileCodeIcon
	}
	if ((FILE_TEXT_EXTENSIONS as readonly string[]).includes(ext)) {
		return FileTextIcon
	}
	if ((FILE_IMAGE_EXTENSIONS as readonly string[]).includes(ext)) {
		return FileImageIcon
	}
	if ((FILE_ARCHIVE_EXTENSIONS as readonly string[]).includes(ext)) {
		return FileArchiveIcon
	}

	return FileIcon
}

export function getFileIcon(fileName: string): Component {
	const extension = fileName.split('.').pop()?.toLowerCase() || ''
	return getFileExtensionIcon(extension)
}
