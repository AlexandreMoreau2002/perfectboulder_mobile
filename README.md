# perfectBoulder Mobile

Application mobile React Native avec Expo pour la plateforme perfectBoulder.

## Stack Technique

- **Framework**: React Native 0.81.5 (New Architecture enabled)
- **Platform**: Expo SDK ~54
- **Language**: TypeScript (strict mode)
- **Navigation**: TBD (React Navigation recommandé)
- **State**: TBD (Context API, Zustand, ou Redux)

## Getting Started

### Prérequis

- Node.js 18+
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`
- iOS: Xcode (Mac uniquement)
- Android: Android Studio + Android SDK

### Installation

```bash
npm install
```

### Développement

```bash
# Démarrer le serveur de dev
npm start

# Lancer sur iOS
npm run ios

# Lancer sur Android
npm run android

# Lancer sur web
npm run web
```

### Structure du Projet (À établir)

```
mobile/
├── src/
│   ├── components/       # Composants UI réutilisables
│   ├── screens/          # Écrans (pages)
│   ├── navigation/       # Configuration navigation
│   ├── services/         # Logique métier
│   ├── repositories/     # Couche d'accès aux données (API)
│   ├── hooks/            # Custom hooks React
│   ├── contexts/         # Contexts React (état global)
│   ├── utils/            # Fonctions utilitaires
│   ├── constants/        # Constantes (couleurs, tailles, URLs)
│   ├── types/            # Définitions TypeScript
│   └── assets/           # Assets locaux
├── App.tsx               # Composant racine
├── app.json              # Configuration Expo
└── package.json          # Dépendances
```

## Configuration

Variables d'environnement (voir `.env.example`):

| Variable                | Description                      | Défaut              |
|-------------------------|----------------------------------|---------------------|
| `EXPO_PUBLIC_API_URL`   | URL de l'API backend             | `http://localhost:8000` |
| `EXPO_PUBLIC_ENV`       | Environnement (dev/prod)         | `development`       |

**Important**: Ne jamais committer le fichier `.env`.

## Principes d'Architecture

### 1. Client HTTP Centralisé

**Règle**: TOUS les appels réseau passent par un client HTTP unique.

```typescript
// ✅ BON
import { apiClient } from '@/services/api-client';
const climbs = await apiClient.get('/climbs');

// ❌ MAUVAIS
const climbs = await fetch('https://api.example.com/climbs');
```

### 2. Pattern Repository

**Règle**: Accès aux données via couche repository.

```typescript
// repositories/climb-repository.ts
export const climbRepository = {
  getAll: () => apiClient.get('/climbs'),
  getById: (id: string) => apiClient.get(`/climbs/${id}`),
  create: (data) => apiClient.post('/climbs', data),
};
```

### 3. Import "Escalier"

**Règle**: Imports triés par longueur.

```typescript
import React from 'react';
import { View, Text } from 'react-native';

import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/Button';
```

## Commandes Utiles

### Développement

```bash
expo start                  # Démarrer le serveur
expo start --clear          # Démarrer avec cache vidé
npx expo-doctor             # Vérifier la santé du projet
```

### Build & Déploiement

```bash
# Configurer EAS Build
eas build:configure

# Build de développement
eas build --profile development --platform ios

# Build de production
eas build --profile production --platform all
```

### Tests

```bash
npm test                    # Lancer les tests
npm test -- --watch         # Mode watch
npm test -- --coverage      # Avec coverage
```

### Nettoyage

```bash
# Vider le cache Metro
npx expo start --clear

# Réinstaller les dépendances
rm -rf node_modules && npm install
```

## Conventions de Code

### Styling

- Utiliser les constantes de thème (pas de valeurs magiques)
- Préférer `StyleSheet.create()` pour les performances

### Composants

- Un composant = un fichier
- Typage strict (pas de `any`)
- Props interfaces explicites
- Utiliser `React.memo` pour optimisations si nécessaire

### Gestion d'Erreur

```typescript
try {
  await climbRepository.create(data);
  showSuccess('Climb créé !');
} catch (error) {
  showError(normalizeError(error));
}
```

## Ressources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)

## Aide

Pour des exemples d'utilisation de Codex sur ce projet, voir `.codex/EXAMPLES.md`.
