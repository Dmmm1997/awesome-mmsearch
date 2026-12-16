(function(){
const P = window.MAS_PAPERS || [];
const LB = window.MAS_LEADERBOARD || [];
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const GEN = new Set(["2510.04201","2510.22521","2603.28767","2603.29620","2602.01756","2606.23221","2607.05382","2610.23269"]);
const secOf = p => GEN.has(p.arxiv) ? 'GEN' : (p.sec || 'ARC');
const BR = {RET:'Acquire',NAV:'Acquire',PER:'Localize',ARC:'Persist',VID:'Persist · video',DOC:'Persist · docs',OMNI:'Persist · omni',SAFE:'Verify',DR:'Cite',GEN:'Cite · generation',DATA:'Build',RL:'Build',EFF:'Build',BENCH:'Evaluate',APP:'Apply',SURVEY:'Survey'};
const COL = {Acquire:'#C9961A',Localize:'#1F9D8B',Persist:'#5B6B8C',Verify:'#7B5CC4',Cite:'#C2457A',Build:'#2F4A6D',Evaluate:'#2D6CB5',Apply:'#8A6D3B',Survey:'#5B6577',Other:'#5B6577'};
const root = b => b.split(' · ')[0];

/* ==========================================================================
   BILINGUAL DICTIONARY (EN / ZH) — EDITORIAL PROSE PAIRED WITH EVERY FIGURE
   ========================================================================== */
const I18N = {
  en: {
    brand: 'Seeing to Search',
    nav_overview: 'Overview', nav_arch: 'Framework', nav_tax: 'Taxonomy',
    nav_findings: 'Findings', nav_explorer: 'Papers & Benchmarks', nav_cite: 'Cite', nav_guide: 'Interactive Guide ↗',
    hero_eyebrow: 'SURVEY · NOV 2026 · 200+ PAPERS · L0–L3',
    hero_t1: 'Seeing to Search,', hero_t2: 'Searching to See',
    hero_sub: 'A Survey of Multimodal Agentic Search',
    hero_meta: 'Multimodal Agentic Search Survey & Living Repository',
    st_decide: 'Decide', st_look: 'Look', st_search: 'Search', st_verify: 'Verify', st_deliver: 'Deliver',
    loop_stages: {
      decide: 'Decide — judge knowledge boundaries, plan sub-queries, and decide whether visual inspection or web retrieval is required.',
      look: 'Look — crop, zoom, and localize key pixels, video frames, or document regions before querying the external world.',
      search: 'Search — issue cross-modal web, reverse-image, document, or video queries and navigate returned pages over multiple hops.',
      verify: 'Verify — cross-check new observations against addressable visual memory and reject shortcuts or conflicting claims.',
      deliver: 'Deliver — synthesize answers, illustrated reports, or generated visuals with verifiable visual citations.'
    },
    btn_paper: 'Read Paper (PDF)', btn_ssrn: 'SSRN / DOI', btn_guide: 'Interactive Guide', btn_github: 'GitHub List',
    btn_explore: 'Paper Explorer', btn_cite: 'BibTeX',
    fb_bottleneck: 'ROOT BOTTLENECK', fb_credit: 'Evidence Credit',
    stat_core: 'Core Surveyed Works', stat_total: 'Indexed Papers', stat_lenses: 'Capability Lenses',
    stat_levels: 'Autonomy Ladder', stat_harness: 'Harness Leverage',

    /* 01 Overview */
    kicker_overview: '01 · OVERVIEW', h_overview: 'What Is Multimodal Agentic Search?', abs_label: 'TL;DR ABSTRACT',
    abstract_body: '<em>Multimodal agentic search</em> equips MLLMs to answer vision-dependent questions by alternating perception and retrieval over multiple steps—cropping key regions, querying the open web or documents, checking what comes back against memory, and citing visual evidence. Reviewing 200+ works through November 2026, we formulate a <b>decide–look–search–verify–deliver</b> loop across four autonomy levels (<b>L0–L3</b>) and organize the field into five perspectives: <b>Harness, Data, Training, Evaluation, and Applications</b>. Controlled comparisons reveal a widespread <em>look-once-then-read</em> habit traced to one root bottleneck—the <b>evidence-credit problem</b>: data, rewards, and benchmarks credit final answers while ignoring the visual evidence that supports them.',

    ladder_title: 'Four Levels of Search Autonomy (L0 → L3)',
    ladder_desc: 'Not all "multimodal search" systems are equally agentic. As shown below, capability scales along how freely the policy controls perception, tool selection, and visual memory across turns:',
    cap_cover: '<b>Cover Figure.</b> Progression from static single-shot lookup (L0) to stateful, citation-grounded multimodal research (L3).',
    levels: [
      { code:'L0 · STATIC', color:'#64748B', title:'Single-Shot Retrieval', desc:'Fixed pipeline runs one image or text query upfront with no adaptive replanning or visual re-inspection.' },
      { code:'L1 · GUIDED', color:'#0284C7', title:'Routed Tool Use', desc:'Policy chooses whether to search and picks a modality, but follows a shallow workflow with limited visual state.' },
      { code:'L2 · AUTONOMOUS', color:'#7C3AED', title:'Iterative Visual Search', desc:'Interleaves cropping, zooming, web browsing, and multi-hop queries across many turns until evidence converges.' },
      { code:'L3 · STATEFUL', color:'#0D9488', title:'Evidence-Grounded Research', desc:'Maintains addressable visual memory, verifies claims across sources, and delivers reports citing exact source regions.' }
    ],

    /* 02 Framework */
    kicker_arch: '02 · CAPABILITY & SYSTEM ARCHITECTURE', h_arch: 'Where Capability Comes From',
    lead_arch: 'Accuracy is shaped jointly by what the runtime harness exposes and what data and reinforcement learning build into the weights.',
    ov_fig_title: 'Built into Weights vs. Harnessed at Runtime',
    ov_fig_desc: 'Instead of treating agents as monolithic models, we organize the literature into five coupled perspectives so gains from runtime engineering, task data, and RL optimization can be cleanly separated:',
    cap_fig1: '<b>Figure 1 · Survey Overview.</b> Five perspectives connecting runtime harness design, data, training, evaluation, and domain applications.',
    pillars: [
      { color:'#0284C7', name:'§3 Harness', desc:'Control flow, crop/search tools, addressable visual state, and stopping budgets.' },
      { color:'#0D9488', name:'§4 Data', desc:'Multi-hop task synthesis, shortcut auditing, and evolving search environments.' },
      { color:'#7C3AED', name:'§5 Training', desc:'Cold-start SFT, GRPO-family RL, process/evidence credit, and distillation.' },
      { color:'#C27803', name:'§6 Evaluation', desc:'Benchmarks from lookup to browsing, provenance audits, and safety checks.' },
      { color:'#BE123C', name:'§7 Applications', desc:'Long video, visually rich documents, grounded generation, and vertical domains.' }
    ],

    tab_arch: 'Fig. 3 · Unified Architecture', tab_paradigms: 'Fig. 5 · Control-Flow Paradigms',
    click_zoom: 'Click figure to zoom',
    arch_title: 'Inside the Inference Loop & Training Pipeline',
    arch_prose: 'At inference time, a policy interacts with the visual world exclusively through its runtime harness: it emits perception or search actions, stores returned crops, pages, and frames in an addressable evidence memory, and checks verification criteria before delivering a cited output. Offline, task synthesis, shortcut filtering, supervised cold start, and RL shape the policy weights.',
    cap_fig3: '<b>Figure 3 · Unified Architecture.</b> Top: inference-time decide–look–search–verify–deliver loop over visual memory. Bottom: data and training pipeline.',
    arch_notes: [
      { tag:'ACTION SPACE', title:'Crop-Before-Search Tools', desc:'Localizing target entities before issuing reverse-image queries dramatically reduces background noise compared to whole-image search.' },
      { tag:'VISUAL MEMORY', title:'Addressable Visual State', desc:'Keeping tool-returned images addressable across turns—via context folding or evidence graphs—prevents agents from forgetting what they saw.' },
      { tag:'POLICY LOOP', title:'Decoupled Training Stages', desc:'SFT installs the tool-calling and memory contract; RL calibrates when to look, how many hops to take, and when to stop.' }
    ],

    para_title: 'From Fixed Pipelines to Hierarchical Multi-Agent Harnesses',
    para_prose: 'Control flow defines who decides the next step and how information flows across turns. The field has moved rightward along this spectrum—from brittle hand-crafted graphs toward adaptive single-agent loops and specialized multi-agent harnesses for long-horizon reports:',
    cap_fig5: '<b>Figure 5 · Control-Flow Paradigms.</b> Five structural designs ordered by runtime adaptability and state persistence.',
    para_notes: [
      { tag:'FIXED & ROUTED', title:'Pipelines & Modality Routers', desc:'Low latency and predictable cost, ideal for clean entity lookup—but unable to recover when the first visual query misses.' },
      { tag:'ADAPTIVE LOOP', title:'ReAct with Visual Scratchpad', desc:'The workhorse for open-web browsing: interleaves reasoning, cropping, and search dynamically, bounded by context length.' },
      { tag:'ORCHESTRATED', title:'Typed Multi-Agent & Ledgers', desc:'Splits planning, visual retrieval, and verification across roles sharing a structured evidence ledger for deep research reports.' }
    ],

    /* 03 Taxonomy */
    kicker_tax: '03 · LANDSCAPE & EVOLUTION', h_tax: 'Taxonomy & Converging Lineages',
    lead_tax: 'Over 200 works released through November 2026 organized by primary contribution and historical trajectory.',
    tab_taxmap: 'Fig. 4 · Taxonomy Map', tab_tree: 'Fig. 2 · Evolutionary Tree',
    tax_title: 'How to Read the Field Taxonomy',
    tax_prose: 'Every paper in the survey is placed under its single primary contribution across five top-level branches—Harness Design (§3), Data Construction (§4), Training Paradigms (§5), Evaluation & Trust (§6), and Applications (§7)—making it easy to locate state-of-the-art methods for any specific layer of the stack.',
    cap_fig4: '<b>Figure 4 · Taxonomy Map.</b> Full structured map of 200+ surveyed works with reference indices (clickable inside the PDF).',
    tree_title: 'Three Converging Lineages (2023–2026)',
    tree_prose: 'Modern multimodal search agents emerged from the convergence of three previously separate research threads that fused into unified RL-trained visual browsers during 2025–2026:',
    cap_fig2: '<b>Figure 2 · Evolutionary Tree.</b> Historical timeline from early prompted KB-VQA tools to open-web multimodal deep research.',
    tree_notes: [
      { tag:'LINEAGE 1', title:'Knowledge-Based VQA & mRAG', desc:'Evolved from single-step Wikipedia/image lookup (AVIS, OmniSearch) toward multi-hop visual evidence graphs and document agents.' },
      { tag:'LINEAGE 2', title:'Multimodal Web Browsing', desc:'Moved from screenshot-driven GUI navigation (WebVoyager, MMInA) to visual-native browsing stress tests like MM-BrowseComp.' },
      { tag:'LINEAGE 3', title:'Tool-Integrated Visual Reasoning', desc:'Merged "thinking with images" (crop/zoom/code) with web search via RL (MMSearch-R1, DeepEyesV2, Vision-DeepResearch).' }
    ],

    /* 04 Findings */
    kicker_findings: '04 · CONTROLLED INSIGHTS', h_findings: 'Five Empirical Findings',
    lead_findings: 'Cross-paper leaderboards confound models with harnesses and search engines. Reading within-paper controlled ablations reveals five sharp regularities:',
    cap_lev: '<b>Figure 8 · Leverage Hierarchy.</b> Within-paper controlled accuracy gains grouped by intervention layer: harness design and data construction consistently outweigh RL optimizer swaps.',
    cap_sat: '<b>Benchmark Saturation.</b> Open agents are approaching saturation on first-generation lookup suites (MMSearch) while trailing sharply on visual-native multi-hop browsing.',

    findings_left: [
      { n:'01', chip:'+4 to +75 pt', color:'#0284C7', title:'The Harness Sets the Ceiling', desc:'Holding model weights fixed, adding cropped search, addressable image state, or multi-turn budgets shifts accuracy by 4 to 75 points—whereas outcome-only RL over a strong SFT baseline moves it by −2.5 to +3.4 points. Reported scores therefore measure model–harness pairs, not models alone.', ev:'Controlled evidence: Vision-DeepResearch (+19.0 from crop), WeAgent (+9.1 from visual state)' },
      { n:'02', chip:'Data > Optimizer', color:'#7C3AED', title:'Task Structure Matters More Than the RL Algorithm', desc:'Supervised trajectories install visual search behavior while reinforcement learning mostly calibrates when and how much to search. Median controlled gains from task synthesis and shortcut removal are several times larger than swapping GRPO-family optimizers.', ev:'Controlled evidence: RACE (34.6% vs ≤6.0% post-round-1 visual use), MMSearch-OPD, SearchEyes' },
      { n:'03', chip:'Task × Policy × World', color:'#0D9488', title:'Training Worlds Must Grow With Their Tasks', desc:'Task difficulty is a joint property of the question, the policy, and the searchable corpus. Static offline snapshots saturate quickly; recursive self-improvement loops must expand both questions and searchable worlds together.', ev:'Controlled evidence: ODE, Search-RSI, DocArena, VideoResearchAgent' }
    ],
    findings_right: [
      { n:'04', chip:'Look-Once Mode', color:'#C27803', title:'Most Agents Look Once, Then Read', desc:'Shortcut-solvable benchmarks, answer-only rewards, and text-heavy harness defaults encourage agents to inspect the image once to name an entity and then reason purely in text. Consequently, lookup suites like MMSearch are near saturation while visual-native browsing (MM-BrowseComp, VDR-Bench) still lags humans badly.', ev:'Controlled evidence: MM-BrowseComp, VisBrowse-Bench, VDR-Bench, SUPERGLASSES' },
      { n:'05', chip:'Root Bottleneck', color:'#BE123C', title:'The Evidence-Credit Problem', desc:'Behind all four patterns lies one root failure: data, rewards, and benchmarks score only the final answer, rarely crediting whether visual evidence was genuinely acquired, kept addressable, and faithfully cited. Even strong agents recover complete web provenance on fewer than 8% of questions.', ev:'Controlled evidence: GroundedVDR (<8% complete provenance), NTEP-R, TAPO, ICA, Silent Failures' }
    ],

    /* 05 Explorer & Benchmarks */
    kicker_explorer: '05 · DATABASE & BENCHMARKS', h_explorer: 'Explore Papers & Reported Results',
    lead_explorer: 'Filter all 622 indexed works interactively, inspect reported open-agent scores, or trace how evaluation benchmarks evolved.',
    tab_papers: 'Paper Explorer (622)', tab_lb: 'Open-Agent Leaderboard', tab_bench: 'Benchmark Genealogy',
    search_ph: 'Search by name, title or idea (e.g. crop, video, reward, BrowseComp)…',
    opt_core: 'Core works', opt_adj: 'Related works', opt_all: 'All (622)',
    opt_branch: 'All branches', opt_mod: 'Any modality', opt_train: 'Any training',
    tr_prompt: 'Training-free', tr_merge: 'Merging', tr_na: 'Benchmark / analysis',
    sort_new: 'Newest', sort_old: 'Oldest', papers_unit: 'papers',
    th_date: 'Date', th_work: 'Work', th_idea: 'Key idea', th_branch: 'Branch', th_lvl: 'Lvl', th_train: 'Train',
    btn_more: 'Show more',
    lb_note: '<b>Reading note:</b> Scores below are quoted directly from each paper. Because harnesses, search APIs, turn budgets, and LLM judges differ across papers, treat this table as a timeline of reported <em>model–harness</em> milestones rather than a controlled benchmark (see Paper §8). Click any column header to sort.',
    lb_agent: 'Agent', lb_date: 'Date',

    bench_title: 'Three Generations of Evaluation Benchmarks',
    bench_prose: 'Evaluation has co-evolved with agent capability—shifting from whether an agent can find a single entity fact to whether vision was causally required and whether every claim in a long report is grounded in real visual sources:',
    cap_bench: '<b>Benchmark Genealogy.</b> Evolution across lookup QA, visual-native browsing, and process/provenance-audited research suites.',
    bench_notes: [
      { tag:'GEN 1 · LOOKUP', title:'Entity-Lookup Search QA', desc:'MMSearch and LiveVQA pioneered live multimodal retrieval, but many items can be solved by one reverse-image query plus text reading.' },
      { tag:'GEN 2 · BROWSING', title:'Visual-Native Multi-Hop Browsing', desc:'MM-BrowseComp, MMSearch-Plus, VDR-Bench, and VisBrowse-Bench eliminate text shortcuts and demand iterative visual localization.' },
      { tag:'GEN 3 · PROVENANCE', title:'Process, Evidence & Report Audits', desc:'GroundedVDR, MiroEval, Sci-MMR, and TVIR grade intermediate evidence retrieval, trajectory faithfulness, and visual citation quality.' }
    ],

    /* 06 Citation & Modal */
    kicker_cite: '06 · CITATION', h_cite: 'Citation', btn_copy: 'Copy BibTeX', btn_copied: 'Copied ✓',
    footer_main: 'Seeing to Search, Searching to See · Ming Dai · Updated 2026-12',
    footer_sub: 'Paper list and metadata CC BY 4.0 · Reported numbers are quoted from the original papers.',
    modal_core: 'core work', modal_adj: 'related work',
    m_idea: 'Key idea', m_date: 'Date', m_mod: 'Modality', m_train: 'Training', m_pos: 'Position', m_eval: 'Evaluated on', m_venue: 'Venue', m_code: 'Code / project',
    branch_map: { Acquire:'Acquire', Localize:'Localize', Persist:'Persist', Verify:'Verify', Cite:'Cite', Build:'Build', Evaluate:'Evaluate', Apply:'Apply', Survey:'Survey', Other:'Other' },
    train_map: { prompt:'Training-free', sft:'SFT', rl:'RL', 'sft+rl':'SFT+RL', merge:'Merging', 'n/a':'Benchmark' }
  },

  zh: {
    brand: '以视促搜 · MMSearch',
    nav_overview: '概览', nav_arch: '系统框架', nav_tax: '分类与演化',
    nav_findings: '核心发现', nav_explorer: '文献与榜单', nav_cite: '引用', nav_guide: '双语导读 ↗',
    hero_eyebrow: '前沿综述 · 2026 年 11 月 · 200+ 篇论文 · L0–L3',
    hero_t1: '以视促搜，', hero_t2: '以搜见微',
    hero_sub: '多模态智能体搜索全景综述（Seeing to Search, Searching to See）',
    hero_meta: '多模态智能体搜索综述与持续更新文献库',
    st_decide: '决策 Decide', st_look: '观察 Look', st_search: '搜索 Search', st_verify: '验证 Verify', st_deliver: '交付 Deliver',
    loop_stages: {
      decide: '决策（Decide）——判断自身知识边界、拆解子问题，决定是否需要视觉操作或外部搜索。',
      look: '观察（Look）——先对图像关键区域、视频帧或文档局部进行裁剪与放大定位，再发起检索。',
      search: '搜索（Search）——执行开放网页、以图搜图、文档或视频多跳检索，持续探索返回页面。',
      verify: '验证（Verify）——结合可寻址视觉证据记忆交叉核验新观察，排除文本捷径与冲突信息。',
      deliver: '交付（Deliver）——综合多源证据输出精准回答、带图溯源研究报告或视觉生成结果。'
    },
    btn_paper: '阅读论文 (PDF)', btn_ssrn: 'SSRN / DOI', btn_guide: '双语交互导读', btn_github: 'GitHub 列表',
    btn_explore: '文献浏览器', btn_cite: '引用 BibTeX',
    fb_bottleneck: '核心瓶颈', fb_credit: '视觉证据归因',
    stat_core: '核心分类论文', stat_total: '文献库总收录', stat_lenses: '五大能力视角',
    stat_levels: '搜索自主分级', stat_harness: 'Harness 杠杆幅度',

    /* 01 Overview */
    kicker_overview: '01 · 综述概览', h_overview: '什么是多模态智能体搜索？', abs_label: '精炼摘要 TL;DR',
    abstract_body: '<b>多模态智能体搜索（Multimodal Agentic Search）</b> 让多模态大模型通过多步交替的「感知与检索」回答必须依赖视觉才能解决的问题——主动裁剪关键区域、检索开放网页或文档、对照证据记忆核验结果，并给出可溯源的视觉引用。本综述系统梳理截至 2026 年 11 月的 200 余项代表工作，提出 <b>决策—观察—搜索—验证—交付</b> 闭环与 <b>L0–L3</b> 自主分级，围绕 <b>Harness 系统、数据构造、训练范式、评测可信与应用落地</b> 五大视角展开分析。受控实验表明，当前智能体普遍陷入 <em>看一眼就读文本（look-once-then-read）</em> 的捷径习惯，其根本症结在于 <b>证据归因问题（Evidence-Credit Problem）</b>：现有数据、奖励与评测大多只给最终答案打分，却忽视了支撑答案的视觉证据。',

    ladder_title: '搜索自主性的四个层级（L0 → L3）',
    ladder_desc: '并非所有「多模态搜索」系统都具备同等的智能体自主性。下图按模型对视觉感知、工具调度与跨轮记忆的控制深度，将现有系统划分为四个清晰阶段：',
    cap_cover: '<b>封面图 · 自主性阶梯。</b> 从单次固定检索（L0）演进至维护视觉状态、支持可验证引用的深度研究智能体（L3）。',
    levels: [
      { code:'L0 · 静态检索', color:'#64748B', title:'单次固定查询', desc:'预设流水线一次性发起图文检索，无法根据返回结果重规划或重新看图。' },
      { code:'L1 · 路由引导', color:'#0284C7', title:'条件工具调度', desc:'模型可判断是否需要检索及选用何种模态，但交互较浅，缺乏持久视觉状态。' },
      { code:'L2 · 自主多跳', color:'#7C3AED', title:'迭代视觉搜索', desc:'在多轮中自由交替裁剪、缩放、网页浏览与多跳检索，直至视觉与文本证据收敛。' },
      { code:'L3 · 状态研究', color:'#0D9488', title:'证据溯源交付', desc:'维护可寻址视觉证据记忆，主动核验矛盾并交付精确引用源图像区域的研究报告。' }
    ],

    /* 02 Framework */
    kicker_arch: '02 · 能力拆解与系统架构', h_arch: '智能体能力究竟来自哪里？',
    lead_arch: '系统表现既非纯靠模型权重，也非纯靠提示词，而是由「权重内化能力」与「运行时 Harness 编排」共同决定。',
    ov_fig_title: '权重内化（Built）与运行时释放（Harnessed）',
    ov_fig_desc: '为避免将工程脚手架红利误判为算法增益，我们将多模态智能体搜索拆解为五个紧密耦合的层次，逐层厘清各自贡献：',
    cap_fig1: '<b>图 1 · 综述全景框架。</b> 五大视角串联运行时 Harness、数据构造、训练范式、评测可信度与多元应用场景。',
    pillars: [
      { color:'#0284C7', name:'§3 Harness', desc:'控制流编排、裁剪/搜索工具、可寻址视觉记忆与停止预算。' },
      { color:'#0D9488', name:'§4 数据构造', desc:'多跳视觉任务合成、文本捷径审计与动态演化的搜索环境。' },
      { color:'#7C3AED', name:'§5 训练范式', desc:'冷启动 SFT、GRPO 系 RL、证据过程奖励归因与高效蒸馏。' },
      { color:'#C27803', name:'§6 评测可信', desc:'从查询到浏览的基准演进、视觉溯源审计与安全隐私防线。' },
      { color:'#BE123C', name:'§7 应用落地', desc:'长视频检索、富视觉文档、搜索增强生成及垂直行业应用。' }
    ],

    tab_arch: '图 3 · 统一系统架构', tab_paradigms: '图 5 · 控制流范式',
    click_zoom: '点击图表可全屏放大',
    arch_title: '推理闭环与离线训练管线全景',
    arch_prose: '在推理阶段，策略模型通过 Harness 与开放视觉世界交互：每一步发出视觉感知或搜索动作，将裁剪图、网页截图与视频帧沉淀至可寻址证据记忆，并在验证通过后交付带引用的结果；在离线侧，任务合成、捷径过滤、监督冷启动与强化学习共同塑造模型权重。',
    cap_fig3: '<b>图 3 · 统一系统架构。</b> 上半部展示基于视觉证据记忆的推理闭环；下半部展示数据构造与策略训练管线。',
    arch_notes: [
      { tag:'动作空间', title:'先裁剪，再以图搜图', desc:'在调用视觉检索前先定位并裁剪目标实体，可大幅剔除背景干扰，相比整图搜索带来显著精度跃升。' },
      { tag:'视觉记忆', title:'保持图像状态可寻址', desc:'通过上下文折叠、分阶段加载或证据图结构，让工具返回的图片在多轮后依然可被再次引用和核验。' },
      { tag:'策略构建', title:'冷启动与 RL 分工明确', desc:'SFT 负责建立工具调用与记忆格式契约；RL 则在此基础上校准检索时机、步数预算与停止决策。' }
    ],

    para_title: '从静态流水线演进到层级多智能体编排',
    para_prose: '控制流决定了谁掌控下一步决策以及视觉信息如何跨轮传递。领域正沿下图从左向右演进——从固定规则脚本走向自适应单智能体循环，再到面向长篇研究报告的多角色协作架构：',
    cap_fig5: '<b>图 5 · 控制流范式光谱。</b> 按运行时自适应能力与状态持久化程度排列的五类典型架构。',
    para_notes: [
      { tag:'静态与路由', title:'固定流水线 / 模态路由器', desc:'延迟低、成本可控，适合清晰的实体查询任务；但一旦首轮检索偏差，缺乏纠错回溯机制。' },
      { tag:'自适应循环', title:'带视觉草稿本的 ReAct', desc:'当前开放网页浏览的主力范式：动态交替推理、裁剪与检索，主要受限于长上下文视觉令牌开销。' },
      { tag:'多角色协同', title:'类型化多智能体与证据账本', desc:'将规划、视觉检索与验证拆分给专职子智能体，并共享结构化证据账本，适合深度图文研究报告。' }
    ],

    /* 03 Taxonomy */
    kicker_tax: '03 · 领域全貌与演化', h_tax: '分类图谱与技术演化脉络',
    lead_tax: '系统梳理截至 2026 年 11 月的 200+ 篇代表性文献，按核心贡献与历史脉络建立全局坐标系。',
    tab_taxmap: '图 4 · 全景分类图谱', tab_tree: '图 2 · 领域演化树',
    tax_title: '如何阅读本综述的分类体系',
    tax_prose: '我们坚持「唯一主贡献归类」原则，将 200 余项工作按其最核心的突破分别归入 Harness 设计（§3）、数据构造（§4）、训练范式（§5）、评测与可信（§6）及应用场景（§7）五大分支，便于研究者快速定位某一细分方向的前沿方法（PDF 版本中所有引用编号均可直接点击跳转）。',
    cap_fig4: '<b>图 4 · 全景分类图谱。</b> 按五大视角与细分子主题组织的 200+ 篇代表论文索引。',
    tree_title: '三条研究脉络的汇聚演进（2023–2026）',
    tree_prose: '今天的多模态智能体搜索并非凭空出现，而是由三条原本独立发展的技术脉络在 2025–2026 年深度融合、并最终汇流为 RL 驱动的开放视觉深研智能体：',
    cap_fig2: '<b>图 2 · 领域演化树。</b> 追踪多模态智能体搜索从早期提示词工具到开放网页深度研究的演化轨迹。',
    tree_notes: [
      { tag:'脉络一', title:'知识型 VQA 与多模态 RAG', desc:'从早期单步百科/以图搜图（AVIS、OmniSearch）演进为多跳视觉证据图与长文档视觉检索智能体。' },
      { tag:'脉络二', title:'多模态网页浏览智能体', desc:'从截图驱动的 GUI 导航（WebVoyager、MMInA）升级为面向高难视觉推理的开放浏览评测（MM-BrowseComp）。' },
      { tag:'脉络三', title:'工具集成视觉推理（TIR）', desc:'借助强化学习将「用图像思考（裁剪/缩放/代码）」与开放搜索融合进统一策略（MMSearch-R1、DeepEyesV2 等）。' }
    ],

    /* 04 Findings */
    kicker_findings: '04 · 受控实验洞察', h_findings: '超越榜单的五大核心发现',
    lead_findings: '跨论文排行榜往往混杂了不同的 Harness 与搜索引擎；通过精读论文内部的受控消融实验，我们提炼出五条关键规律：',
    cap_lev: '<b>图 8 · 干预层级杠杆对比。</b> 按改动层级汇总的论文内部受控增益：Harness 设计与数据构造带来的收益远超单纯更换 RL 算法。',
    cap_sat: '<b>基准饱和度对比。</b> 开源智能体在第一代实体查询基准（MMSearch）上已逼近饱和，但在原生视觉多跳浏览任务上仍存在巨大缺口。',

    findings_left: [
      { n:'01', chip:'+4 ~ +75 分', color:'#0284C7', title:'Harness 决定能力上限', desc:'模型权重完全不变时，调整裁剪搜索、可寻址视觉状态或步数预算等 Harness 设计可带来 4 至 75 分的巨幅波动；相比之下，强 SFT 基础上的纯结果 RL 仅带来 −2.5 到 +3.4 分变化。公开分数本质衡量的是「模型—Harness 组合」。', ev:'代表受控证据：Vision-DeepResearch（裁剪 +19.0）、WeAgent（视觉状态 +9.1）' },
      { n:'02', chip:'数据 > RL 算法', color:'#7C3AED', title:'任务结构比 RL 优化器更重要', desc:'有监督数据负责将视觉搜索习惯注入模型，RL 主要起校准作用。精心设计的多跳任务合成与去捷径过滤所带来的受控增益中位数，是替换 GRPO 类优化算法变体的数倍。', ev:'代表受控证据：RACE（首轮后视觉工具使用率 34.6% vs ≤6.0%）、MMSearch-OPD、SearchEyes' },
      { n:'03', chip:'任务 × 策略 × 世界', color:'#0D9488', title:'训练搜索世界必须随任务同步演化', desc:'任务难度并非静态属性，而是由题目、策略能力与可搜索世界三者共同决定。静态离线语料很快会被学透，递归自进化系统必须同步扩展问题难度与可搜索环境。', ev:'代表受控证据：ODE、Search-RSI、DocArena、VideoResearchAgent' }
    ],
    findings_right: [
      { n:'04', chip:'看一眼就读文本', color:'#C27803', title:'大多数智能体仍陷于「看一眼就读文本」', desc:'存在捷径的基准、唯结果奖励与偏重文本的默认 Harness，共同促使模型只看一次图识别出实体后便全程转入纯文本检索推理。因此实体查询类基准（MMSearch）趋于饱和，而真正依赖视觉浏览的基准（MM-BrowseComp、VDR-Bench）仍大幅落后人类。', ev:'代表受控证据：MM-BrowseComp、VisBrowse-Bench、VDR-Bench、SUPERGLASSES' },
      { n:'05', chip:'根本瓶颈', color:'#BE123C', title:'视觉证据归因问题（Evidence-Credit Problem）', desc:'上述现象背后指向同一根源：数据构造、奖励函数与评测指标大多只为「最终答案」计分，极少核验视觉证据是否真正被获取、持续可寻址并忠实引用。前沿智能体在超过 92% 的问题上仍无法完整还原网页支撑证据链。', ev:'代表受控证据：GroundedVDR（完整证据恢复率 <8%）、NTEP-R、TAPO、ICA、Silent Failures' }
    ],

    /* 05 Explorer & Benchmarks */
    kicker_explorer: '05 · 文献库与评测榜单', h_explorer: '交互文献检索与公开结果',
    lead_explorer: '支持实时检索全部 622 篇收录论文、查看开源智能体公开报告成绩，并回顾三代评测基准的演化谱系。',
    tab_papers: '文献浏览器 (622)', tab_lb: '开源智能体榜单', tab_bench: '基准演化谱系',
    search_ph: '按简称、标题或核心思想搜索（如 crop、video、reward、BrowseComp）…',
    opt_core: '核心论文', opt_adj: '相关拓展', opt_all: '全部 (622)',
    opt_branch: '全部视角', opt_mod: '全部模态', opt_train: '全部训练方式',
    tr_prompt: '免训练 / Prompt', tr_merge: '模型合并', tr_na: '基准 / 分析',
    sort_new: '按时间最新', sort_old: '按时间最早', papers_unit: '篇论文',
    th_date: '日期', th_work: '工作', th_idea: '核心亮点', th_branch: '分支', th_lvl: '分级', th_train: '训练',
    btn_more: '加载更多',
    lb_note: '<b>阅读说明：</b>下表分数均直接引自各原论文报告。由于不同工作所用的运行时 Harness、搜索 API、轮次预算与裁判模型各不相同，本表反映的是「模型—Harness 组合」的阶段性进展，而非严格同条件受控对比（详见论文 §8）。点击任意列标题可排序。',
    lb_agent: '智能体', lb_date: '日期',

    bench_title: '三代多模态搜索评测基准的演进',
    bench_prose: '随着智能体能力跃迁，评测重点正经历三次清晰迭代——从检验「能否查到单一事实」，逐步转向验证「视觉是否真正不可替代」以及「长报告中的每一条论断是否有真实视觉出处」：',
    cap_bench: '<b>基准演化谱系。</b> 覆盖实体查询 QA、原生视觉浏览与过程/证据级研究审计三代代表基准。',
    bench_notes: [
      { tag:'第一代 · 实体查询', title:'单点知识检索 QA', desc:'以 MMSearch、LiveVQA 为代表，开启实时多模态搜索评测，但不少题目可通过单次以图搜图加文本阅读解决。' },
      { tag:'第二代 · 视觉浏览', title:'原生视觉多跳浏览', desc:'MM-BrowseComp、MMSearch-Plus、VDR-Bench 与 VisBrowse-Bench 严控纯文本捷径，迫使模型多步看图与定位。' },
      { tag:'第三代 · 证据溯源', title:'过程验证与研究报告审计', desc:'GroundedVDR、MiroEval、Sci-MMR 与 TVIR 对中间检索证据、推理轨迹忠实度与视觉引用质量进行细粒度评分。' }
    ],

    /* 06 Citation & Modal */
    kicker_cite: '06 · 学术引用', h_cite: '引用格式', btn_copy: '复制 BibTeX', btn_copied: '已复制 ✓',
    footer_main: 'Seeing to Search, Searching to See · Ming Dai · 更新于 2026-12',
    footer_sub: '论文列表与元数据采用 CC BY 4.0 协议 · 榜单分数均引自对应原始论文。',
    modal_core: '核心论文', modal_adj: '相关拓展',
    m_idea: '核心思想', m_date: '发布日期', m_mod: '涉及模态', m_train: '训练方式', m_pos: '定位分级', m_eval: '评测基准', m_venue: '发表会议', m_code: '代码 / 主页',
    branch_map: { Acquire:'获取 Acquire', Localize:'定位 Localize', Persist:'记忆 Persist', Verify:'验证 Verify', Cite:'引用 Cite', Build:'构建 Build', Evaluate:'评测 Evaluate', Apply:'应用 Apply', Survey:'综述 Survey', Other:'其他' },
    train_map: { prompt:'免训练', sft:'SFT', rl:'RL', 'sft+rl':'SFT+RL', merge:'模型合并', 'n/a':'基准 / 分析' }
  }
};

/* ==========================================================================
   STATE: LANGUAGE, THEME, ACTIVE LOOP STAGE
   ========================================================================== */
const urlParams = new URLSearchParams(location.search);
let lang = urlParams.get('lang') || localStorage.getItem('mas_lang') || 'en';
if (lang !== 'en' && lang !== 'zh') lang = 'en';

let theme = urlParams.get('theme') || localStorage.getItem('mas_theme') || 'light';
if (theme !== 'light' && theme !== 'dark') theme = 'light';

let activeStage = 'decide';

function applyTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('mas_theme', t);
  const ico = $('.theme-ico');
  if (ico) ico.textContent = t === 'dark' ? '☀️' : '🌙';
}
applyTheme(theme);
$('#themeBtn').onclick = () => applyTheme(theme === 'dark' ? 'light' : 'dark');

/* ==========================================================================
   TABS
   ========================================================================== */
$$('.tabs').forEach(group => {
  const container = group.closest('.story-card, section');
  group.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      group.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b === btn));
      container.querySelectorAll(':scope > .tab-pane').forEach(p => {
        p.classList.toggle('active', p.dataset.pane === target);
      });
    });
  });
});

