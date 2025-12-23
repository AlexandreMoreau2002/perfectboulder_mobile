# Commandes du Projet (Mobile)

Ce fichier recense les commandes utiles pour le développement de l'app mobile.

## Développement

- **`npm start`** : Démarre le serveur de développement Expo
  - *Équivalent* : `expo start`

- **`npm run ios`** : Lance l'app sur le simulateur iOS
  - *Équivalent* : `expo start --ios`

- **`npm run android`** : Lance l'app sur l'émulateur Android
  - *Équivalent* : `expo start --android`

- **`npm run web`** : Lance l'app dans le navigateur
  - *Équivalent* : `expo start --web`

## Installation & Dépendances

- **`npm install`** : Installe toutes les dépendances

- **`npm install <package>`** : Ajoute un package

- **`npx expo install <package>`** : Ajoute un package compatible Expo
  - Préférer cette commande pour les packages Expo

- **`npm outdated`** : Liste les packages obsolètes

- **`npm update`** : Met à jour les dépendances

## Code Quality

- **`npx tsc --noEmit`** : Vérification TypeScript (pas de build)

- **`npx eslint .`** : Lint le code (quand configuré)

- **`npx eslint . --fix`** : Auto-fix des erreurs de lint

- **`npx prettier --write .`** : Formater le code (quand configuré)

## Tests

- **`npm test`** : Lance les tests (quand configuré avec Jest)

- **`npm test -- --watch`** : Tests en mode watch

- **`npm test -- --coverage`** : Tests avec coverage

## Expo Commandes

- **`npx expo-doctor`** : Vérifie la santé du projet
  - Détecte les problèmes de configuration

- **`npx expo start --clear`** : Démarre avec cache vidé
  - Utile en cas de problèmes de bundling

- **`npx expo install --fix`** : Met à jour le SDK Expo

- **`npx expo prebuild`** : Génère le code natif (workflow bare)

- **`npx expo-env-info`** : Affiche les infos d'environnement

## Build & Déploiement (EAS)

*Nécessite `eas-cli` : `npm install -g eas-cli`*

- **`eas login`** : Se connecter à Expo

- **`eas build:configure`** : Configurer EAS Build

- **`eas build --profile development --platform ios`** : Build iOS dev

- **`eas build --profile production --platform android`** : Build Android prod

- **`eas build --platform all`** : Build toutes les plateformes

- **`eas submit --platform ios`** : Soumettre à l'App Store

- **`eas submit --platform android`** : Soumettre au Play Store

## Updates OTA

- **`eas update --branch production --message "Description"`** : Publier une mise à jour OTA

## Nettoyage

- **`rm -rf node_modules && npm install`** : Réinstalle les dépendances

- **`rm -rf node_modules .expo && npm install`** : Nettoyage complet

- **`npx expo start --clear`** : Vide le cache Metro

## Debugging

- **`npx react-native log-ios`** : Logs iOS

- **`npx react-native log-android`** : Logs Android

- **`npx react-devtools`** : Ouvre React DevTools

## Assets

- **`npx expo-optimize`** : Optimise les assets (images)
  - Nécessite `expo-optimize` installé

## Devices

- **Liste des devices Expo Go** :
  ```bash
  # Visible dans le terminal après `npm start`
  ```

- **Development Build** :
  ```bash
  npx expo start --dev-client
  ```

## Notes

- Préférer `npx expo install` à `npm install` pour les packages Expo
- Utiliser `--clear` en cas de problèmes de cache
- Pour les builds natifs, utiliser EAS Build (pas `expo build`)
