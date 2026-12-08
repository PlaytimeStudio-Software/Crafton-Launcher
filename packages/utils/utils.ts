// noinspection JSUnusedGlobalSymbols

// @ts-nocheck

const SERVER_HEADER_ORDER = [
	'minecraft_server_features',
	'minecraft_server_gameplay',
	'minecraft_server_meta',
	'minecraft_server_community',
]

export const sortedCategories = (tags, formatCategoryName, locale) => {
	return tags.categories.slice().sort((a, b) => {
		const headerCompare = a.header.localeCompare(b.header)
		if (headerCompare !== 0) {
			const aServerIdx = SERVER_HEADER_ORDER.indexOf(a.header)
			const bServerIdx = SERVER_HEADER_ORDER.indexOf(b.header)
			if (aServerIdx !== -1 && bServerIdx !== -1) {
				return aServerIdx - bServerIdx
			}

			return headerCompare
		}

		if (a.header === 'performance impact' && b.header === 'performance impact') {
			const x = ['potato', 'low', 'medium', 'high', 'screenshot']
			return x.indexOf(a.name) - x.indexOf(b.name)
		}

		if (a.name === 'pokemon') return -1
		if (b.name === 'pokemon') return 1

		const aFormatted = formatCategoryName(a.name)
		const bFormatted = formatCategoryName(b.name)
		return aFormatted.localeCompare(bFormatted, locale, { numeric: true })
	})
}

export const capitalizeString = (name) => {
	return name ? name.charAt(0).toUpperCase() + name.slice(1) : name
}

export function getPingLevel(ping: number) {
	if (ping < 120) {
		return 5
	} else if (ping < 200) {
		return 4
	} else if (ping < 300) {
		return 3
	} else if (ping < 400) {
		return 2
	} else {
		return 1
	}
}

export function arrayBufferToBase64(buffer: Uint8Array | ArrayBuffer): string {
	const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer)
	return btoa(String.fromCharCode(...bytes))
}
