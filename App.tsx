import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import I18n from './utils/i18n';
import { DEBUG, debugLog, withDebug } from './utils/debug';

export default function App() {
  // Debug: Log que l'app s'est lancée
  withDebug.if(() => {
    debugLog.render('App');
    console.log('DEBUG MODE ENABLED:', DEBUG.ENABLED);
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{I18n.t('screens.home.welcome')}</Text>
      <Text style={styles.subtitle}>
        {I18n.t('screens.home.title')} - Locale: {I18n.locale}
      </Text>
      {DEBUG.ENABLED && (
        <Text style={styles.debugTag}>🐛 DEBUG MODE</Text>
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  debugTag: {
    fontSize: 12,
    color: '#dd0000',
    fontWeight: '600',
    marginTop: 12,
  },
});
