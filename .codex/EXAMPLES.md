# Codex Usage Examples - Mobile

Common scenarios when working with Codex on the perfectBoulder mobile app.

## Development Workflow

### Starting Development

```bash
# Start Expo dev server
codex task start

# Run on iOS simulator
codex task ios

# Run on Android emulator
codex task android
```

### Making Code Changes

**Scenario**: Adding a new screen

```bash
codex "Create a ClimbDetail screen that:
- Accepts climbId as navigation param (type-safe)
- Fetches climb data from climbRepository
- Shows loading indicator while fetching
- Displays climb name, grade, location, description
- Has a back button in header
- Follows our component structure and import escalier style"

# Codex will:
# - Create src/screens/ClimbDetailScreen.tsx
# - Set up type-safe navigation params
# - Use repository pattern for data fetching
# - Add loading state via global context
# - Follow escalier import ordering
# - Use theme constants for styling
```

**Scenario**: Adding a repository

```bash
codex "Create a climb repository with CRUD operations (getAll, getById, create, update, delete).
Use the centralized API client and follow the repository pattern from prompts/system.md"

# Codex will:
# - Create src/repositories/climb-repository.ts
# - Import apiClient from services/api-client
# - Create typed methods
# - Handle errors properly
```

### Code Quality

```bash
# Type check
codex task type-check

# Lint and auto-fix
codex task lint-fix

# Format code
codex task format
```

## Navigation

### Adding New Route

```bash
codex "Add a new route 'ClimbList' to the navigation stack.
Update navigation types to be type-safe."

# Codex will:
# - Update navigation/AppNavigator.tsx
# - Update types/navigation.ts
# - Ensure type safety for route params
```

## API Integration

### Creating API Client

```bash
codex "Create a centralized HTTP client using axios:
- Base URL from environment variable
- Auth token from SecureStore (if exists)
- Loading interceptors (use LoadingContext)
- Error normalization
- Request/response logging in dev mode only"

# Codex will:
# - Create services/api-client.ts
# - Add axios with interceptors
# - Integrate with LoadingContext
# - Handle auth headers
# - Follow all constraints from prompts/system.md
```

### Adding Repository

```bash
codex "Create a user repository with methods:
- getProfile()
- updateProfile(data)
- uploadAvatar(uri)
Follow the repository pattern and use multipart/form-data for avatar upload."
```

## State Management

### Setting up Global State

```bash
codex "Set up Zustand store for authentication:
- user, token, isAuthenticated
- login(email, password) method
- logout() method
- Use SecureStore for token persistence
- Integrate with API client for auth headers"

# Codex will:
# - Create stores/auth-store.ts
# - Implement Zustand store
# - Add SecureStore integration
# - Update API client to use auth token
```

## Forms

### Creating a Form with Validation

```bash
codex "Create a CreateClimbForm component:
- Fields: name, grade, location, description, image (optional)
- Validation using React Hook Form + Zod
- Image picker for climb photo
- Submit to climbRepository.create()
- Show success toast on submit
- Handle errors with normalized error handler"

# Codex will:
# - Create components/forms/CreateClimbForm.tsx
# - Set up React Hook Form with Zod schema
# - Add Expo Image Picker
# - Use theme constants for styling
# - Follow error handling patterns
```

## Styling

### Creating Theme Constants

```bash
codex "Create a comprehensive theme system with:
- colors (primary, secondary, error, success, background, text)
- spacing (xs, sm, md, lg, xl)
- typography (h1, h2, body, caption)
- borderRadius (sm, md, lg)
Export from constants/theme.ts"
```

### Creating Styled Component

```bash
codex "Create a Button component:
- Variants: primary, secondary, outline
- Sizes: sm, md, lg
- Props: title, onPress, disabled, loading
- Use theme constants
- Show ActivityIndicator when loading
- Disable onPress when loading or disabled"
```

## Testing

### Writing Unit Tests

```bash
codex "Write unit tests for climb-repository.ts:
- Test getAll() method
- Test create() method
- Mock apiClient
- Follow AAA pattern (Arrange, Act, Assert)
- 80% coverage minimum"

# Codex will:
# - Create __tests__/repositories/climb-repository.test.ts
# - Mock apiClient
# - Test success and error cases
# - Follow testing conventions
```

