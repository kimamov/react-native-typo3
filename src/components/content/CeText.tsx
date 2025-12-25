import React from 'react'
import { Text, View, StyleSheet } from 'react-native'
import { T3ContentElement, T3CeTextProps } from '../../types/typo3'

type Props = {
  element: T3ContentElement<T3CeTextProps>
}

const stripHtml = (value?: string) => {
  if (!value) { return '' }
  return value.replace(/<[^>]+>/g, '')
}

const CeText: React.FC<Props> = ({ element }) => {
  const text = stripHtml(element.content.bodytext)

  return (
    <View style={styles.container}>
      {element.content.header && (
        <Text style={styles.header}>{element.content.header}</Text>
      )}
      <Text style={styles.body}>{text}</Text>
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
  body: {
    fontSize: 16,
    lineHeight: 22,
    color: '#27272a'
  }
})

export default CeText

