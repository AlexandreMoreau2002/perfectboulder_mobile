# Règles Frontend - Perfect Boulder Mobile

**Version**: 2026-02-07

## Objectif

Spécifier les conventions, standards et bonnes pratiques pour le développement React Native du projet Perfect Boulder Mobile.

---

## Stack Technique

- **Framework** : React Native 0.81.5
- **SDK Expo** : ~54
- **Langage** : TypeScript (mode strict)
- **Gestion d'état** : React Context API + Hooks
- **HTTP Client** : Axios (centralisé)
- **Internationalisation** : i18n-js
- **Linter** : ESLint
- **Formatter** : Prettier
- **Type Checking** : TypeScript strict mode

---

## Conventions de Nommage

### Fichiers et Dossiers

```
src/
├── screens/                    # Composants écran (PascalCase)
│   ├── FeedScreen.tsx
│   ├── ProfileScreen.tsx
│   └── SessionCreateScreen.tsx
├── components/                 # Composants réutilisables (PascalCase)
│   ├── Button.tsx
│   ├── Card.tsx
│   └── LoadingSpinner.tsx
├── navigation/                 # Config navigation (PascalCase)
│   ├── RootNavigator.tsx
│   └── types.ts
├── services/                   # Logique métier (camelCase)
│   ├── sessionService.ts
│   ├── userService.ts
│   └── authService.ts
├── repositories/               # Accès données (camelCase)
│   ├── boulderRepository.ts
│   ├── postRepository.ts
│   └── userRepository.ts
├── contexts/                   # React Context (PascalCase files, camelCase exported)
│   ├── AuthContext.tsx         → useAuth hook
│   ├── ThemeContext.tsx        → useTheme hook
│   └── LoadingContext.tsx      → useLoading hook
├── hooks/                      # Custom hooks (camelCase, préfixe "use")
│   ├── useBoulders.ts
│   ├── useAuth.ts
│   ├── useForm.ts
│   └── usePagination.ts
├── constants/                  # Config statique (camelCase)
│   ├── colors.ts
│   ├── spacing.ts
│   ├── typography.ts
│   └── dimensions.ts
├── types/                      # Types TypeScript (PascalCase)
│   ├── models.ts               → types métier (User, Post, Session, etc.)
│   ├── api.ts                  → types API/DTO
│   ├── navigation.ts           → types navigation
│   └── index.ts                → export principal
├── utils/                      # Utilitaires (camelCase)
│   ├── formatters.ts           → format dates, nombres, etc.
│   ├── validators.ts           → validation input
│   ├── storage.ts              → AsyncStorage wrapper
│   └── api-client.ts           → axios instance centralisée
├── locales/                    # Fichiers i18n (kebab-case)
│   ├── fr.json
│   ├── en.json
│   └── es.json
├── assets/                     # Images, fonts, icons
│   ├── images/
│   ├── icons/
│   └── fonts/
└── app.tsx                     # Point d'entrée principal
```

### Nommage Spécifique

- **Composants** : `PascalCase` (ex. `Button`, `SessionCard`, `FeedScreen`)
- **Fonctions/Variables** : `camelCase` (ex. `handlePress`, `userId`, `fetchPosts`)
- **Constantes** : `UPPER_SNAKE_CASE` (ex. `MAX_FILE_SIZE`, `API_BASE_URL`)
- **Types** : `PascalCase` (ex. `User`, `PostDTO`, `NavigationParams`)
- **Énums** : `PascalCase` (ex. `PostVisibility`, `AscentStatus`)
- **Fichiers composant** : `PascalCase.tsx` (ex. `Button.tsx`, `ProfileScreen.tsx`)
- **Fichiers logique** : `camelCase.ts` (ex. `userService.ts`, `validators.ts`)
- **Fichiers types** : `camelCase.ts` (ex. `models.ts`, `api.ts`)

---

## TypeScript et Types

### Configuration Stricte

Le projet utilise TypeScript en **strict mode**. Dans `tsconfig.json` :

```json
{
  "compilerOptions": {
    "strict": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitAny": true,
    "noImplicitThis": true,
    "alwaysStrict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true
  }
}
```

### Règles Types

1. **Pas de `any`** : utiliser `unknown` si vraiment nécessaire, puis narrowing
   ```typescript
   // ❌ Mauvais
   const value: any = getData();

   // ✅ Bon
   const value: unknown = getData();
   if (typeof value === 'string') {
     console.log(value.toUpperCase());
   }
   ```

2. **Typer les props explicitement**
   ```typescript
   // ✅ Bonne pratique
   interface ButtonProps {
     label: string;
     onPress: () => void;
     disabled?: boolean;
     variant?: 'primary' | 'secondary';
   }

   export const Button: React.FC<ButtonProps> = ({
     label,
     onPress,
     disabled = false,
     variant = 'primary'
   }) => (
     <TouchableOpacity onPress={onPress} disabled={disabled}>
       <Text>{label}</Text>
     </TouchableOpacity>
   );
   ```

