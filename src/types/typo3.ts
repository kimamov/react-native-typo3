export interface T3Link {
  url: string
  target?: string | null
  title?: string
  rel?: string
}

export interface T3File {
  uid: number
  url: string
  name: string
  description?: string
  type?: string
}

export interface T3Appearance {
  layout?: string
  backendLayout?: string
  frameClass?: string
  [key: string]: any
}

export interface T3CeBaseProps {
  header?: string
  headerLayout?: number
  headerPosition?: string
  headerLink?: T3Link | string
  subheader?: string
  uid?: number
  index?: number
  appearance?: T3Appearance
}

export interface T3CeTextProps extends T3CeBaseProps {
  bodytext?: string
}

export interface T3CeHeaderProps extends T3CeBaseProps {}

export interface T3CeBulletsProps extends T3CeBaseProps {
  bodytext?: string[] | string[][]
  bulletsType?: number
}

export interface T3CeTableProps extends T3CeBaseProps {
  bodytext?: string[][]
  tableClass?: string
  caption?: string
}

export interface T3CeUploadsProps extends T3CeBaseProps {
  files?: T3File[]
  description?: string
}

export type T3ContentElement<T = T3CeBaseProps> = {
  id: number
  type: string
  colPos?: number
  categories?: string
  appearance?: T3Appearance
  content: T
}

export interface T3Navigation {
  title: string
  link: string
  target: string
  active: number
  current: number
  spacer: number
  hasSubpages: number
  children?: T3Navigation[]
}

export interface T3I18N {
  languageId: number
  locale: string
  title: string
  navigationTitle: string
  twoLetterIsoCode: string
  hreflang: string
  direction: 'ltr' | 'rtl'
  flag: string
  link: string
  active: number
  current: number
  available: number
}

export interface T3Robots {
  noIndex: boolean
  noFollow: boolean
  [key: string]: any
}

export interface T3Meta {
  title: string
  subtitle: string
  abstract: string
  description: string
  keywords: string
  canonical: T3Link
  robots: T3Robots
  author: string
  authorEmail: string
  ogTitle: string
  ogDescription: string
  ogImage: T3File | null
  twitterTitle: string
  twitterDescription: string
  twitterCard: string
  twitterImage: T3File | null
}

export interface T3PageAppearance {
  layout?: string
  backendLayout?: string
  [key: string]: any
}

export interface T3Page {
  id: number
  type: string
  slug: string
  media: any[]
  meta: T3Meta
  categories: string
  breadcrumbs: any[]
  appearance: T3PageAppearance
  content: Record<string, T3ContentElement[]>
  i18n: T3I18N[]
  redirectUrl?: string
  statusCode?: number
}

export interface T3InitialData {
  navigation: T3Navigation[]
  i18n: T3I18N[]
  [key: string]: any
}

export interface T3Site {
  baseUrl?: string
  api: {
    baseUrl: string
    headers?: Record<string, string>
    credentials?: RequestCredentials
    proxyReqHeaders?: false | string[]
    proxyHeaders?: false | string[]
    allowQuery?: boolean | string[]
    endpoints?: {
      initialData?: string
      initialDataFallback?: string
    }
  }
  i18n: {
    default: string
    locales: string[]
  }
  features?: {
    initInitialData?: boolean
    i18nMiddleware?: boolean
    debug?: boolean
  }
}

export type Typo3Options = Partial<T3Site>

