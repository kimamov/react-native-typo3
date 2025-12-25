import React from 'react'
import { Linking, Pressable, Text, View, StyleSheet } from 'react-native'
import { T3ContentElement, T3CeUploadsProps, T3File } from '../../types/typo3'

type Props = {
  element: T3ContentElement<T3CeUploadsProps>
}

const CeUploads: React.FC<Props> = ({ element }) => {
  const files = element.content.files || []

  const openFile = async (file: T3File) => {
    if (!file.url) { return }
    await Linking.openURL(file.url)
  }

  return (
    <View style={styles.container}>
      {element.content.header && <Text style={styles.header}>{element.content.header}</Text>}
      {files.map((file) => (
        <Pressable key={file.uid} onPress={() => openFile(file)} style={styles.item}>
          <Text style={styles.name}>{file.name}</Text>
          {file.description ? <Text style={styles.desc}>{file.description}</Text> : null}
        </Pressable>
      ))}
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
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e4e4e7'
  },
  name: {
    color: '#2563eb',
    fontWeight: '600'
  },
  desc: {
    color: '#52525b',
    marginTop: 2
  }
})

export default CeUploads

