import { arrayBufferToBase64 } from '@crafton/utils/utils'
import { invoke } from '@tauri-apps/api/core'

type SkinModel = 'CLASSIC' | 'SLIM' | 'UNKNOWN'
type SkinSource = 'default' | 'custom_external' | 'custom'

export interface Skin {
	texture_key: string
	name?: string
	section?: string
	variant: SkinModel
	cape_id?: string
	texture: string
	source: SkinSource
	is_equipped: boolean
}

export async function get_available_skins(): Promise<Skin[]> {
	return invoke('plugin:minecraft-skins|get_available_skins', {})
}

export async function get_normalized_skin_texture(skin: Skin): Promise<string> {
	const data = await invoke<Uint8Array>('plugin:minecraft-skins|normalize_skin_texture', {
		texture: skin.texture,
	})
	const base64 = arrayBufferToBase64(data)
	return `data:image/png;base64,${base64}`
}