3. **Typer les états et hooks**
   ```typescript
   // ✅ Bonne pratique
   const [posts, setPosts] = useState<Post[]>([]);
   const [loading, setLoading] = useState<boolean>(false);
   const [error, setError] = useState<Error | null>(null);
   ```

4. **Types DTO pour l'API**
   ```typescript
   // types/api.ts
   export interface PostDTO {
     id: string;
     authorId: string;
     content: string;
     visibility: 'public' | 'followers' | 'private';
     createdAt: string;
   }

   export interface CreatePostRequest {
     content: string;
     visibility: PostVisibility;
     mediaIds?: string[];
   }
   ```

5. **Types métier (domaine)**
   ```typescript
   // types/models.ts
   export interface User {
     id: string;
     name: string;
     email: string;
     avatar?: string;
     bio?: string;
   }

   export interface Post {
     id: string;
     author: User;
     content: string;
     visibility: PostVisibility;
     createdAt: Date;
   }

   export enum PostVisibility {
     Public = 'public',
     Followers = 'followers',
     Private = 'private',
   }
   ```

---

## Internationalisation (i18n)

### Structure des Fichiers

```
src/locales/
├── fr.json          # Français (langue principale)
├── en.json          # Anglais
└── es.json          # Espagnol (optionnel)
```

### Format des Fichiers i18n

```json
{
  "common": {
    "yes": "Oui",
    "no": "Non",
    "cancel": "Annuler",
    "save": "Enregistrer",
    "delete": "Supprimer"
  },
  "screens": {
    "feed": {
      "title": "Feed",
      "empty": "Aucun post à afficher",
      "loadMore": "Charger plus"
    },
    "profile": {
      "title": "Profil",
      "edit": "Modifier le profil",
      "followers": "Abonnés",
      "following": "Abonnements"
    },
    "session": {
      "title": "Session",
      "addSesion": "Ajouter une session",
      "date": "Date",
      "feeling": "Ressenti",
      "notes": "Notes"
    }
  },
  "errors": {
    "network": "Erreur de connexion réseau",
    "serverError": "Erreur serveur",
    "notFound": "Non trouvé",
    "unauthorized": "Non autorisé",
    "validation": {
      "required": "Ce champ est obligatoire",
      "email": "Email invalide",
      "minLength": "Minimum {{count}} caractères"
    }
  },
  "buttons": {
    "login": "Se connecter",
    "logout": "Se déconnecter",
    "signup": "S'inscrire",
    "createPost": "Créer un post"
  }
}
```

### Configuration i18n

```typescript
// utils/i18n.ts
import I18n from 'i18n-js';
import * as Localization from 'expo-localization';
import fr from '../locales/fr.json';
import en from '../locales/en.json';

I18n.translations = { fr, en };
I18n.locale = Localization.locale.split('-')[0]; // fr, en, etc.
I18n.fallbacks = { 'en-US': 'en', 'fr-FR': 'fr' };

export default I18n;
```

### Utilisation dans les Composants

```typescript
import I18n from '@/utils/i18n';

export const FeedScreen: React.FC = () => {
  return (
    <View>
      <Text>{I18n.t('screens.feed.title')}</Text>
      <Text>{I18n.t('screens.feed.empty')}</Text>
      <Button title={I18n.t('common.cancel')} />
    </View>
  );
};
```

### Interpolation

```json
{
  "errors": {
    "validation": {
      "minLength": "Minimum {{count}} caractères requis"
    }
  }
}
```

```typescript
I18n.t('errors.validation.minLength', { count: 8 })
// → "Minimum 8 caractères requis"
```

### Règles i18n

1. **Clés en format camelCase hiérarchique** : `screens.feed.title`
2. **Toujours utiliser les clés** : jamais hardcoder du texte en UI (sauf logs)
3. **Organiser par domaine** : `screens.X`, `buttons.X`, `errors.X`, `common.X`
4. **Pas de contenu dynamique dans les clés** : utiliser interpolation `{{variable}}`
5. **Cohérence d'une langue à l'autre** : même structure dans tous les fichiers locale

---

## Linting et Formatting

### ESLint Configuration

```json
{
  "extends": [
    "eslint:recommended",
    "plugin:react-native/all",
    "plugin:@typescript-eslint/recommended",
    "prettier"
  ],
  "rules": {
    "no-console": ["warn", { "allow": ["warn", "error"] }],
    "no-unused-vars": "off",
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/explicit-function-return-types": "error",
    "@typescript-eslint/no-explicit-any": "error",
    "react-native/no-raw-text": "warn"
  }
}
```

