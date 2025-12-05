# 📚 Architecture Complète - Carte des Talents CESI

## 🏗️ Vue d'ensemble de l'architecture

```
┌─────────────────────────────────────────────────────────────┐
│                  Application Front-End                       │
│                   (Next.js + TypeScript)                    │
├─────────────────────────────────────────────────────────────┤
│  Pages     │ Components    │ Hooks        │ Utils            │
│  ────────  │ ──────────── │ ─────────   │ ──────           │
│  /auth     │ Navbar       │ useUser    │ supabaseClient    │
│  /discover │ Footer       │ useProfiles│                   │
│  /dashboard│ ProfileForm  │            │                   │
│  /profile  │ TalentCard   │            │                   │
│  /admin    │ SkillCloud   │            │                   │
│            │ SearchBar    │            │                   │
└──────────────┬──────────────┬──────────┬──────────────────┘
               │              │          │
          HTTPS/API Calls     │          │ Types
               │              │          │
               ▼              ▼          ▼
┌─────────────────────────────────────────────────────────────┐
│                       SUPABASE                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Authentication (Auth.Users)                          │  │
│  │ - Email/Password                                     │  │
│  │ - Session Management                                │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ PostgreSQL Database                                 │  │
│  │ - profiles (JSONB pour skills, passions, etc)      │  │
│  │ - connections (demandes de collaboration)          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Storage (Images & Avatars)                          │  │
│  │ - Avatars des profils                              │  │
│  │ - Images des projets                               │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Row Level Security (RLS)                            │  │
│  │ - Profils: public en lecture, modifiable par owner  │  │
│  │ - Connections: public, créable par anyone          │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 🗂️ Structure des Fichiers Détaillée

### Répertoires Principaux

```
cesi-talent-map/
├── public/                    # Fichiers statiques
├── src/
│   ├── app/                   # Routes Next.js (App Router)
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── admin/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── discover/page.tsx
│   │   ├── profile/[id]/page.tsx
│   │   ├── layout.tsx         # Layout racine avec Navbar & Footer
│   │   ├── page.tsx           # Page d'accueil
│   │   └── globals.css        # Styles globaux
│   │
│   ├── components/            # Composants réutilisables
│   │   ├── Navbar.tsx         # Barre de navigation
│   │   ├── Navbar.module.css
│   │   ├── Footer.tsx         # Pied de page
│   │   ├── Footer.module.css
│   │   ├── ProfileForm.tsx    # Formulaire profil
│   │   ├── ProfileForm.module.css
│   │   ├── TalentCard.tsx     # Carte talent
│   │   ├── TalentCard.module.css
│   │   ├── SkillCloud.tsx     # Nuage compétences
│   │   ├── SkillCloud.module.css
│   │   ├── SearchBar.tsx      # Recherche avancée
│   │   ├── SearchBar.module.css
│   │   ├── VerifiedBadge.tsx  # Badge verified
│   │   └── VerifiedBadge.module.css
│   │
│   ├── hooks/                 # Hooks personnalisés
│   │   ├── useUser.ts         # Gestion user
│   │   └── useProfiles.ts     # Gestion profils
│   │
│   ├── types/
│   │   └── index.ts           # Types TypeScript
│   │
│   └── utils/
│       └── supabaseClient.ts  # Client Supabase
│
├── sql/
│   └── init.sql               # Schéma base de données
│
├── .env.local                 # Variables d'environnement
├── package.json
├── tsconfig.json
├── next.config.ts
├── SETUP_GUIDE.md             # Guide d'installation
├── COMMANDS.md                # Commandes utiles
├── ARCHITECTURE.md            # Ce fichier
└── README.md
```

## 🔌 Flux de Données

### Authentification

```
User Signup/Login
    ↓
Supabase Auth
    ↓
Auth State Change
    ↓
useUser Hook Updates
    ↓
Components Re-render
```

### Chargement des Profils

```
Component Mount
    ↓
useProfiles Hook (avec filters)
    ↓
Supabase Query
    ↓
Client-side Filtering (JSONB)
    ↓
State Update
    ↓
Component Render
```

### Création/Modification Profil

```
User Remplit Form
    ↓
handleSubmit React Hook Form
    ↓
upsertProfile Function
    ↓
Supabase Insert/Update
    ↓
onSuccess Callback
    ↓
useUser Hook Refresh
    ↓
Component Feedback
```

## 🗄️ Schéma Base de Données

### Table: profiles

```sql
Field                Type              Description
──────────────────────────────────────────────────
id                   UUID              Primary Key
user_id              UUID              FK → auth.users.id
fullname             TEXT              Nom complet (requis)
bio                  TEXT              Biographie
avatar_url           TEXT              URL de l'avatar
skills               JSONB             Array of {name, level}
passions             JSONB             Array de strings
languages            JSONB             Array of {name, level}
projects             JSONB             Array de projets
talent_verified      BOOLEAN           Flag admin
created_at           TIMESTAMP         Création
updated_at           TIMESTAMP         Dernière modif
```

### Table: connections

```sql
Field                Type              Description
──────────────────────────────────────────────────
id                   UUID              Primary Key
sender_id            UUID              FK → profiles.id
receiver_id          UUID              FK → profiles.id
status               TEXT              pending/accepted/rejected
message              TEXT              Message optionnel
created_at           TIMESTAMP         Création
updated_at           TIMESTAMP         Dernière modif
```

## 🔐 Row Level Security (RLS)

### Profils

```sql
-- Tous peuvent VOIR les profils (publics)
CREATE POLICY "profiles_are_public"
ON profiles FOR SELECT USING (true);

