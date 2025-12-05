🔧 **FIX: Chargement des Connexions**

═══════════════════════════════════════════════════════════════════

## ⚠️ Problème

Les connexions ne se chargent pas et il n'y a rien dans la base de données.

## ✅ SOLUTIONS

### 1️⃣ Ajouter la RLS Policy pour UPDATE (IMPORTANT)

La table `connections` a besoin d'une policy pour permettre aux utilisateurs d'accepter/rejeter les demandes.

**Étapes :**

1. Ouvre Supabase Studio : https://app.supabase.com
2. Sélectionne ton projet
3. Va dans **SQL Editor** (à gauche)
4. Crée une nouvelle query
5. Copie et exécute ce SQL :

```sql
-- Add RLS Policy for updating connections
-- Users can update connections where they are the receiver (to accept/reject)
CREATE POLICY "users_can_update_received_connections"
ON connections FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = connections.receiver_id
    AND profiles.user_id = auth.uid()
  )
);
```

Ou utilise le fichier : `sql/add_connections_update_policy.sql`

### 2️⃣ Vérifier que les Tables Existent

Dans **SQL Editor**, exécute :

```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'connections');
```

Tu devrais voir les deux tables.

### 3️⃣ Vérifier les RLS Policies

```sql
SELECT * FROM pg_policies 
WHERE tablename = 'connections';
```

Tu devrais voir au moins 3 policies :
- `connections_are_public` (SELECT)
- `users_can_create_connections` (INSERT)
- `users_can_update_received_connections` (UPDATE) ← À ajouter si manquant

### 4️⃣ Tester avec des Données

Pour tester, crée une connexion manuellement :

```sql
-- Remplacer les UUIDs par de vrais IDs de profils de ta base
INSERT INTO connections (sender_id, receiver_id, status, message)
VALUES (
  'UUID_DU_PROFIL_EXPEDITEUR',
  'UUID_DU_PROFIL_RECEPTEUR',
  'pending',
  'Message de test'
);
```

### 5️⃣ Vérifier dans la Console du Navigateur

1. Ouvre la console du navigateur (F12)
2. Va sur `/dashboard/collaborations`
3. Regarde les logs dans la console
4. Tu devrais voir :
   - "Fetching connections for profile: [UUID]"
   - "Received connections: [...]"
   - "Sent connections: [...]"

### 6️⃣ Redémarrer l'App

```bash
Ctrl+C  (arrêter le serveur)
npm run dev
```

═══════════════════════════════════════════════════════════════════

## 🔍 Diagnostic

Si ça ne marche toujours pas :

1. **Vérifie la console du navigateur** pour les erreurs
2. **Vérifie les logs Supabase** dans le dashboard
3. **Vérifie que tu es bien connecté** (le profil doit exister)
4. **Vérifie les RLS policies** avec la requête ci-dessus

═══════════════════════════════════════════════════════════════════

## 📝 Notes

- Les connexions sont chargées automatiquement quand tu ouvres la page
- Si tu ne vois rien, c'est normal s'il n'y a pas encore de demandes
- Pour tester, envoie une demande depuis un autre compte ou crée-en une manuellement en SQL

