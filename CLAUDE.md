# Mobile - Perfect Boulder

**React Native + Expo**

---

## AVANT TOUTE CHOSE

**Lis ces fichiers dans cet ordre :**

1. `/docs/README.md` - Point d'entree projet
2. `/docs/WORKFLOW.md` - Etape en cours
3. `/docs/prd.md` - Scope MVP
4. `mobile/docs/home-page.md` - Spec page Home complete

**Regles :** Architecture layered. Screens → Services → Repositories → HTTP Client.

---

## Structure

```
mobile/src/
├── screens/         # UI Screens
├── components/      # UI Components
├── navigation/      # Navigation
├── services/        # Business logic
├── repositories/    # Data access
├── contexts/        # State management
├── hooks/           # Custom hooks
├── constants/       # Theme (colors, spacing)
└── types/           # TypeScript types
```

---

## Commandes

```bash
npm start          # Expo dev server
npm run ios        # iOS simulator
npm run android    # Android emulator
npx tsc --noEmit   # Type check
```

---

## Stack

- **React Native 0.81.5**
- **Expo SDK ~54**
- **TypeScript** (strict mode)
- **GraphQL** (client vers backend)

---

## Regles de dev

1. **Screens** = UI uniquement (pas de logique metier)
2. **Services** = Logique metier
3. **Repositories** = Appels API GraphQL
4. **HTTP Client** = Centralise (Apollo ou autre)

**Flux :** Screen → Service → Repository → GraphQL

---

## Documentation detaillee

- Spec Home page : `mobile/docs/home-page.md`
- Lexique : `/docs/lexique.md`
- PRD : `/docs/prd.md`
