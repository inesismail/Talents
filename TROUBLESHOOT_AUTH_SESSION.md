🔍 **DIAGNOSTIC: Auth Session Missing Error**

═══════════════════════════════════════════════════════════════════

## ❌ Problème Détecté

```
Auth session missing!
Error upserting profile: {}
```

Cela signifie que :
1. L'utilisateur s'est inscrit ✅
2. Mais la session n'est pas disponible quand on essaie de sauvegarder le profil ❌

## 🔧 Causes Possibles

1. **Trigger Supabase n'a pas créé le profil** (timing issue)
2. **Session pas rechargée après inscription**
3. **Profil INSERT fait échouer la trigger**
4. **RLS policy bloque l'insertion du trigger**

═══════════════════════════════════════════════════════════════════

## ✅ SOLUTION RAPIDE

### Option 1: Vérifier la Trigger (RECOMMANDÉ)

1. Ouvre Supabase Studio
2. Va dans **SQL Editor**
3. Exécute ce query pour tester la trigger :

```sql
-- Vérifier que la fonction existe
SELECT * FROM pg_proc WHERE proname = 'handle_new_user';

-- Vérifier que la trigger existe
SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';

-- Voir les logs d'erreur
SELECT * FROM pg_logs LIMIT 10;
```

### Option 2: Recréer la Trigger

Si elle n'existe pas, exécute dans **SQL Editor** :

```sql
-- Drop old trigger if exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Recreate function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, fullname, bio)
  VALUES (new.id, '', '');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Recreate trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### Option 3: Vérifier les Permissions

En Supabase Studio, va dans **Roles** et vérifie que :
- [ ] Service role peut insérer dans profiles table
- [ ] Trigger a les bonnes permissions

═══════════════════════════════════════════════════════════════════

## 🧪 TEST MANUEL

1. **Crée un utilisateur manuellement** :
   - Va dans **SQL Editor**
   - Exécute :

```sql
-- Test: Créer un user test
INSERT INTO auth.users (email, encrypted_password, email_confirmed_at)
VALUES ('test@example.com', 'hashed_password', NOW());

-- Vérifier si profil a été créé
SELECT * FROM profiles WHERE email = 'test@example.com';
```

Si le profil n'existe pas après le test → **la trigger ne marche pas**

═══════════════════════════════════════════════════════════════════

## 🔄 FIX ALTERNATIF (Sans Trigger)

Si la trigger pose problème, on peut créer le profil manuellement après signup.

**Dans `signup/page.tsx` :**

```typescript
if (authData.user) {
  // Créer le profil manuellement (sans attendre trigger)
  const { error: profileError } = await supabase
    .from('profiles')
    .insert({
      user_id: authData.user.id,
      fullname: '',
      bio: ''
    });
  
  if (profileError) {
    console.error('Profile creation failed:', profileError);
  }
  
  router.push("/dashboard");
}
```

## ✅ ÉTAPES À SUIVRE

1. **Vérifie la trigger** : Exécute les queries ci-dessus
2. **Si elle n'existe pas** : Récréé-la (Option 2)
3. **Réessaie l'inscription**
4. **Vérifie dans Supabase** : Table profiles doit avoir la nouvelle entrée
5. **Redémarre l'app** : `npm run dev`

═══════════════════════════════════════════════════════════════════

## 🎯 Prochaines Actions

- [ ] Vérifier que la trigger existe en Supabase
- [ ] Exécuter le SQL de recréation si nécessaire
- [ ] Essayer l'inscription à nouveau
- [ ] Vérifier les logs Supabase pour les erreurs
- [ ] Tester manuellement l'insertion de profile

**Dis-moi à quelle étape tu es bloqué !** 📍
