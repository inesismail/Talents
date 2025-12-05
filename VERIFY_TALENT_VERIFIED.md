🔍 **VÉRIFICATION: Badge "Talent Verified"**

═══════════════════════════════════════════════════════════════════

## ✅ État Actuel du Système

Le badge "Talent Verified" est implémenté dans le code :

1. **Affichage du badge** :
   - ✅ `TalentCard.tsx` - Affiche le badge sur les cartes
   - ✅ `VerifiedBadge.tsx` - Composant réutilisable
   - ✅ `profile/[id]/page.tsx` - Affiche sur les pages de profil
   - ✅ `dashboard/page.tsx` - Affiche dans le dashboard

2. **Filtrage** :
   - ✅ `SearchBar.tsx` - Case à cocher "Talents Verified uniquement"
   - ✅ `useProfiles.ts` - Filtre par `talent_verified = true`

3. **Page Admin** :
   - ✅ `/admin` - Interface pour vérifier/retirer le badge
   - ✅ `toggleVerified()` - Fonction pour changer le statut

═══════════════════════════════════════════════════════════════════

## ⚠️ PROBLÈME IDENTIFIÉ

**La RLS Policy bloque la mise à jour par l'admin !**

La policy actuelle `users_can_update_own_profile` ne permet qu'aux utilisateurs de modifier leur propre profil. L'admin ne peut pas modifier le champ `talent_verified` d'autres profils.

═══════════════════════════════════════════════════════════════════

## ✅ SOLUTION

### Étape 1: Ajouter la RLS Policy pour les Admins

1. Ouvre Supabase Studio : https://app.supabase.com
2. Va dans **SQL Editor**
3. Exécute le script : `sql/add_admin_verify_policy.sql`

Ou copie-colle ce SQL :

```sql
-- Add RLS Policy for admins to update talent_verified field
DROP POLICY IF EXISTS "admins_can_verify_talents" ON profiles;

CREATE POLICY "admins_can_verify_talents"
ON profiles FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM auth.users
    WHERE auth.users.id = auth.uid()
    AND (auth.users.email LIKE '%admin%' OR auth.users.email LIKE '%@cesi%')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM auth.users
    WHERE auth.users.id = auth.uid()
    AND (auth.users.email LIKE '%admin%' OR auth.users.email LIKE '%@cesi%')
  )
);
```

### Étape 2: Vérifier l'Accès Admin

Pour accéder à la page admin :
- L'email doit contenir "admin" OU se terminer par "@cesi"
- Exemple : `admin@example.com` ou `user@cesi.fr`

### Étape 3: Tester le Système

1. **Créer un compte admin** :
   - Crée un compte avec un email contenant "admin"
   - Exemple : `admin@test.com`

2. **Accéder à la page admin** :
   - Va sur `/admin`
   - Tu devrais voir la liste des profils

3. **Vérifier un talent** :
   - Clique sur "Vérifier" pour un profil
   - Le badge devrait apparaître

4. **Vérifier l'affichage** :
   - Va sur `/discover`
   - Coche "Talents Verified uniquement"
   - Seuls les profils vérifiés devraient apparaître

5. **Vérifier sur les cartes** :
   - Les profils vérifiés devraient avoir le badge "✓ Talent Verified"

═══════════════════════════════════════════════════════════════════

## 🔍 Diagnostic

### Vérifier les RLS Policies

Dans Supabase SQL Editor :

```sql
SELECT * FROM pg_policies 
WHERE tablename = 'profiles' 
AND policyname LIKE '%admin%' OR policyname LIKE '%verify%';
```

Tu devrais voir la policy `admins_can_verify_talents`.

### Vérifier les Données

```sql
-- Voir les profils vérifiés
SELECT id, fullname, talent_verified 
FROM profiles 
WHERE talent_verified = true;

-- Voir tous les profils
SELECT id, fullname, talent_verified 
FROM profiles;
```

### Vérifier dans la Console

1. Ouvre la console du navigateur (F12)
2. Va sur `/admin`
3. Clique sur "Vérifier" pour un profil
4. Regarde les logs :
   - `🔄 Toggling verified status...`
   - `✅ Profile updated successfully`

Si tu vois une erreur, copie le message d'erreur.

═══════════════════════════════════════════════════════════════════

## 🐛 Problèmes Courants

### Erreur: "new row violates row-level security policy"

**Cause** : La RLS policy pour les admins n'existe pas.

**Solution** : Exécute le script `sql/add_admin_verify_policy.sql`

### Le badge ne s'affiche pas

**Vérifications** :
1. Le champ `talent_verified` est bien à `true` dans Supabase ?
2. Le profil a bien un `id` ?
3. La console du navigateur montre des erreurs ?

### L'admin ne peut pas accéder

**Vérifications** :
1. L'email contient "admin" ou se termine par "@cesi" ?
2. Tu es bien connecté ?
3. La page `/admin` affiche "Accès Refusé" ?

═══════════════════════════════════════════════════════════════════

## 📝 Notes

- Le système vérifie l'email pour déterminer si un utilisateur est admin
- En production, utilisez un système de rôles plus robuste
- Le badge s'affiche automatiquement si `talent_verified = true`
- Le filtrage fonctionne avec la case à cocher dans la barre de recherche

