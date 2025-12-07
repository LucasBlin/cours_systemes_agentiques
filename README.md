# Systèmes Multi-Agents - Cours Master IUT

Cours complet sur les systèmes multi-agents construit avec [reveal.js](https://revealjs.com/).

## 📚 Contenu du cours

Ce cours couvre les concepts fondamentaux des systèmes multi-agents :

1. **Introduction / Présentation**
   - Définition d'un agent
   - Caractéristiques d'un agent intelligent
   - Types d'agents (simple, autonome, cognitif)
   - Systèmes multi-agents (SMA)

2. **Contexte historique et fondements**
   - Histoire et évolution des SMA
   - Fondements théoriques
   - Typologie des agents
   - Modèle BDI (Belief-Desire-Intention)
   - Environnements d'un SMA
   - Communication, coordination, organisation

3. **Les grands patterns d'architecture agentique**
   - Pattern Superviseur / Orchestrateur
   - Pattern Collaboratif
   - Pattern Compétitif / Débat
   - Pattern Dual / Talker–Reasoner
   - Pattern Évaluateur / Vérificateur
   - Pattern Workflow / Recherche de solution

4. **MAS vs LLM**
   - Comparaison des approches
   - Complémentarité et hybridation

5. **Implémentation - Cas concret**
   - Exemple de code : Système de gestion de tâches
   - Frameworks et outils

6. **Conclusion**
   - Points clés
   - Perspectives futures
   - Ressources

## 🚀 Démarrage rapide

### Prérequis

- Node.js (v18 ou supérieur recommandé)
- npm ou yarn

### Installation

```bash
# Installer les dépendances
npm install
```

### Lancer la présentation

```bash
# Démarrer le serveur de développement
npm start
# ou
npm run dev
```

La présentation sera accessible à `http://localhost:8000`

### Alternative : HTML direct

Vous pouvez aussi ouvrir `index.html` directement dans votre navigateur, mais certaines fonctionnalités peuvent nécessiter un serveur local.

## ⌨️ Contrôles de navigation

- **Flèches** : Naviguer entre les slides
- **ESC** : Mode aperçu
- **S** : Notes du présentateur
- **F** : Plein écran
- **B** : Pause / écran noir
- **Espace** : Slide suivante
- **Shift + Espace** : Slide précédente

## 📖 Structure pédagogique

Le cours est conçu pour une durée de **2 heures** et comprend :

- **Explications théoriques** avec définitions claires
- **Exemples concrets** et analogies
- **Schémas et diagrammes** pour visualiser les concepts
- **Exemples de code** pour l'implémentation
- **Exercices pratiques** (slides optionnelles)
- **QCM** pour vérifier la compréhension

## 🎨 Personnalisation

### Thèmes

Modifiez le thème en changeant le lien dans `index.html` :

```html
<!-- Thèmes disponibles : black, white, league, beige, sky, night, serif, simple, solarized -->
<link rel="stylesheet" href="node_modules/reveal.js/dist/theme/white.css" id="theme">
```

### Ajouter des slides

Éditez `index.html` et ajoutez de nouveaux éléments `<section>` dans le conteneur `<div class="slides">`.

### Styling

Personnalisez l'apparence en éditant `css/custom.css`.

## ✨ Fonctionnalités

- ✅ Design responsive
- ✅ Mise en évidence de la syntaxe du code
- ✅ Support des notes du présentateur
- ✅ Support Markdown (via plugins)
- ✅ Effets de transition multiples
- ✅ Slides verticales (imbriquées)
- ✅ Fragments animés pour la progression pédagogique
- ✅ Tableaux stylisés
- ✅ Boxes de mise en évidence

## 📝 Notes pédagogiques

- Les slides utilisent des **fragments** pour révéler progressivement le contenu
- Les **slides verticales** permettent de détailler certains concepts
- Les **exemples de code** sont prêts à être exécutés
- Les **exercices** sont disponibles en fin de présentation

## 🔗 Ressources

- [Documentation Reveal.js](https://revealjs.com/)
- [Exemples Reveal.js](https://revealjs.com/examples/)
- [Thèmes Reveal.js](https://revealjs.com/themes/)
- [JADE Framework](https://jade.tilab.com/)
- [LangChain Documentation](https://python.langchain.com/)
- [CrewAI](https://www.crewai.com/)

## 📄 Licence

MIT