/* ==========================================================================
   MODAL & ZOOMABLE FIGURES
   ========================================================================== */
const openModal = html => { $('#modalBody').innerHTML = html; $('#modal').classList.add('on'); document.body.style.overflow = 'hidden'; };
const closeModal = () => { $('#modal').classList.remove('on'); document.body.style.overflow = ''; };
$('#modalX').onclick = closeModal;
$('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function openFigure(src, capHtml) {
  openModal(`<div class="zoom-wrap"><img class="big" src="${esc(src)}" alt=""/></div>${capHtml ? `<p class="zoom-cap">${capHtml}</p>` : ''}`);
}

$$('.fig.zoomable').forEach(fig => {
  fig.addEventListener('click', () => {
    const src = fig.dataset.fig || fig.querySelector('img')?.src;
    const cap = fig.querySelector('figcaption')?.innerHTML || '';
    if (src) openFigure(src, cap);
  });
});

function openPaper(p) {
  if (!p) return;
  const dict = I18N[lang];
  const rb = root(BR[secOf(p)] || 'Other');
  openModal(`
    <p class="sec-kicker" style="color:${COL[rb]}">${esc(dict.branch_map[rb] || rb)} · ${p.rel === 'core' ? dict.modal_core : dict.modal_adj}</p>
    <h3>${esc(p.short)}</h3>
    <p class="t">${esc(p.title)}</p>
    <dl>
      <dt>${dict.m_idea}</dt><dd>${esc(p.one)}</dd>
      <dt>${dict.m_date}</dt><dd>${esc(p.date)}</dd>
      <dt>${dict.m_mod}</dt><dd>${esc((p.mod || []).join(', ') || '–')}</dd>
      <dt>${dict.m_train}</dt><dd>${esc(dict.train_map[p.train] || '–')}</dd>
      <dt>${dict.m_pos}</dt><dd>${p.level != null ? 'L' + p.level : '–'}${p.vis ? ' · V' + p.vis : ''}</dd>
      ${p.bench && p.bench.length ? `<dt>${dict.m_eval}</dt><dd>${esc(p.bench.join(', '))}</dd>` : ''}
      ${p.venue ? `<dt>${dict.m_venue}</dt><dd>${esc(p.venue)}</dd>` : ''}
    </dl>
    <div class="acts">
      <a class="pill primary" target="_blank" rel="noopener" href="https://arxiv.org/abs/${p.arxiv}">arXiv ↗</a>
      ${p.code ? `<a class="pill" target="_blank" rel="noopener" href="${esc(p.code)}">${dict.m_code} ↗</a>` : ''}
    </div>
  `);
}

