<div align="center">

<img src="assets/logo.png" width="96" alt="logo"/>

# Seeing to Search, Searching to See: A Survey of Multimodal Agentic Search

**Ming Dai**

[![Paper](https://img.shields.io/badge/📄_Paper-PDF-1F3A5F)](Multimodal_Agentic_Search_Survey.pdf)
[![Project Page](https://img.shields.io/badge/🌐_Project_Page-Website-2D6CB5)](https://dmmm1997.github.io/awesome-mmsearch/)
[![Interactive Guide](https://img.shields.io/badge/📖_Interactive_Guide-EN%2F中文-7B5CC4)](https://dmmm1997.github.io/awesome-mmsearch/survey_guide.html)
[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
![Papers](https://img.shields.io/badge/Papers-202-B98422)
![Updated](https://img.shields.io/badge/Updated-2026.12-2E7D74)

</div>

This repository accompanies our survey on **multimodal agentic search**, in which agents built on multimodal large language models answer questions by alternating perception and retrieval over many steps: they look at images, video frames and document pages, search the web and other sources, verify what they find against the evidence they keep, and deliver answers, reports or visual outputs that cite their evidence. We collect and categorize the papers discussed in the survey and will keep both the paper and this list up to date. Suggestions and pull requests are welcome.

## 📢 News

- **2026.12**: We release the survey and the curated paper list (202 papers).

## 📑 Contents

- [🔎 Overview](#-overview)
- [📝 Abstract](#-abstract)
- [🌿 Taxonomy](#-taxonomy)
- [📄 Paper List](#-paper-list)
  - [🧭 Harness Design (§3)](#-harness-design)
    - [Control Flow & Orchestration](#control-flow--orchestration)
    - [Action Space & Tools](#action-space--tools)
    - [Observation & Visual State](#observation--visual-state)
  - [🗂️ Data Construction (§4)](#-data-construction)
    - [Task Synthesis & Shortcuts](#task-synthesis--shortcuts)
    - [Adaptive Data & Environments](#adaptive-data--environments)
    - [Recursive Self-Improvement](#recursive-self-improvement)
  - [🎯 Training Paradigms (§5)](#-training-paradigms)
    - [Cold Start, SFT & Merging](#cold-start-sft--merging)
    - [RL Recipes & Stability](#rl-recipes--stability)
    - [Reward & Credit Assignment](#reward--credit-assignment)
    - [Distillation & Efficiency](#distillation--efficiency)
  - [⚖️ Evaluation & Trust (§6)](#-evaluation--trust)
    - [Benchmarks: Lookup, Browsing](#benchmarks-lookup-browsing)
    - [Benchmarks: Process, Reports](#benchmarks-process-reports)
    - [Verification & Citation](#verification--citation)
    - [Safety, Security & Privacy](#safety-security--privacy)
  - [🧩 Applications (§7)](#-applications)
    - [Video](#video)
    - [Documents & Workspaces](#documents--workspaces)
    - [Search for Generation](#search-for-generation)
    - [Vertical Domains](#vertical-domains)
- [🤝 Contributing](#-contributing)
- [📌 Citation](#-citation)

## 🔎 Overview

<p align="center"><img src="assets/overview.jpg" width="92%" alt="Overview"/></p>

The agent loop. The policy *decides* each step; it *looks* at visual evidence, *searches* for more and *verifies* new observations against its evidence memory; only when verification passes does it *deliver* an output that cites its evidence.

<p align="center"><img src="assets/architecture.jpg" width="92%" alt="Architecture"/></p>

## 📝 Abstract

Many questions can only be answered by looking: where a photo was taken, whether a chart supports a claim, what changed between two frames. Multimodal agentic search agents answer them by alternating perception and retrieval over many steps, cropping the region that matters, searching with it, checking what comes back, and citing the image that settles the answer. This survey organizes the field by where capability comes from: what the runtime **harness** supplies, what **data** and **training** build into the weights, how **evaluation** certifies the result, and what **applications** demand. Reading within-paper controlled comparisons rather than leaderboards, we argue five points. The harness sets the ceiling and training decides how close a policy gets, so reported numbers describe model–harness pairs. Task structure matters more than the RL algorithm: supervised data instill visual search behavior, and reinforcement learning mostly calibrates it. Task difficulty is a property of the task, the policy and the searchable world together, so training worlds must grow with their tasks. Most agents use vision once to name an entity and then reason in text, a *look-once-then-read* pattern sustained jointly by shortcut-solvable tasks, answer-only rewards and harness defaults. Behind all of these lies an *evidence-credit problem*: data, rewards and benchmarks credit the final answer but rarely the visual evidence that should support it. We close with testable open problems aimed at agents whose answers are verifiably grounded in what they see.

## 🌿 Taxonomy

<p align="center"><img src="assets/taxonomy.jpg" width="85%" alt="Taxonomy"/></p>

<p align="center"><img src="assets/evolution.jpg" width="95%" alt="Evolution"/></p>

## 📄 Paper List

Papers are organized by the five perspectives of the survey and by topic, newest first. Each work is placed under its primary contribution. Venue badges refer to the published version where one exists; otherwise the arXiv preprint is listed.

### 🧭 Harness Design

#### Control Flow & Orchestration
*Pipelines, routers, ReAct, typed multi-agent and hierarchical orchestration.*

- **RouteDRAG**: [RouteDRAG: Learning to Route and Control Agentic Execution for Multimodal Document RAG](https://arxiv.org/abs/2610.36444) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Omni-Decision**: [Omni-Decision: Evidence-Ledger Planning for Omni-Modal Agents](https://arxiv.org/abs/2607.11433) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TechRAG**: [TechRAG: Evidence-Gated Multimodal Agentic RAG for Technical Literature Reasoning](https://arxiv.org/abs/2606.01613) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Orchestra-o1**: [Orchestra-o1: Omnimodal Agent Orchestration](https://arxiv.org/abs/2606.13707) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/zfkarl/Orchestra-o1)
- **MM-R2**: [Reason Before You Retrieve: Agentic Planning for Multi-modal RAG](https://arxiv.org/abs/2607.22643) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **WikiSeeker**: [WikiSeeker: Rethinking the Role of Vision-Language Models in Knowledge-Based Visual Question Answering](https://arxiv.org/abs/2604.05818) ![Findings of ACL 2026](https://img.shields.io/badge/Findings_of_ACL_2026-1F3A5F) [[code]](https://github.com/zhuyjan/WikiSeeker)
- **DBAgent**: [Learning to Search: A Decision-Based Agent for Knowledge-Based Visual Question Answering](https://arxiv.org/abs/2604.07146) ![Findings of EMNLP 2026](https://img.shields.io/badge/Findings_of_EMNLP_2026-1F3A5F)
- **MM Planning Agent**: [Efficient Multimodal Planning Agent for Visual Question-Answering](https://arxiv.org/abs/2601.20676) ![Findings of IJCNLP-AACL 2026](https://img.shields.io/badge/Findings_of_IJCNLP--AACL_2026-1F3A5F)
- **QA-Dragon**: [QA-Dragon: Query-Aware Dynamic RAG System for Knowledge-Intensive Visual Question Answering](https://arxiv.org/abs/2508.05197) ![KDD Cup 2025](https://img.shields.io/badge/KDD_Cup_2025-1F3A5F) [[code]](https://github.com/jzzzzh/QA-Dragon)
- **E-Agent**: [Efficient Agent: Optimizing Planning Capability for Multimodal Retrieval Augmented Generation](https://arxiv.org/abs/2508.08816) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **OpenHands-Versa**: [Coding Agents with Multimodal Browsing are Generalist Problem Solvers](https://arxiv.org/abs/2506.03011) ![Findings of EACL 2026](https://img.shields.io/badge/Findings_of_EACL_2026-1F3A5F) [[code]](https://github.com/adityasoni9998/OpenHands-Versa)
- **CogPlanner**: [CogPlanner: Unveiling the Potential of Agentic Multimodal Retrieval Augmented Generation with Planning](https://arxiv.org/abs/2501.15470) ![SIGIR-AP 2025](https://img.shields.io/badge/SIGIR--AP_2025-1F3A5F)
- **MA-KBVQA**: [Multi-Agents Based on Large Language Models for Knowledge-based Visual Question Answering](https://arxiv.org/abs/2412.18351) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **OmniSearch**: [Benchmarking Multimodal Retrieval Augmented Generation with Dynamic VQA Dataset and Self-adaptive Planning Agent](https://arxiv.org/abs/2411.02937) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F) [[code]](https://github.com/Alibaba-NLP/OmniSearch)
- **ACN**: [A Learnable Agent Collaboration Network Framework for Personalized Multimodal AI Search Engine](https://arxiv.org/abs/2409.00636) ![MMGR 2024](https://img.shields.io/badge/MMGR_2024-1F3A5F)
- **WebVoyager**: [WebVoyager: Building an End-to-End Web Agent with Large Multimodal Models](https://arxiv.org/abs/2401.13919) ![ACL 2024](https://img.shields.io/badge/ACL_2024-1F3A5F) [[code]](https://github.com/MinorJerry/WebVoyager)
- **AVIS**: [AVIS: Autonomous Visual Information Seeking with Large Language Model Agent](https://arxiv.org/abs/2306.08129) ![NeurIPS 2023](https://img.shields.io/badge/NeurIPS_2023-1F3A5F)

#### Action Space & Tools
*Tool kits, crop-as-query, learned retrievers, domain tools.*

- **VHOP-Router**: [Learning to Route in Visual Space via Multi-Step Embedding Retrieval](https://arxiv.org/abs/2609.38743) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **BaRA**: [BaRA: Budget-constrained and Reliable Web Data Collection Agent](https://arxiv.org/abs/2607.00007) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/MLAI-Yonsei/BaRA-Agent)
- **GeoSearch**: [GeoSearch: Augmenting Worldwide Geolocalization with Web-Scale Reverse Image Search and Image Matching](https://arxiv.org/abs/2604.25390) ![SIGIR 2026](https://img.shields.io/badge/SIGIR_2026-1F3A5F) [[code]](https://github.com/tungduong0708/GeoSearch)
- **Thinking with Map**: [Thinking with Map: Reinforced Parallel Map-Augmented Agent for Geolocalization](https://arxiv.org/abs/2601.05432) ![Findings of ACL 2026](https://img.shields.io/badge/Findings_of_ACL_2026-1F3A5F) [[code]](https://amap-ml.github.io/Thinking-with-Map)
- **Vision Search Assistant**: [Vision Search Assistant: Empower Vision-Language Models as Multimodal Search Engines](https://arxiv.org/abs/2410.21220) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/cnzzx/VSA)
- **RIR**: [Reverse Image Retrieval Cues Parametric Memory in Multimodal LLMs](https://arxiv.org/abs/2405.18740) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/mi92/reverse-image-rag)

#### Observation & Visual State
*Screenshots, folding, addressable images, evidence ledgers and graphs.*

- **SAGE-VQA**: [SAGE-VQA: A Training-Free, Self-Evolving Agentic Framework with Grounded Evidence for Knowledge-Based Visual Question Answering](https://arxiv.org/abs/2611.19933) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MMGraph-Agent**: [MMGraph-Agent: Agentic Multimodal RAG via Cache-Inspired Multimodal Knowledge HyperGraphs](https://arxiv.org/abs/2611.10657) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/LHRLAB/MMGraph-Agent)
- **MM-ContextFold**: [MM-ContextFold: Context Folding for Multimodal Agentic Retrieval](https://arxiv.org/abs/2609.23121) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F) [[code]](https://github.com/iLearn-Lab/MM26-MMContextFold)
- **GraMRAG**: [GraMRAG: Orchestrating Multi-Agent Multi-Step Reasoning via Graph Memory with Reinforcement Learning](https://arxiv.org/abs/2609.14066) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **WeAgent-MMSearch**: [WeAgent-MMSearch: Native Text-Vision Interaction for Multimodal Search Agents](https://arxiv.org/abs/2608.28062) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://kkkaiaiai.github.io/WeAgent-MMSearch/)
- **Struct-Searcher**: [Struct-Searcher: Agentic Structural Thinking Advances Multimodal Deep Information Seeking](https://arxiv.org/abs/2606.07689) ![COLM 2026](https://img.shields.io/badge/COLM_2026-1F3A5F)
- **PhotoCraft**: [PhotoCraft: Agentic Reasoning with Hierarchical Self-Evolving Memory for Deep Image Search](https://arxiv.org/abs/2606.03099) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **POINTS-Seeker**: [POINTS-Seeker: An Open Recipe for Multimodal Search Agents with Visual Memory Management](https://arxiv.org/abs/2604.14029) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **LMM-Searcher**: [Towards Long-horizon Agentic Multimodal Search](https://arxiv.org/abs/2604.12890) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/RUCAIBox/LMM-Searcher)
- **MuSEAgent**: [MuSEAgent: A Multimodal Reasoning Agent with Stateful Experiences](https://arxiv.org/abs/2603.27813) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/DeepExperience/MuSEAgent)
- **VimRAG**: [VimRAG: Navigating Massive Visual Context in Retrieval-Augmented Generation via Multimodal Memory Graph](https://arxiv.org/abs/2602.12735) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/Alibaba-NLP/VRAG)
- **PMSR**: [Progressive Multimodal Search and Reasoning for Knowledge-Intensive Visual Question Answering](https://arxiv.org/abs/2509.00798) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F)

### 🗂️ Data Construction

#### Task Synthesis & Shortcuts
*Obfuscation, graph difficulty, evidence necessity, hardening.*

- **ModalSearcher**: [ModalSearcher: Weaving Visual Evidence into Autonomous Cross-Modal Deep Search](https://arxiv.org/abs/2611.06131) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Hans-M-Yin/ModalSearcher)
- **RACE**: [RACE: Learning Multimodal Search through Referential Abstraction and Compositional Evidence](https://arxiv.org/abs/2610.28382) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **OneSearch-VL**: [OneSearch-VL: Unified Multimodal Deep Research Agent for Image and Video](https://arxiv.org/abs/2610.12419) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/appletea233/OneSearch-VL)
- **MMSearch-OPD**: [MMSearch-OPD: Easy Made Hard, Hard Made Learnable for Long-Horizon Multimodal Search Agents](https://arxiv.org/abs/2610.22240) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DeepVoyager-VL**: [DeepVoyager-VL: Incentivizing Vision-in-the-Loop Search for Long-Horizon Multimodal Agents](https://arxiv.org/abs/2608.01827) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **UniBrowse**: [UNIBROWSE: A Data-to-Agent Framework for Multimodal BrowseComp](https://arxiv.org/abs/2607.10557) ![Findings of EMNLP 2026](https://img.shields.io/badge/Findings_of_EMNLP_2026-1F3A5F)
- **Visual-Seeker**: [Visual-Seeker: Towards Visual-Native Multimodal Agentic Search via Active Visual Reasoning](https://arxiv.org/abs/2606.15231) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/ZhengboZhang/Visual-Seeker)
- **MTA-Agent**: [MTA-Agent: An Open Recipe for Multimodal Deep Search Agents](https://arxiv.org/abs/2604.06376) ![COLM 2026](https://img.shields.io/badge/COLM_2026-1F3A5F) [[code]](https://github.com/SalesforceAIResearch/MTA-Agent)
- **VSearcher**: [VSearcher: Long-Horizon Multimodal Search Agent via Reinforcement Learning](https://arxiv.org/abs/2603.02795) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/Ruiyang-061X/VSearcher)
- **MM-DeepResearch**: [MM-DeepResearch: A Simple and Effective Multimodal Agentic Search Baseline](https://arxiv.org/abs/2603.01050) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/HJYao00/MM-DeepResearch)
- **REDSearcher**: [REDSearcher: A Scalable and Cost-Efficient Framework for Long-Horizon Search Agents](https://arxiv.org/abs/2602.14234) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **WebWatcher**: [WebWatcher: Breaking New Frontier of Vision-Language Deep Research Agent](https://arxiv.org/abs/2508.05748) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[code]](https://github.com/Alibaba-NLP/WebAgent)

#### Adaptive Data & Environments
*Self-evolving data, offline engines, simulators.*

- **VideoResearchAgent**: [VideoResearchAgent: Grounded Task Synthesis and Sim-to-Real RL for Open-Web Video Research](https://arxiv.org/abs/2610.04911) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Ralph-Zhou/VideoResearchAgent)
- **SearchGen**: [Search Beyond What Can Be Taught: Evolving the Knowledge Boundary in Agentic Visual Generation](https://arxiv.org/abs/2607.05382) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://haozheh3.github.io/SearchGen)
- **SearchEyes**: [SearchEyes: Towards Frontier Multimodal Deep Search Intelligence via Search World Simulation](https://arxiv.org/abs/2607.05943) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Frostlinx/SearchEyes)
- **ODE**: [Towards On-Policy Data Evolution for Visual-Native Multimodal Deep Search Agents](https://arxiv.org/abs/2605.10832) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/JoeYing1019/ODE)
- **DocArena**: [DocArena: Turning Raw Documents into Controllable Training Environments for Document Search Agents](https://arxiv.org/abs/2606.26122) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)

#### Recursive Self-Improvement
*Self-play, world expansion and self-improving loops that regenerate tasks, evidence or tools as the policy improves.*

- **ToolSmith**: [ToolSmith: An Automatic Tool-Generation Framework for Multimodal Search Agents](https://arxiv.org/abs/2611.31198) ![Findings of EMNLP 2026](https://img.shields.io/badge/Findings_of_EMNLP_2026-1F3A5F)
- **Search-RSI**: [Search-RSI: Expanding Search Worlds Along Multimodal Agents' Capability Frontier](https://arxiv.org/abs/2611.27780) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ZEST-Search**: [Heterogeneous Co-Evolution Learning for Tool-Efficient Search Agents with Zero Labels](https://arxiv.org/abs/2610.39682) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RSIPO**: [RSIPO: Recursive Self-Improving Policy Optimization for Agentic Reinforcement Learning via Skill-Policy Co-Evolution](https://arxiv.org/abs/2610.15772) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MTA-Zero**: [MTA-Zero: Self-Improving Multimodal Deep Search via Online QA-Solver Co-training](https://arxiv.org/abs/2610.33799) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Marvo**: [Self-Evolving Visual Agent via Margin Reward](https://arxiv.org/abs/2610.15084) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **EnvEvo**: [Environment Evolution for Terminal Agents](https://arxiv.org/abs/2609.04128) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SearchMaster**: [SearchMaster: Grounded and Regulated Self-Play for Search Agents](https://arxiv.org/abs/2608.01822) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/WentaoTan/SearchMaster)
- **SESA**: [Self-Play Meets Skill Evolution: Self-Evolving Search Agents that Pose, Solve, and Remember](https://arxiv.org/abs/2607.29468) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Zenghuang-Fu/SESA-Self-Evolving-Search-Agents)
- **AREX**: [AREX: Towards a Recursively Self-Improving Agent for Deep Research](https://arxiv.org/abs/2607.21461) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Agent-World**: [Agent-World: Scaling Real-World Environment Synthesis for Evolving General Agent Intelligence](https://arxiv.org/abs/2604.18292) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Dr. Zero**: [Dr. Zero: Self-Evolving Search Agents without Training Data](https://arxiv.org/abs/2601.07055) ![COLM 2026](https://img.shields.io/badge/COLM_2026-1F3A5F)

### 🎯 Training Paradigms

#### Cold Start, SFT & Merging
*Teacher distillation, mid-training, merging.*

- **EviRover**: [EviRover: Reinforcing Agentic Perception Beyond a Glance](https://arxiv.org/abs/2609.40230) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/kxfan2002/evirover)
- **LiteSearch-VL**: [LiteSearch-VL: Small Multimodal Search Agents via Trajectory Distillation and Synthetic Step-DPO](https://arxiv.org/abs/2608.29357) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **OBM**: [Securing the Floor and Raising the Ceiling: A Merging-based Paradigm for Multi-modal Search Agents](https://arxiv.org/abs/2603.01416) ![REALM 2026](https://img.shields.io/badge/REALM_2026-1F3A5F)
- **Skywork-R1V4**: [Skywork-R1V4: Toward Agentic Multimodal Intelligence through Interleaved Thinking with Images and DeepResearch](https://arxiv.org/abs/2512.02395) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/SkyworkAI/Skywork-R1V)
- **DeepMMSearch-R1**: [DeepMMSearch-R1: Empowering Multimodal LLMs in Multimodal Web Search](https://arxiv.org/abs/2510.12801) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)

#### RL Recipes & Stability
*GRPO-family optimizers, collapse modes, fatal rollouts.*

- **Long-MDR**: [Long-MDR: Long-Context Reinforcement Learning for Multimodal Deep-Research Agents](https://arxiv.org/abs/2610.05195) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/navileon/Long-MDR)
- **SimpleSearch-VL**: [SimpleSearch-VL: A Simple Recipe for Multimodal Agentic Deep Search](https://arxiv.org/abs/2606.31504) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/AQ-MedAI/SimpleSearch-VL)
- **ProMSA**: [ProMSA:Progressive Multimodal Search Agents for Knowledge-Based Visual Question Answering](https://arxiv.org/abs/2606.27974) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/DingWu1021/Promsa)
- **OpenSearch-VL**: [OpenSearch-VL: An Open Recipe for Frontier Multimodal Search Agents](https://arxiv.org/abs/2605.05185) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/shawn0728/OpenSearch-VL)
- **DR-MMSearchAgent**: [DR-MMSearchAgent: Deepening Reasoning in Multimodal Search Agents](https://arxiv.org/abs/2604.19264) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F)
- **Vision-DeepResearch**: [Vision-DeepResearch: Incentivizing DeepResearch Capability in Multimodal Large Language Models](https://arxiv.org/abs/2601.22060) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/Osilly/Vision-DeepResearch)
- **M3Searcher**: [M$^3$Searcher: Modular Multimodal Information Seeking Agency with Retrieval-Oriented Reasoning](https://arxiv.org/abs/2601.09278) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SenseNova-MARS**: [SenseNova-MARS: Empowering Multimodal Agentic Reasoning and Search via Reinforcement Learning](https://arxiv.org/abs/2512.24330) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/OpenSenseNova/SenseNova-MARS)
- **MindWatcher**: [MindWatcher: Toward Smarter Multimodal Tool-Integrated Reasoning](https://arxiv.org/abs/2512.23412) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/TIMMY-CHAN/MindWatcher)
- **DeepEyesV2**: [DeepEyesV2: Toward Agentic Multimodal Model](https://arxiv.org/abs/2511.05271) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[code]](https://visual-agent.github.io/)
- **MMSearch-R1**: [MMSearch-R1: Incentivizing LMMs to Search](https://arxiv.org/abs/2506.20670) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F) [[code]](https://github.com/EvolvingLMMs-Lab/multimodal-search-r1)
- **Visual-ARFT**: [Visual Agentic Reinforcement Fine-Tuning](https://arxiv.org/abs/2505.14246) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/Liuziyu77/Visual-RFT/tree/main/Visual-ARFT)
- **SearchExpert**: [Enhancing LLMs' Reasoning-Intensive Multimedia Search Capabilities through Fine-Tuning and Reinforcement Learning](https://arxiv.org/abs/2505.18831) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)

#### Reward & Credit Assignment
*Process, verification and perceptual rewards; tool, evidence and turn credit.*

- **RubricSrch**: [RubricSearch: Learning Multimodal Agentic Search from Rubric Rewards and Experience-Conditioned Self-Distillation](https://arxiv.org/abs/2611.39664) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RPF Co-evo**: [Synergizing Evidence Retrieval and Utilization for Self-Improving Multimodal Scientific Document Reasoning](https://arxiv.org/abs/2611.22837) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Neos**: [Neos: Learning to Interleave Search and Visual Reasoning](https://arxiv.org/abs/2610.17043) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Accio-Lab/Neos)
- **MRC-MMAgent**: [MRC-MMAgent: Reinforcement Learning for Multi-Role Collaboration in Multimodal Tool-Using Agents](https://arxiv.org/abs/2610.39324) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SVRL**: [Eliciting Self-Verification in Multimodal Reasoning Agents with Reinforcement Learning](https://arxiv.org/abs/2609.08025) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://vishwassathish.github.io/projects/svrl/)
- **NTEP-R**: [Making Every Tool Call Count: Necessary Tool-Evidence Path Rewards for Agentic Vision-Language Models](https://arxiv.org/abs/2609.03493) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **AdaVDR**: [AdaVDR: Adaptive Tool Use and Reflection for Video Deep Research](https://arxiv.org/abs/2608.25559) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Accio-Lab/AdaVDR)
- **VSeek**: [Incentivizing Vision Language Models to Search for Long Video Question Answering](https://arxiv.org/abs/2607.02959) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://utaustin-swarmlab.github.io/VSeek)
- **VideoSearcher**: [VideoSearcher: Empowering Video Deep Research with Multi-Tool Agentic Reasoning via Reinforcement Learning](https://arxiv.org/abs/2607.02927) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://github.com/Stephen-gzk/VideoSearcher)
- **MMAgent-R2**: [MMAgent-R$^2$: Learning to Rerank and Reject for Agentic mRAG](https://arxiv.org/abs/2607.07383) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **TAPO**: [TAPO: Tool-Aware Policy Optimization via Credit Transfer for Multimodal Search Agents](https://arxiv.org/abs/2606.05784) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **REVERSE**: [REVERSE: Reinforcing Evidence Verification and Search for Agentic Image geo-localization](https://arxiv.org/abs/2605.26861) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/yonglleee/REVERSE)
- **ProMMSearchAgent**: [ProMMSearchAgent: A Generalizable Multimodal Search Agent Trained with Process-Oriented Rewards](https://arxiv.org/abs/2604.20486) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ICA**: [ICA: Information-Aware Credit Assignment for Visually Grounded Long-Horizon Information-Seeking Agents](https://arxiv.org/abs/2602.10863) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://github.com/pc-inno/ICA_MM_deepsearch)
- **Med-RwR**: [Proactive Reasoning-with-Retrieval Framework for Medical Multimodal Large Language Models](https://arxiv.org/abs/2510.18303) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/xmed-lab/Med-RwR)

#### Distillation & Efficiency
*On-policy distillation, calibrated and cheap search.*

- **SSR**: [Selection-Based Structured Reasoning: Toward Efficient Multimodal Search Agents](https://arxiv.org/abs/2610.01892) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[project]](https://zfy0314.github.io/ssr-webpage/)
- **Pistis**: [Pistis Technical Report](https://arxiv.org/abs/2609.28554) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://pististeam.github.io/)
- **HyperEyes**: [HyperEyes: Dual-Grained Efficiency-Aware Reinforcement Learning for Parallel Multimodal Search Agents](https://arxiv.org/abs/2605.07177) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/DeepExperience/HyperEyes)

### ⚖️ Evaluation & Trust

#### Benchmarks: Lookup, Browsing
*Entity lookup to visual-native browsing.*

- **VisSearch-Bench**: [VisSearch-Bench: Evaluating Long Horizon Visual Search in Multimodal Agents](https://arxiv.org/abs/2611.04894) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/antins-labs/VisSearch-Bench-v1)
- **VC-VQA**: [Beyond Entity Recognition: Vision-Centric Knowledge Visual Question Answering](https://arxiv.org/abs/2611.25680) ![EACL 2027](https://img.shields.io/badge/EACL_2027-1F3A5F)
- **HyperBrowseComp**: [HyperBrowseComp: A Multilingual and Multimodal Stress Test for Web-Browsing Agents](https://arxiv.org/abs/2610.03574) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://HyperBrowseComp.github.io/)
- **EviScene**: [EviScene: Beyond "Is It AI?" for Agentic Image Factuality Assessment](https://arxiv.org/abs/2610.14609) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/wangzian828/EVISCENE)
- **NoteVQA**: [NoteVQA: Benchmarking VLMs on Real-Life Questions from Human Communities](https://arxiv.org/abs/2609.15695) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/AllSpark-Research/notevqa)
- **VisDocAgentBench**: [VisDocAgentBench: Benchmarking Agents for Visually Rich Document Retrieval](https://arxiv.org/abs/2608.17889) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://hulx2002.github.io/VisDocAgentBench)
- **CrossModalQA**: [CrossModalQA: A Cross-modal and Multi-hop Benchmark for Multimodal Retrieval-augmented Generation](https://arxiv.org/abs/2609.05518) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VistaHop**: [VistaHop: Benchmarking Long-Horizon Visual DeepSearch](https://arxiv.org/abs/2606.03273) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **EVID-Bench**: [When Seeing Is Not Believing -- A Benchmark for Search-Grounded Video Misinformation Detection](https://arxiv.org/abs/2606.04098) ![Findings of EMNLP 2026](https://img.shields.io/badge/Findings_of_EMNLP_2026-1F3A5F) [[code]](https://github.com/yutao1024/EVID-Bench)
- **WebEye**: [From Web to Pixels: Bringing Agentic Search into Visual Perception](https://arxiv.org/abs/2605.12497) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/yangbokang/Pixel-Searcher)
- **SVFSearch**: [SVFSearch: A Multimodal Knowledge-Intensive Benchmark for Short-Video Frame Search in the Gaming Vertical Domain](https://arxiv.org/abs/2605.17946) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/SVFSearch/SVFSearch-code)
- **Omni-DeepSearch**: [Omni-DeepSearch: A Benchmark for Audio-Driven Omni-Modal Deep Search](https://arxiv.org/abs/2605.08762) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/yutao1024/Omni-DeepSearch)
- **InterLV-Search**: [InterLV-Search: Benchmarking Interleaved Multimodal Agentic Search](https://arxiv.org/abs/2605.07510) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/hbhalpha/InterLV-Search-Bench)
- **FIKA-Bench**: [FIKA-Bench: From Fine-grained Recognition to Fine-Grained Knowledge Acquisition](https://arxiv.org/abs/2605.13193) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://ligeng0197.github.io/FIKA-Bench.github.io/)
- **MERRIN**: [MERRIN: A Benchmark for Multimodal Evidence Retrieval and Reasoning in Noisy Web Environments](https://arxiv.org/abs/2604.13418) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://merrin-benchmark.github.io)
- **M3-VQA**: [M$^3$-VQA: A Benchmark for Multimodal, Multi-Entity, Multi-Hop Visual Question Answering](https://arxiv.org/abs/2604.25122) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F) [[code]](https://github.com/CASIA-IVA-Lab/M3VQA)
- **GeoBrowse**: [GeoBrowse: A Geolocation Benchmark for Agentic Tool Use with Expert-Annotated Reasoning Traces](https://arxiv.org/abs/2604.04017) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/ornamentt/GeoBrowse)
- **Agentic-MME**: [Agentic-MME: What Agentic Capability Really Brings to Multimodal Intelligence?](https://arxiv.org/abs/2604.03016) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/ChoS3nE11ven/Agentic-MME)
- **VisBrowse-Bench**: [VisBrowse-Bench: Benchmarking Visual-Native Search for Multimodal Browsing Agents](https://arxiv.org/abs/2603.16289) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/ZhengboZhang/VisBrowse-Bench)
- **VDR-Bench**: [Vision-DeepResearch Benchmark: Rethinking Visual and Textual Search for Multimodal Large Language Models](https://arxiv.org/abs/2602.02185) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Osilly/Vision-DeepResearch)
- **V-QPP-Bench**: [Fix Before Search: Benchmarking Agentic Query Visual Pre-processing in Multimodal Retrieval-augmented Generation](https://arxiv.org/abs/2602.13179) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/phycholosogy/VQQP_Bench)
- **SUPERGLASSES**: [SUPERGLASSES: Benchmarking Vision Language Models as Intelligent Agents for AI Smart Glasses](https://arxiv.org/abs/2602.22683) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://huggingface.co/datasets/xandery/SuperGlasses)
- **BrowseComp-V3**: [BrowseComp-$V^3$: A Visual, Vertical, and Verifiable Benchmark for Multimodal Browsing Agents](https://arxiv.org/abs/2602.12876) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VideoDR**: [Watching, Reasoning, and Searching: A Video Deep Research Benchmark on Open Web for Agentic Video Reasoning](https://arxiv.org/abs/2601.06943) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/QuantaAlpha/VideoDR-Benchmark)
- **MMSearch-Plus**: [MMSearch-Plus: Benchmarking Provenance-Aware Search for Multimodal Browsing Agents](https://arxiv.org/abs/2508.21475) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[code]](https://mmsearch-plus.github.io)
- **MM-BrowseComp**: [MM-BrowseComp: A Comprehensive Benchmark for Multimodal Browsing Agents](https://arxiv.org/abs/2508.13186) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://github.com/MMBrowseComp/MM-BrowseComp)
- **MH-MMKG**: [Taming the Untamed: Graph-Based Knowledge Retrieval and Reasoning for MLLMs to Conquer the Unknown](https://arxiv.org/abs/2506.17589) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/wbw520/MH-MMKG)
- **HistBench**: [On Path to Multimodal Historical Reasoning: HistBench and HistAgent](https://arxiv.org/abs/2505.20246) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/CharlesQ9/HistAgent)
- **LiveVQA**: [Seeking and Updating with Live Visual Knowledge](https://arxiv.org/abs/2504.05288) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F) [[code]](https://livevqa.github.io)
- **BearCubs**: [BEARCUBS: A benchmark for computer-using web agents](https://arxiv.org/abs/2503.07919) ![COLM 2025](https://img.shields.io/badge/COLM_2025-1F3A5F) [[code]](https://bear-cubs.github.io/)
- **WebQuest**: [WebQuest: A Benchmark for Multimodal QA on Web Page Sequences](https://arxiv.org/abs/2409.13711) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **MMSearch**: [MMSearch: Benchmarking the Potential of Large Models as Multi-modal Search Engines](https://arxiv.org/abs/2409.12959) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F) [[code]](https://mmsearch.github.io)
- **MMInA**: [MMInA: Benchmarking Multihop Multimodal Internet Agents](https://arxiv.org/abs/2404.09992) ![Findings of ACL 2025](https://img.shields.io/badge/Findings_of_ACL_2025-1F3A5F) [[code]](https://github.com/shulin16/MMInA)

#### Benchmarks: Process, Reports
*Process, evidence-level and report evaluation.*

- **Omni-Workspace**: [Omni-Workspace: Benchmarking Omni-Modal AI Assistants on Multimodal Workspace Tasks](https://arxiv.org/abs/2611.19202) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TreasuryQA**: [TreasuryQA Bench: Can AI Agents Work an Archive of Scanned Financial Records?](https://arxiv.org/abs/2610.38924) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **OmniDR-Bench**: [Beyond Watching and Searching: Benchmarking Agents for Video-centered Deep Research Reports](https://arxiv.org/abs/2610.31158) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/marinero4972/OmniDR-Bench)
- **GroundedVDR**: [GroundedVDR: Grounding Video-to-Web Evidence Dependencies in Video Deep Research](https://arxiv.org/abs/2610.25493) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://huggingface.co/datasets/hh721/vdr_temp)
- **Sci-MMR**: [Sci-MMR: Benchmarking Multi-Step Evidence-Grounded Scientific Reasoning in Multimodal Agents](https://arxiv.org/abs/2609.11243) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Mr.LHDR**: [Mr.LHDR: A Benchmark for Multimodal Real-World Long-Horizon Deep Research Agents](https://arxiv.org/abs/2609.11318) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/minghaoguo20/Mr-LHDR)
- **TVIR**: [TVIR: Building Deep Research Agents Towards Text-Visual Interleaved Report Generation](https://arxiv.org/abs/2606.02320) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://nju-link.github.io/TVIR)
- **PaperScope**: [PaperScope: A Multi-Modal Multi-Document Benchmark for Agentic Deep Research Across Massive Scientific Papers](https://arxiv.org/abs/2604.11307) ![Findings of ACL 2026](https://img.shields.io/badge/Findings_of_ACL_2026-1F3A5F) [[code]](https://github.com/CherYou/PaperScope)
- **EpiBench**: [EpiBench: Benchmarking Multi-turn Research Workflows for Multimodal Agents](https://arxiv.org/abs/2604.05557) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **DR3-Eval**: [DR$^3$-Eval: Towards Realistic and Reproducible Deep Research Evaluation](https://arxiv.org/abs/2604.14683) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://github.com/NJU-LINK/DR3-Eval)
- **MiroEval**: [MiroEval: Benchmarking Multimodal Deep Research Agents in Process and Outcome](https://arxiv.org/abs/2603.28407) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/MiroMindAI/MiroEval)
- **MC-Search**: [MC-Search: Evaluating and Enhancing Multimodal Agentic Search with Structured Long Reasoning Chains](https://arxiv.org/abs/2603.00873) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[project]](https://mc-search-project.github.io)
- **MADQA**: [Strategic Navigation or Stochastic Search? How Agents and Humans Reason Over Document Collections](https://arxiv.org/abs/2603.12180) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://huggingface.co/datasets/OxRML/MADQA)
- **MMDR-Bench**: [MMDeepResearch-Bench: A Benchmark for Multimodal Deep Research Agents](https://arxiv.org/abs/2601.12346) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)

#### Verification & Citation
*Audits, verifier loops, visual citation, source-figure provenance.*

- **MIRA**: [MIRA: A Multimodal Illustrated Deep Research Agent for Controllable Reports](https://arxiv.org/abs/2610.25926) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://mira-mmdeepresearch.github.io)
- **FECA**: [Faithful Chart Generation for Multimodal Deep Research: Frame-Evidence Co-Adaptation](https://arxiv.org/abs/2610.00374) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Wyvern**: [Wyvern: An Agentic Framework for Generating Grounded Multimodal Reports](https://arxiv.org/abs/2608.14446) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/huawei-csl/wyvern)
- **MCite-RL**: [MCite-RL: Towards Reliable Multimodal RAG via Citation-enhanced Agentic Reinforcement Learning](https://arxiv.org/abs/2608.21808) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **D2-ScaleAgent**: [D2-ScaleAgent: Dual-Dimensional Scaling for Long Document Understanding](https://arxiv.org/abs/2608.16417) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VIG-RL**: [VIG-RL: Learning to Search and Insert for Verified Image Grounding](https://arxiv.org/abs/2607.28055) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Silent Failures**: [Silent Failures in Multimodal Agentic Search:A Diagnostic Taxonomy and Cross-Judge Evaluation](https://arxiv.org/abs/2607.19793) ![SIGIR Workshop 2026](https://img.shields.io/badge/SIGIR_Workshop_2026-1F3A5F) [[code]](https://github.com/DingWu1021/silent-failures-multimodal-agentic-search)
- **ViDR**: [ViDR: Grounding Multimodal Deep Research Reports in Source Visual Evidence](https://arxiv.org/abs/2605.13034) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/PKU-JX-LAB/PKU_MMDR)
- **Ptah**: [Towards Verifiable Multimodal Deep Research: A Multi-Agent Harness for Interleaved Report Generation](https://arxiv.org/abs/2605.29861) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/SnowNation101/Ptah)
- **MM-Search Audit**: [Auditing the Reliability of Multimodal Generative Search](https://arxiv.org/abs/2604.00944) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://anonymous.4open.science/r/icwsm-gemini-audit-04DF)
- **Deep-Reporter**: [Deep-Reporter: Deep Research for Grounded Multimodal Long-Form Generation](https://arxiv.org/abs/2604.10741) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F) [[code]](https://github.com/fangda-ye/Deep-Report)
- **CogGen**: [CogGen: A Cognitively Inspired Recursive Framework for Deep Research Report Generation](https://arxiv.org/abs/2604.17072) ![Findings of ACL 2026](https://img.shields.io/badge/Findings_of_ACL_2026-1F3A5F) [[code]](https://github.com/NJUNLP/CogGen)
- **Multimodal DeepResearcher**: [Multimodal DeepResearcher: Generating Text-Chart Interleaved Reports From Scratch with Agentic Framework](https://arxiv.org/abs/2506.02454) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)

#### Safety, Security & Privacy
*Injection, red-teaming, forensics, location leakage.*

- **MIRROR**: [MIRROR: Novelty-Constrained Memory-Guided MCTS Red-Teaming for Agentic RAG](https://arxiv.org/abs/2606.26793) ![IJCNN 2026](https://img.shields.io/badge/IJCNN_2026-1F3A5F) [[code]](https://github.com/FujitsuResearch/mirror)
- **MMA-RAG-T**: [Adversarial Intent is a Latent Variable: Stateful Trust Inference for Securing Multimodal Agentic RAG](https://arxiv.org/abs/2602.21447) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GEO-Detective**: [GEO-Detective: Unveiling Location Privacy Risks in Images with LLM Agents](https://arxiv.org/abs/2511.22441) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **AIFo**: [From Evidence to Verdict: An Agent-Based Forensic Framework for AI-Generated Image Detection](https://arxiv.org/abs/2511.00181) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)

### 🧩 Applications

#### Video
*Within-video and open-web video research.*

- **VideoRover**: [Thinking Beyond Videos: Unifying Video Reasoning and Deep Research for Open-World Video Agents](https://arxiv.org/abs/2608.23329) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Video-DR**: [Video-DeepResearch: Towards the Next-Generation Multimodal Deepresearch Agent](https://arxiv.org/abs/2608.03979) ![Findings of EMNLP 2026](https://img.shields.io/badge/Findings_of_EMNLP_2026-1F3A5F) [[code]](https://github.com/Osilly/Vision-DeepResearch)
- **MemDreamer**: [MemDreamer: Decoupling Perception and Reasoning for Long Video Understanding via Hierarchical Graph Memory and Agentic Retrieval Mechanism](https://arxiv.org/abs/2606.07512) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://aim-uofa.github.io/MemDreamer/)
- **RVMS-Bench**: [Beyond Closed-Pool Video Retrieval: A Benchmark and Agent Framework for Real-World Video Search and Moment Localization](https://arxiv.org/abs/2602.10159) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/yutao1024/RACLO)
- **ShotFinder**: [ShotFinder: Imagination-Driven Open-Domain Video Shot Retrieval via Web Search](https://arxiv.org/abs/2601.23232) ![Findings of EMNLP 2026](https://img.shields.io/badge/Findings_of_EMNLP_2026-1F3A5F) [[code]](https://github.com/yutao1024/ShotFinder)
- **EGAgent**: [Agentic Very Long Video Understanding](https://arxiv.org/abs/2601.18157) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F) [[code]](https://github.com/facebookresearch/egagent)
- **Video-BrowseComp**: [Video-Browser: Towards Open-web Agentic Video Browsing](https://arxiv.org/abs/2512.23044) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/chrisx599/Video-Browser)
- **VideoExplorer**: [VideoExplorer: Think With Videos For Agentic Long-Video Understanding](https://arxiv.org/abs/2506.10821) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/yhy-2000/VideoDeepResearch)
- **DVD**: [Deep Video Discovery: Agentic Search with Tool Use for Long-form Video Understanding](https://arxiv.org/abs/2505.18079) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F) [[code]](https://github.com/microsoft/DeepVideoDiscovery)
- **FALCONEye**: [FALCONEye: Finding Answers and Localizing Content in ONE-hour-long videos with multi-modal LLMs](https://arxiv.org/abs/2503.19850) ![WACV 2026](https://img.shields.io/badge/WACV_2026-1F3A5F) [[code]](https://cplou99.github.io/FALCONEye/)

#### Documents & Workspaces
*Visually rich documents and omni-modal file workspaces.*

- **DR Pixel**: [DR Pixel: Page-Native Deep Research with Vision-Language Models](https://arxiv.org/abs/2611.03097) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/StarTrail-org/DRPixel)
- **SCoRE**: [Navigating Sparse Evidence: Agentic Visual RAG via Explicit Context Selection and Consolidation](https://arxiv.org/abs/2609.15800) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MAGE-RAG**: [MAGE-RAG: Multigranular Adaptive Graph Evidence for Agentic Multimodal RAG in Long-Document QA](https://arxiv.org/abs/2606.15906) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/laonuo2004/MAGE-RAG.git)
- **VLD-RAG**: [VLD-RAG: Agentic Vision-Language Retrieval-Augmented Generation for Long, Visually-Rich Multi-Page Documents](https://arxiv.org/abs/2607.24748) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VISOR**: [VISOR: Agentic Visual Retrieval-Augmented Generation via Iterative Search and Over-horizon Reasoning](https://arxiv.org/abs/2604.09508) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F) [[code]](https://github.com/syc1336/VISOR)
- **UniDoc-RL**: [UniDoc-RL: Coarse-to-Fine Visual RAG with Hierarchical Actions and Dense Rewards](https://arxiv.org/abs/2604.14967) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/deepglint/UniDoc-RL)
- **OmniGAIA**: [OmniGAIA: Towards Native Omni-Modal AI Agents](https://arxiv.org/abs/2602.22897) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/RUC-NLPIR/OmniGAIA)
- **DocLens**: [DocLens : A Tool-Augmented Multi-Agent Framework for Long Visual Document Understanding](https://arxiv.org/abs/2511.11552) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F)
- **Doc-Researcher**: [Doc-Researcher: A Unified System for Multimodal Document Parsing and Deep Research](https://arxiv.org/abs/2510.21603) ![WWW 2026](https://img.shields.io/badge/WWW_2026-1F3A5F)
- **ALDEN**: [ALDEN: Reinforcement Learning for Active Navigation and Evidence Gathering in Long Documents](https://arxiv.org/abs/2510.25668) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F)
- **VRAG-RL**: [VRAG-RL: Empower Vision-Perception-Based RAG for Visually Rich Information Understanding via Iterative Reasoning with Reinforcement Learning](https://arxiv.org/abs/2505.22019) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F) [[code]](https://github.com/Alibaba-NLP/VRAG)
- **ViDoRAG**: [ViDoRAG: Visual Document Retrieval-Augmented Generation via Dynamic Iterative Reasoning Agents](https://arxiv.org/abs/2502.18017) ![EMNLP 2025](https://img.shields.io/badge/EMNLP_2025-1F3A5F) [[code]](https://github.com/Alibaba-NLP/ViDoRAG)

#### Search for Generation
*Image and 3D generation grounded by search.*

- **Savanna/LCI**: [Agentic Image Generation in the Wild](https://arxiv.org/abs/2610.23269) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/RUCAIBox/Agentic-ImageGen-Wild)
- **Search-to-World**: [Search-to-World: Evaluation of 3D World Delivery from User Request through Web Search](https://arxiv.org/abs/2609.07605) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://night-killer.github.io/Search-to-World/)
- **RS-Gen**: [RS-Gen: A Multi-Stage Agentic Framework for Reasoning and Search-Augmented Image Generation](https://arxiv.org/abs/2606.23221) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PresentAgent-2**: [PresentAgent-2: Towards Generalist Multimodal Presentation Agents](https://arxiv.org/abs/2605.11363) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/AIGeeksGroup/PresentAgent-2)
- **Unify-Agent**: [Unify-Agent: A Unified Multimodal Agent for World-Grounded Image Synthesis](https://arxiv.org/abs/2603.29620) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/shawn0728/Unify-Agent)
- **Gen-Searcher**: [Gen-Searcher: Reinforcing Agentic Search for Image Generation](https://arxiv.org/abs/2603.28767) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[project]](https://gen-searcher.vercel.app/)
- **Mind-Brush**: [Mind-Brush: Integrating Agentic Cognitive Search and Reasoning into Image Generation](https://arxiv.org/abs/2602.01756) ![SIGGRAPH Asia 2026](https://img.shields.io/badge/SIGGRAPH_Asia_2026-1F3A5F) [[code]](https://github.com/PicoTrex/Mind-Brush)
- **World-To-Image**: [World-To-Image: Grounding Text-to-Image Generation with Agent-Driven World Knowledge](https://arxiv.org/abs/2510.04201) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/mhson-kyle/World-To-Image)
- **ORIG**: [Open Multimodal Retrieval-Augmented Factual Image Generation](https://arxiv.org/abs/2510.22521) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F) [[code]](https://tyangjn.github.io/orig.github.io/)

#### Vertical Domains
*Geolocation, medicine, forensics, commerce.*

- **SkinMind**: [SkinMind: Equipping Agentic RAG with Human-Inspired Graph Probing for Reliable Dermatology AI](https://arxiv.org/abs/2611.08935) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TRACE**: [TRACE: Agentic Catalog Enrichment with Multi-source Evidence Grounding](https://arxiv.org/abs/2608.20844) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MIRA-Med**: [MIRA: Medical Image Reflection for Agentic Diagnosis](https://arxiv.org/abs/2608.10827) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://MIRA-VL.github.io/)
- **OmniVL-Guard Pro**: [OmniVL-Guard Pro: A Tool-Augmented Agent for Omnibus Vision-Language Forensics](https://arxiv.org/abs/2605.16962) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/shen8424/OmniVL-Guard-Pro)
- **SpotAgent**: [SpotAgent: Grounding Visual Geo-localization in Large Vision-Language Models through Agentic Reasoning](https://arxiv.org/abs/2602.09463) ![KDD 2026](https://img.shields.io/badge/KDD_2026-1F3A5F)
- **GeoVista**: [GeoVista: Web-Augmented Agentic Visual Reasoning for Geolocalization](https://arxiv.org/abs/2511.15705) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://ekonwang.github.io/geo-vista)
- **MM-Verify**: [Multimedia Verification Through Multi-Agent Deep Research Multimodal Large Language Models](https://arxiv.org/abs/2507.04410) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)

## 🤝 Contributing

We welcome additions and corrections. Please open an issue or a pull request with the paper title, a link (arXiv, OpenReview or DOI), the published venue if any, and the topic under which it should appear.

## 📌 Citation

If you find this survey or repository useful, please cite:

```bibtex
@article{dai2026mmsearch,
  title  = {Seeing to Search, Searching to See: A Survey of Multimodal Agentic Search},
  author = {Dai, Ming},
  year   = {2026},
  url    = {https://github.com/Dmmm1997/awesome-mmsearch}
}
```
