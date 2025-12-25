import React from 'react'
import { Stack } from 'expo-router'
import { Typo3Provider } from '../src/context/Typo3Provider'

export default function RootLayout () {
  return (
    <Typo3Provider>
      <Stack screenOptions={{ headerShown: false }} />
    </Typo3Provider>
  )
}