/* ==========================================================================
   INTERACTIVE AGENT LOOP HINTS
   ========================================================================== */
function updateLoopHint() {
  $('#loopHint').textContent = I18N[lang].loop_stages[activeStage] || '';
}
$$('#loopStrip .loop-pill').forEach(pill => {
  const activate = () => {
    activeStage = pill.dataset.stage;
    $$('#loopStrip .loop-pill').forEach(x => x.classList.toggle('active', x === pill));
    updateLoopHint();
  };
  pill.addEventListener('mouseenter', activate);
  pill.addEventListener('click', activate);
});

/* ==========================================================================
   STRUCTURED PROSE RENDERERS (PAIRED WITH FIGURES)
   ========================================================================== */
function renderLevels() {
  const g = $('#levelGrid');
  g.innerHTML = '';
  I18N[lang].levels.forEach(lv => {
    const d = el('div', 'level-item', `<span class="lv-badge">${esc(lv.code)}</span><h4>${esc(lv.title)}</h4><p>${esc(lv.desc)}</p>`);
    d.style.setProperty('--lc', lv.color);
    g.appendChild(d);
  });
}

function renderPillars() {
  const g = $('#pillarGrid');
  g.innerHTML = '';
  I18N[lang].pillars.forEach(p => {
    const d = el('div', 'pillar-item', `<b>${esc(p.name)}</b><span>${esc(p.desc)}</span>`);
    d.style.setProperty('--pc', p.color);
    g.appendChild(d);
  });
}

