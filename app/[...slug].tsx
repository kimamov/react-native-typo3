import React, { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, RefreshControl, ScrollView, Text, View, StyleSheet } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useTypo3 } from '../src/hooks/useTypo3'
import NavigationMenu from '../src/components/NavigationMenu'
import Renderer from '../src/components/Renderer'
import { defaultRegistry } from '../src/components/registry/defaultRegistry'
import { T3ContentElement } from '../src/types/typo3'

type Registry = Record<string, React.ComponentType<{ element: T3ContentElement }>>

type Props = {
  registry?: Registry
}

export default function SlugScreen ({ registry }: Props) {
  const router = useRouter()
  const { slug } = useLocalSearchParams<{ slug?: string | string[] }>()
  const { page, initialData, fetchPage, fetchInitialData, loading, pageLoading, error } = useTypo3()
  const [refreshing, setRefreshing] = useState(false)

  const path = useMemo(() => {
    if (!slug) { return '/' }
    if (Array.isArray(slug)) { return `/${slug.join('/')}` }
    return slug.startsWith('/') ? slug : `/${slug}`
  }, [slug])

  useEffect(() => {
    fetchInitialData().catch(() => { /* handled in state */ })
  }, [fetchInitialData])

  useEffect(() => {
    fetchPage(path)
      .then((data) => {
        if (data?.redirectUrl) {
          router.replace(data.redirectUrl)
        }
      })
      .catch(() => { /* handled in state */ })
  }, [fetchPage, path, router])

  const onRefresh = async () => {
    setRefreshing(true)
    try {
      await fetchPage(path)
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing || pageLoading} onRefresh={onRefresh} />
      }
    >
      <NavigationMenu navigation={initialData?.navigation} />
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator />
        </View>
      )}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {page ? (
        <Renderer content={page.content} registry={registry || defaultRegistry} />
      ) : !loading ? (
        <Text style={styles.empty}>Page not found</Text>
      ) : null}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  loader: {
    paddingVertical: 20
  },
  error: {
    color: '#ef4444',
    paddingHorizontal: 16,
    marginVertical: 8
  },
  empty: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#52525b'
  }
})

