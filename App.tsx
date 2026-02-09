import I18n from '@/utils/i18n'
import { useEffect, useState } from 'react'
import { SplashScreen } from '@/components/SplashScreen'
import { DEBUG, debugLog, withDebug } from '@/utils/debug'
import { StatusBar, StyleSheet, Text, View } from 'react-native'

let SafeAreaView: any = View
let SafeAreaProvider: any = ({ children }: any) => <>{children}</>

try {
  const SafeAreaModule = require('react-native-safe-area-context')
  SafeAreaView = SafeAreaModule.SafeAreaView
  SafeAreaProvider = SafeAreaModule.SafeAreaProvider
} catch (e) {
  SafeAreaView = View
}

function AppContent() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    withDebug.if(() => {
      debugLog.render('App')
      console.log('DEBUG MODE ENABLED:', DEBUG.ENABLED)
    })
  }, [])

  if (showSplash) {
    return (
      <SplashScreen onFinish={() => setShowSplash(false)} duration={2500} />
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{I18n.t('screens.home.welcome')}</Text>
        <Text style={styles.subtitle}>
          {I18n.t('screens.home.title')} - Locale: {I18n.locale}
        </Text>
        {DEBUG.ENABLED && <Text style={styles.debugTag}>🐛 DEBUG MODE</Text>}
      </View>
      <StatusBar barStyle="dark-content" />
    </SafeAreaView>
  )
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
    textAlign: 'center',
  },
  debugTag: {
    fontSize: 12,
    color: '#dd0000',
    fontWeight: '600',
    marginTop: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderColor: '#dd0000',
    borderWidth: 1,
  },
})