function renderNotes(sel, items) {
  const g = $(sel);
  g.innerHTML = '';
  items.forEach(n => {
    g.appendChild(el('div', 'note-box', `<span class="nb-tag">${esc(n.tag)}</span><h4>${esc(n.title)}</h4><p>${esc(n.desc)}</p>`));
  });
}

function renderFindings() {
  const renderList = (sel, arr) => {
    const box = $(sel);
    box.innerHTML = '';
    arr.forEach(f => {
      const card = el('article', 'finding-card', `
        <div class="fc-head">
          <span class="fc-num">FINDING ${f.n}</span>
          <span class="fc-chip">${esc(f.chip)}</span>
        </div>
        <h3>${esc(f.title)}</h3>
        <p>${esc(f.desc)}</p>
        <div class="fc-ev">${esc(f.ev)}</div>
      `);
      card.style.setProperty('--fc', f.color);
      box.appendChild(card);
    });
  };
  renderList('#findingsLeft', I18N[lang].findings_left);
  renderList('#findingsRight', I18N[lang].findings_right);
}

/* Paper Explorer */
const BRANCHES = ['Acquire','Localize','Persist','Verify','Cite','Build','Evaluate','Apply'];
function populateBranchSelect() {
  const sel = $('#secSel');
  const cur = sel.value;
  sel.innerHTML = `<option value="">${I18N[lang].opt_branch}</option>` +
    BRANCHES.map(b => `<option value="${b}">${esc(I18N[lang].branch_map[b])}</option>`).join('');
  sel.value = cur;
}