### Prettier Configuration

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "useTabs": false,
  "tabWidth": 2
}
```

### Commandes

```bash
# Linting
npx eslint src --ext .ts,.tsx

# Linting + fix auto
npx eslint src --ext .ts,.tsx --fix

# Formatting
npx prettier --write src

# Type checking
npx tsc --noEmit
```

### Règles d'Importation

```typescript
// ✅ Bonne pratique : ordre d'imports
import React from 'react';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { useAuth } from '@/hooks/useAuth';
import { sessionService } from '@/services/sessionService';
import { colors } from '@/constants/colors';
import I18n from '@/utils/i18n';
import { User } from '@/types/models';

// Import ordre :
// 1. React + React Native
// 2. External libs (expo, react-navigation, etc.)
// 3. Composants locaux (@/components)
// 4. Hooks locaux (@/hooks)
// 5. Services/Utils (@/services, @/utils)
// 6. Constants (@/constants)
// 7. Types (@/types)
```

---

## Composants React Native

### Structure de Base

```typescript
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';

interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  disabled = false,
  variant = 'primary',
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === 'primary' ? styles.primary : styles.secondary,
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.label,
          variant === 'primary' ? styles.labelPrimary : styles.labelSecondary,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.medium,
    paddingHorizontal: spacing.large,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  labelPrimary: {
    color: colors.white,
  },
  labelSecondary: {
    color: colors.text,
  },
});
```

### Bonnes Pratiques

1. **Props typées** : toujours avec interface explicite
2. **Styles inline avec `StyleSheet`** : jamais de `flex: 1` en dur, utiliser constantes
3. **`React.FC`** : utiliser le type pour les composants fonctionnels
4. **Pas de state complexe** : déléguer à `useReducer` ou custom hooks
5. **Props optionnelles** : utiliser `?:` et fournir des valeurs par défaut

---

## Gestion d'État

### Context API + Hooks

```typescript
// contexts/AuthContext.tsx
import React, { createContext, useState, useCallback } from 'react';
import { User } from '@/types/models';
import { authService } from '@/services/authService';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const login = useCallback(
    async (email: string, password: string): Promise<void> => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await authService.login(email, password);
        setUser(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      await authService.logout();
      setUser(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(
    async (
      email: string,
      password: string,
      name: string
    ): Promise<void> => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await authService.signup(email, password, name);
        setUser(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return (
    <AuthContext.Provider value={{ user, isLoading, error, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook d'utilisation
export const useAuth = (): AuthContextType => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### Utilisation

```typescript
const { user, isLoading, login } = useAuth();
```

---

## HTTP Client et Repositories

### Client HTTP Centralisé

```typescript
// utils/api-client.ts
import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from 'axios';
import { useLoading } from '@/hooks/useLoading';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Intercepteur pour ajouter le token
    this.instance.interceptors.request.use((config) => {
      const token = asyncStorage.getAuthToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Intercepteur pour erreurs
    this.instance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expiré → logout
          asyncStorage.clearAuthToken();
        }
        return Promise.reject(error);
      }
    );
  }

  get<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.get<T>(url, config);
  }

  post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.instance.post<T>(url, data, config);
  }

  put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.instance.put<T>(url, data, config);
  }

  delete<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.delete<T>(url, config);
  }
}

export const apiClient = new ApiClient();
```

### Repository Pattern

```typescript
// repositories/postRepository.ts
import { apiClient } from '@/utils/api-client';
import { PostDTO, CreatePostRequest } from '@/types/api';
import { Post } from '@/types/models';

class PostRepository {
  async getPosts(
    limit: number = 20,
    offset: number = 0
  ): Promise<{ posts: PostDTO[]; total: number }> {
    try {
      const response = await apiClient.get<{
        posts: PostDTO[];
        total: number;
      }>('/posts', { params: { limit, offset } });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async createPost(data: CreatePostRequest): Promise<PostDTO> {
    try {
      const response = await apiClient.post<PostDTO>('/posts', data);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  private handleError(error: unknown): Error {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.message || error.message || 'Unknown error';
      return new Error(message);
    }
    return error instanceof Error ? error : new Error('Unknown error');
  }
}

export const postRepository = new PostRepository();
```

---

## Services (Business Logic)

### Architecture des Services

Les services sont le **point d'entrée unique** pour toute logique métier. Ils :
1. Valident les données métier
2. Orchestrent les appels repositories
3. Transforment DTO API → modèles métier
4. Gèrent les erreurs métier
5. Centralisent la logique réutilisable

```typescript
// services/sessionService.ts
import { sessionRepository } from '@/repositories/sessionRepository';
import { SessionDTO } from '@/types/api';
import { Session, SessionInput } from '@/types/models';

class SessionService {
  /**
   * Crée une session avec validation métier
   * @param input Données de la session
   * @returns Session créée
   * @throws Error si données invalides
   */
  async createSession(input: SessionInput): Promise<Session> {
    // 1. Validation métier
    this.validateSessionInput(input);

    // 2. Transformation DTO
    const payload = this.mapInputToDTO(input);

    // 3. Appel repository (data fetching)
    const dto = await sessionRepository.create(payload);

    // 4. Transformation DTO → modèle métier
    return this.mapDTOToModel(dto);
  }

  async getSessionById(id: string): Promise<Session> {
    if (!id || id.trim() === '') {
      throw new Error('Session ID required');
    }

    const dto = await sessionRepository.getById(id);
    if (!dto) {
      throw new Error('Session not found');
    }

    return this.mapDTOToModel(dto);
  }

  async getSessionsForUser(userId: string): Promise<Session[]> {
    if (!userId || userId.trim() === '') {
      throw new Error('User ID required');
    }

    const dtos = await sessionRepository.getByUserId(userId);
    return dtos.map((dto) => this.mapDTOToModel(dto));
  }

  // ============ Private Methods ============

  /**
   * Valide les données d'entrée
   */
  private validateSessionInput(input: SessionInput): void {
    if (!input.date) {
      throw new Error('Session date required');
    }
    if (!input.gymId && !input.cragId) {
      throw new Error('Gym or Crag required');
    }
    if (input.feeling !== undefined && (input.feeling < 1 || input.feeling > 5)) {
      throw new Error('Feeling must be between 1 and 5');
    }
  }

  /**
   * Transforme l'input en DTO pour l'API
   */
  private mapInputToDTO(input: SessionInput): Omit<SessionDTO, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      userId: input.userId,
      gymId: input.gymId,
      cragId: input.cragId,
      sessionDate: new Date(input.date).toISOString(),
      feeling: input.feeling ?? null,
      notes: input.notes ?? '',
    };
  }

  /**
   * Transforme le DTO API en modèle métier
   */
  private mapDTOToModel(dto: SessionDTO): Session {
    return {
      id: dto.id,
      userId: dto.userId,
      gym: dto.gymId ? { id: dto.gymId, name: 'Gym' } : undefined,
      crag: dto.cragId ? { id: dto.cragId, name: 'Crag' } : undefined,
      date: new Date(dto.sessionDate),
      feeling: dto.feeling,
      notes: dto.notes,
      createdAt: new Date(dto.createdAt),
    };
  }
}

export const sessionService = new SessionService();
```

### Data Fetching avec DTO

**Flow complet** :

```
UI Input → Service.validate()
       → Service.mapInputToDTO()
       → Repository.create(DTO)
       → API Request
       → API Response (DTO)
       → Service.mapDTOToModel()
       → Return Model
       → Component rerender
```

**Types API (DTO)** :
```typescript
// types/api.ts - Vue API crue
export interface SessionDTO {
  id: string;
  userId: string;
  gymId?: string;
  cragId?: string;
  sessionDate: string;        // ISO 8601
  feeling?: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSessionRequest {
  gymId?: string;
  cragId?: string;
  sessionDate: string;
  feeling?: number;
  notes?: string;
}
```

**Types Métier (Modèles)** :
```typescript
// types/models.ts - Vue applicative
export interface Session {
  id: string;
  userId: string;
  gym?: { id: string; name: string };
  crag?: { id: string; name: string };
  date: Date;                 // Date JS, pas string
  feeling?: number;
  notes: string;
  createdAt: Date;
}

export interface SessionInput {
  userId: string;
  gymId?: string;
  cragId?: string;
  date: Date | string;
  feeling?: number;
  notes?: string;
}
```

### Règles Services

1. ✅ **Validation métier** : vérifier règles avant API
2. ✅ **DTO explicites** : transformer API response → modèles métier
3. ✅ **Orchestration** : coordonner plusieurs repositories
4. ✅ **Erreurs claires** : messages pour UI
5. ✅ **Private methods** : logique complexe en méthodes privées
6. ✅ **JSDoc** : documenter méthodes publiques
7. ❌ **Ne pas** : faire logique UI (formatage display), appels HTTP directs, état métier

### Point d'Entrée Unique

```typescript
// services/index.ts - Exporter tous les services
export { sessionService } from './sessionService';
export { postService } from './postService';
export { userService } from './userService';
export { authService } from './authService';
```

```typescript
// Dans les composants/hooks
import { sessionService, postService } from '@/services';

// Jamais directement depuis repository
// ❌ import { sessionRepository } from '@/repositories';
```

---

## Custom Hooks

```typescript
// hooks/usePosts.ts
import { useState, useEffect, useCallback } from 'react';
import { postRepository } from '@/repositories/postRepository';
import { PostDTO } from '@/types/api';

interface UsePostsResult {
  posts: PostDTO[];
  isLoading: boolean;
  error: Error | null;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
}

export const usePosts = (): UsePostsResult => {
  const [posts, setPosts] = useState<PostDTO[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [offset, setOffset] = useState<number>(0);

  const fetchPosts = useCallback(
    async (newOffset: number = 0): Promise<void> => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await postRepository.getPosts(20, newOffset);
        if (newOffset === 0) {
          setPosts(data.posts);
        } else {
          setPosts((prev) => [...prev, ...data.posts]);
        }
        setOffset(newOffset + 20);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchPosts(0);
  }, [fetchPosts]);

  const loadMore = useCallback(async (): Promise<void> => {
    await fetchPosts(offset);
  }, [offset, fetchPosts]);

  const refresh = useCallback(async (): Promise<void> => {
    await fetchPosts(0);
  }, [fetchPosts]);

  return { posts, isLoading, error, loadMore, refresh };
};
```

---

## Constantes et Thème

### Colors

```typescript
// constants/colors.ts
export const colors = {
  // Brand
  primary: '#007AFF',
  secondary: '#5AC8FA',

  // Neutral
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray300: '#D1D5DB',
  gray500: '#6B7280',
  gray700: '#374151',

  // Semantic
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  // Text
  text: '#1F2937',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
} as const;
```

### Spacing

```typescript
// constants/spacing.ts
export const spacing = {
  xs: 4,
  sm: 8,
  base: 12,
  medium: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
} as const;
```

### Typography

```typescript
// constants/typography.ts
export const typography = {
  heading1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  heading2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
} as const;
```

### Utilisation

```typescript
<Text
  style={[
    typography.heading1,
    { color: colors.primary, marginBottom: spacing.medium },
  ]}
>
  Welcome
</Text>
```

---

## Navigation (React Navigation)

### Type-Safe Navigation

```typescript
// navigation/types.ts
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Feed: undefined;
  Profile: { userId: string };
  SessionCreate: undefined;
  SessionDetail: { sessionId: string };
};

export type FeedScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Feed'
>;
export type ProfileScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Profile'
>;
```

### Navigator Setup

```typescript
// navigation/RootNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { FeedScreen } from '@/screens/FeedScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: true,
          animationEnabled: true,
        }}
      >
        <Stack.Screen
          name="Feed"
          component={FeedScreen}
          options={{ title: 'Feed' }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={({ route }) => ({
            title: `Profile ${route.params.userId}`,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
```

---

## Testing et Coverage

### Stratégie de Test

**Priorité** :
1. 🔴 **Critique** : logique métier, composants critiques (75-90% coverage)
2. 🟡 **Important** : composants réutilisables, hooks (60-75% coverage)
3. 🟢 **Optionnel** : écrans simples, utilitaires basiques (40-60% coverage)

**Coverage Minimal** :
- Global : **70% minimum**
- Services : **85% minimum**
- Components : **70% minimum**
- Hooks : **80% minimum**

### Setup Jest

```json
{
  "jest": {
    "preset": "react-native",
    "setupFilesAfterEnv": ["<rootDir>/jest.setup.js"],
    "testEnvironment": "node",
    "moduleNameMapper": {
      "^@/(.*)$": "<rootDir>/src/$1"
    },
    "collectCoverageFrom": [
      "src/**/*.{ts,tsx}",
      "!src/**/*.d.ts",
      "!src/types/**",
      "!src/constants/**"
    ],
    "coverageThreshold": {
      "global": {
        "branches": 70,
        "functions": 70,
        "lines": 70,
        "statements": 70
      }
    }
  }
}
```

```javascript
// jest.setup.js
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
}));
```

### Conventions de Test (AAA Pattern)

```typescript
// __tests__/services/sessionService.test.ts
import { sessionService } from '@/services/sessionService';
import { sessionRepository } from '@/repositories/sessionRepository';
import { SessionDTO } from '@/types/api';

jest.mock('@/repositories/sessionRepository');

describe('SessionService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createSession', () => {
    // ============ ARRANGE ============
    it('should create session with valid input', async () => {
      // Données test
      const input = {
        userId: 'user-123',
        gymId: 'gym-456',
        date: new Date('2026-02-07'),
        feeling: 4,
        notes: 'Great session!',
      };

      const mockDTO: SessionDTO = {
        id: 'session-789',
        ...input,
        sessionDate: '2026-02-07T00:00:00Z',
        createdAt: '2026-02-07T10:00:00Z',
        updatedAt: '2026-02-07T10:00:00Z',
      };

      (sessionRepository.create as jest.Mock).mockResolvedValue(mockDTO);

      // ============ ACT ============
      const result = await sessionService.createSession(input);

      // ============ ASSERT ============
      expect(sessionRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          sessionDate: '2026-02-07T00:00:00Z',
          feeling: 4,
        })
      );
      expect(result.id).toBe('session-789');
      expect(result.feeling).toBe(4);
      expect(result.date).toBeInstanceOf(Date);
    });

    it('should throw error if gym and crag are missing', async () => {
      const input = {
        userId: 'user-123',
        date: new Date(),
      };

      await expect(sessionService.createSession(input)).rejects.toThrow(
        'Gym or Crag required'
      );
      expect(sessionRepository.create).not.toHaveBeenCalled();
    });

    it('should throw error if feeling is out of range', async () => {
      const input = {
        userId: 'user-123',
        gymId: 'gym-456',
        date: new Date(),
        feeling: 10, // Invalid
      };

      await expect(sessionService.createSession(input)).rejects.toThrow(
        'Feeling must be between 1 and 5'
      );
    });
  });
});
```

### Tests Composants

```typescript
// __tests__/components/Button.test.tsx
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '@/components/Button';

describe('Button Component', () => {
  // ARRANGE + ACT + ASSERT
  it('should render with label', () => {
    const { getByText } = render(
      <Button label="Click me" onPress={() => {}} />
    );
    expect(getByText('Click me')).toBeTruthy();
  });

  it('should call onPress when pressed', () => {
    const mockOnPress = jest.fn();
    const { getByRole } = render(
      <Button label="Click me" onPress={mockOnPress} />
    );

    fireEvent.press(getByRole('button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should be disabled and not call onPress', () => {
    const mockOnPress = jest.fn();
    const { getByRole } = render(
      <Button label="Click me" onPress={mockOnPress} disabled={true} />
    );

    fireEvent.press(getByRole('button'));
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('should render correct variant styling', () => {
    const { getByTestId } = render(
      <Button
        label="Click"
        onPress={() => {}}
        variant="secondary"
        testID="btn"
      />
    );

    const button = getByTestId('btn');
    expect(button.props.style).toContainEqual(
      expect.objectContaining({ backgroundColor: expect.any(String) })
    );
  });
});
```

### Tests Hooks

```typescript
// __tests__/hooks/usePosts.test.ts
import { renderHook, act, waitFor } from '@testing-library/react-native';
import { usePosts } from '@/hooks/usePosts';
import { postRepository } from '@/repositories/postRepository';

jest.mock('@/repositories/postRepository');

describe('usePosts Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch posts on mount', async () => {
    const mockPosts = [
      { id: '1', content: 'Post 1' },
      { id: '2', content: 'Post 2' },
    ];

    (postRepository.getPosts as jest.Mock).mockResolvedValue({
      posts: mockPosts,
      total: 2,
    });

    const { result } = renderHook(() => usePosts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.posts).toHaveLength(2);
    expect(postRepository.getPosts).toHaveBeenCalledWith(20, 0);
  });

  it('should handle error on fetch failure', async () => {
    const mockError = new Error('Network error');
    (postRepository.getPosts as jest.Mock).mockRejectedValue(mockError);

    const { result } = renderHook(() => usePosts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toEqual(mockError);
    expect(result.current.posts).toHaveLength(0);
  });

  it('should append posts on loadMore', async () => {
    const initialPosts = [{ id: '1', content: 'Post 1' }];
    const morePosts = [{ id: '2', content: 'Post 2' }];

    (postRepository.getPosts as jest.Mock)
      .mockResolvedValueOnce({ posts: initialPosts, total: 2 })
      .mockResolvedValueOnce({ posts: morePosts, total: 2 });

    const { result } = renderHook(() => usePosts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.posts).toHaveLength(1);

    await act(async () => {
      await result.current.loadMore();
    });

    await waitFor(() => {
      expect(result.current.posts).toHaveLength(2);
    });
  });
});
```

### Commandes Test

```bash
# Lancer tous les tests
npm test

# Watch mode
npm test -- --watch

# Coverage report
npm test -- --coverage

# Test un fichier spécifique
npm test -- sessionService.test.ts

# Voir coverage par fichier
npm test -- --coverage --collectCoverageFrom='src/**/*.ts'
```

### Bonnes Pratiques

- ✅ **AAA Pattern** : Arrange, Act, Assert
- ✅ **Mock dependencies** : repositories, API, storage
- ✅ **Clear test names** : `should ... when ...`
- ✅ **One assertion per test** : ou assertions liées
- ✅ **beforeEach/afterEach** : cleanup props/mocks
- ✅ **waitFor** : async operations avec timeouts
- ✅ **testID** : pour sélectionner éléments
- ❌ **Ne pas** : tests flaky (avec delays), snapshots fragiles, logique métier cachée

---

## Animations et Transitions

### Animations Basiques avec Animated API

```typescript
// components/FadeInView.tsx
import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';

interface FadeInViewProps {
  children: React.ReactNode;
  duration?: number;
}

export const FadeInView: React.FC<FadeInViewProps> = ({
  children,
  duration = 500,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration,
      useNativeDriver: true, // Important pour perf
    }).start();
  }, [fadeAnim, duration]);

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      {children}
    </Animated.View>
  );
};
```

### Animations Complexes

```typescript
// components/SlideIn.tsx
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions } from 'react-native';

interface SlideInProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  duration?: number;
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  direction = 'left',
  duration = 400,
}) => {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const { width, height } = Dimensions.get('window');

  const getInitialValue = (): number => {
    switch (direction) {
      case 'left':
        return -width;
      case 'right':
        return width;
      case 'up':
        return -height;
      case 'down':
        return height;
    }
  };

  useEffect(() => {
    slideAnim.setValue(getInitialValue());

    Animated.timing(slideAnim, {
      toValue: 0,
      duration,
      useNativeDriver: true,
    }).start();
  }, [slideAnim, direction, duration]);

  const getStyle = () => {
    if (direction === 'left' || direction === 'right') {
      return { transform: [{ translateX: slideAnim }] };
    }
    return { transform: [{ translateY: slideAnim }] };
  };

  return <Animated.View style={getStyle()}>{children}</Animated.View>;
};
```

### Réanimated (Pour animations complexes)

```typescript
// components/PulseAnimation.tsx
import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { View } from 'react-native';

export const PulseAnimation: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.1, {
        duration: 1000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1, // Infini
      true // Reverse
    );
  }, [scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      {children}
    </Animated.View>
  );
};
```

### Bonnes Pratiques Animations

- ✅ `useNativeDriver: true` pour toutes animations possibles (perf)
- ✅ Utiliser `Animated` pour animations simples
- ✅ Utiliser `Reanimated` pour animations complexes/gestes
- ✅ Garder animations < 300-400ms (sauf loaders/introductions)
- ✅ Tester sur device réel (émulateur peut être trompeur)
- ❌ Ne pas animer `width/height` directement (utiliser transforms)
- ❌ Ne pas créer Animated.Value à chaque render
- ❌ Ne pas mettre en 60fps si 30fps suffit

---

## Styling et CSS-in-JS

### Organisation des Styles

```typescript
// constants/styles.ts - Styles réutilisables
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { colors } from './colors';
import { spacing } from './spacing';

type NamedStyles<T> = { [P in keyof T]: ViewStyle | TextStyle | ImageStyle };

export const globalStyles = StyleSheet.create<NamedStyles<any>>({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: spacing.medium,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  shadowSmall: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});
```

### StyleSheet Avancé

```typescript
// components/Card.tsx
import { StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.medium,
    marginBottom: spacing.base,
    // Shadow
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3, // Android
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.base,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  cardContent: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  cardFooter: {
    marginTop: spacing.medium,
    paddingTop: spacing.base,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export const Card: React.FC<CardProps> = ({ children, ...props }) => (
  <View style={styles.card} {...props}>
    {children}
  </View>
);
```

### Responsive Design

```typescript
// utils/responsive.ts
import { useWindowDimensions } from 'react-native';

export const useResponsive = () => {
  const { width, height } = useWindowDimensions();

  return {
    isSmall: width < 380,
    isMedium: width >= 380 && width < 768,
    isLarge: width >= 768,
    width,
    height,
  };
};
```

```typescript
// components/ResponsiveCard.tsx
import { useResponsive } from '@/utils/responsive';

export const ResponsiveCard: React.FC = () => {
  const { isMedium, isLarge } = useResponsive();

  return (
    <View
      style={{
        padding: isLarge ? 32 : isMedium ? 16 : 8,
        flexDirection: isLarge ? 'row' : 'column',
      }}
    >
      {/* Content */}
    </View>
  );
};
```

### SafeAreaView

```typescript
import { SafeAreaView } from 'react-native-safe-area-context';

export const Screen: React.FC = ({ children }) => (
  <SafeAreaView style={{ flex: 1 }}>
    {children}
  </SafeAreaView>
);
```

---

## Performance et Optimisation

### Memoization

```typescript
// Mémoriser composants coûteux
export const PostCard = React.memo(
  ({ post, onPress }: PostCardProps) => (
    <TouchableOpacity onPress={onPress}>
      {/* Rendu */}
    </TouchableOpacity>
  ),
  (prevProps, nextProps) =>
    prevProps.post.id === nextProps.post.id &&
    prevProps.onPress === nextProps.onPress
);
```

### useMemo et useCallback

```typescript
// Éviter recalculs inutiles
const expensiveValue = useMemo(() => {
  return complexCalculation(data);
}, [data]);

const memoCallback = useCallback(() => {
  handlePress();
}, [handlePress]);
```

### FlatList Optimisation

```typescript
<FlatList
  data={posts}
  renderItem={({ item }) => <PostCard post={item} />}
  keyExtractor={(item) => item.id}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
  initialNumToRender={10}
  onEndReached={loadMore}
  onEndReachedThreshold={0.1}
/>
```

---

## Gestion des Erreurs et Validation

### Error Boundary

```typescript
// components/ErrorBoundary.tsx
import React from 'react';
import { View, Text } from 'react-native';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error): void {
    console.error('Error caught:', error);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Something went wrong</Text>
        </View>
      );
    }

    return this.props.children;
  }
}
```

### Validation Inputs

```typescript
// utils/validators.ts
export const validators = {
  email: (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),

  password: (value: string): boolean => value.length >= 8,

  username: (value: string): boolean =>
    /^[a-zA-Z0-9_-]{3,20}$/.test(value),

  url: (value: string): boolean => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  },
};
```

```typescript
// Utilisation dans services
if (!validators.email(input.email)) {
  throw new Error(I18n.t('errors.validation.email'));
}
```

---

## Debug

Voir `/mobile/.env.md` pour configuration complète.

### Configuration DEBUG via .env

3 flags essentiels dans `.env` :

```env
DEBUG=false           # Global debug toggle
NETWORK_DELAY=0       # Simuler délai réseau (ms)
MOCK_API=false        # Mocker réponses API
```

Lire `/mobile/.env.md` pour détails complets.

### Configuration Centralisée

Le fichier `utils/debug.ts` lit les variables `.env` :

```typescript
// utils/debug.ts
export const DEBUG = {
  ENABLED: __DEV__ || parseEnvBool(process.env.DEBUG),
  NETWORK_DELAY: parseEnvInt(process.env.NETWORK_DELAY, 0),
  MOCK_API: parseEnvBool(process.env.MOCK_API, false),
};
```

### IF DEBUG Pattern

```typescript
import { DEBUG, withDebug } from '@/utils/debug';

// Conditional render
export const Component = () => (
  <View>
    {DEBUG.ENABLED && <Text style={styles.debugTag}>🐛 DEBUG</Text>}
  </View>
);

// Conditional logic
withDebug.if(() => {
  console.log('Debug enabled');
});
```

### Bonnes Pratiques

- ✅ Éditer `.env` (ne pas commiter)
- ✅ Utiliser `withDebug.if()` pour logique debug
- ✅ Utiliser `.env.example` comme template
- ✅ `.env` ignoré par git
- ❌ Ne pas commiter `.env`
- ❌ Ne pas hardcoder DEBUG flags dans le code

---

## Règles de Qualité du Code

### Do's

✅ Utiliser TypeScript strict
✅ Typer tous les props et états
✅ Nommer variables/fonctions explicitement
✅ Un fichier = une responsabilité
✅ Ranger code par domaine (`screens/`, `services/`, etc.)
✅ Utiliser constantes au lieu de magic values
✅ Importer depuis `@/` (path aliases)
✅ Linter + formatter à chaque commit
✅ Tester composants importants
✅ Documenter avec JSDoc les fonctions complexes
✅ Animer avec `useNativeDriver: true`
✅ Valider inputs à la limite système
✅ Logger erreurs pour debugging

### Don'ts

❌ Ne pas utiliser `any`
❌ Ne pas faire state complexe dans composants (utiliser custom hooks)
❌ Ne pas faire appels API directs dans composants (utiliser services)
❌ Ne pas hardcoder textes en UI (utiliser i18n)
❌ Ne pas hardcoder nombres/couleurs (utiliser constantes)
❌ Ne pas mélanger styles inline et StyleSheet
❌ Ne pas créer dépendances circulaires
❌ Ne pas committer code non-formaté
❌ Ne pas laisser console.logs en prod
❌ Ne pas modifier context global sans raison
❌ Ne pas animer `width/height` (utiliser transforms)
❌ Ne pas créer Animated.Value à chaque render
❌ Ne pas oublier cleanup dans useEffect

---

## Checklist Avant Merge

- [ ] TypeScript compile sans erreur (`npx tsc --noEmit`)
- [ ] Pas de warnings ESLint (`npx eslint src`)
- [ ] Code formaté (`npx prettier --write src`)
- [ ] Tests passent (le cas échéant)
- [ ] Types explicites sur props/états
- [ ] Pas de `any`
- [ ] Pas de console.logs (sauf warn/error)
- [ ] i18n utilisé pour tous les textes UI
- [ ] Pas de magic values (couleurs, espacements, etc.)
- [ ] Documentation mise à jour

---

## Références

- **Lexique projet** : `/docs/lexique.md`
- **React Native Docs** : https://reactnative.dev
- **Expo Docs** : https://docs.expo.dev
- **TypeScript Handbook** : https://www.typescriptlang.org/docs
- **React Navigation** : https://reactnavigation.org
