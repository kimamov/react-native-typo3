import { cleanDoubleSlashes } from 'ufo'
import { T3InitialData, T3Page, T3Site } from '../types/typo3'

export type Typo3RequestOptions = RequestInit & {
  query?: Record<string, string | number | boolean | undefined | null>
}

export class Typo3ApiClient {
  siteOptions: T3Site
  apiHeaders: Record<string, string> = {}
  initialDataEndpoint: string
  fetchOptions: RequestInit & { headers: Record<string, string> }

  constructor (siteOptions: T3Site) {
    this.siteOptions = siteOptions
    this.initialDataEndpoint = siteOptions.api.endpoints?.initialData || '/?type=834'
    this.fetchOptions = {
      headers: siteOptions.api.headers || {},
      credentials: siteOptions.api.credentials || 'omit'
    }
  }

  setHeaders (headers: Record<string, string>) {
    this.fetchOptions.headers = {
      ...(this.fetchOptions.headers || {}),
      ...headers
    }
  }

  async $fetch<T> (path: string, options?: Typo3RequestOptions): Promise<T> {
    const { query, ...rest } = options || {}
    const url = this.buildUrl(path, query)
    const response = await fetch(url, this.mergeOptions(rest))

    if (!response.ok) {
      const body = await response.text()
      throw new Error(`TYPO3 request failed (${response.status}): ${body}`)
    }

    return await response.json() as T
  }

  async getPage (path = '/', options?: Typo3RequestOptions): Promise<T3Page> {
    return await this.$fetch<T3Page>(path, options)
  }

  async getInitialData (
    path: string = this.initialDataEndpoint,
    options?: Typo3RequestOptions
  ): Promise<T3InitialData> {
    return await this.$fetch<T3InitialData>(path, options)
  }

  private mergeOptions (options?: RequestInit): RequestInit {
    return {
      ...this.fetchOptions,
      ...options,
      headers: {
        ...(this.fetchOptions.headers || {}),
        ...(options?.headers || {})
      }
    }
  }

  private buildUrl (
    path: string,
    query?: Record<string, string | number | boolean | undefined | null>
  ) {
    const filteredPath = this.filterQuery(path)
    const isAbsolute = filteredPath.startsWith('http')
    const base = isAbsolute ? '' : (this.siteOptions.api.baseUrl || '').replace(/\/$/, '')
    const normalizedPath = cleanDoubleSlashes(
      filteredPath.startsWith('/') ? filteredPath : `/${filteredPath}`
    )
    const url = new URL(`${base}${normalizedPath}`)

    Object.entries(query || {}).forEach(([key, value]) => {
      if (value === undefined || value === null) { return }
      url.searchParams.set(key, String(value))
    })

    return url.toString()
  }

  private filterQuery (path: string): string {
    const { baseUrl, allowQuery } = this.siteOptions.api

    if (allowQuery === true) {
      return path
    }

    if (!allowQuery) {
      const url = new URL(path, baseUrl)
      return url.pathname
    }

    const url = new URL(path, baseUrl)
    const params = url.searchParams
    const defaultAcceptedQuery = 'type'

    if (Array.isArray(allowQuery)) {
      Array.from(params).forEach(([key]) => {
        if (allowQuery.includes(key) || key === defaultAcceptedQuery) {
          return
        }
        params.delete(key)
      })
      return url.pathname + url.search
    }

    return path
  }
}

