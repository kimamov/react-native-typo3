import React from 'react'
import { Text, View, StyleSheet } from 'react-native'
import { Link } from 'expo-router'
import { T3Navigation } from '../types/typo3'

type Props = {
  navigation?: T3Navigation[]
}

const NavigationMenu: React.FC<Props> = ({ navigation }) => {
  if (!navigation || !navigation.length) {
    return null
  }

  const renderNode = (node: T3Navigation, depth = 0) => {
    const isActive = node.current === 1 || node.active === 1
    return (
      <View key={node.link} style={[styles.item, { paddingLeft: 12 + depth * 10 }]}>
        <Link
          href={node.link || '/'}
          style={[styles.link, isActive && styles.active]}
        >
          {node.title}
        </Link>
        {node.children?.length ? node.children.map(child => renderNode(child, depth + 1)) : null}
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Navigation</Text>
      {navigation.map(item => renderNode(item))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e4e4e7'
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8
  },
  item: {
    marginBottom: 6
  },
  link: {
    color: '#2563eb',
    fontSize: 15
  },
  active: {
    fontWeight: '700'
  }
})

export default NavigationMenu

