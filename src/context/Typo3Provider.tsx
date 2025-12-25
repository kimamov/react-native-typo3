import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { Typo3ApiClient, Typo3RequestOptions } from '../api/client'
import { mergeSiteOptions } from '../config/defaultOptions'
import { T3InitialData, T3Page, T3Site } from '../types/typo3'

type Typo3ContextValue = {
  client: Typo3ApiClient
  siteOptions: T3Site
  initialData: T3InitialData | null
  page: T3Page | null
  loading: boolean
  pageLoading: boolean
  initialDataLoading: boolean
  error?: string
  fetchInitialData: (path?: string, options?: Typo3RequestOptions) => Promise<T3InitialData>
  fetchPage: (path: string, options?: Typo3RequestOptions) => Promise<T3Page>
  setHeaders: (headers: Record<string, string>) => void
}

const Typo3Context = createContext<Typo3ContextValue | undefined>(undefined)

type ProviderProps = {
  options?: Partial<T3Site>
  children: React.ReactNode
}

export const Typo3Provider: React.FC<ProviderProps> = ({ options, children }) => {
  const siteOptions = useMemo(() => mergeSiteOptions(options), [options])
  const client = useMemo(() => new Typo3ApiClient(siteOptions), [siteOptions])
  const [initialData, setInitialData] = useState<T3InitialData | null>(null)
  const [page, setPage] = useState<T3Page | null>(null)
  const [initialDataLoading, setInitialDataLoading] = useState(false)
  const [pageLoading, setPageLoading] = useState(false)
  const [error, setError] = useState<string | undefined>()

  const fetchInitialData = useCallback(async (path?: string, requestOptions?: Typo3RequestOptions) => {
    setInitialDataLoading(true)
    setError(undefined)
    try {
      const data = await client.getInitialData(path, requestOptions)
      setInitialData(data)
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load TYPO3 initial data')
      throw err
    } finally {
      setInitialDataLoading(false)
    }
  }, [client])

  const fetchPage = useCallback(async (path: string, requestOptions?: Typo3RequestOptions) => {
    setPageLoading(true)
    setError(undefined)
    try {
      const data = await client.getPage(path, requestOptions)
      setPage(data)
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load TYPO3 page')
      throw err
    } finally {
      setPageLoading(false)
    }
  }, [client])

  useEffect(() => {
    if (!siteOptions.features?.initInitialData) {
      return
    }
    if (initialDataLoading || initialData) {
      return
    }
    fetchInitialData().catch(() => { /* handled in state */ })
  }, [fetchInitialData, initialData, initialDataLoading, siteOptions.features])

  const value = useMemo<Typo3ContextValue>(() => ({
    client,
    siteOptions,
    initialData,
    page,
    loading: initialDataLoading || pageLoading,
    pageLoading,
    initialDataLoading,
    error,
    fetchInitialData,
    fetchPage,
    setHeaders: (headers: Record<string, string>) => client.setHeaders(headers)
  }), [client, error, fetchInitialData, fetchPage, initialData, initialDataLoading, page, pageLoading, siteOptions])

  return (
    <Typo3Context.Provider value={value}>
      {children}
    </Typo3Context.Provider>
  )
}

export const useTypo3Context = () => {
  const ctx = React.useContext(Typo3Context)
  if (!ctx) {
    throw new Error('useTypo3Context must be used inside Typo3Provider')
  }
  return ctx
}

