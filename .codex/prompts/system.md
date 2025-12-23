# System Context - perfectBoulder Mobile

## Project Identity

**perfectBoulder Mobile** is a React Native mobile application using Expo for a climbing/bouldering platform.

## Core Architecture

### Technology Stack

- **Framework**: React Native 0.81.5 with New Architecture enabled
- **Platform**: Expo SDK ~54
- **Language**: TypeScript (strict mode)
- **State Management**: TBD (Context API, Redux, Zustand, or MobX)
- **Navigation**: TBD (React Navigation recommended)
- **Styling**: StyleSheet (native) or styled-components/emotion
- **HTTP Client**: TBD (axios or fetch with centralized client)
- **Testing**: TBD (Jest + React Native Testing Library)

### Project Structure (To Be Established)

```
mobile/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # Screen components (pages)
│   ├── navigation/       # Navigation configuration
│   ├── services/         # Business logic services
│   ├── repositories/     # Data access layer (API calls)
│   ├── hooks/            # Custom React hooks
│   ├── contexts/         # React contexts (global state)
│   ├── utils/            # Utility functions
│   ├── constants/        # Constants (colors, sizes, API URLs)
│   ├── types/            # TypeScript type definitions
│   └── assets/           # Local assets (images, fonts)
├── App.tsx               # Root component
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

**Note**: This structure is recommended but not yet implemented. Follow it when organizing new code.

## Core Principles

### 1. Centralized Network Access

**Rule**: ALL network calls MUST go through a centralized HTTP client.

```typescript
// ✅ GOOD - Centralized client
import { apiClient } from '@/services/api-client';

const fetchClimbs = () => apiClient.get('/climbs');
```

```typescript
// ❌ BAD - Direct fetch/axios
const fetchClimbs = () => fetch('https://api.example.com/climbs');
```

**Implementation Pattern**:
- Create `services/api-client.ts` with axios/fetch wrapper
- Add interceptors for auth, loading state, error handling
- Export single instance for entire app

### 2. Repository Pattern

**Rule**: Data access abstracted via repository layer.

```typescript
// repositories/climb-repository.ts
import { apiClient } from '@/services/api-client';

export const climbRepository = {
  getAll: () => apiClient.get('/climbs'),
  getById: (id: string) => apiClient.get(`/climbs/${id}`),
  create: (data: CreateClimbDto) => apiClient.post('/climbs', data),
  update: (id: string, data: UpdateClimbDto) => apiClient.put(`/climbs/${id}`, data),
  delete: (id: string) => apiClient.delete(`/climbs/${id}`),
};
```

**Pattern**: One repository per resource (climbs, users, sessions, etc.)

### 3. Global Loading State

**Rule**: Loading indicators driven automatically by HTTP client.

```typescript
// contexts/loading-context.tsx
export const LoadingContext = createContext({
  isLoading: false,
  setLoading: (loading: boolean) => {},
});

// services/api-client.ts
apiClient.interceptors.request.use((config) => {
  loadingContext.setLoading(true);
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    loadingContext.setLoading(false);
    return response;
  },
  (error) => {
    loadingContext.setLoading(false);
    return Promise.reject(error);
  }
);
```

### 4. Import Ordering (Escalier Style)

**Rule**: Imports sorted by length, grouped by category.

```typescript
// ✅ GOOD
import React from 'react';
import { View, Text } from 'react-native';

import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/Button';
import { climbRepository } from '@/repositories/climb-repository';

