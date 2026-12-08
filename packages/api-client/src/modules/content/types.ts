export namespace ContentApi {
	export namespace Content {
		export namespace v3 {
			export type ContentType =
				| 'mod'
				| 'plugin'
				| 'datapack'
				| 'resourcepack'
				| 'shader'
				| 'modpack'

			export type ResolutionPreferences = {
				game_versions?: string[]
				loaders?: string[]
			}

			export type VersionType = 'release' | 'beta' | 'alpha'

			export type ResolveContentRequest = {
				project_id: string
				version_id?: string | null
				content_type: ContentType
				selected?: ResolutionPreferences
				target?: ResolutionPreferences
				existing_project_ids?: string[]
				/** Least stable version type to prefer. Omitted allows every version type. */
				update_channel?: VersionType | null
			}

			export type ResolveContentPlan = {
				primary: ResolvedContent
				dependencies: ResolvedContent[]
				skipped: SkippedContent[]
			}

			export type ResolvedContent = {
				project_id: string
				version_id: string
				dependent_on_version_id?: string | null
			}

			export type SkippedContent = {
				project_id: string
				version_id?: string | null
				dependent_on_version_id?: string | null
				reason:
					| 'already_installed'
					| 'duplicate_project'
					| 'conflicting_dependency'
					| 'no_compatible_version'
					| 'missing_version'
					| 'quilt_fabric_api'
			}
		}
	}

	export namespace Projects {
		export namespace v2 {
			export type Environment = 'required' | 'optional' | 'unsupported' | 'unknown'

			export type ProjectStatus =
				| 'approved'
				| 'archived'
				| 'rejected'
				| 'draft'
				| 'unlisted'
				| 'processing'
				| 'withheld'
				| 'scheduled'
				| 'private'
				| 'unknown'

			export type MonetizationStatus = 'monetized' | 'demonetized' | 'force-demonetized'

			export type ProjectType =
				| 'mod'
				| 'modpack'
				| 'resourcepack'
				| 'shader'
				| 'plugin'
				| 'datapack'
				| 'project'

			export type GalleryImage = {
				url: string
				featured: boolean
				title?: string
				description?: string
				created: string
				ordering: number
			}

			export type DonationLink = {
				id: string
				platform: string
				url: string
			}

			export interface CreateProjectBase {
				title: string
				project_type: 'mod'
				slug: string
				description: string
				body: string
				requested_status: v2.ProjectStatus
				initial_versions: unknown[]
				team_members: unknown[]
				categories: string[]
				client_side: string
				server_side: string
				license_id: string
				is_draft: boolean
				organization_id?: string
			}

			export type Project = {
				id: string
				slug: string
				project_type: ProjectType
				actualProjectType: ProjectType
				team: string
				organization: string | null
				title: string
				description: string
				body: string
				published: string
				updated: string
				approved?: string
				queued?: string
				status: ProjectStatus
				requested_status?: ProjectStatus
				moderator_message?: {
					message: string
					body?: string
				}
				license: {
					id: string
					name: string
					url?: string
				}
				client_side: Environment
				server_side: Environment
				downloads: number
				categories: string[]
				additional_categories: string[]
				game_versions: string[]
				loaders: string[]
				versions: string[]
				icon_url?: string
				raw_icon_url?: string
				issues_url?: string
				source_url?: string
				wiki_url?: string
				discord_url?: string
				donation_urls?: DonationLink[]
				gallery?: GalleryImage[]
				color?: number
				thread_id: string
				monetization_status: MonetizationStatus
			}

			export type ProjectCheckResponse = {
				id: string
			}

			export type SearchResultHit = {
				project_id: string
				project_type: ProjectType
				slug: string
				author: string
				title: string
				description: string
				categories: string[]
				display_categories: string[]
				versions: string[]
				downloads: number
				icon_url: string
				date_created: string
				date_modified: string
				latest_version?: string
				license: string
				client_side: Environment
				server_side: Environment
				gallery: string[]
				color?: number
			}

			export type SearchResult = {
				hits: SearchResultHit[]
				offset: number
				limit: number
				total_hits: number
			}

			export type ProjectSearchParams = {
				query?: string
				facets?: string[][] // in the format of [["categories:forge"],["versions:1.17.1"]]
				new_filters?: string
				filters?: string
				index?: 'relevance' | 'downloads' | 'newest' | 'updated'
				offset?: number
				limit?: number
			}

			export interface DependencyInfo {
				projects: Project[]
				versions: ContentApi.Versions.v2.Version[]
			}
		}

		export namespace v3 {
			export type ProjectType =
				| 'mod'
				| 'modpack'
				| 'resourcepack'
				| 'shader'
				| 'plugin'
				| 'datapack'

			export type Environment =
				| 'client_and_server'
				| 'client_only'
				| 'client_only_server_optional'
				| 'singleplayer_only'
				| 'server_only'
				| 'server_only_client_optional'
				| 'dedicated_server_only'
				| 'client_or_server'
				| 'client_or_server_prefers_both'
				| 'unknown'

			export type GalleryItem = {
				id?: number
				url: string
				raw_url: string
				featured: boolean
				name?: string
				description?: string
				created: string
				ordering: number
			}

			export type Link = {
				platform: string
				donation: boolean
				url: string
			}

			export type Project = {
				id: string
				slug?: string
				project_types: ProjectType[]
				games: string[]
				team_id: string
				organization?: string
				name: string
				summary: string
				description: string
				published: string
				updated: string
				approved?: string
				queued?: string
				status: v2.ProjectStatus
				requested_status?: v2.ProjectStatus
				license: {
					id: string
					name: string
					url?: string
				}
				downloads: number
				categories: string[]
				additional_categories: string[]
				loaders: string[]
				mrpack_loaders: string[]
				versions: string[]
				icon_url?: string
				raw_icon_url?: string
				link_urls: Record<string, Link>
				gallery: GalleryItem[]
				color?: number
				thread_id: string
				monetization_status: v2.MonetizationStatus
				side_types_migration_review_status: 'reviewed' | 'pending'
				environment?: Environment[]

				minecraft_server?: MinecraftServer | null
				minecraft_java_server?: MinecraftJavaServer | null
				minecraft_bedrock_server?: MinecraftBedrockServer | null
				minecraft_mod?: unknown | null

				/**
				 * @deprecated Not recommended to use.
				 **/
				[key: string]: unknown
			}

			export interface MinecraftJavaServerPing {
				address: string
				data?: {
					description: string
					latency: {
						nanos: number
						secs: number
					}
					players_max: number
					players_online: number
					version_name: string
					version_protocol: number
				}
				port: number
				when: string
			}

			export interface MinecraftServer {
				max_players?: number
				region?: string
				active_version?: string | null
				languages?: string[]
				/**
				 * deprecated, use region instead
				 */
				country?: string
			}

			export interface ModpackContent {
				kind: 'modpack'
				version_id: string
				project_id?: string
				project_name?: string
				project_icon?: string
			}
			export interface VanillaContent {
				kind: 'vanilla'
				supported_game_versions: string[]
				recommended_game_version?: string
			}

			export interface MinecraftJavaServer {
				address?: string
				content?: ModpackContent | VanillaContent
				verified_plays_4w?: number | null
				verified_plays_2w?: number | null
				ping: Projects.v3.MinecraftJavaServerPing | null
			}

			export interface MinecraftBedrockServer {
				address?: string
			}

			export type TeamMember = {
				team_id: string
				user: Users.v3.User
				role: string
				is_owner: boolean
				permissions: number | null
				organization_permissions: number | null
				accepted: boolean
				payouts_split: number | null
				ordering: number
			}
		}
	}

	export namespace Versions {
		export namespace v2 {
			export type VersionType = 'release' | 'beta' | 'alpha'

			export type VersionStatus =
				| 'listed'
				| 'archived'
				| 'draft'
				| 'unlisted'
				| 'scheduled'
				| 'unknown'

			export type DependencyType = 'required' | 'optional' | 'incompatible' | 'embedded'

			export type FileType = 'required-resource-pack' | 'optional-resource-pack' | 'unknown'

			export type VersionFileHash = {
				sha512: string
				sha1: string
			}

			export type VersionFile = {
				id?: string
				hashes: VersionFileHash
				url: string
				filename: string
				primary: boolean
				size: number
				file_type?: FileType
			}

			export type Dependency = {
				file_name?: string
				dependency_type: DependencyType
			} & (
				| {
						project_id: string
				  }
				| {
						version_id: string
						project_id?: string
				  }
			)

			export type Version = {
				id: string
				project_id: string
				author_id: string
				featured: boolean
				name: string
				version_number: string
				changelog: string
				changelog_url?: string | null
				date_published: string
				downloads: number
				version_type: VersionType
				status: VersionStatus
				requested_status?: VersionStatus | null
				files: VersionFile[]
				dependencies: Dependency[]
				game_versions: string[]
				loaders: string[]
			}

			export interface GetProjectVersionsParams {
				game_versions?: string[]
				loaders?: string[]
				include_changelog?: boolean
				limit?: number
				offset?: number
			}
		}

		// TODO: consolidate duplicated types between v2 and v3 versions
		export namespace v3 {
			export type FlameProject = {
				id: number
				title: string
				url: string
				icon_url: string
			}

			export type DependencyAttribution = {
				flame_project?: FlameProject
				resolution?: DependencyAttributionResolution
			}

			export type DependencyAttributionResolution =
				| {
						kind: 'license'
						license: string | { name: string }
						link_to_work: string
				  }
				| {
						kind: 'globally_allowed'
						link_to_work: string
				  }
				| {
						kind: 'my_project'
						license: string | { name: string }
				  }
				| {
						kind: 'special_permissions'
						link_to_work: string
				  }
				| {
						kind: 'no_permission'
						link_to_work?: string
				  }

			export interface Dependency {
				dependency_type: ContentApi.Versions.v2.DependencyType
				project_id?: string
				file_name?: string
				version_id?: string
				attribution?: DependencyAttribution
			}

			export interface GetProjectVersionsParams {
				game_versions?: string[]
				loaders?: string[]
				include_changelog?: boolean
				limit?: number
				offset?: number
				apiVersion?: 2 | 3
			}

			export type VersionChannel = 'release' | 'beta' | 'alpha'

			export type FileType =
				| 'required-resource-pack'
				| 'optional-resource-pack'
				| 'sources-jar'
				| 'dev-jar'
				| 'javadoc-jar'
				| 'signature'
				| 'unknown'

			export type FileHashType = 'sha512' | 'sha1'
			export type VersionFileHash = {
				[key in FileHashType]: string
			}

			export interface VersionFile {
				id?: string
				hashes: VersionFileHash
				url: string
				filename: string
				primary: boolean
				size: number
				file_type?: FileType
			}

			interface JavaServerVersion {
				/**
				 * The version id of the modpack
				 */
				modpack: string
			}

			export interface Version {
				name: string
				version_number: string
				changelog?: string
				dependencies: Dependency[]
				game_versions: string[]
				version_type: VersionChannel
				loaders: string[]
				featured: boolean
				status: ContentApi.Versions.v2.VersionStatus
				id: string
				project_id: string
				author_id: string
				date_published: string
				downloads: number
				files: VersionFile[]
				files_missing_attribution?: string[]
				environment?: ContentApi.Projects.v3.Environment
				mrpack_loaders?: string[]

				minecraft_java_server?: JavaServerVersion
			}
		}
	}

	export namespace Users {
		export namespace Common {
			export type Role = 'developer' | 'moderator' | 'admin'

			export type AuthProvider =
				| 'github'
				| 'discord'
				| 'microsoft'
				| 'gitlab'
				| 'google'
				| 'steam'
				| 'paypal'

			export type UserPayoutData = {
				paypal_address?: string
				paypal_country?: string
				venmo_handle?: string
				balance: number
			}

			export type ModerationNote = {
				notes: string
				last_modified: string
				created_at: string
				last_author: string
				user_rating: number
				version: number
			}

			export type UserLock = {
				locked_by: string
				reason: string
				created: string
			}

			export type UserRestriction = {
				removed_perms: number
				reason: string | null
				private_reason?: string
				restricted_by?: string
				updated: string
			}
		}

		export namespace v2 {
			export type Role = Common.Role
			export type AuthProvider = Common.AuthProvider
			export type UserPayoutData = Common.UserPayoutData

			export type User = {
				id: string
				username: string
				name?: string
				avatar_url?: string
				bio?: string
				created: string
				role: Role
				badges: number
				auth_providers?: AuthProvider[]
				email?: string
				email_verified?: boolean
				has_password?: boolean
				has_totp?: boolean
				payout_data?: UserPayoutData
				github_id?: number
			}
		}

		export namespace v3 {
			export type Role = Common.Role
			export type AuthProvider = Common.AuthProvider
			export type UserPayoutData = Common.UserPayoutData

			export type User = {
				id: string
				username: string
				avatar_url?: string
				raw_avatar_url?: string
				bio?: string
				created: string
				role: Role
				badges: number
				auth_providers?: AuthProvider[]
				email?: string
				email_verified?: boolean
				has_password?: boolean
				has_totp?: boolean
				payout_data?: UserPayoutData
				stripe_customer_id?: string
				allow_friend_requests?: boolean
				moderation_notes?: Common.ModerationNote | null
				lock?: Common.UserLock
				restriction?: Common.UserRestriction
				github_id?: number
				discord_id?: string
				steam_id?: string
			}
		}
	}

	export namespace Tags {
		export namespace v2 {
			export interface Category {
				icon: string
				name: string
				project_type: string
				header: string
			}

			export interface Loader {
				icon: string
				name: string
				supported_project_types: string[]
			}

			export interface GameVersion {
				version: string
				version_type: string
				date: string
				major: boolean
			}

			export interface License {
				short: string
				name: string
			}

			export type LicenseText = {
				title: string
				body: string
			}
		}
	}

	export namespace Search {
		export namespace v2 {
			export interface ResultSearchProject {
				project_id: string
				project_type: string
				all_project_types: string[]
				slug: string | null
				author: string
				author_id: string | null
				organization: string | null
				organization_id: string | null
				title: string
				description: string
				categories: string[]
				display_categories: string[]
				versions: string[]
				downloads: number
				icon_url: string
				date_created: string
				date_modified: string
				latest_version: string
				license: string
				client_side: string
				server_side: string
				gallery: string[]
				featured_gallery: string | null
				color: number | null
			}

			export interface SearchResults {
				hits: ResultSearchProject[]
				offset: number
				limit: number
				total_hits: number
			}
		}

		export namespace v3 {
			export interface ResultSearchProject {
				version_id?: string
				project_id: string
				project_types: string[]
				all_project_types: string[]
				slug: string | null
				author: string
				author_id: string | null
				organization: string | null
				organization_id: string | null
				name: string
				summary: string
				categories: string[]
				display_categories: string[]
				downloads: number
				icon_url: string | null
				date_created: string
				date_modified: string
				license: string
				gallery: string[]
				featured_gallery: string | null
				color: number | null
				loaders: string[]
				project_loader_fields?: Record<string, unknown[]> & {
					environment?: Projects.v3.Environment[]
				}
				minecraft_server?: Projects.v3.MinecraftServer | null
				minecraft_java_server?: Projects.v3.MinecraftJavaServer | null
				minecraft_bedrock_server?: Projects.v3.MinecraftBedrockServer | null
				minecraft_mod?: unknown | null
			}

			export interface SearchResults {
				hits: ResultSearchProject[]
				page: number
				hits_per_page: number
				total_hits: number
			}
		}
	}
}
