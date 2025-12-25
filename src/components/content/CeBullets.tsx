import React from 'react'
import { FlatList, Text, View, StyleSheet } from 'react-native'
import { T3ContentElement, T3CeBulletsProps } from '../../types/typo3'

type Props = {
  element: T3ContentElement<T3CeBulletsProps>
}

const normalizeItems = (items?: string[] | string[][]) => {
  if (!items) { return [] }
  if (Array.isArray(items) && Array.isArray(items[0])) {
    return (items as string[][]).flat()
  }
  return items as string[]
}

const CeBullets: React.FC<Props> = ({ element }) => {
  const items = normalizeItems(element.content.bodytext)

  return (
    <View style={styles.container}>
      {element.content.header && <Text style={styles.header}>{element.content.header}</Text>}
      <FlatList
        data={items}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Text style={styles.bullet}>{String.fromCharCode(8226)}</Text>
            <Text style={styles.text}>{item}</Text>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  header: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6
  },
  bullet: {
    width: 16,
    fontSize: 14,
    lineHeight: 20,
    color: '#18181b'
  },
  text: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#27272a'
  }
})

export default CeBullets

