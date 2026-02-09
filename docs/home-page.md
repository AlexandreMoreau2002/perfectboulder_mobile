# Spec - Home Page (Feed Video)

**Version** : 1.0
**Date** : 2026-02-09
**Ref** : `docs/prd.md` DECISION-001 a 006

---

## Resume

Feed vertical fullscreen de videos de grimpe. Style Instagram Reels.
Scroll snap entre chaque video. Like par double-tap ou bouton coeur.

---

## Layout

```
┌─────────────────────────────────┐
│                                 │
│         VIDEO FULLSCREEN        │
│         (9:16, autoplay,        │
│          muted, loop)           │
│                                 │
│                                 │
│                                 │
│                                 │
│                          [♥] ←──── Like button + count
│                          142
│                                 │
│  ┌─ Bottom-left ──────────────┐ │
│  │ [○] @pseudo                │ │  ← Avatar (32px) + pseudo
│  │ 🔴 6b+ · Flash            │ │  ← Couleur + grade + status
│  │ "Premier essai ce bloc..." │ │  ← Caption (max 2 lignes)
│  └────────────────────────────┘ │
│                                 │
├─────────────────────────────────┤
│  [🏠]    [🔍]    [📊]    [👤]  │  ← Bottom nav bar
└─────────────────────────────────┘
```

---

## Composants

### 1. VideoFeedScreen

Le screen principal. Contient la FlatList verticale.

- `FlatList` vertical, `pagingEnabled: true` (snap par page)
- Chaque item = 1 `FeedPostCard` qui prend 100% de la hauteur ecran
- Pull-to-refresh en haut
- Chargement auto quand on approche la fin (infinite scroll)

### 2. FeedPostCard

Un item du feed = 1 video + overlays.

**Video :**
- Fullscreen (100% width, 100% height du card)
- Autoplay quand visible, pause quand hors ecran
- Muted par defaut
- Loop
- Tap simple = play/pause
- Double-tap = like (animation coeur au centre)

**Overlay bottom-left :**
- Avatar (32x32, rond, tappable → profil)
- Pseudo (tappable → profil)
- Bloc info : pastille couleur (cercle 12px) + grade + status
- Caption : 1-2 lignes, tronquee avec "..." si plus long

**Overlay right :**
- Bouton Like : icone coeur (outline si pas like, rempli si like) + compteur
- Zone tappable >= 44x44px
- Animation scale au tap

### 3. NavBar

4 tabs fixes en bas. Toujours visible.

| Tab | Icone | Label | Ecran |
|-----|-------|-------|-------|
| Home | maison | Home | FeedScreen (actif) |
| Search | loupe | Recherche | SearchScreen |
| Stats | graphique | Stats | StatsPlaceholder |
| Profile | avatar | Profil | ProfileScreen |

Style : fond semi-transparent (glassmorphic), tab actif = couleur primaire.

---

## Etats

| Etat | Ce qu'on affiche |
|------|-----------------|
| **Loading** | Skeleton ou spinner au centre |
| **Empty** | "Aucune video pour le moment" + illustration |
| **Error** | "Impossible de charger" + bouton "Reessayer" |
| **Normal** | Feed de videos |

---

## Interactions

| Action | Resultat |
|--------|---------|
| Scroll vertical | Video suivante/precedente (snap) |
| Tap simple sur video | Play / Pause |
| Double-tap sur video | Like + animation coeur au centre (1s) |
| Tap bouton coeur | Like / Unlike |
| Tap avatar ou pseudo | Navigation → profil du user |
| Pull down en haut | Refresh du feed |
| Scroll vers la fin | Chargement posts suivants |

---

## Donnees mock (pour dev initial)

```typescript
const MOCK_FEED: FeedPost[] = [
  {
    id: '1',
    authorId: 'u1',
    authorName: 'alex_climbs',
    authorAvatar: 'https://i.pravatar.cc/150?img=1',
    videoUrl: 'https://example.com/video1.mp4',
    color: 'red',
    grade: '6b+',
    status: 'flash',
    caption: 'Premier essai ce bloc, trop content!',
    likeCount: 142,
    isLikedByMe: false,
    createdAt: '2026-02-09T14:30:00Z',
  },
  {
    id: '2',
    authorId: 'u2',
    authorName: 'marie_boulder',
    authorAvatar: 'https://i.pravatar.cc/150?img=2',
    videoUrl: 'https://example.com/video2.mp4',
    color: 'blue',
    grade: '7a',
    status: 'project',
    caption: 'Projet en cours, le crux est horrible',
    likeCount: 89,
    isLikedByMe: true,
    createdAt: '2026-02-09T12:00:00Z',
  },
  {
    id: '3',
    authorId: 'u3',
    authorName: 'thomas_setter',
    authorAvatar: 'https://i.pravatar.cc/150?img=3',
    videoUrl: 'https://example.com/video3.mp4',
    color: 'green',
    grade: '6a',
    status: 'top',
    caption: 'Nouveau bloc de la semaine, allez le tester',
    likeCount: 234,
    isLikedByMe: false,
    createdAt: '2026-02-08T18:00:00Z',
  },
]
```

---

## Arbre de composants

```
HomeScreen
└── FlatList (vertical, paging)
    └── FeedPostCard (x N)
        ├── Video (fullscreen, autoplay)
        ├── DoubleTapHandler
        │   └── HeartAnimation (on double-tap)
        ├── OverlayBottomLeft
        │   ├── Avatar
        │   ├── Username
        │   ├── BlocInfo (color dot + grade + status)
        │   └── Caption
        └── OverlayRight
            └── LikeButton (icon + count)
```

---

## Hors scope de cette page

- Bouton Create (sera sur d'autres pages)
- Son de la video (muted au MVP, tap to unmute plus tard)
- Bouton comment/share/save (post-MVP)
- Header/logo en haut (pas besoin, le feed est immersif)
