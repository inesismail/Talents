📖 **GUIDE: Comment Accepter une Collaboration**

═══════════════════════════════════════════════════════════════════

## 🎯 Étapes pour Accepter une Collaboration

### Étape 1: Accéder à la Page des Collaborations

1. **Connectez-vous** à votre compte
2. Cliquez sur **"💼 Collaborations"** dans la barre de navigation
   - Ou allez directement sur `/dashboard/collaborations`

### Étape 2: Voir les Demandes Reçues

Sur la page des collaborations, vous verrez trois sections :

1. **Demandes Reçues** ← C'est ici que vous acceptez
2. **Demandes Envoyées** (vos demandes en attente)
3. **Collaborations Acceptées** (les collaborations actives)

### Étape 3: Accepter une Demande

Dans la section **"Demandes Reçues"** :

1. **Trouvez la demande** que vous voulez accepter
2. Vous verrez :
   - Le nom de la personne qui a envoyé la demande
   - Son avatar (si disponible)
   - La date de la demande
   - Le message (si fourni)
   - Deux boutons : **"✓ Accepter"** et **"✕ Refuser"**

3. **Cliquez sur le bouton "✓ Accepter"** (bouton vert)

### Étape 4: Confirmation

Après avoir cliqué sur "Accepter" :

✅ **Message de succès** apparaît en haut de la page :
   - "✅ Collaboration acceptée avec [Nom de la personne] !"
   - Le message disparaît automatiquement après 5 secondes

✅ **La demande disparaît** de "Demandes Reçues"

✅ **La collaboration apparaît** dans "Collaborations Acceptées"

═══════════════════════════════════════════════════════════════════

## 🔍 Visualisation

```
┌─────────────────────────────────────────┐
│  💼 Mes Collaborations                  │
├─────────────────────────────────────────┤
│                                         │
│  ✅ Collaboration acceptée avec Jean !  │ ← Message de succès
│                                         │
├─────────────────────────────────────────┤
│  📥 Demandes Reçues                     │
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐ │
│  │ 👤 Marie Dupont                   │ │
│  │ 📅 15/01/2024                     │ │
│  │                                   │ │
│  │ "Bonjour, je cherche un partenaire│ │
│  │  pour un projet React..."         │ │
│  │                                   │ │
│  │ [✓ Accepter] [✕ Refuser]         │ │ ← Cliquez ici
│  └───────────────────────────────────┘ │
│                                         │
├─────────────────────────────────────────┤
│  ✅ Collaborations Acceptées            │
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐ │
│  │ 👤 Jean Martin                    │ │
│  │ ✓ Acceptée                        │ │
│  │ [Voir le profil]                  │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

═══════════════════════════════════════════════════════════════════

## ⚠️ Problèmes Courants

### Le bouton "Accepter" ne fonctionne pas

**Vérifications** :
1. Êtes-vous bien connecté ?
2. Y a-t-il un message d'erreur en rouge en haut de la page ?
3. Ouvrez la console du navigateur (F12) et regardez les erreurs

**Solution** : Vérifiez que la RLS policy pour UPDATE existe (voir `sql/add_connections_update_policy.sql`)

### Aucune demande reçue n'apparaît

**Causes possibles** :
1. Personne ne vous a encore envoyé de demande
2. Les demandes ont déjà été acceptées/refusées
3. Problème de chargement des données

**Solution** :
- Vérifiez la console du navigateur pour les erreurs
- Rafraîchissez la page
- Vérifiez dans Supabase que les connexions existent

### Le message de succès n'apparaît pas

**Vérifications** :
1. La collaboration a-t-elle bien été acceptée ? (vérifiez dans "Collaborations Acceptées")
2. Y a-t-il une erreur dans la console ?

**Note** : Si la collaboration apparaît dans "Collaborations Acceptées", c'est que ça a fonctionné, même si le message n'est pas apparu.

═══════════════════════════════════════════════════════════════════

## 🎬 Exemple Complet

1. **Jean** envoie une demande de collaboration à **Marie**
2. **Marie** se connecte et va sur `/dashboard/collaborations`
3. **Marie** voit la demande de **Jean** dans "Demandes Reçues"
4. **Marie** clique sur **"✓ Accepter"**
5. Un message apparaît : "✅ Collaboration acceptée avec Jean !"
6. La demande disparaît de "Demandes Reçues"
7. La collaboration apparaît dans "Collaborations Acceptées" pour **Marie**
8. **Jean** voit aussi la collaboration dans "Collaborations Acceptées"

═══════════════════════════════════════════════════════════════════

## 💡 Astuces

- **Voir le profil** : Cliquez sur "Voir le profil" pour voir les détails de la personne
- **Refuser** : Si vous ne voulez pas accepter, cliquez sur "✕ Refuser"
- **Message** : Lisez le message de la demande avant d'accepter
- **Notifications** : Les collaborations acceptées restent visibles dans la section dédiée

═══════════════════════════════════════════════════════════════════

## 🔧 Si ça ne marche pas

1. **Vérifiez la console** (F12) pour les erreurs
2. **Vérifiez Supabase** :
   - Table `connections` existe ?
   - RLS policy pour UPDATE existe ?
3. **Vérifiez que vous êtes connecté**
4. **Rafraîchissez la page**

**Besoin d'aide ?** Vérifiez le fichier `FIX_CONNECTIONS_LOADING.md` pour plus de détails.

