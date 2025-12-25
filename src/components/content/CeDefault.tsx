import React from 'react'
import { Text, View, StyleSheet } from 'react-native'
import { T3ContentElement } from '../../types/typo3'

type Props = {
  element: T3ContentElement
}

const CeDefault: React.FC<Props> = ({ element }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unsupported element</Text>
      <Text style={styles.caption}>{element.type}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f4f4f5',
    borderRadius: 8,
    marginBottom: 12
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
    color: '#18181b'
  },
  caption: {
    marginTop: 4,
    color: '#71717a'
  }
})

export default CeDefault