### Writing Component Tests

```bash
codex "Write tests for ClimbCard component:
- Test rendering climb data
- Test onPress callback
- Test loading state
- Use React Native Testing Library"
```

## Debugging

### Investigating Issues

```bash
# Ask Codex to diagnose
codex "The app crashes when I navigate to ClimbDetail screen. Help me debug."

# Codex will:
# - Check navigation configuration
# - Check route params types
# - Check screen component
# - Suggest fixes
```

### Network Issues

```bash
codex "API calls are failing with 'Network Error'. Diagnose the issue."

# Codex will:
# - Check API client configuration
# - Verify base URL from environment
# - Check network permissions
# - Test connection
# - Suggest fixes
```

## Building

### Development Build

```bash
codex "Set up EAS Build for development:
- Configure eas.json
- Create development build profile
- Add instructions to README"
```

### Production Build

```bash
codex task build-all

# Or ask Codex
codex "Create production builds for iOS and Android using EAS Build"
```

## Image Handling

### Adding Image Upload

```bash
codex "Add image upload functionality:
- Use Expo Image Picker
- Request permissions properly
- Allow editing with 4:3 aspect ratio
- Compress to 80% quality
- Upload to /api/uploads endpoint
- Handle errors gracefully"
```

## Offline Support

### Adding Offline Capability

```bash
codex "Add offline support for climbs list:
- Cache climbs in AsyncStorage
- Show cached data when offline
- Sync when back online
- Use NetInfo to detect connection
- Show offline indicator in UI"
```

## Performance Optimization

### Optimizing Lists

```bash
codex "Optimize the ClimbList component:
- Use FlatList with proper optimizations
- Add getItemLayout for fixed height items
- Implement pull-to-refresh
- Add infinite scroll/pagination
- Use React.memo for ClimbCard"
```

## Push Notifications

### Setting Up Notifications

```bash
codex "Set up push notifications:
- Use expo-notifications
- Request permissions
- Get push token
- Send to backend
- Handle incoming notifications
- Navigate to relevant screen on tap"
```

## Multi-Step Features

### Complete CRUD Feature

```bash
codex "Implement complete climbs feature:
1. Create types/climb.ts with Climb interface
2. Create repositories/climb-repository.ts (CRUD)
3. Create screens/ClimbListScreen.tsx (FlatList)
4. Create screens/ClimbDetailScreen.tsx (view)
5. Create screens/CreateClimbScreen.tsx (form)
6. Create screens/EditClimbScreen.tsx (form with existing data)
7. Create components/ClimbCard.tsx (list item)
8. Add navigation routes
9. Write tests for repository and components
10. Update README with new screens

Ask questions if anything is unclear."
```

## Environment Configuration

### Setting Up Environments

```bash
codex "Create environment configuration:
- .env.example with all variables
- .env.development
- .env.production
- Create constants/config.ts to access env vars
- Document all variables in README"
```

## Best Practices

### Always Provide Context

❌ Bad:
```bash
codex "Add a form"
```

✅ Good:
```bash
codex "Add a login form with:
- Email and password fields
- Validation (email format, password min 8 chars)
- Submit to authRepository.login()
- Store token in SecureStore
- Navigate to Home on success
- Show error toast on failure
- Use React Hook Form + Zod
- Follow our theme constants"
```

### Leverage Task Shortcuts

```bash
# Quick commands
codex task start          # Start dev server
codex task ios            # Run on iOS
codex task type-check     # Check types
codex task clean          # Clean cache
```

### Reference Documentation

```bash
# Codex knows the patterns from prompts/
codex "Create a new screen following the patterns in prompts/system.md"

codex "Add navigation following the type-safe pattern in prompts/mobile.md"
```

## Troubleshooting Codex

### Codex Violating Constraints

```bash
codex "Stop. You're using fetch directly, which violates our centralized HTTP client constraint.
Please refactor to use apiClient from services/api-client.ts"
```

### Codex Being Vague

```bash
codex "Don't just explain - actually implement the feature.
Create the files and write the complete code following our architecture."
```

### Need More Specific Guidance

```bash
codex "Before implementing, review these files to understand the pattern:
- src/repositories/example-repository.ts
- src/screens/ExampleScreen.tsx
Then create the new feature following the same pattern."
```
