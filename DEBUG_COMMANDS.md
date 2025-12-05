📋 **COMMANDES DE DEBUG - RUN IN SUPABASE SQL EDITOR**

═══════════════════════════════════════════════════════════════════

## ✅ ÉTAPE 1: Vérifier les RLS Policies

Copie-colle dans SQL Editor et clique Run:

```sql
-- Voir toutes les policies sur profiles
SELECT schemaname, tablename, policyname, permissive, roles, qual, with_check
FROM pg_policies
WHERE tablename = 'profiles'
ORDER BY policyname;
```

Tu devrais voir 4 policies :
- [ ] profiles_are_public (SELECT)
- [ ] users_can_update_own_profile (UPDATE)
- [ ] users_can_insert_own_profile (INSERT)
- [ ] system_can_insert_profiles (INSERT)

**Si une est manquante → problème !**

═══════════════════════════════════════════════════════════════════

## ✅ ÉTAPE 2: Vérifier la Trigger

```sql
-- Voir la fonction
SELECT * FROM pg_proc WHERE proname = 'handle_new_user';

-- Voir la trigger
SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
```

Si l'une des deux n'existe pas → Exécute l'init.sql complet

═══════════════════════════════════════════════════════════════════

## ✅ ÉTAPE 3: Vérifier que les Profiles Existent

```sql
-- Voir combien de profiles existent
SELECT COUNT(*) as total_profiles FROM profiles;

-- Voir les details
SELECT id, user_id, fullname, created_at FROM profiles LIMIT 10;
```

═══════════════════════════════════════════════════════════════════

## ✅ ÉTAPE 4: Tester une Insertion Manuelle

```sql
-- Test: Créer un user de test (va échouer car pas d'email real)
-- Donc à la place, check juste les users existants

SELECT id, email, created_at FROM auth.users LIMIT 5;

-- Pour chaque user_id, vérifie si le profile existe
SELECT COUNT(*) as total_users FROM auth.users;
SELECT COUNT(*) as total_profiles FROM profiles;

-- Si total_users > total_profiles → profiles ne sont pas auto-créés !
```

═══════════════════════════════════════════════════════════════════

## ✅ ÉTAPE 5: Si la Trigger Ne Marche Pas

Exécute ce qui suit pour recréer les profiles manquants :

```sql
-- Créer les profiles pour les users existants
INSERT INTO public.profiles (user_id, fullname, bio, avatar_url, skills, passions, languages, projects)
SELECT 
  id, 
  '', 
  '', 
  NULL, 
  '[]'::jsonb, 
  '[]'::jsonb, 
  '[]'::jsonb, 
  '[]'::jsonb
FROM auth.users
WHERE id NOT IN (SELECT user_id FROM public.profiles WHERE user_id IS NOT NULL)
ON CONFLICT (user_id) DO NOTHING;

-- Vérifier que ça a marché
SELECT COUNT(*) FROM profiles;
```

═══════════════════════════════════════════════════════════════════

## 🧪 TEST COMPLET (À FAIRE DANS L'ORDRE)

1. [ ] Exécute les commands ci-dessus une par une
2. [ ] Prends des screenshots de chaque résultat
3. [ ] Note combien de policies tu vois
4. [ ] Note combien de users vs profiles
5. [ ] Si différent → Exécute ÉTAPE 5
6. [ ] Redémarre l'app : `npm run dev`
7. [ ] Crée un nouveau compte
8. [ ] Va en Dashboard
9. [ ] Remplis le profil
10. [ ] Clique "Enregistrer"
11. [ ] Vérifie en Supabase : Table Editor → profiles → la nouvelle ligne

═══════════════════════════════════════════════════════════════════

## 📝 Résultat Attendu

```
total_users: 3
total_profiles: 3
✅ Tous les users ont un profile

Après sauvegarde du profil:
fullname: "Nom De L'Utilisateur"
skills: [{name: "React", level: 3}, ...]
✅ Les données sont sauvegardées
```

═══════════════════════════════════════════════════════════════════

**Dis-moi les résultats et je corrige le problème ! 🎯**
