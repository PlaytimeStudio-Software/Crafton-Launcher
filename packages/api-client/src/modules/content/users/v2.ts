import { AbstractModule } from '../../../core/abstract-module'
import type { ContentApi } from '../types'

export class ContentUsersV2Module extends AbstractModule {
	public getModuleID(): string {
		return 'content_users_v2'
	}

	/**
	 * Get a user's projects
	 *
	 * @param idOrUsername - The user's ID or username
	 * @returns Promise resolving to an array of the user's projects
	 *
	 * @example
	 * ```typescript
	 * const projects = await client.content.users_v2.getProjects('my_user')
	 * ```
	 */
	public async getProjects(idOrUsername: string): Promise<ContentApi.Projects.v2.Project[]> {
		return this.client.request<ContentApi.Projects.v2.Project[]>(`/user/${idOrUsername}/projects`, {
			api: 'content',
			version: 2,
			method: 'GET',
		})
	}
}
