
## 🎨 POUR LE FRONTEND - Section guide de test

**Dans frontend/README.md** :

```markdown
## 🧪 Guide de test complet

### Étape 1: Vérifier l'installation
1. Ouvrez `http://localhost:5173`
2. Vous devriez voir la page de connexion
3. Vérifiez que le backend est accessible sur `http://localhost:8000`

### Étape 2: Test de l'inscription
1. Cliquez sur "Créer un compte"
2. Remplissez le formulaire :
   - **Nom complet** : John Doe
   - **Email** : john@example.com
   - **Mot de passe** : password123
   - **Confirmation** : password123
3. Cliquez sur "Créer le compte"

**Résultat attendu** : Redirection vers le dashboard avec message de succès.

### Étape 3: Test de la connexion
1. Déconnectez-vous
2. Sur la page de connexion :
   - **Email** : john@example.com
   - **Mot de passe** : password123
3. Cliquez sur "Se connecter"

**Résultat attendu** : Connexion réussie et redirection.

### Étape 4: Test des fonctionnalités des tâches

#### Créer une tâche
1. Cliquez sur "Nouvelle Tâche"
2. Remplissez le formulaire :
   - **Titre** : "Apprendre Vue.js"
   - **Description** : "Comprendre les composants et Pinia"
   - **Statut** : En attente
   - **Priorité** : Élevée
   - **Date d'échéance** : Demain
3. Cliquez sur "Créer"

**Résultat attendu** : La tâche apparaît dans la colonne "En attente".

#### Modifier une tâche
1. Cliquez sur l'icône "Modifier" (crayon) sur une tâche
2. Changez le statut en "En cours"
3. Cliquez sur "Mettre à jour"

**Résultat attendu** : La tâche se déplace vers la colonne "En cours".

#### Supprimer une tâche
1. Cliquez sur l'icône "Supprimer" (corbeille)
2. Confirmez la suppression

**Résultat attendu** : La tâche disparaît de la liste.

### Étape 5: Test des notifications
1. Créez une nouvelle tâche
2. Allez dans la page "Notifications" (icône cloche)
3. **Résultat attendu** : Une notification "Nouvelle tâche créée" apparaît

### Étape 6: Test de la déconnexion
1. Cliquez sur "Déconnexion"
2. **Résultat attendu** : Retour à la page de connexion