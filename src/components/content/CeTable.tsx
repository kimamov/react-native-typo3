import React from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import { T3ContentElement, T3CeTableProps } from '../../types/typo3'

type Props = {
  element: T3ContentElement<T3CeTableProps>
}

const CeTable: React.FC<Props> = ({ element }) => {
  const rows = element.content.bodytext || []

  return (
    <ScrollView horizontal style={styles.container}>
      <View>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={[styles.row, rowIndex === 0 && styles.headerRow]}>
            {row.map((cell, cellIndex) => (
              <View key={cellIndex} style={styles.cell}>
                <Text style={rowIndex === 0 ? styles.headerText : styles.text}>{cell}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e4e4e7'
  },
  headerRow: {
    backgroundColor: '#f4f4f5'
  },
  cell: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 80
  },
  headerText: {
    fontWeight: '700'
  },
  text: {
    color: '#27272a'
  }
})

export default CeTable

