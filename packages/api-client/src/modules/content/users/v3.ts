import { AbstractModule } from '../../../core/abstract-module'
import type { ContentApi } from '../types'

export class ContentUsersV3Module extends AbstractModule {
	public getModuleID(): string {
		return 'content_users_v3'
	}

	/**
	 * Get a user by ID or username
	 *
	 * @param idOrUsername - The user's ID or username
	 * @returns Promise resolving to the user data
	 *
	 * GET /v3/user/{id}
	 */
	public async get(idOrUsername: string): Promise<ContentApi.Users.v3.User> {
		return this.client.request<ContentApi.Users.v3.User>(
			`/user/${encodeURIComponent(idOrUsername)}`,
			{
				api: 'content',
				version: 3,
				method: 'GET',
			},
		)
	}
}