// ❌ BAD - Not sorted
import { climbRepository } from '@/repositories/climb-repository';
import React from 'react';
import { Button } from '@/components/Button';
import { View, Text } from 'react-native';
```

### 5. Environment Configuration

**Rule**: All config from environment variables, never hardcoded.

```typescript
// constants/config.ts
export const config = {
  apiBaseUrl: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000',
  environment: process.env.EXPO_PUBLIC_ENV || 'development',
};
```

**File structure**:
- `.env` - Local (gitignored)
- `.env.example` - Template (committed)
- Access via `process.env.EXPO_PUBLIC_*` (Expo convention)

## UI/UX Conventions

### Consistent Styling

**Rule**: Use centralized style constants, no magic values.

```typescript
// constants/theme.ts
export const colors = {
  primary: '#007AFF',
  secondary: '#5856D6',
  error: '#FF3B30',
  success: '#34C759',
  background: '#FFFFFF',
  text: '#000000',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const typography = {
  h1: { fontSize: 32, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  body: { fontSize: 16 },
  caption: { fontSize: 12 },
};
```

```typescript
// ✅ GOOD
<Text style={{ color: colors.primary, ...typography.h1 }}>Title</Text>

// ❌ BAD
<Text style={{ color: '#007AFF', fontSize: 32, fontWeight: 'bold' }}>Title</Text>
```

### Form Fields (Edit Mode)

**Rule**: File/image fields OPTIONAL in edit mode (no forced re-upload).

```typescript
// ✅ GOOD
<ImagePicker
  label="Profile Picture"
  currentImage={user.avatar}
  optional={true} // In edit mode
  onChange={handleImageChange}
/>

// ❌ BAD
<ImagePicker
  label="Profile Picture"
  required={true} // Forces re-upload even if image exists
  onChange={handleImageChange}
/>
```

### Consistent Feedback

**Rule**: Success/error messages use same components/patterns.

```typescript
// components/Toast.tsx
export const showSuccess = (message: string) => {
  Toast.show({ type: 'success', text1: message });
};

export const showError = (message: string) => {
  Toast.show({ type: 'error', text1: message });
};

// ✅ GOOD - Consistent
await climbRepository.create(data);
showSuccess('Climb created successfully');

// ❌ BAD - Inconsistent
Alert.alert('Success!', 'Climb created');
```

## Error Handling

### Normalized Error Format

**Rule**: Normalize API errors to user-friendly format.

```typescript
// services/error-handler.ts
export const normalizeError = (error: any): string => {
  // Network error
  if (!error.response) {
    return 'Network error. Please check your connection.';
  }

  // API error with message
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  // HTTP status
  const status = error.response?.status;
  if (status === 401) return 'Unauthorized. Please login again.';
  if (status === 403) return 'You do not have permission.';
  if (status === 404) return 'Resource not found.';
  if (status >= 500) return 'Server error. Please try again later.';

  return 'An error occurred. Please try again.';
};

// Usage in repository
try {
  return await apiClient.get('/climbs');
} catch (error) {
  throw new Error(normalizeError(error));
}
```

## Security

### Secrets Management

- **Never log**: API keys, tokens, passwords
- **Never commit**: `.env` files
- **Use**: Expo SecureStore for sensitive data (tokens)

```typescript
import * as SecureStore from 'expo-secure-store';

// Save token
await SecureStore.setItemAsync('authToken', token);

// Retrieve token
const token = await SecureStore.getItemAsync('authToken');

// Delete token
await SecureStore.deleteItemAsync('authToken');
```

### Input Validation

```typescript
// ✅ GOOD
const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const handleSubmit = () => {
  if (!validateEmail(email)) {
    showError('Invalid email format');
    return;
  }
  // Proceed...
};
```

## Development Workflow

### Hot Reload

Expo provides hot reload out of the box. Changes to `.tsx`/`.ts` files reload automatically.

### Testing on Devices

- **iOS**: Use iOS Simulator or physical device via Expo Go
- **Android**: Use Android Emulator or physical device via Expo Go
- **Web**: Browser (limited functionality)

### Common Pitfalls

1. **Platform-specific code**: Use `Platform.OS` checks
2. **Keyboard handling**: Use `KeyboardAvoidingView` for forms
3. **Safe areas**: Use `SafeAreaView` for iOS notches
4. **Network requests**: Always handle loading & error states
5. **Navigation**: Don't use conditional rendering for navigation

## Dos and Don'ts

### ✅ DO
- Use TypeScript strict mode
- Centralize all network calls
- Use repository pattern for data access
- Normalize errors before showing to user
- Test on both iOS and Android
- Handle keyboard dismissal in forms
- Use SafeAreaView for proper device compatibility
- Keep components small and focused

### ❌ DON'T
- Scatter fetch/axios calls across components
- Hardcode API URLs or configuration
- Use magic numbers/colors (use theme constants)
- Force re-upload of images in edit forms
- Mix different feedback patterns (alerts, toasts)
- Commit secrets or `.env` files
- Ignore TypeScript errors
- Use `any` type (use proper types)

## TypeScript Best Practices

```typescript
// ✅ GOOD - Explicit types
interface Climb {
  id: string;
  name: string;
  grade: string;
  location: string;
}

const fetchClimb = async (id: string): Promise<Climb> => {
  const response = await climbRepository.getById(id);
  return response.data;
};

// ❌ BAD - Any types
const fetchClimb = async (id: any): Promise<any> => {
  const response = await climbRepository.getById(id);
  return response.data;
};
```

## Performance Considerations

- Use `React.memo` for expensive components
- Implement `FlatList` for long lists (virtualization)
- Optimize images (use appropriate sizes)
- Lazy load screens/components when possible
- Avoid inline functions in render (use `useCallback`)
- Debounce search inputs

## Accessibility

- Add `accessibilityLabel` to touchable components
- Use semantic colors (not just visual)
- Support screen readers
- Proper contrast ratios
- Keyboard navigation support
