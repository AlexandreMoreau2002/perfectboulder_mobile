# Mobile Development Context

## Expo Workflow

### Managed vs Bare Workflow

**Current**: Managed workflow (recommended for most projects)
- No native code modification needed
- Easy OTA updates
- Simplified build process via EAS

**If native modules needed**: Can eject to bare workflow or use EAS Build.

### Development Commands

```bash
# Start dev server
npm start

# Run on specific platform
npm run ios
npm run android
npm run web

# Clear cache and restart
npx expo start --clear

# Check project health
npx expo-doctor
```

### Expo Go vs Development Build

**Expo Go** (current):
- Quick development
- No build required
- Limited to Expo SDK modules

**Development Build** (when custom native code needed):
- Custom native modules
- Full control
- Requires EAS Build

## Navigation Setup (When Implemented)

Recommended: **React Navigation v6+**

```typescript
// navigation/AppNavigator.tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="ClimbDetail" component={ClimbDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
```

### Type-Safe Navigation

```typescript
// types/navigation.ts
export type RootStackParamList = {
  Home: undefined;
  ClimbDetail: { climbId: string };
  Profile: { userId: string };
};

// Usage in screen
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'ClimbDetail'>;

export const ClimbDetailScreen = ({ route, navigation }: Props) => {
  const { climbId } = route.params; // Type-safe!
  // ...
};
```

## State Management (When Implemented)

### Options

1. **Context API** (built-in, simple)
   - Good for: Small to medium apps, simple global state
   - Performance: Watch out for unnecessary re-renders

2. **Zustand** (recommended for most cases)
   - Lightweight, minimal boilerplate
   - Good TypeScript support
   - No Provider wrapper needed

3. **Redux Toolkit** (for complex apps)
   - Established patterns
   - DevTools integration
   - More boilerplate

### Example: Zustand Store

```typescript
// stores/auth-store.ts
import create from 'zustand';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: async (email, password) => {
    const { user, token } = await authRepository.login(email, password);
    await SecureStore.setItemAsync('authToken', token);
    set({ user, token, isAuthenticated: true });
  },
  logout: async () => {
    await SecureStore.deleteItemAsync('authToken');
    set({ user: null, token: null, isAuthenticated: false });
  },
}));
```

## Styling Approaches

### 1. StyleSheet (Native)

```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
    backgroundColor: colors.background,
  },
});
```

### 2. Styled Components (Alternative)

```bash
npm install styled-components @types/styled-components
```

```typescript
import styled from 'styled-components/native';

const Container = styled.View`
  flex: 1;
  padding: ${spacing.md}px;
  background-color: ${colors.background};
`;
```

### 3. Utility-First (NativeWind - Tailwind for RN)

```bash
npm install nativewind tailwindcss
```

```typescript
<View className="flex-1 p-4 bg-white">
  <Text className="text-lg font-bold">Hello</Text>
</View>
```

## Forms & Validation

### Recommended: React Hook Form + Zod

```bash
npm install react-hook-form zod @hookform/resolvers
```

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  grade: z.string().min(1, 'Grade is required'),
});

type FormData = z.infer<typeof schema>;

export const ClimbForm = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await climbRepository.create(data);
      showSuccess('Climb created!');
    } catch (error) {
      showError(normalizeError(error));
    }
  };

  return (
    <Controller
      control={control}
      name="name"
      render={({ field: { onChange, value } }) => (
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder="Climb name"
        />
      )}
    />
  );
};
```

## Image Handling

### Expo Image Picker

```bash
npx expo install expo-image-picker
```

```typescript
import * as ImagePicker from 'expo-image-picker';

