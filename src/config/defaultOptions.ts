import { T3Site } from '../types/typo3'

const envBaseUrl = process.env.EXPO_PUBLIC_TYPO3_BASE_URL
const envInitialData = process.env.EXPO_PUBLIC_TYPO3_INITIAL_DATA
const envInitialDataFallback = process.env.EXPO_PUBLIC_TYPO3_INITIAL_DATA_FALLBACK || envInitialData

export const DEFAULT_SITE_OPTIONS: T3Site = {
  baseUrl: envBaseUrl,
  api: {
    baseUrl: envBaseUrl || 'https://api.t3pwa.com',
    headers: {},
    credentials: 'omit',
    proxyHeaders: false,
    proxyReqHeaders: false,
    endpoints: {
      initialData: envInitialData || '/?type=834',
      initialDataFallback: envInitialDataFallback || '/?type=834'
    },
    allowQuery: true
  },
  i18n: {
    default: 'en',
    locales: ['en']
  },
  features: {
    initInitialData: true,
    i18nMiddleware: true,
    debug: false
  }
}

export const mergeSiteOptions = (options?: Partial<T3Site>): T3Site => {
  const baseUrl = options?.api?.baseUrl || options?.baseUrl || envBaseUrl || DEFAULT_SITE_OPTIONS.api.baseUrl

  return {
    ...DEFAULT_SITE_OPTIONS,
    ...options,
    baseUrl,
    api: {
      ...DEFAULT_SITE_OPTIONS.api,
      ...options?.api,
      baseUrl,
      headers: {
        ...(DEFAULT_SITE_OPTIONS.api.headers || {}),
        ...(options?.api?.headers || {})
      },
      endpoints: {
        ...DEFAULT_SITE_OPTIONS.api.endpoints,
        ...options?.api?.endpoints
      }
    },
    i18n: {
      ...DEFAULT_SITE_OPTIONS.i18n,
      ...options?.i18n,
      locales: options?.i18n?.locales || DEFAULT_SITE_OPTIONS.i18n.locales
    },
    features: {
      ...DEFAULT_SITE_OPTIONS.features,
      ...options?.features
    }
  }
}

