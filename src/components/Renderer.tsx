import React, { useMemo } from 'react'
import { View } from 'react-native'
import { T3ContentElement } from '../types/typo3'
import CeDefault from './content/CeDefault'
import { defaultRegistry } from './registry/defaultRegistry'

type Props = {
  content?: Record<string, T3ContentElement[]>
  registry?: Record<string, React.ComponentType<{ element: T3ContentElement }>>
}

export const Renderer: React.FC<Props> = ({ content, registry = defaultRegistry }) => {
  const items = useMemo(() => {
    return Object.values(content || {})
      .flat()
      .sort((a, b) => (a.colPos || 0) - (b.colPos || 0))
      .map((element, index) => ({
        ...element,
        content: {
          ...element.content,
          index
        }
      }))
  }, [content])

  return (
    <View>
      {items.map((element) => {
        const Component = registry[element.type] || CeDefault
        return <Component key={`${element.id}-${element.type}`} element={element} />
      })}
    </View>
  )
}

export default Renderer