let shown = 15;
function getRows() {
  const q = $('#q').value.trim().toLowerCase(), rel = $('#relSel').value, sec = $('#secSel').value, mod = $('#modSel').value, tr = $('#trainSel').value;
  let r = P.filter(p => (rel === 'all' || p.rel === rel) && (!sec || root(BR[secOf(p)] || '') === sec) && (!mod || (p.mod || []).includes(mod)) && (!tr || p.train === tr));
  if (q) r = r.filter(p => (p.short + ' ' + p.title + ' ' + p.one + ' ' + (p.bench || []).join(' ')).toLowerCase().includes(q));
  const s = $('#sortSel').value;
  r.sort((a, b) => s === 'new' ? b.date.localeCompare(a.date) : s === 'old' ? a.date.localeCompare(b.date) : a.short.localeCompare(b.short));
  return r;
}

function renderExplorer() {
  const dict = I18N[lang];
  const r = getRows(), tb = $('#plist tbody');
  tb.innerHTML = '';
  $('#count').textContent = `${r.length} ${dict.papers_unit}`;
  r.slice(0, shown).forEach(p => {
    const rb = root(BR[secOf(p)] || 'Other');
    const tr = el('tr', '', `
      <td class="d">${p.date.slice(0, 7)}</td>
      <td class="n">${esc(p.short)}<small>${esc(p.title)}</small></td>
      <td class="o">${esc(p.one)}</td>
      <td><span class="tag b" style="--c:${COL[rb]}">${esc(dict.branch_map[rb] || rb)}</span></td>
      <td>${p.level != null ? 'L' + p.level : ''}</td>
      <td><span class="tag">${esc(dict.train_map[p.train] || '')}</span></td>
      <td>${p.code ? '<span class="tag">code</span>' : ''}</td>
    `);
    tr.onclick = () => openPaper(p);
    tb.appendChild(tr);
  });
  $('#moreBtn').style.display = r.length > shown ? 'block' : 'none';
}

