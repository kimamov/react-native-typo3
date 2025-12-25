import React from 'react'
import { Text, View, StyleSheet } from 'react-native'
import { T3ContentElement, T3CeHeaderProps } from '../../types/typo3'

type Props = {
  element: T3ContentElement<T3CeHeaderProps>
}

const CeHeader: React.FC<Props> = ({ element }) => {
  const { header, subheader } = element.content
  return (
    <View style={styles.container}>
      {header ? <Text style={styles.header}>{header}</Text> : null}
      {subheader ? <Text style={styles.subheader}>{subheader}</Text> : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 10
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4
  },
  subheader: {
    fontSize: 16,
    color: '#52525b'
  }
})

export default CeHeader

