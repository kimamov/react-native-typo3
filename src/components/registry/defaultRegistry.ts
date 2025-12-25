import { T3ContentElement } from '../../types/typo3'
import CeText from '../content/CeText'
import CeHeader from '../content/CeHeader'
import CeBullets from '../content/CeBullets'
import CeTable from '../content/CeTable'
import CeUploads from '../content/CeUploads'

export const defaultRegistry: Record<string, React.ComponentType<{ element: T3ContentElement }>> = {
  text: CeText as React.ComponentType<{ element: T3ContentElement }>,
  header: CeHeader as React.ComponentType<{ element: T3ContentElement }>,
  bullets: CeBullets as React.ComponentType<{ element: T3ContentElement }>,
  table: CeTable as React.ComponentType<{ element: T3ContentElement }>,
  uploads: CeUploads as React.ComponentType<{ element: T3ContentElement }>
}

