# Architectures & patterns des systèmes agentiques — Master IA

Présentation sur les architectures et patterns des systèmes multi-agents construite avec [reveal.js](https://revealjs.com/).

**Intervenant :** Lucas BLIN

## 📚 Contenu du cours

### 🎯 Objectifs

- Comprendre ce qu'est un **système agentique** et ses motivations
- Explorer les **grands patterns d'architecture** utilisés aujourd'hui
- Analyser des **cas récents** (Meta-Prompting, AutoGen, ChatEval, Talker–Reasoner, AFlow, Self-Refine)
- Savoir **choisir** entre un agent et plusieurs, selon la tâche et le budget

Le cours porte sur les patterns organisationnels (superviseur, collaboratif, débat…), pas sur l'implémentation interne d'un agent (BDI, ReAct). Il prépare le TP Mastra de préparation de voyage, puis le cours suivant sur MCP et A2A (`../cours_mcp_a2a`).

### 📋 Plan du cours

1. **Introduction**
   - Qu'est-ce qu'un agent ?
   - Un agent LLM, concrètement (LLM, outils, mémoire, boucle)
   - Qu'est-ce qu'un système multi-agent (SMA) ?

2. **Histoire & fondements**
   - Quarante ans en une frise
   - Les débuts (1980–2000) : tableau noir, Contract Net, BDI
   - 2000–2020 : frameworks & normalisation (FIPA, JADE, SPADE, Jason) et leurs limites
   - Depuis 2023 : renaissance via les LLM (AutoGen, MetaGPT, CrewAI, LangGraph, Mastra)
   - De FIPA ACL à MCP et A2A

3. **Patterns d'architecture et études de cas**
   - Lire les patterns : qui parle à qui, qui décide de l'enchaînement, comment garantir la qualité
   - Chaque pattern : schéma, fiche (quand l'utiliser, à éviter si, coût, défaillance typique), étude de cas avec un résultat à retenir
   - **3.1 Superviseur / Orchestrateur** — cas : **Meta-Prompting** (2024)
   - **3.2 Collaboratif** — cas : **AutoGen** (Microsoft, 2023)
   - **3.3 Compétitif / Débat** — cas : **ChatEval** (2023)
   - **3.4 Dual / Talker–Reasoner** — cas : **Talker–Reasoner** (2024)
   - **3.5 Workflow** (statique, le pattern du TP) — cas : **AFlow** (2024), la recherche automatique de workflow
   - **3.6 Évaluateur et révision** (le pattern ajouté en TP) — cas : **Self-Refine** (2023) et ses limites
   - Deux autres patterns courants : routage / passage de relais, tableau noir
   - Synthèse : qui décide de la suite, coût en appels, risque principal

4. **Choisir une architecture**
   - Un agent ou plusieurs ? (coût et latence, complexité, robustesse, traçabilité)
   - Ce que disent les mesures : coût en tokens (Anthropic, 2025), modes d'échec (MAST, 2025)
   - Monter en complexité, marche par marche
   - Une règle de décision, avec l'ordre de grandeur du TP (2 → 4 appels LLM)
   - Principaux défis et pistes (dont évaluation et injection de prompt entre agents)
   - Bonne pratique transversale : les instructions (*Principled Instructions*, 2023)

5. **Conclusion & perspectives**
   - Points clés
   - Place au TP : un évaluateur vaut-il son coût ?
   - Ouvertures & pistes de recherche
   - Bibliographie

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

La présentation sera accessible à `http://localhost:8000`. reveal.js est servi depuis `node_modules` : aucune connexion Internet n'est nécessaire pendant le cours.

Les schémas sont des SVG en ligne dans `index.html`, stylés par les classes `.dg` de `css/custom.css`. Les fichiers de `images/` ne sont plus référencés par la présentation.

## 📖 Ressources et références

### Articles scientifiques

- **Contract Net Protocol** (Smith, 1980) ; **BDI Agents** (Rao & Georgeff, 1995)
- **Blackboard et LLM** (Han & Zhang, 2025) : [https://arxiv.org/pdf/2507.01701](https://arxiv.org/pdf/2507.01701)
- **Meta-Prompting** (Suzgun & Kalai, 2024) : [https://arxiv.org/pdf/2401.12954](https://arxiv.org/pdf/2401.12954)
- **AutoGen** (Wu et al., 2023) : [https://arxiv.org/pdf/2308.08155](https://arxiv.org/pdf/2308.08155)
- **ChatEval** (Chan et al., 2023) : [https://arxiv.org/pdf/2308.07201](https://arxiv.org/pdf/2308.07201)
- **Talker–Reasoner** (Christakopoulou et al., 2024) : [https://arxiv.org/pdf/2410.08328](https://arxiv.org/pdf/2410.08328)
- **AFlow** (Zhang et al., 2024) : [https://arxiv.org/pdf/2410.10762](https://arxiv.org/pdf/2410.10762)
- **Self-Refine** (Madaan et al., 2023) : [https://arxiv.org/pdf/2303.17651](https://arxiv.org/pdf/2303.17651)
- **LLMs Cannot Self-Correct Reasoning Yet** (Huang et al., 2023) : [https://arxiv.org/pdf/2310.01798](https://arxiv.org/pdf/2310.01798)
- **Principled Instructions** (Bsharat et al., 2023) : [https://arxiv.org/pdf/2312.16171](https://arxiv.org/pdf/2312.16171)
- **Why Do Multi-Agent LLM Systems Fail?** (Cemri et al., 2025) : [https://arxiv.org/pdf/2503.13657](https://arxiv.org/pdf/2503.13657)

### Retours d'ingénierie

- **Building effective agents** (Anthropic, 2024) : [https://www.anthropic.com/engineering/building-effective-agents](https://www.anthropic.com/engineering/building-effective-agents)
- **How we built our multi-agent research system** (Anthropic, 2025) : [https://www.anthropic.com/engineering/multi-agent-research-system](https://www.anthropic.com/engineering/multi-agent-research-system)

## 📄 Licence

MIT
