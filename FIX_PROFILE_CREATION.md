🔧 **FIX: Créer un Profil - NE SUPPRIME RIEN**

═══════════════════════════════════════════════════════════════════

## ⚠️ Problème

La création de profil ne fonctionne plus. Il y a probablement un problème avec :
- Les RLS policies
- La trigger de création auto
- Ou les deux

## ✅ SOLUTION SANS DANGER

Ce script va :
✅ Réinitialiser les triggers/functions
✅ Réinitialiser les RLS policies
✅ **NE SUPPRIME PAS les tables**
✅ **NE SUPPRIME PAS les données**
✅ Crée les profiles manquants pour les users existants

═══════════════════════════════════════════════════════════════════

## 🚀 ÉTAPES

### 1️⃣ Ouvre Supabase Studio

https://app.supabase.com

### 2️⃣ Va dans SQL Editor

Clique sur **SQL Editor** (à gauche)

### 3️⃣ Crée une nouvelle query

Clique sur **New Query** ou **+**

### 4️⃣ Copie le script

Ouvre ce fichier : `sql/reset_clean.sql`

Copie **TOUT** le contenu

### 5️⃣ Colle dans l'éditeur SQL

Colle le contenu dans la fenêtre SQL Editor

### 6️⃣ Exécute

Clique **Run** (ou appuie sur Ctrl+Enter)

### 7️⃣ Vérifie le résultat

Tu devrais voir à la fin :
```
total_users | total_profiles | total_connections
    X       |       X        |        0
```

Si les nombres sont égaux → ✅ Ça marche !

### 8️⃣ Redémarre l'app

```bash
Ctrl+C  (pour arrêter le dev server)
npm run dev
```

### 9️⃣ Teste

1. Va sur http://localhost:3000
2. Crée un nouveau compte
3. Va au Dashboard
4. Remplis le profil
5. Clique "Enregistrer"

Si ça marche → ✅ Problème résolu !

═══════════════════════════════════════════════════════════════════

## 📊 Vérification

Après avoir cliqué "Enregistrer" le profil, va dans Supabase Studio:

**Table Editor** → **profiles**

Tu devrais voir une nouvelle ligne avec :
- ton nom
- tes compétences
- tes passions
- etc.

Si elle est là → ✅ Tout fonctionne !

═══════════════════════════════════════════════════════════════════

## 🆘 Si ça ne marche toujours pas

Dis-moi :
1. Est-ce que tu vois des erreurs en rouge dans SQL Editor ?
2. Quel message d'erreur ?
3. Combien de users vs profiles après le script ?

Je peux t'aider à diagnostiquer ! 🔍

═══════════════════════════════════════════════════════════════════
