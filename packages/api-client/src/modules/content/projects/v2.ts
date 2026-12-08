import { AbstractModule } from '../../../core/abstract-module'
import type { ContentApi } from '../types'

export class ContentProjectsV2Module extends AbstractModule {
	public getModuleID(): string {
		return 'content_projects_v2'
	}

	/**
	 * Get a project by ID or slug
	 *
	 * @param id - Project ID or slug (e.g., 'sodium' or 'AANobbMI')
	 * @returns Promise resolving to the project data
	 *
	 * @example
	 * ```typescript
	 * const project = await client.content.projects_v2.get('sodium')
	 * console.log(project.title) // "Sodium"
	 * ```
	 */
	public async get(id: string): Promise<ContentApi.Projects.v2.Project> {
		return this.client.request<ContentApi.Projects.v2.Project>(`/project/${id}`, {
			api: 'content',
			version: 2,
			method: 'GET',
		})
	}

	/**
	 * Check that a project slug or ID exists and return its canonical project ID.
	 *
	 * @param idOrSlug - Project ID or slug (e.g. `sodium` or `AANobbMI`)
	 */
	public async check(idOrSlug: string): Promise<ContentApi.Projects.v2.ProjectCheckResponse> {
		const encoded = encodeURIComponent(idOrSlug)
		return this.client.request<ContentApi.Projects.v2.ProjectCheckResponse>(
			`/project/${encoded}/check`,
			{
				api: 'content',
				version: 2,
				method: 'GET',
			},
		)
	}

	/**
	 * Get multiple projects by IDs
	 *
	 * @param ids - Array of project IDs or slugs
	 * @returns Promise resolving to array of projects
	 *
	 * @example
	 * ```typescript
	 * const projects = await client.content.projects_v2.getMultiple(['sodium', 'lithium', 'phosphor'])
	 * ```
	 */
	public async getMultiple(ids: string[]): Promise<ContentApi.Projects.v2.Project[]> {
		return this.client.request<ContentApi.Projects.v2.Project[]>(`/projects`, {
			api: 'content',
			version: 2,
			method: 'GET',
			params: { ids: JSON.stringify(ids) },
		})
	}

	/**
	 * Search projects
	 *
	 * @param params - Search parameters (query, facets, filters, etc.)
	 * @returns Promise resolving to search results
	 *
	 * @example
	 * ```typescript
	 * const results = await client.content.projects_v2.search({
	 *   query: 'optimization',
	 *   facets: [['categories:optimization'], ['project_type:mod']],
	 *   limit: 20
	 * })
	 * ```
	 */
	public async search(
		params: ContentApi.Projects.v2.ProjectSearchParams,
	): Promise<ContentApi.Projects.v2.SearchResult> {
		return this.client.request<ContentApi.Projects.v2.SearchResult>(`/search`, {
			api: 'content',
			version: 2,
			method: 'GET',
			params: {
				...params,
				facets: params.facets ? JSON.stringify(params.facets) : undefined,
				new_filters: params.new_filters ?? undefined,
			},
		})
	}
}