-- Utilisateur peut MODIFIER son propre profil
CREATE POLICY "users_can_update_own_profile"
ON profiles FOR UPDATE
USING (auth.uid() = user_id);

-- Utilisateur peut CRÉER un profil pour lui-même
CREATE POLICY "users_can_insert_own_profile"
ON profiles FOR INSERT
WITH CHECK (auth.uid() = user_id);
```

### Connections

```sql
-- Tous peuvent VOIR les demandes
CREATE POLICY "connections_are_public"
ON connections FOR SELECT USING (true);

-- Utilisateur peut CRÉER une demande
CREATE POLICY "users_can_create_connections"
ON connections FOR INSERT WITH CHECK (true);
```

## 🎨 Styles & Responsive Design

### Système de Grille

- Mobile: 1 colonne (< 480px)
- Tablet: 2 colonnes (480px - 768px)
- Desktop: 3+ colonnes (> 768px)

### Couleurs

```
Primary:     #667eea (Bleu-Violet)
Primary Dark: #764ba2 (Violet)
Background:  #ffffff (Blanc)
Text Dark:   #1f2937 (Gris très foncé)
Text Light:  #666666 (Gris moyen)
Border:      #e5e7eb (Gris très clair)
Success:     #10b981 (Vert)
Error:       #ef4444 (Rouge)
Warning:     #fbbf24 (Amber)
```

### Transitions

- Hover: 0.3s ease
- Loading: Spinner CSS
- Form: Transitions sur focus

## 🔄 Lifecycle des Composants

### ProfileForm Lifecycle

```
Mount
  ├─ useForm initialize
  ├─ watch form state
  └─ render form

User Interaction
  ├─ Update input values
  ├─ Add/Remove items (skills, etc)
  └─ Real-time preview

Submit
  ├─ Validation
  ├─ Loading state
  ├─ API call (upsertProfile)
  ├─ Success/Error handling
  └─ Callback onSuccess
```

### SearchBar Lifecycle

```
Mount
  └─ Fetch filter options (skills, passions, languages)

User Interaction
  ├─ Toggle filters
  ├─ Enter search term
  └─ Click search

Parent Receives Filters
  └─ useProfiles re-fetches with new filters
```

## 📊 Performance

### Optimisations

1. **Client-side Filtering** : Les filtres JSONB complexes sont faits côté client
2. **Code Splitting** : Next.js split automatiquement les chunks
3. **Image Optimization** : Avatar images en tant que fichiers statiques
4. **CSS Modules** : Évite conflicts de styles
5. **Dynamic Imports** : Composants lourds chargés à la demande

### Caching

- Auth tokens stockés localement
- Profiles cachés dans React state
- Supabase gère les caches côté serveur

## 🚀 Déploiement

### Architecture de Déploiement

```
GitHub Repository
    ↓
Vercel (or Netlify)
    ↓
Build Process
    ├─ npm install
    ├─ npm run build
    └─ Optimize & Deploy
    ↓
Production Environment
    ├─ Next.js Server
    ├─ Static Assets (CDN)
    └─ Environment Variables
    ↓
Users Access Application
```

### Variables d'Environnement Requises

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxxxxxxxxxxxxx
SUPABASE_SERVICE_ROLE_KEY=xxxxxxxxxxxxxxxx (optionnel)
```

## 🔧 Configuration Supabase

### Settings Recommandés

1. **Auth**
   - Enable Email/Password auth
   - Email confirmation optional
   - Session expiry: 30 days

2. **Storage**
   - Bucket: `avatars` (public)
   - Bucket: `projects` (public)

3. **Database**
   - Enable RLS
   - Add policies
   - Backup enabled

4. **Security**
   - Enable CORS
   - Set allowed origins

## 📱 Responsive Breakpoints

```css
Mobile:    < 480px
Tablet:    480px - 768px
Desktop:   768px - 1200px
XL:        > 1200px
```

## 🔄 État Utilisateur (State Management)

### Global State via Hooks

```typescript
// useUser.ts
{
  user: AuthUser | null,
  userProfile: Profile | null,
  loading: boolean,
  error: string | null
}

// useProfiles.ts
{
  profiles: Profile[],
  loading: boolean,
  error: string | null
}
```

## 🧪 Testing (Recommandé pour Production)

```typescript
// __tests__/useUser.test.ts
describe('useUser', () => {
  it('should fetch user on mount', () => {
    // ...
  });
});

// __tests__/components/TalentCard.test.tsx
describe('TalentCard', () => {
  it('should render talent info', () => {
    // ...
  });
});
```

## 🐛 Debugging

### Outils Recommandés

1. **React DevTools** - Inspector components
2. **Redux DevTools** - Si vous ajoutez Redux
3. **Supabase Studio** - Vérifier données
4. **Network Tab** - Vérifier API calls
5. **Console** - Logs et errors

### Common Issues

| Problème | Solution |
|----------|----------|
| Auth ne fonctionne pas | Vérifier NEXT_PUBLIC_SUPABASE_URL et KEY |
| Profils vides | Vérifier RLS policies |
| Images ne chargent pas | Vérifier URLs et CORS |
| Lent | Vérifier requêtes N+1, utiliser indexing |

## 📖 Documentation Externe

- [Next.js Docs](https://nextjs.org)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org)
- [React Hook Form](https://react-hook-form.com)
- [CSS Modules](https://github.com/css-modules/css-modules)

---

**Architecture Last Updated**: December 2025
