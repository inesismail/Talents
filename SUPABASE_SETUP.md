# 🔧 Guide Configuration Supabase Complet

## Étape 1: Créer un Projet Supabase

### 1.1 Aller sur Supabase

1. Allez sur [https://supabase.com](https://supabase.com)
2. Cliquez sur **"Start your project"** ou connectez-vous
3. Cliquez sur **"New Project"**

### 1.2 Remplir le Formulaire

```
Project Name: cesi-talent-map
Database Password: [Générer un mot de passe fort]
Region: Europe (Nearest to you)
```

4. Cliquez sur **"Create new project"**
5. Attendez que le projet se déploie (2-3 minutes)

## Étape 2: Récupérer les Clés d'API

### 2.1 Accéder aux Paramètres

1. Dans le dashboard Supabase, cliquez sur votre projet
2. Allez dans **Settings** (engrenage en bas à gauche)
3. Cliquez sur **API**

### 2.2 Copier les Clés

Vous verrez 3 sections :

```
1. Project URL
   Copier la valeur → NEXT_PUBLIC_SUPABASE_URL

2. Project API Keys > anon public
   Copier la clé → NEXT_PUBLIC_SUPABASE_ANON_KEY

3. Project API Keys > service_role secret
   Copier la clé → SUPABASE_SERVICE_ROLE_KEY (optionnel)
```

### 2.3 Configurer .env.local

À la racine du projet, créez/éditez `.env.local` :

```
NEXT_PUBLIC_SUPABASE_URL=https://[votre-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Étape 3: Créer les Tables

### 3.1 Ouvrir l'Éditeur SQL

1. Dans le dashboard, allez sur **SQL Editor**
2. Cliquez sur **"New Query"**

### 3.2 Copier-Coller le Schéma

Copiez le contenu entier de `sql/init.sql` dans l'éditeur.

### 3.3 Exécuter

1. Appuyez sur `Ctrl+Enter` ou cliquez sur **"Run"**
2. Attendez que les tables soient créées
3. Vous devriez voir un message de succès

### 3.4 Vérifier les Tables

1. Allez sur **Table Editor** (dans la colonne gauche)
2. Vous devriez voir :
   - `profiles`
   - `connections`

## Étape 4: Configurer la Sécurité

### 4.1 Activer RLS

Pour chaque table (profiles, connections) :

1. Cliquez sur la table
2. Cliquez sur **"RLS"** en haut à droite
3. Assurez-vous que **"Enable RLS"** est activé

Les políces RLS ont déjà été créées par `init.sql`.

### 4.2 Vérifier les Politiques

1. Allez sur **Authentication** → **Policies**
2. Vérifiez que vous voyez les 4 policies pour `profiles`
3. Vérifiez que vous voyez les 2 policies pour `connections`

## Étape 5: Configurer l'Authentification

### 5.1 Email Configuration

1. Allez sur **Authentication** → **Providers**
2. Assurez-vous que **Email** est activé
3. Scroll down et copiez **"Disable email confirmations"** pour dev

### 5.2 Redirect URLs

1. Allez sur **Authentication** → **URL Configuration**
2. Sous **Redirect URLs**, ajoutez :

```
http://localhost:3000/auth/callback
http://localhost:3000/dashboard
https://votre-domaine.vercel.app/auth/callback
```

## Étape 6: Configurer le Storage (Optionnel)

### 6.1 Créer des Buckets

1. Allez sur **Storage**
2. Cliquez sur **"New Bucket"**
3. Créez deux buckets :

```
Bucket 1: avatars (Public)
Bucket 2: projects (Public)
```

### 6.2 Politique d'Accès

Pour chaque bucket, ajoutez les policies :

```sql
-- Allow public to read
CREATE POLICY "Public Access" ON "storage.objects"
FOR SELECT USING (bucket_id = 'avatars' or bucket_id = 'projects');

-- Allow authenticated users to upload
CREATE POLICY "Allow authenticated uploads" ON "storage.objects"
FOR INSERT WITH CHECK (auth.role() = 'authenticated');
```

## Étape 7: Tester la Connexion

### 7.1 Dans le Terminal

```bash
cd cesi-talent-map
npm install
npm run dev
```

### 7.2 Tester le Site

1. Ouvrez http://localhost:3000
2. Cliquez sur **"Inscription"**
3. Créez un compte avec un email valide
4. Si ça marche → Configuration OK ✓

## Étape 8: Ajouter des Données de Test

### 8.1 Via Supabase

1. Dans **Table Editor**, cliquez sur `profiles`
2. Cliquez sur **"Insert Row"**
3. Remplissez les données :

```json
{
  "user_id": "[Votre user ID]",
  "fullname": "Jean Dupont",
  "bio": "Dev Full Stack",
  "skills": [
    {"name": "React", "level": 5},
    {"name": "Python", "level": 4}
  ],
  "passions": ["IA", "Web3"],
  "languages": [
    {"name": "Français", "level": "C2"},
    {"name": "Anglais", "level": "B2"}
  ],
  "projects": [],
  "talent_verified": true
}
```

### 8.2 Où trouver user_id

1. Allez dans **Authentication** → **Users**
2. Cliquez sur votre utilisateur
3. Copiez l'**UUID** dans le champ **User** en haut

## Étape 9: Configuration Production

### 9.1 Déployer sur Vercel

```bash
git push origin main
```

### 9.2 Ajouter Variables d'Environnement

1. Allez sur votre projet Vercel
2. **Settings** → **Environment Variables**
3. Ajoutez :

```
NEXT_PUBLIC_SUPABASE_URL = https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJ...
```

4. **Re-deploy** the project

## Troubleshooting

### ❌ "Missing Supabase environment variables"

**Solution**: Vérifiez que `.env.local` existe et contient les bonnes valeurs.

### ❌ "Auth not working"

**Solution**: 
- Vérifiez que Email auth est activé
- Vérifiez les Redirect URLs
- Vérifiez les clés d'API

### ❌ "RLS policy violation"

**Solution**:
- Vérifiez que les policies sont activées
- Vérifiez que auth.uid() retourne l'ID correct
- Testez dans Supabase Studio

### ❌ "No tables found"

**Solution**:
- Exécutez `sql/init.sql` complet
- Vérifiez que la requête a s'est bien exécutée
- Refreshez la page

### ❌ "CORS Error"

**Solution**:
- Allez dans **Authentication** → **URL Configuration**
- Ajoutez votre domain à la liste blanche

## Checklist Final

- [ ] Projet Supabase créé
- [ ] Clés d'API copiées dans `.env.local`
- [ ] Tables créées (`init.sql` exécuté)
- [ ] RLS activé sur toutes les tables
- [ ] Email auth configuré
- [ ] Redirect URLs ajoutées
- [ ] `npm run dev` lance sans erreurs
- [ ] Inscription fonctionne
- [ ] Données de test ajoutées
- [ ] Production deployment testée

## Commandes Utiles

```bash
# Voir les tables
supabase db list

# Réinitialiser la base (dev only)
supabase db reset

# Voir les logs
supabase logs

# Tester l'auth
supabase auth list
```

## Support

Pour aide supplémentaire:
- [Docs Supabase](https://supabase.com/docs)
- [Supabase Discord Community](https://discord.supabase.com)
- Consultez le `SETUP_GUIDE.md` du projet

---

**Configuration Supabase Terminée ! 🎉**
