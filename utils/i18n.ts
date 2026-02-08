import * as Localization from 'expo-localization';
import { I18n } from 'i18n-js';

import en from '@/locales/en.json';
import fr from '@/locales/fr.json';
import { debugLog } from '@/utils/debug';

// Créer instance I18n
const i18n = new I18n();

// Enregistrer les traductions
i18n.translations = {
  fr,
  en,
};

// Obtenir la locale du device
const deviceLocales = Localization.getLocales();
const deviceLocale = deviceLocales?.[0]?.languageCode || 'fr';

// Par défaut, utiliser français si locale non reconnue
i18n.locale = ['fr', 'en'].includes(deviceLocale) ? deviceLocale : 'fr';

// Option pour langues par défaut (en cas de clé manquante)
i18n.defaultLocale = 'fr';

// Debug log
debugLog.api('i18n', `Initialized with locale: ${i18n.locale}`);

export default i18n;
