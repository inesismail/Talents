🚀 **SETUP COMPLET - Carte des Talents CESI**

═══════════════════════════════════════════════════════════════════

## 📋 Étapes de Setup Complètes

### ÉTAPE 1️⃣: Réinitialiser la Base de Données

1. Ouvre Supabase Studio
2. Va dans **SQL Editor**
3. Crée une **New Query**
4. Copie le contenu de `sql/reset_clean.sql`
5. Colle dans l'éditeur
6. Clique **Run**
7. ✅ Attends la fin (tu verras les statistiques)

### ÉTAPE 2️⃣: Insérer les Données de Test

1. Va dans **SQL Editor** (ou crée une nouvelle Query)
2. Copie le contenu de `sql/seed_data.sql`
3. Colle dans l'éditeur
4. Clique **Run**
5. ✅ Tu devrais voir les 10 profils créés

### ÉTAPE 3️⃣: Vérifier les Données

Va dans **Table Editor** et regarde :

- [ ] **profiles** : Tu devrais voir 10 profils
  - Alexandre Martin (Verified ✅)
  - Marie Dubois (Verified ✅)
  - Thomas Leclerc (Verified ✅)
  - Sophie Laurent (Not Verified)
  - Lucas Moreau (Verified ✅)
  - Amara Kone (Not Verified)
  - Julien Bernard (Verified ✅)
  - Nadia Hassan (Verified ✅)
  - David Marchand (Not Verified)
  - Léa Rousseau (Verified ✅)

- [ ] **connections** : Tu devrais voir 3 connexions

### ÉTAPE 4️⃣: Redémarrer l'App

```bash
Ctrl+C   # Arrêter le dev server
npm run dev
```

### ÉTAPE 5️⃣: Tester la Platform

1. Va sur http://localhost:3000
2. Clique **Explorer les Talents**
3. Tu devrais voir tous les profils ! 🎉

═══════════════════════════════════════════════════════════════════

## 📊 Données Insérées

### Profils (10 Talents)

| Nom | Domaine | Verified | Compétences Principales |
|-----|---------|----------|----------------------|
| Alexandre Martin | Full Stack | ✅ | React, Node.js, TypeScript |
| Marie Dubois | UX/UI Design | ✅ | Figma, UI Design, Research |
| Thomas Leclerc | DevOps | ✅ | Kubernetes, Docker, AWS |
| Sophie Laurent | Data Science | ❌ | Python, ML, TensorFlow |
| Lucas Moreau | Mobile | ✅ | React Native, Swift |
| Amara Kone | Product Manager | ❌ | Product Strategy, Analytics |
| Julien Bernard | QA | ✅ | Selenium, Testing, Python |
| Nadia Hassan | Backend | ✅ | Java, Spring Boot, Microservices |
| David Marchand | Security | ❌ | Penetration Testing, Security Audit |
| Léa Rousseau | Frontend | ✅ | Vue.js, JavaScript, CSS |

### Connexions (3)

- Alexandre Martin → Marie Dubois (pending)
- Sophie Laurent → Thomas Leclerc (accepted)
- Lucas Moreau → Léa Rousseau (pending)

═══════════════════════════════════════════════════════════════════

## 🔍 Fonctionnalités à Tester

Après le setup, teste ces fonctionnalités :

### 1. Page d'Accueil
- [ ] Voir le nuage de compétences
- [ ] Voir les 4 features cards
- [ ] Cliquer sur une compétence

### 2. Page Découverte
- [ ] Voir tous les 10 profils
- [ ] Filtrer par compétences
- [ ] Filtrer par passions
- [ ] Filtrer par langues
- [ ] Voir le badge "Verified" sur les talents validés

### 3. Profil Individuel
- [ ] Cliquer sur un profil
- [ ] Voir tous les détails
- [ ] Voir les barres de compétences (niveau)
- [ ] Voir les projets

### 4. Dashboard
- [ ] Créer un nouveau compte
- [ ] Le profil auto-créé
- [ ] Aller au Dashboard
- [ ] Remplir le formulaire
- [ ] Enregistrer
- [ ] Voir les données en base

### 5. Admin Dashboard
- [ ] Voir la liste des talents
- [ ] Voir les statistiques
- [ ] Vérifier/Dévérifier un talent

═══════════════════════════════════════════════════════════════════

## ✅ Résultat Attendu

Après le setup :

```
Total Profiles: 10
Total Connections: 3
Verified Talents: 7
Pending Connections: 2

Profiles with React: 1
Total unique skills: 30+
Total unique languages: 10+
```

═══════════════════════════════════════════════════════════════════

## 🆘 Si ça ne marche pas

### Erreur: "Failed to run sql query"

**Solution** :
1. Exécute d'abord `sql/reset_clean.sql` complètement
2. Vérifie qu'il n'y a pas d'erreurs (tu verras "total_users = X")
3. Puis exécute `sql/seed_data.sql`

### Les données n'apparaissent pas

**Vérification** :
1. Va dans Supabase Table Editor
2. Clique sur "profiles"
3. Regarde si les 10 lignes sont là
4. Si non → Re-exécute `seed_data.sql`

### Les données disparaissent après refresh

**Cause** : Problème de RLS policies

**Solution** :
1. Re-exécute `reset_clean.sql` (qui recréé les policies)
2. Redémarre l'app

═══════════════════════════════════════════════════════════════════

## 📝 Notes

- Les user_id utilisés sont fictifs (00000000-0000-0000-0000-000000000001, etc.)
- Ils ne sont pas liés à de vrais utilisateurs auth
- Tu peux tester la création de profil en creant un compte (il créera un nouveau profile)
- Les données de test sont réalistes et complètes

═══════════════════════════════════════════════════════════════════

**Prêt à tester ? 🚀 Vas-y ! Et dis-moi si tout fonctionne ! ✅**
