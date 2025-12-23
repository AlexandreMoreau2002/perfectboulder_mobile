# .codex Configuration Directory

This directory contains configuration files for **Codex AI** to understand the mobile app context, architecture, and development workflow.

## Directory Structure

```
.codex/
├── README.md              # This file
├── config.toml            # Main Codex configuration
├── codex.agent.yml        # Agent role, constraints, and policies
├── codex.tasks.yml        # Predefined development tasks (npm scripts, expo commands)
├── profiles/
│   └── dev.toml          # Development profile
└── prompts/
    ├── system.md         # React Native/Expo architecture and patterns
    └── mobile.md         # Mobile-specific development context
```

## File Purposes

### `config.toml`
Main configuration file defining AI model, workspace, and execution policies.

### `codex.agent.yml`
Defines the AI agent's:
- **Role**: Frontend engineer for perfectBoulder mobile
- **Objectives**: Develop React Native app with Expo
- **Constraints**: Architecture patterns, UI/UX conventions, security rules
- **Policies**: Full permissions (no confirmations required)

### `codex.tasks.yml`
Predefined tasks:
- **Development**: `start`, `ios`, `android`, `web`
- **Dependencies**: `install`, `add`, `update`, `outdated`
- **Code Quality**: `lint`, `type-check`, `format`
- **Testing**: `test`, `test-coverage`
- **Expo**: `expo-doctor`, `expo-upgrade`, `expo-start-clear`
- **Build**: `build-ios`, `build-android`
- **Utilities**: `clean`, `reset`

### `prompts/system.md`
Deep context about:
- React Native + Expo + TypeScript architecture
- Core principles (centralized HTTP client, repository pattern)
- Import ordering (escalier style)
- UI/UX conventions
- Error handling patterns
- Security best practices

### `prompts/mobile.md`
Mobile-specific context:
- Expo workflow (managed vs bare)
- Navigation setup (React Navigation)
- State management options (Context, Zustand, Redux)
- Forms & validation (React Hook Form + Zod)
- Image handling (Expo Image Picker)
- Testing strategy (Jest + React Native Testing Library)
- Building & deployment (EAS Build)
- Performance optimization

### `profiles/dev.toml`
Development profile with low reasoning effort for faster responses.

## Key Constraints

The agent is configured with strict constraints from `.agent/` contracts:

### Architecture
- **Centralized HTTP client**: ALL network calls via single client (no scattered fetch/axios)
- **Repository pattern**: One repository per resource
- **Global loading state**: Driven by HTTP client interceptors
- **Import escalier**: Sorted by length, grouped by category

### UI/UX
- Reuse style constants (colors, spacing, typography) - no magic values
- Forms in edit mode: File/image fields OPTIONAL (no forced re-upload)
- Consistent feedback: Same components/toasts for success/error

### Development Rules
- ❌ Never add dependencies without explicit instruction
- ❌ Never commit `.env` files
- ❌ Never log secrets
- ❌ No speculative features
- ✅ Ask before assuming (1-3 targeted questions)
- ✅ Minimal, localized changes

### Definition of Done (Mandatory)
1. **Test**: Verify code works (manual or automated)
2. **Update docs**: If behavior changed
3. **Create context**: Help next AI

## Running Tasks

Example Codex commands:

```bash
# Start development
codex task start

# Run on iOS
codex task ios

# Type check
codex task type-check

# Clean cache
codex task clean-cache

# Build for production
codex task build-all
```

## Integration with Parent Repo

This `.codex` configuration is **mobile-specific**. The parent repo has:
- `/.agent/` - Cross-repo AI agent contracts
- `/CLAUDE.md` - Claude Code guidance (monorepo level)

All three must stay in sync. If rules in `.agent/` change, update `.codex/` accordingly.

## Extending

### Adding New Tasks

Edit `codex.tasks.yml`:

```yaml
my-task:
  desc: "Description"
  cmd: "npm run my-script"
```

### Adding Context

Create new `.md` files in `prompts/` and reference in `config.toml`:

```toml
[prompts]
paths = [
  ".codex/prompts/system.md",
  ".codex/prompts/mobile.md",
  ".codex/prompts/my-context.md"
]
```
