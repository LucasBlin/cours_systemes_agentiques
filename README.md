# Architectures & patterns des systèmes agentiques — Master IA

Présentation sur les architectures et patterns des systèmes multi-agents construite avec [reveal.js](https://revealjs.com/).

**Intervenant :** Lucas BLIN

## 📚 Contenu du cours

### 🎯 Objectifs

- Comprendre ce qu'est un **système agentique** et ses motivations
- Explorer les **grands patterns d'architecture** utilisés aujourd'hui
- Analyser des **cas récents** (AutoGen, Meta-Prompting, ChatEval, AFLOW)
- Comparer MAS et LLM monolithique ; envisager architectures hybrides

### 📋 Plan du cours

1. **Introduction**
   - Qu'est-ce qu'un agent ?
   - Qu'est-ce qu'un système agentique (MAS) ?
   - L'émergence de l'IA agentique moderne

2. **Contexte historique & fondements**
   - Les débuts (1980–2000) : Pionniers, Contract Net Protocol, Blackboard, BDI
   - 2000–2020 : frameworks & normalisation (FIPA, JADE, SPADE, Jason)
   - Depuis 2023 : renaissance via LLMs (AutoGen, MetaGPT, LangGraph)

3. **Grands patterns d'architecture agentique**
   - **3.1 Superviseur / Orchestrateur** : contrôle global, délégation de tâches
   - **3.2 Collaboratif** : échanges peer-to-peer entre agents
   - **3.3 Compétitif / Débat** : évaluation par débat et sélection
   - **3.4 Dual / Talker–Reasoner** : séparation latence basse / planification approfondie
   - **3.6 Workflow / Recherche de solutions** : optimisation de pipelines complexes

4. **MAS vs LLM**
   - Comparaison synthétique (coût, explicabilité, robustesse, adaptabilité)
   - Principaux défis du multi-agent

5. **Études de cas récents**
   - **AutoGen** (Microsoft, 2023) - Framework multi-agent conversationnel
   - **Meta-Prompting** (2024) - LLM orchestral avec décomposition de tâches
   - **ChatEval** (2023) - Évaluation multi-agent par débat
   - **AFLOW** (2024) - Optimisation automatique de workflows LLM via MCTS
   - **Principled instructions** (2024) - Optimisations des prompts

6. **Conclusion & perspectives**
   - Points clés
   - Ouvertures & pistes de recherche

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

## 📖 Ressources et références

### Articles scientifiques

- **AutoGen** : [https://arxiv.org/pdf/2308.08155](https://arxiv.org/pdf/2308.08155)
- **Meta-Prompting** : [https://arxiv.org/pdf/2401.12954](https://arxiv.org/pdf/2401.12954)
- **ChatEval** : [https://arxiv.org/pdf/2308.07201](https://arxiv.org/pdf/2308.07201)
- **AFLOW** : [https://arxiv.org/pdf/2410.10762](https://arxiv.org/pdf/2410.10762)
- **Principled Instructions** : [https://arxiv.org/pdf/2312.16171](https://arxiv.org/pdf/2312.16171)

## 📄 Licence

MIT
