🔧 **DIAGNOSTIC: Erreur 500 Supabase SignUp**

═══════════════════════════════════════════════════════════════════

## ❌ Problème Détecté

```
POST https://unoactddrdpfxdfxvofm.supabase.co/auth/v1/signup 500 (Internal Server Error)
```

Cela signifie que le serveur Supabase a rencontré une erreur interne lors de la création du compte.

═══════════════════════════════════════════════════════════════════

## 🔍 Causes Probables (dans l'ordre)

1. **Table `profiles` n'existe pas** ← PLUS PROBABLE
2. Authentification email mal configurée
3. Problème de RLS (Row Level Security)
4. Contrainte UNIQUE sur user_id

═══════════════════════════════════════════════════════════════════

## ✅ SOLUTION ÉTAPE PAR ÉTAPE

### Étape 1: Vérifier les Tables Supabase

1. Ouvre https://app.supabase.com
2. Sélectionne ton projet
3. Va dans **SQL Editor** (à gauche)
4. Copie et exécute ce SQL pour lister les tables:

```sql
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
```

Vérifie que tu vois:
  - [ ] `profiles`
  - [ ] `connections`

Si ces tables n'existent PAS → Continue Étape 2

### Étape 2: Créer les Tables

1. Dans **SQL Editor**
2. Clique sur **New Query**
3. Copie TOUT le contenu de `sql/init.sql` (de ton projet)
4. Colle dans l'éditeur SQL
5. Clique **Run** (ou Ctrl+Enter)

Attends que ça se termine (quelques secondes).

Vérification:
```sql
SELECT COUNT(*) FROM profiles;
SELECT COUNT(*) FROM connections;
```

Les deux devraient retourner `0`.

### Étape 3: Vérifier les RLS Policies

1. Va dans **Authentication** (à gauche)
2. Clique sur **Policies**
3. Vérifie que tu vois ces 4 policies pour `profiles`:
   - [ ] `profiles_are_public` (SELECT)
   - [ ] `users_can_update_own_profile` (UPDATE)
   - [ ] `users_can_insert_own_profile` (INSERT)

### Étape 4: Tester l'Authentification

1. Va dans **Authentication** (à gauche)
2. Clique sur **Providers**
3. Vérifie que **Email** est activé (toggle ON)
4. Descends et regarde **Email Templates**
   - Vérifie qu'il y a un template "Confirm signup"

### Étape 5: Redémarrer l'App

1. Arrête ton serveur: `Ctrl+C` dans le terminal
2. Redémarre: `npm run dev`
3. Essaie de créer un compte à nouveau

═══════════════════════════════════════════════════════════════════

## 🎯 Si ça marche maintenant

Tu devras probablement vérifier l'email pour confirmer ton compte. 
Supabase envoie un email avec un lien de confirmation.

Regarde dans:
- Ton inbox
- Ton dossier spam/junk
- Clique sur le lien "Confirm email"

Si tu ne reçois pas l'email:
- Vérifie tes paramètres SMTP de Supabase
- Ou désactive la confirmation email pour dev (voir Étape 3)

═══════════════════════════════════════════════════════════════════

## 🐛 Logs Pour Déboguer

Si ça ne marche toujours pas, partage:
1. Ouvre la console du navigateur (F12)
2. Va dans l'onglet **Console**
3. Copie le message d'erreur complet
4. Va dans **Network**
5. Cherche la requête `signup` en rouge
6. Clique dessus et regarde le **Response**

═══════════════════════════════════════════════════════════════════

## 📚 Commandes Utiles

```bash
# Redémarrer le dev server
npm run dev

# Voir les logs Node
npm run dev -- --verbose

# Nettoyer le cache
rm -r .next
npm run dev
```

═══════════════════════════════════════════════════════════════════

**Dis-moi à quelle étape tu es bloqué !** 📍
