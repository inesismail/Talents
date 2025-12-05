# Commandes Utiles

## Développement

```bash
# Démarrer le serveur de développement
npm run dev

# Vérifier les erreurs TypeScript
npm run lint

# Builder pour la production
npm run build

# Lancer en production
npm start
```

## Supabase CLI (optionnel)

```bash
# Installer Supabase CLI
npm install -g supabase

# Initialiser un projet Supabase local
supabase init

# Lier à votre projet distant
supabase link --project-ref votre-project-ref

# Voir la base de données locale
supabase db start

# Migrer la base de données
supabase db push

# Réinitialiser la base de données
supabase db reset
```

## Gestion des Profils Supabase

### Ajouter des données de test

```sql
-- Connectez-vous avec votre utilisateur de test, puis exécutez :
INSERT INTO profiles (user_id, fullname, bio, skills, passions, languages, talent_verified)
VALUES (
  'votre-user-id',
  'Jean Dupont',
  'Développeur Full Stack passionné',
  '[{"name": "React", "level": 5}, {"name": "TypeScript", "level": 4}]'::jsonb,
  '["IA", "Web3", "Design"]'::jsonb,
  '[{"name": "Français", "level": "C2"}, {"name": "Anglais", "level": "B2"}]'::jsonb,
  true
);
```

### Voir tous les profils

```sql
SELECT id, fullname, talent_verified, created_at FROM profiles ORDER BY created_at DESC;
```

### Mettre à jour un profil

```sql
UPDATE profiles 
SET talent_verified = true 
WHERE id = 'profile-id';
```

## Déploiement

### Sur Vercel

1. Push sur GitHub
2. Connectez votre repo sur Vercel
3. Ajoutez les variables d'environnement
4. Deploy automatique

```bash
vercel
```

### Sur Netlify

```bash
npm run build
```

Puis uploadez le dossier `.next` sur Netlify.

## Debugging

### Activer les logs Supabase

```typescript
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(url, key, {
  autoRefreshToken: true,
  persistSession: true,
  detectSessionInUrl: false,
});

// Logs détaillés
supabase.on("*", (event) => console.log(event));
```

### Vérifier l'authentification

```typescript
const { data: { user } } = await supabase.auth.getUser();
console.log("Utilisateur actuel:", user);
```

## Conseils

- ✅ Toujours vérifier les logs dans la console du navigateur (F12)
- ✅ Utiliser l'inspecteur Supabase pour vérifier les données
- ✅ Activer les CORS appropriés si nécessaire
- ✅ Tester localement avant de déployer
