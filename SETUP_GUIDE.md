# 🎯 Carte des Talents CESI

Une plateforme moderne pour connecter les talents de la communauté CESI. Découvrez, partagez vos compétences et trouvez vos futurs collaborateurs.

## 🚀 Fonctionnalités

✅ **Authentification Sécurisée** - Inscription et connexion avec Supabase Auth
✅ **Profil Complet** - Présentez vos compétences, passions, projets et langues
✅ **Recherche Avancée** - Filtrez par compétences, passions, langues
✅ **Nuage de Compétences** - Visualisation interactive des talents
✅ **Badge Verified** - Reconnaissance des talents validés
✅ **Profils Publics** - Consultez les profils des autres talents
✅ **Dashboard Personnel** - Gérez votre profil en un seul lieu

## 🛠️ Stack Technique

- **Frontend** : Next.js 15+ avec TypeScript
- **Styling** : CSS Modules (pas de dépendances externes)
- **Backend** : Supabase (PostgreSQL + Auth)
- **Formulaires** : React Hook Form
- **Déploiement** : Vercel, Netlify ou auto-hébergé

## 📋 Prérequis

- Node.js 18+ 
- npm ou yarn
- Compte Supabase (gratuit)

## 🔧 Installation

### 1. Cloner le projet

```bash
git clone <votre-repo>
cd cesi-talent-map
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer Supabase

#### Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet (gratuit)
3. Attendez que le projet se déploie

#### Récupérer les clés

1. Dans le dashboard Supabase, allez dans **Settings → API**
2. Copiez :
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `Anon Key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `Service Role Key` → `SUPABASE_SERVICE_ROLE_KEY` (optionnel)

### 4. Configurer les variables d'environnement

Créez un fichier `.env.local` à la racine du projet :

```
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre-anon-key-ici
SUPABASE_SERVICE_ROLE_KEY=votre-service-role-key-ici
```

### 5. Initialiser la base de données

#### Option A : Via l'interface Supabase

1. Dans le dashboard Supabase, allez dans **SQL Editor**
2. Cliquez sur **New Query**
3. Copiez-collez le contenu de `sql/init.sql`
4. Cliquez sur **Run**

#### Option B : Via Supabase CLI

```bash
supabase link --project-ref votre-project-id
supabase db push
```

### 6. Lancer le projet

```bash
npm run dev
```

L'application sera accessible à `http://localhost:3000`

## 📁 Structure du Projet

```
src/
├── app/                          # Pages Next.js
│   ├── auth/
│   │   ├── login/               # Page de connexion
│   │   └── signup/              # Page d'inscription
│   ├── dashboard/               # Tableau de bord utilisateur
│   ├── discover/                # Découverte des talents
│   ├── profile/[id]/            # Profil public d'un talent
│   ├── layout.tsx               # Layout global
│   ├── page.tsx                 # Page d'accueil
│   └── globals.css              # Styles globaux
├── components/                   # Composants React réutilisables
│   ├── Navbar.tsx               # Barre de navigation
│   ├── Footer.tsx               # Pied de page
│   ├── ProfileForm.tsx          # Formulaire de profil
│   ├── TalentCard.tsx           # Carte d'un talent
│   ├── SkillCloud.tsx           # Nuage de compétences
│   ├── SearchBar.tsx            # Barre de recherche avancée
│   ├── VerifiedBadge.tsx        # Badge de vérification
│   └── *.module.css             # Styles des composants
├── hooks/                        # Hooks personnalisés
│   ├── useUser.ts               # Gestion de l'utilisateur
│   └── useProfiles.ts           # Gestion des profils
├── types/                        # Définitions TypeScript
│   └── index.ts                 # Types principaux
└── utils/                        # Utilitaires
    └── supabaseClient.ts        # Configuration Supabase

sql/
└── init.sql                      # Schéma de la base de données
```

## 🗄️ Schéma Base de Données

### Table `profiles`

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  fullname TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  skills JSONB,        -- [{ "name": "React", "level": 4 }]
  passions JSONB,      -- ["IA", "Design"]
  languages JSONB,     -- [{ "name": "Anglais", "level": "B2" }]
  projects JSONB,      -- [{ "title": "...", "description": "..." }]
  talent_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Table `connections`

```sql
CREATE TABLE connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES profiles(id),
  receiver_id UUID REFERENCES profiles(id),
  status TEXT DEFAULT 'pending', -- pending, accepted, rejected
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🎯 Utilisation

### Créer un Compte

1. Cliquez sur **Inscription**
2. Entrez email et mot de passe
3. Validez l'email (si configuré)

### Compléter le Profil

1. Accédez au **Tableau de Bord**
2. Cliquez sur **Modifier le Profil**
3. Remplissez :
   - Informations personnelles
   - Compétences techniques
   - Passions
   - Langues
   - Projets (optionnel)

### Découvrir les Talents

1. Allez sur **Découvrir les Talents**
2. Utilisez les filtres :
   - Recherche par nom/bio
   - Filtrer par compétences
   - Filtrer par passions
   - Filtrer par langues
   - Voir uniquement les talents vérifiés
3. Cliquez sur un profil pour voir les détails

### Envoyer un Message (à venir)

Les demandes de collaboration seront bientôt disponibles.

## 🔐 Sécurité

- Authentification via Supabase Auth
- Row Level Security (RLS) activé
- Profils modifiables uniquement par le propriétaire
- Admin peut valider les talents

## 🚀 Déploiement

### Déployer sur Vercel

```bash
npm install -g vercel
vercel
```

### Variables d'Environnement en Production

Ajoutez vos variables d'environnement dans les settings du projet :
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 📝 Scripts Disponibles

```bash
npm run dev       # Lancer le serveur de développement
npm run build     # Builder l'application
npm start         # Lancer l'application en production
npm run lint      # Vérifier la qualité du code
```

## 🐛 Troubleshooting

### Erreur d'authentification Supabase

```
Error: Missing Supabase environment variables
```

**Solution** : Vérifiez que le fichier `.env.local` existe et contient les bonnes clés.

### Les profils ne s'affichent pas

**Solution** : Vérifiez que :
1. La table `profiles` existe dans Supabase
2. Les données sont bien insérées
3. RLS est activé correctement

### Erreur "user_id not found"

**Solution** : Assurez-vous que la clé `NEXT_PUBLIC_SUPABASE_ANON_KEY` est correcte.

## 🤝 Contribuer

Les contributions sont les bienvenues ! Créez une issue ou un pull request.

## 📄 Licence

MIT

## 👨‍💻 Auteur

Créé pour le défi CESI Talent Map

## 📞 Support

Pour toute question : [votre-email@cesi.fr](mailto:votre-email@cesi.fr)

---

**Prêt à découvrir les talents de la communauté CESI ? Lancez l'application ! 🚀**