['#q','#relSel','#secSel','#modSel','#trainSel','#sortSel'].forEach(s => $(s).addEventListener('input', () => { shown = 15; renderExplorer(); }));
$('#moreBtn').onclick = () => { shown += 25; renderExplorer(); };

/* Leaderboard */
let sk = 'date', sd = -1;
function renderLeaderboard() {
  const dict = I18N[lang];
  const cols = [['m', dict.lb_agent], ['date', dict.lb_date], ['MMSearch','MMSearch'], ['BCVL','BrowseComp-VL'], ['MMSP','MMSearch-Plus'], ['MMBC','MM-BrowseComp'], ['VDR','VDR-Bench']];
  const best = {};
  cols.slice(2).forEach(([k]) => best[k] = Math.max(...LB.map(r => r[k] ?? -1)));
  const R = [...LB].sort((a, b) => {
    const x = a[sk], y = b[sk];
    if (x == null) return 1;
    if (y == null) return -1;
    return (typeof x === 'string' ? x.localeCompare(y) : x - y) * sd;
  });
  $('#lb').innerHTML = `<thead><tr>${cols.map(([k, n]) => `<th data-k="${k}">${esc(n)}${sk === k ? (sd > 0 ? ' ↑' : ' ↓') : ''}</th>`).join('')}</tr></thead><tbody>` +
    R.map(r => `<tr><td><b>${esc(r.m)}</b><span class="sz">${esc(r.size)}</span></td><td>${esc(r.date)}</td>${cols.slice(2).map(([k]) => r[k] == null ? '<td class="nd">–</td>' : `<td class="${r[k] === best[k] ? 'best' : ''}"><span>${(+r[k]).toFixed(1)}</span></td>`).join('')}</tr>`).join('') +
    '</tbody>';
  $$('#lb th').forEach(th => th.onclick = () => {
    const k = th.dataset.k;
    sd = sk === k ? -sd : (k === 'm' ? 1 : -1);
    sk = k;
    renderLeaderboard();
  });
}

