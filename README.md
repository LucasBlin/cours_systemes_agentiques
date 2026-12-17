# Architectures & patterns des systèmes agentiques — Master IA

Présentation Reveal.js locale sur les architectures et patterns des systèmes multi-agents, suivie d’un TP Mastra de préparation de voyage. C’est le premier cours de la série, avant « MCP & A2A » (`../cours_mcp_a2a`), « Déploiement & industrialisation d’un système IA » (`../cours_deploiement_cicd`) et « Automatiser le développement avec l’IA : tests et chaîne de QA » (`../cours_ia_tests_qa`).

Le cours porte sur les patterns organisationnels (superviseur, collaboratif, débat…), pas sur l’implémentation interne d’un agent (BDI, ReAct).

**Intervenant :** Lucas BLIN

## Objectifs

- Comprendre ce qu’est un **système agentique** et ses motivations
- Explorer les **grands patterns d’architecture** utilisés aujourd’hui
- Analyser des **cas récents** (Meta-Prompting, AutoGen, ChatEval, Talker–Reasoner, AFlow, Self-Refine)
- Savoir **choisir** entre un agent et plusieurs, selon la tâche et le budget

## Plan

1. **Introduction** : agent, agent LLM (LLM, outils, mémoire, boucle), système multi-agent (SMA)
2. **Histoire & fondements** : tableau noir, Contract Net, BDI ; FIPA, JADE, SPADE, Jason ; renaissance via les LLM (AutoGen, MetaGPT, CrewAI, LangGraph, Mastra) ; de FIPA ACL à MCP et A2A
3. **Patterns d’architecture et études de cas** : chaque pattern avec schéma, fiche (quand l’utiliser, à éviter si, coût, défaillance typique) et étude de cas
   - 3.1 Superviseur / Orchestrateur — **Meta-Prompting** (2024)
   - 3.2 Collaboratif — **AutoGen** (Microsoft, 2023)
   - 3.3 Compétitif / Débat — **ChatEval** (2023)
   - 3.4 Dual / Talker–Reasoner — **Talker–Reasoner** (2024)
   - 3.5 Workflow (statique, le pattern du TP) — **AFlow** (2024)
   - 3.6 Évaluateur et révision (le pattern ajouté en TP) — **Self-Refine** (2023) et ses limites
   - Routage / passage de relais, tableau noir ; synthèse
4. **Choisir une architecture** : un agent ou plusieurs, coût en tokens (Anthropic, 2025), modes d’échec (MAST, 2025), montée en complexité, règle de décision (2 → 4 appels LLM dans le TP), défis, *Principled Instructions* (2023)
5. **Conclusion & perspectives** : points clés, bibliographie
6. **TP** (1 h 30, en binôme) : un agent évaluateur améliore-t-il un itinéraire, et à quel coût ?

Les schémas sont des SVG en ligne dans `index.html`, stylés par les classes `.dg` de `custom.css`. Les fichiers de `images/` ne sont plus référencés par la présentation.

## Lancer

```bash
npm install
npm start
```

Ouvrir http://localhost:8000. Appuyer sur S pour les notes orateur. La présentation et ses dépendances sont locales après installation.

## Avant la séance

- Le TP est dans `tp/` : installation dans `tp/README.md`, guide élève dans `tp/GUIDE_ELEVES.md`, squelette dans `tp/src/`. Il demande Node.js 22.22+ et une clé API OpenAI (`tp/.env`, jamais commitée).
- La correction est dans `tp/correction/` (code complet, tests, `CORRIGE_TODO.md` et `COMPARAISON.md`). L’ancien corrigé Python est dans `tp/archive/`.
- Vérifier l’accès au modèle et les limites du compte OpenAI avant la séance : le mode `--llm` du TP entraîne des frais.

## Références

- **Contract Net Protocol** (Smith, 1980) ; **BDI Agents** (Rao & Georgeff, 1995)
- **Blackboard et LLM** (Han & Zhang, 2025) : https://arxiv.org/pdf/2507.01701
- **Meta-Prompting** (Suzgun & Kalai, 2024) : https://arxiv.org/pdf/2401.12954
- **AutoGen** (Wu et al., 2023) : https://arxiv.org/pdf/2308.08155
- **ChatEval** (Chan et al., 2023) : https://arxiv.org/pdf/2308.07201
- **Talker–Reasoner** (Christakopoulou et al., 2024) : https://arxiv.org/pdf/2410.08328
- **AFlow** (Zhang et al., 2024) : https://arxiv.org/pdf/2410.10762
- **Self-Refine** (Madaan et al., 2023) : https://arxiv.org/pdf/2303.17651
- **LLMs Cannot Self-Correct Reasoning Yet** (Huang et al., 2023) : https://arxiv.org/pdf/2310.01798
- **Principled Instructions** (Bsharat et al., 2023) : https://arxiv.org/pdf/2312.16171
- **Why Do Multi-Agent LLM Systems Fail?** (Cemri et al., 2025) : https://arxiv.org/pdf/2503.13657
- **Building effective agents** (Anthropic, 2024) : https://www.anthropic.com/engineering/building-effective-agents
- **How we built our multi-agent research system** (Anthropic, 2025) : https://www.anthropic.com/engineering/multi-agent-research-system

## Licence

MIT
