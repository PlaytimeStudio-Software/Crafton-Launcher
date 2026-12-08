/**
 * NOTE: You should re-export any manually added icons
 *       using consts to help TypeScript resolve the proper type
 *
 * NOTE: If an icon is part of the lucide icon set, it should be placed in the "icons" folder
 *       and automatically generated through the "pnpm run fix" command.
 */

import './base.scss'

// External Icons
import _BuyMeACoffeeIcon from './external/bmac.svg?component'
import _DiscordIcon from './external/discord.svg?component'
import _MinecraftServerIcon from './external/illustrations/minecraft_server_icon.png?url'
import _KoFiIcon from './external/kofi.svg?component'
import _MastodonIcon from './external/mastodon.svg?component'
import _OpenCollectiveIcon from './external/opencollective.svg?component'
import _PatreonIcon from './external/patreon.svg?component'
import _PayPalIcon from './external/paypal.svg?component'
import _RedditIcon from './external/reddit.svg?component'
import _TwitterIcon from './external/twitter.svg?component'
// Tag icon helpers - import maps from generated-icons
import type { IconComponent } from './generated-icons'
import { categoryIconMap, loaderIconMap } from './generated-icons'
import _DoneIllustration from './illustrations/done.svg?component'
import _EmptyIllustration from './illustrations/empty.svg?component'
import _EmptyInboxIllustration from './illustrations/empty-inbox.svg?component'
import _ErrorIllustration from './illustrations/error.svg?component'
import _NoConnectionIllustration from './illustrations/no-connection.svg?component'
import _NoCreditCardIllustration from './illustrations/no-credit-card.svg?component'
import _NoDocumentsIllustration from './illustrations/no-documents.svg?component'
import _NoGPSIllustration from './illustrations/no-gps.svg?component'
import _NoImagesIllustration from './illustrations/no-images.svg?component'
import _NoItemsCartIllustration from './illustrations/no-items-cart.svg?component'
import _NoMessagesIllustration from './illustrations/no-messages.svg?component'
import _NoSearchResultIllustration from './illustrations/no-search-result.svg?component'
import _NoTasksIllustration from './illustrations/no-tasks.svg?component'

export const BuyMeACoffeeIcon = _BuyMeACoffeeIcon
export const DiscordIcon = _DiscordIcon
export const KoFiIcon = _KoFiIcon
export const MastodonIcon = _MastodonIcon
export const OpenCollectiveIcon = _OpenCollectiveIcon
export const PatreonIcon = _PatreonIcon
export const PayPalIcon = _PayPalIcon
export const RedditIcon = _RedditIcon
export const TwitterIcon = _TwitterIcon
export const MinecraftServerIcon = _MinecraftServerIcon

export * from './generated-icons'

export const DoneIllustration = _DoneIllustration
export const EmptyIllustration = _EmptyIllustration
export const EmptyInboxIllustration = _EmptyInboxIllustration
export const ErrorIllustration = _ErrorIllustration
export const NoConnectionIllustration = _NoConnectionIllustration
export const NoCreditCardIllustration = _NoCreditCardIllustration
export const NoDocumentsIllustration = _NoDocumentsIllustration
export const NoGPSIllustration = _NoGPSIllustration
export const NoImagesIllustration = _NoImagesIllustration
export const NoItemsCartIllustration = _NoItemsCartIllustration
export const NoMessagesIllustration = _NoMessagesIllustration
export const NoSearchResultIllustration = _NoSearchResultIllustration
export const NoTasksIllustration = _NoTasksIllustration

export function getCategoryIcon(categoryName: string): IconComponent | undefined {
	if (!categoryName) {
		return undefined
	}
	return categoryIconMap[categoryName.toLowerCase()]
}

export function getLoaderIcon(loaderName: string): IconComponent | undefined {
	if (!loaderName) {
		return undefined
	}
	return loaderIconMap[loaderName.toLowerCase()]
}

// will try loader first, then category
export function getTagIcon(tagName: string): IconComponent | undefined {
	if (!tagName) {
		return undefined
	}
	return getLoaderIcon(tagName) ?? getCategoryIcon(tagName)
}