/* ==========================================================================
   APPLY LANGUAGE
   ========================================================================== */
function applyLang(l) {
  lang = l;
  document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
  localStorage.setItem('mas_lang', l);
  $$('.lang-switch button').forEach(b => b.classList.toggle('active', b.dataset.lang === l));

  const dict = I18N[l];
  $$('[data-i18n]').forEach(node => { const k = node.dataset.i18n; if (dict[k] !== undefined) node.textContent = dict[k]; });
  $$('[data-i18n-html]').forEach(node => { const k = node.dataset.i18nHtml; if (dict[k] !== undefined) node.innerHTML = dict[k]; });
  $$('[data-i18n-placeholder]').forEach(node => { const k = node.dataset.i18nPlaceholder; if (dict[k] !== undefined) node.placeholder = dict[k]; });

  updateLoopHint();
  renderLevels();
  renderPillars();
  renderNotes('#archNotes', dict.arch_notes);
  renderNotes('#paraNotes', dict.para_notes);
  renderNotes('#treeNotes', dict.tree_notes);
  renderNotes('#benchNotes', dict.bench_notes);
  renderFindings();
  populateBranchSelect();
  renderExplorer();
  renderLeaderboard();
}

$$('.lang-switch button').forEach(b => b.onclick = () => applyLang(b.dataset.lang));
applyLang(lang);