const pickImage = async () => {
  // Request permissions
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (status !== 'granted') {
    showError('Permission denied');
    return;
  }

  // Pick image
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.8,
  });

  if (!result.canceled) {
    setImage(result.assets[0].uri);
  }
};
```

### Upload to Backend

```typescript
const uploadImage = async (uri: string) => {
  const formData = new FormData();

  formData.append('file', {
    uri,
    type: 'image/jpeg',
    name: 'photo.jpg',
  } as any);

  return apiClient.post('/uploads', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
```

## Offline Support

### Async Storage

```bash
npx expo install @react-native-async-storage/async-storage
```

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Save data
await AsyncStorage.setItem('lastSync', Date.now().toString());

// Retrieve data
const lastSync = await AsyncStorage.getItem('lastSync');

// Remove data
await AsyncStorage.removeItem('lastSync');
```

### Network Detection

```bash
npx expo install @react-native-community/netinfo
```

```typescript
import NetInfo from '@react-native-community/netinfo';

const checkConnection = () => {
  NetInfo.fetch().then(state => {
    console.log('Connected:', state.isConnected);
    console.log('Type:', state.type);
  });
};
```

## Testing Strategy

### Unit Tests (Jest)

```typescript
// __tests__/repositories/climb-repository.test.ts
import { climbRepository } from '@/repositories/climb-repository';
import { apiClient } from '@/services/api-client';

jest.mock('@/services/api-client');

describe('ClimbRepository', () => {
  it('should fetch all climbs', async () => {
    const mockClimbs = [{ id: '1', name: 'Test Climb' }];
    (apiClient.get as jest.Mock).mockResolvedValue({ data: mockClimbs });

    const result = await climbRepository.getAll();

    expect(apiClient.get).toHaveBeenCalledWith('/climbs');
    expect(result.data).toEqual(mockClimbs);
  });
});
```

### Component Tests (React Native Testing Library)

```bash
npm install --save-dev @testing-library/react-native
```

```typescript
import { render, fireEvent } from '@testing-library/react-native';
import { ClimbCard } from '@/components/ClimbCard';

describe('ClimbCard', () => {
  it('should call onPress when tapped', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <ClimbCard name="Test Climb" grade="V5" onPress={onPress} />
    );

    fireEvent.press(getByText('Test Climb'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
```

## Building & Deployment

### EAS Build Setup

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build Commands

```bash
# Development build (for testing)
eas build --profile development --platform ios

# Production build
eas build --profile production --platform all

# Submit to stores
eas submit --platform ios
eas submit --platform android
```

### OTA Updates

```bash
# Publish update
eas update --branch production --message "Bug fixes"
```

## Debugging

### React DevTools

```bash
npx react-devtools
```

### Flipper (Advanced)

For development builds, Flipper provides:
- Network inspector
- Redux DevTools
- Async Storage inspector
- Crash reports

### Common Issues

1. **Metro bundler cache**: `npx expo start --clear`
2. **Node modules**: `rm -rf node_modules && npm install`
3. **iOS pods**: `cd ios && pod install && cd ..` (bare workflow)
4. **Android build**: Clear `.gradle` cache

## Performance Optimization

### List Performance (FlatList)

```typescript
<FlatList
  data={climbs}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <ClimbCard climb={item} />}
  // Performance optimizations
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
  windowSize={10}
  initialNumToRender={10}
  getItemLayout={(data, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  })}
/>
```

### Image Optimization

```typescript
import { Image } from 'expo-image';

<Image
  source={{ uri: imageUrl }}
  contentFit="cover"
  transition={200}
  cachePolicy="memory-disk"
/>
```

### React.memo for Pure Components

```typescript
export const ClimbCard = React.memo(({ climb, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text>{climb.name}</Text>
    </TouchableOpacity>
  );
});
```

## Push Notifications (When Implemented)

```bash
npx expo install expo-notifications
```

```typescript
import * as Notifications from 'expo-notifications';

// Request permissions
const { status } = await Notifications.requestPermissionsAsync();

// Get push token
const token = (await Notifications.getExpoPushTokenAsync()).data;

// Listen for notifications
Notifications.addNotificationReceivedListener(notification => {
  console.log(notification);
});
```

## Environment-Specific Builds

### app.json per environment

```json
{
  "expo": {
    "name": "perfectBoulder",
    "slug": "perfect-boulder",
    "extra": {
      "env": "production"
    }
  }
}
```

### Access in code

```typescript
import Constants from 'expo-constants';

const env = Constants.expoConfig?.extra?.env;
```