/* ==========================================================================
   BIBTEX, COUNTERS, SCROLL REVEAL & PROGRESS BAR
   ========================================================================== */
$('#copyBib').onclick = () => {
  navigator.clipboard.writeText($('#bib').textContent);
  $('#copyBib').textContent = I18N[lang].btn_copied;
  setTimeout(() => { $('#copyBib').textContent = I18N[lang].btn_copy; }, 1600);
};

const counterIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  counterIO.unobserve(e.target);
  const t = e.target, n = +t.dataset.count, st = performance.now();
  const step = now => {
    const k = Math.min(1, (now - st) / 900);
    t.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}), { threshold: 0.5 });
$$('[data-count]').forEach(x => counterIO.observe(x));

const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
}), { threshold: 0, rootMargin: '120px 0px 120px 0px' });
$$('.reveal').forEach(x => revealIO.observe(x));
const revealVisible = () => $$('.reveal:not(.in)').forEach(x => {
  const r = x.getBoundingClientRect();
  if (r.top < window.innerHeight + 120 && r.bottom > -120) { x.classList.add('in'); revealIO.unobserve(x); }
});
window.addEventListener('hashchange', () => setTimeout(revealVisible, 50));
window.addEventListener('scroll', revealVisible, { passive: true });
revealVisible();

const navLinks = $$('#mainNav a[href^="#"]');
const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
window.addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  $('#progressBar').style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  let curId = '';
  for (const sec of sections) {
    if (sec.getBoundingClientRect().top <= 130) curId = sec.id;
  }
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + curId));
}, { passive: true });
})();
