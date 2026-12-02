(function(){
const P = window.MAS_PAPERS || [];
const LB = window.MAS_LEADERBOARD || [];
const TAX = window.MAS_TAX || {};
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
   BILINGUAL DICTIONARY (EN / ZH)
   ========================================================================== */
const I18N = {
  en: {
    brand: 'Seeing to Search',
    nav_overview: 'Overview', nav_arch: 'Architecture', nav_tax: 'Taxonomy',
    nav_reading: 'Reading', nav_papers: 'Explorer', nav_results: 'Results',
    nav_findings: 'Findings', nav_figures: 'Figures', nav_guide: 'Guide ↗',
    hero_eyebrow: 'SURVEY · NOV 2026 · 200+ PAPERS · L0–L3',
    hero_t1: 'Seeing to Search,', hero_t2: 'Searching to See',
    hero_sub: 'A Survey of Multimodal Agentic Search',
    hero_meta: 'Multimodal Agentic Search Survey & Living Repository',
    st_decide: 'Decide', st_look: 'Look', st_search: 'Search', st_verify: 'Verify', st_deliver: 'Deliver',
    loop_default: 'Hover a stage to inspect the decide–look–search–verify–deliver evidence loop.',
    loop_stages: {
      decide: 'Decide: judge knowledge boundaries, plan sub-queries, and choose whether vision or web search is needed.',
      look: 'Look: crop, zoom, and inspect fine-grained pixels, video keyframes, or document regions before querying.',
      search: 'Search: execute cross-modal web, reverse-image, document, or video retrieval and navigate returned pages.',
      verify: 'Verify: cross-check new observations against addressable visual memory and reject shortcuts or contradictions.',
      deliver: 'Deliver: synthesize concise answers, illustrated reports, or generated visuals with verifiable visual citations.'
    },
    btn_paper: 'Read Paper (PDF)', btn_guide: 'Interactive Guide', btn_github: 'GitHub List',
    btn_explore: 'Paper Explorer', btn_cite: 'BibTeX',
    fb_bottleneck: 'ROOT BOTTLENECK', fb_credit: 'Evidence Credit',
    stat_core: 'Core Surveyed Works', stat_total: 'Indexed Papers', stat_lenses: 'Capability Perspectives',
    stat_levels: 'Autonomy Ladder', stat_harness: 'Harness Leverage',

    kicker_overview: '01 · OVERVIEW', h_overview: 'At a Glance', abs_label: 'TL;DR ABSTRACT',
    abstract_body: '<em>Multimodal agentic search</em> equips MLLMs to answer vision-dependent questions by alternating perception and retrieval over many steps—cropping key regions, searching the open web or documents, checking what comes back against memory, and citing visual evidence. Reviewing 200+ works through November 2026, we formulate a <b>decide–look–search–verify–deliver</b> loop across four autonomy levels (<b>L0–L3</b>) and organize the field by <b>Harness, Data, Training, Evaluation, and Applications</b>. Across within-paper controlled comparisons, we expose the <em>look-once-then-read</em> failure mode and trace it to a single bottleneck—the <b>evidence-credit problem</b>: data, rewards, and benchmarks credit final answers while ignoring the visual evidence that supports them.',

    claims: [
      { n:'01', chip:'+4 to +75 pt', color:'#0284C7', title:'Harness Sets the Ceiling', desc:'With weights fixed, harness choices move accuracy by 4–75 pts vs. −2.5 to +3.4 for outcome-only RL—reported numbers measure model–harness pairs.' },
      { n:'02', chip:'Data > RL Algo', color:'#7C3AED', title:'Task Structure Beats Optimizer', desc:'Supervised data instill visual search behavior while RL calibrates it; controlled gains from task construction are several times those from RL tweaks.' },
      { n:'03', chip:'Task × World', color:'#0D9488', title:'Worlds Must Co-Evolve', desc:'Difficulty emerges jointly from the task, policy, and searchable world—training environments must expand alongside stronger policies.' },
      { n:'04', chip:'Look-Once Mode', color:'#C27803', title:'Agents Look Once, Then Read', desc:'Shortcut-solvable tasks, answer-only rewards, and harness defaults push agents to name an entity once and reason purely in text; visual-native browsing still trails humans.' },
      { n:'05', chip:'Core Bottleneck', color:'#BE123C', title:'The Evidence-Credit Problem', desc:'Data, rewards, and benchmarks score the final answer but rarely verify whether visual evidence was acquired, kept addressable, and faithfully cited.' }
    ],

    cap_cover: '<b>Cover · Autonomy Ladder (L0–L3).</b> From single-shot fixed retrieval to stateful research agents whose answers are grounded in cited visual evidence.',
    cap_fig1: '<b>Figure 1 · Overview.</b> Capability is <em>built</em> into weights through data and training and <em>harnessed</em> at runtime; evaluation certifies it and applications instantiate it.',
    kicker_arch: '02 · SYSTEM & CONTROL FLOW', h_arch: 'Architecture & Paradigms',
    lead_arch: 'How runtime harnesses orchestrate perception, search, visual memory and verification — and how policies are trained to operate inside them.',
    cap_fig3: '<b>Figure 3 · Unified Architecture.</b> The inference-time agent loop over addressable evidence memory and the data–training pipeline that builds the policy.',
    cap_fig5: '<b>Figure 5 · Control-Flow Paradigms.</b> Ordered from fixed pipelines and routers to adaptive ReAct loops and hierarchical multi-agent harnesses.',
    kicker_tax: '03 · LANDSCAPE & TAXONOMY', h_tax: 'Evolution & Taxonomy',
    lead_tax: 'Tracing the field from prompted entity-lookup pipelines to long-horizon visual browsers and evidence-grounded report generators.',
    cap_fig2: '<b>Figure 2 · Evolutionary Tree.</b> Historical convergence from KB-VQA, visual web agents, and tool-integrated reasoning.',
    cap_fig4: '<b>Figure 4 · Taxonomy Map.</b> 200+ works organized across Harness, Data, Training, Evaluation, and Applications.',

    kicker_reading: '04 · CURATED SYLLABUS', h_reading: 'Reading List',
    lead_reading: 'Representative works grouped by perspective and topic, mirroring the taxonomy. Each work appears once under its primary contribution.',
    btn_expand_all: 'Expand all', btn_collapse_all: 'Collapse all', works_unit: 'works',

    kicker_papers: '05 · INTERACTIVE DATABASE', h_papers: 'Paper Explorer',
    lead_papers: 'Search and filter 622 surveyed and adjacent works by keyword, lifecycle branch, modality, and training recipe. Click any row for full metadata.',
    search_ph: 'Search by name, title or idea (e.g. crop, video, reward, BrowseComp)…',
    opt_core: 'Core works', opt_adj: 'Related works', opt_all: 'All (622)',
    opt_branch: 'All branches', opt_mod: 'Any modality', opt_train: 'Any training',
    tr_prompt: 'Training-free', tr_merge: 'Merging', tr_na: 'Benchmark / analysis',
    sort_new: 'Newest', sort_old: 'Oldest', papers_unit: 'papers',
    th_date: 'Date', th_work: 'Work', th_idea: 'Key idea', th_branch: 'Branch', th_lvl: 'Lvl', th_train: 'Train',
    btn_more: 'Show more',

    kicker_results: '06 · REPORTED SCORES', h_results: 'Reported Results of Open Agents',
    lead_results: 'Scores as reported in each paper. Harnesses, budgets, judges and search engines differ, so this is not a controlled comparison (Paper §8). Click any header to sort; best per column is highlighted.',
    cap_bench: '<b>Benchmark Genealogy.</b> Evaluation shifts from single-fact lookup toward certifying visual necessity and evidence-level provenance.',
    lb_agent: 'Agent', lb_date: 'Date',

    kicker_findings: '07 · CONTROLLED INSIGHTS', h_findings: 'Key Findings & Empirical Regularities',
    lead_findings: 'Ten empirical patterns distilled from within-paper controlled ablations rather than raw leaderboard numbers.',
    cap_sat: 'Best reported open-agent scores on first- and second-generation benchmarks.',
    cap_lev: 'Within-paper controlled gains grouped by the layer of the intervention.',

    lessons: [
      ['Localize before you search', 'Region and multi-entity crops beat whole-image search; forced cropped search lifts Gemini-2.5-Pro from 13.0 to 32.0 on VDR-Bench.', 'Vision-DeepResearch · HyperEyes · DeepMMSearch-R1'],
      ['Images must stay addressable', 'Re-feeding tool-returned images as referenceable state is worth about 9 points (55.97 vs. 46.89).', 'WeAgent-MMSearch · ODE · LMM-Searcher'],
      ['Searching is not always better', 'Indiscriminate retrieval can hurt; a search penalty cuts calls by 32.9% while improving accuracy.', 'SUPERGLASSES · MMSearch-R1 · SearchGen'],
      ['Data must make vision necessary', 'Removing textual shortcuts raises post-first-round visual tool use to 34.6% (vs. at most 6.0%).', 'RACE · SearchEyes · MMSearch-OPD'],
      ['Cold start depends on the base model', 'SFT mainly installs the agent contract; bases that already honor it can learn by RL alone.', 'WebWatcher · DeepEyesV2 · LiteSearch-VL'],
      ['Outcome rewards hide behavior', 'Evidence-level process rewards match accuracy with about half the tool calls.', 'NTEP-R · REVERSE · ProMMSearchAgent'],
      ['Credit assignment is the RL bottleneck', 'Over half of failing rollouts contain tool calls equivalent to those in successful ones.', 'TAPO · ICA · Neos · AdaVDR'],
      ['Efficiency is learnable', '64.0 accuracy in 2.2 turns vs. 54.1 in 11.6; 93.2% lower reasoning latency.', 'HyperEyes · SSR'],
      ['Planning outweighs perception at the frontier', 'Swapping the planner drops 81.4 → 14.7, while swapping perception stays ≥ 58.9.', 'Omni-Decision · OmniGAIA · MERRIN'],
      ['Answers overstate grounding', 'No agent recovers complete web evidence on more than 8% of questions.', 'GroundedVDR · Silent Failures · Sci-MMR']
    ],

    kicker_figures: '08 · VISUAL ASSETS', h_figures: 'Figure Gallery',
    lead_figures: 'Click any figure to inspect full size or download a high-resolution PNG.',
    gallery: [
      ['fig0_cover', 'Cover · Autonomy Ladder'],
      ['fig1_overview', 'Fig. 1 · Capability Overview'],
      ['fig_tree', 'Fig. 2 · Evolutionary Tree'],
      ['fig_arch', 'Fig. 3 · Unified Architecture'],
      ['fig_taxmap', 'Fig. 4 · Taxonomy Map'],
      ['fig_paradigms', 'Fig. 5 · Control-Flow Paradigms'],
      ['fig_bench', 'Benchmark Genealogy'],
      ['fig_saturation', 'Benchmark Saturation'],
      ['fig_leverage', 'Leverage Hierarchy']
    ],

    kicker_lumi: '09 · MASCOT', h_lumi: 'Meet Lumi',
    lead_lumi: 'Lumi is the project’s owl. One eye is a magnifier (<em>search</em>) and the other a camera aperture (<em>perception</em>). Lumi appears throughout the survey in poses mirroring each stage of multimodal agentic search.',
    mascots: [
      ['front','Lumi','default'],['search','Acquire','search'],['crop','Localize','crop & zoom'],
      ['browse','Browse','visual web'],['video','Video','frame search'],['doc','Documents','page evidence'],
      ['listen','Audio','omni-modal'],['think','Reason','plan'],['verify','Verify','check evidence'],
      ['report','Synthesize','cited report'],['read','Learn','study'],['teach','Teach','explain'],
      ['wave','Hello','welcome'],['celebrate','Done','solved'],['sleep','Idle','budget saved']
    ],

    kicker_cite: '10 · CITATION', h_cite: 'Citation', btn_copy: 'Copy BibTeX', btn_copied: 'Copied ✓',
    footer_main: 'Seeing to Search, Searching to See · Ming Dai · Updated 2026-12',
    footer_sub: 'Paper list and metadata CC BY 4.0 · Reported numbers are quoted from the original papers.',
    modal_core: 'core work', modal_adj: 'related work',
    m_idea: 'Key idea', m_date: 'Date', m_mod: 'Modality', m_train: 'Training', m_pos: 'Position', m_eval: 'Evaluated on', m_venue: 'Venue', m_code: 'Code / project',
    branch_map: { Acquire:'Acquire', Localize:'Localize', Persist:'Persist', Verify:'Verify', Cite:'Cite', Build:'Build', Evaluate:'Evaluate', Apply:'Apply', Survey:'Survey', Other:'Other' },
    train_map: { prompt:'Training-free', sft:'SFT', rl:'RL', 'sft+rl':'SFT+RL', merge:'Merging', 'n/a':'Benchmark' }
  },

  zh: {
    brand: '以视促搜 · MMSearch',
    nav_overview: '概览', nav_arch: '系统架构', nav_tax: '演化与分类',
    nav_reading: '精读列表', nav_papers: '文献检索', nav_results: '评测榜单',
    nav_findings: '核心洞察', nav_figures: '高清图库', nav_guide: '双语导读 ↗',
    hero_eyebrow: '前沿综述 · 2026 年 11 月 · 200+ 篇论文 · L0–L3',
    hero_t1: '以视促搜，', hero_t2: '以搜见微',
    hero_sub: '多模态智能体搜索全景综述（Seeing to Search, Searching to See）',
    hero_meta: '多模态智能体搜索综述与持续更新文献库',
    st_decide: '决策 Decide', st_look: '观察 Look', st_search: '搜索 Search', st_verify: '验证 Verify', st_deliver: '交付 Deliver',
    loop_default: '悬停上方任意阶段，查看「决策—观察—搜索—验证—交付」多模态证据闭环。',
    loop_stages: {
      decide: '决策（Decide）：判断知识边界、拆解子问题，决定是否需要视觉操作或外部检索。',
      look: '观察（Look）：主动裁剪、缩放并定位图像细节、视频关键帧或文档页面区域后再发起查询。',
      search: '搜索（Search）：调用开放网页、以图搜图、文档或视频检索工具，在多跳交互中持续获取证据。',
      verify: '验证（Verify）：结合可寻址视觉证据记忆交叉核验新观察，拒绝文本捷径与幻觉冲突。',
      deliver: '交付（Deliver）：生成带可溯源视觉引用的精准回答、图文深度研究报告或视觉创作结果。'
    },
    btn_paper: '阅读论文 (PDF)', btn_guide: '双语交互导读', btn_github: 'GitHub 列表',
    btn_explore: '文献浏览器', btn_cite: '引用 BibTeX',
    fb_bottleneck: '核心瓶颈', fb_credit: '视觉证据归因',
    stat_core: '核心分类论文', stat_total: '文献库总收录', stat_lenses: '五大能力视角',
    stat_levels: '搜索自主分级', stat_harness: 'Harness 杠杆幅度',

    kicker_overview: '01 · 全文速览', h_overview: '核心摘要与五大论断', abs_label: '精炼摘要 TL;DR',
    abstract_body: '<b>多模态智能体搜索（Multimodal Agentic Search）</b> 让多模态大模型通过多步交替的「感知与检索」回答必须依赖视觉才能解决的问题——主动裁剪关键区域、检索开放网页或文档、对照证据记忆核验结果，并给出可溯源的视觉引用。本综述系统梳理截至 2026 年 11 月的 200 余项工作，提出 <b>决策—观察—搜索—验证—交付</b> 闭环与 <b>L0–L3</b> 自主分级，围绕 <b>Harness 系统、数据构造、训练范式、评测可信与应用落地</b> 五大视角展开分析。基于论文内部的受控对照实验，我们揭示了智能体普遍存在的 <em>看一眼就读文本（look-once-then-read）</em> 模式，并将其归因于根本瓶颈——<b>证据归因问题（Evidence-Credit Problem）</b>：现有数据、奖励与评测大多只奖励最终答案，而忽视了支撑答案的视觉证据。',

    claims: [
      { n:'01', chip:'+4 ~ +75 pt', color:'#0284C7', title:'Harness 决定能力上限', desc:'模型权重不变时，调整运行时 Harness 可带来 4–75 分波动；而强 SFT 基础上仅做结果奖励 RL 仅变动 −2.5 到 +3.4 分，榜单分数本质反映「模型—Harness 组合」。' },
      { n:'02', chip:'数据 > RL 算法', color:'#7C3AED', title:'任务结构胜过优化器微调', desc:'有监督数据负责注入视觉搜索行为，RL 主要做校准；数据构造带来的受控增益中位数是替换 RL 优化器的数倍。' },
      { n:'03', chip:'任务 × 搜索世界', color:'#0D9488', title:'搜索世界必须协同演化', desc:'任务难度由问题、策略与可搜索世界共同决定——随着策略变强，训练所处的搜索环境也必须同步扩展。' },
      { n:'04', chip:'看一眼就读文本', color:'#C27803', title:'捷径驱动的文本化倾向', desc:'存在捷径的任务、唯结果奖励与默认 Harness 共同促使智能体只看一次图就全程读文本；实体查询类基准趋于饱和，而原生视觉浏览仍明显落后人类。' },
      { n:'05', chip:'根本瓶颈', color:'#BE123C', title:'视觉证据归因问题', desc:'数据、奖励与评测普遍只给最终答案打分，很少检验视觉证据是否真正被获取、保持可寻址并被忠实引用。' }
    ],

    cap_cover: '<b>封面 · 搜索自主性阶梯（L0–L3）。</b> 从单次固定查询演进到多轮有状态深度研究，最终交付可验证的视觉证据引用。',
    cap_fig1: '<b>图 1 · 全景框架。</b> 智能体能力由数据与训练「内化」进权重，由运行时 Harness「外化」释放，经评测体系认证并落地于多模态应用。',
    kicker_arch: '02 · 系统与控制流', h_arch: '统一架构与控制流范式',
    lead_arch: '拆解运行时 Harness 如何编排感知、检索、视觉记忆与验证闭环，以及策略如何通过数据与强化学习在其中习得能力。',
    cap_fig3: '<b>图 3 · 统一系统架构。</b> 推理侧基于可寻址证据记忆的智能体闭环，与训练侧从任务合成到策略优化的完整管线。',
    cap_fig5: '<b>图 5 · 控制流范式光谱。</b> 从静态流水线、路由器演进到自适应 ReAct 循环与层级多智能体编排。',
    kicker_tax: '03 · 演化与分类', h_tax: '技术演化树与分类图谱',
    lead_tax: '追踪领域如何从基于提示的实体查询流水线，汇流演进为长视野视觉浏览与图文溯源深度研究智能体。',
    cap_fig2: '<b>图 2 · 领域演化树。</b> 展示知识型 VQA、视觉网页智能体与工具集成推理三条脉络的汇聚演进。',
    cap_fig4: '<b>图 4 · 全景分类图谱。</b> 按 Harness、数据、训练、评测与应用五大视角组织 200+ 篇代表性工作。',

    kicker_reading: '04 · 分类精读', h_reading: '主题精读列表',
    lead_reading: '按综述分类树组织的代表性论文，每篇工作归入其最核心的贡献分支，支持一键展开或折叠浏览。',
    btn_expand_all: '全部展开', btn_collapse_all: '全部折叠', works_unit: '篇',

    kicker_papers: '05 · 交互文献库', h_papers: '交互式论文浏览器',
    lead_papers: '支持按关键词、生命周期分支、模态与训练范式实时检索 622 篇核心及相关论文；点击任意条目查看详情与代码链接。',
    search_ph: '按简称、标题或核心思想搜索（如 crop、video、reward、BrowseComp）…',
    opt_core: '核心论文', opt_adj: '相关拓展', opt_all: '全部 (622)',
    opt_branch: '全部视角', opt_mod: '全部模态', opt_train: '全部训练方式',
    tr_prompt: '免训练 / Prompt', tr_merge: '模型合并', tr_na: '基准 / 分析',
    sort_new: '按时间最新', sort_old: '按时间最早', papers_unit: '篇论文',
    th_date: '日期', th_work: '工作', th_idea: '核心亮点', th_branch: '分支', th_lvl: '分级', th_train: '训练',
    btn_more: '加载更多',

    kicker_results: '06 · 公开结果汇总', h_results: '开源智能体公开榜单结果',
    lead_results: '以下为各论文原始报告分数。因不同工作的 Harness、调用预算、裁判模型与搜索引擎各异，本表不构成严格受控对比（详见论文 §8）。点击表头可排序，每列最高分已高亮。',
    cap_bench: '<b>基准演化谱系。</b> 评测焦点正从单点事实查询转向验证「视觉必要性」与「证据级溯源」。',
    lb_agent: '智能体', lb_date: '日期',

    kicker_findings: '07 · 受控实验洞察', h_findings: '核心发现与十条实证规律',
    lead_findings: '从论文内部受控消融实验提炼出的十条规律，超越单纯的排行榜分数对比。',
    cap_sat: '开源智能体在第一代与第二代代表基准上的最佳报告成绩对比。',
    cap_lev: '按干预层级归类的论文内部受控增益分布（Harness vs. 数据 vs. RL）。',

    lessons: [
      ['先定位，再搜索', '区域裁剪与多实体裁剪显著优于整图检索；强制裁剪搜索使 Gemini-2.5-Pro 在 VDR-Bench 上从 13.0 跃升至 32.0。', 'Vision-DeepResearch · HyperEyes · DeepMMSearch-R1'],
      ['图像必须保持可寻址状态', '将工具返回的图像以可引用状态重新喂入上下文，可带来约 9 分收益（55.97 vs. 46.89）。', 'WeAgent-MMSearch · ODE · LMM-Searcher'],
      ['搜索并非越多越好', '盲目检索反而引入噪声；引入搜索惩罚可将调用次数减少 32.9%，同时提升准确率。', 'SUPERGLASSES · MMSearch-R1 · SearchGen'],
      ['数据必须让视觉不可替代', '消除纯文本捷径后，首轮之后的视觉工具调用比例从不足 6.0% 提升至 34.6%。', 'RACE · SearchEyes · MMSearch-OPD'],
      ['是否需要冷启动取决于基座模型', 'SFT 主要用于植入智能体调用契约；本身已遵循契约的强基座可直接通过 RL 习得能力。', 'WebWatcher · DeepEyesV2 · LiteSearch-VL'],
      ['纯结果奖励会掩盖低效行为', '证据级过程奖励在达到同等准确率的同时，可将工具调用次数削减约一半。', 'NTEP-R · REVERSE · ProMMSearchAgent'],
      ['信用分配是 RL 的关键瓶颈', '超过一半的失败轨迹中，包含与成功轨迹等价的有效工具调用，亟需细粒度归因。', 'TAPO · ICA · Neos · AdaVDR'],
      ['高效率同样可以通过训练习得', '在 2.2 轮内达到 64.0 准确率（对比 11.6 轮的 54.1），并将推理延迟降低 93.2%。', 'HyperEyes · SSR'],
      ['前沿瓶颈上规划重于感知', '替换规划器会导致准确率从 81.4 骤降至 14.7，而替换感知模块仍能保持 ≥ 58.9。', 'Omni-Decision · OmniGAIA · MERRIN'],
      ['最终答案分数高估了证据接地', '目前没有任何智能体能在超过 8% 的问题上完整找齐网页支撑证据。', 'GroundedVDR · Silent Failures · Sci-MMR']
    ],

    kicker_figures: '08 · 视觉图库', h_figures: '论文高清图库',
    lead_figures: '点击任意图表可全屏放大检视，或直接下载高清 PNG。',
    gallery: [
      ['fig0_cover', '封面 · 自主性阶梯'],
      ['fig1_overview', '图 1 · 能力全景图'],
      ['fig_tree', '图 2 · 领域演化树'],
      ['fig_arch', '图 3 · 统一系统架构'],
      ['fig_taxmap', '图 4 · 分类图谱'],
      ['fig_paradigms', '图 5 · 控制流范式'],
      ['fig_bench', '基准演化谱系'],
      ['fig_saturation', '基准饱和度分析'],
      ['fig_leverage', '干预层级杠杆对比']
    ],

    kicker_lumi: '09 · 项目吉祥物', h_lumi: '认识 Lumi',
    lead_lumi: 'Lumi 是本项目的猫头鹰吉祥物：一只眼是放大镜（象征<em>搜索</em>），另一只眼是相机光圈（象征<em>视觉感知</em>）。它的 15 种姿态对应多模态智能体搜索的各个关键环节。',
    mascots: [
      ['front','Lumi','默认形象'],['search','获取','主动搜索'],['crop','定位','裁剪缩放'],
      ['browse','浏览','视觉网页'],['video','视频','帧级检索'],['doc','文档','页面证据'],
      ['listen','音频','全模态感知'],['think','推理','规划决策'],['verify','核验','交叉验证'],
      ['report','综合','带引报告'],['read','学习','知识内化'],['teach','讲解','教学演示'],
      ['wave','问候','欢迎来访'],['celebrate','完成','成功求解'],['sleep','省流','预算节制']
    ],

    kicker_cite: '10 · 学术引用', h_cite: '引用格式', btn_copy: '复制 BibTeX', btn_copied: '已复制 ✓',
    footer_main: 'Seeing to Search, Searching to See · Ming Dai · 更新于 2026-12',
    footer_sub: '论文列表与元数据采用 CC BY 4.0 协议 · 榜单分数均引自对应原始论文。',
    modal_core: '核心论文', modal_adj: '相关拓展',
    m_idea: '核心思想', m_date: '发布日期', m_mod: '涉及模态', m_train: '训练方式', m_pos: '定位分级', m_eval: '评测基准', m_venue: '发表会议', m_code: '代码 / 主页',
    branch_map: { Acquire:'获取 Acquire', Localize:'定位 Localize', Persist:'记忆 Persist', Verify:'验证 Verify', Cite:'引用 Cite', Build:'构建 Build', Evaluate:'评测 Evaluate', Apply:'应用 Apply', Survey:'综述 Survey', Other:'其他' },
    train_map: { prompt:'免训练', sft:'SFT', rl:'RL', 'sft+rl':'SFT+RL', merge:'模型合并', 'n/a':'基准 / 分析' }
  }
};

/* ==========================================================================
   STATE: LANGUAGE & THEME
   ========================================================================== */
const urlParams = new URLSearchParams(location.search);
let lang = urlParams.get('lang') || localStorage.getItem('mas_lang') || 'en';
if (lang !== 'en' && lang !== 'zh') lang = 'en';

let theme = urlParams.get('theme') || localStorage.getItem('mas_theme') || 'light';
if (theme !== 'light' && theme !== 'dark') theme = 'light';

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
  const b = BR[secOf(p)] || 'Other';
  const rb = root(b);
  openModal(`
    <p class="sec-kicker" style="color:${COL[rb]}">${esc(dict.branch_map[rb] || b)} · ${p.rel === 'core' ? dict.modal_core : dict.modal_adj}</p>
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
$$('#loopStrip .loop-pill').forEach(pill => {
  const show = () => {
    $$('#loopStrip .loop-pill').forEach(x => x.classList.remove('active'));
    pill.classList.add('active');
    const k = pill.dataset.stage;
    $('#loopHint').textContent = I18N[lang].loop_stages[k] || '';
  };
  pill.addEventListener('mouseenter', show);
  pill.addEventListener('click', show);
});

/* ==========================================================================
   RENDERERS
   ========================================================================== */
function renderClaims() {
  const g = $('#claimsGrid');
  g.innerHTML = '';
  I18N[lang].claims.forEach(c => {
    const card = el('article', 'claim-card', `
      <div class="claim-top">
        <span class="claim-num">CLAIM ${c.n}</span>
        <span class="claim-chip">${esc(c.chip)}</span>
      </div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.desc)}</p>
    `);
    card.style.setProperty('--cc', c.color);
    g.appendChild(card);
  });
}

let allExpanded = false;
function renderReadingList() {
  const R = $('#rlist');
  R.innerHTML = '';
  const core = P.filter(p => p.rel === 'core' && p.leaf);
  const vt = p => {
    let v = (p.venue || '').trim(), yy = p.date.slice(2, 4);
    if (v) { v = v.replace(/\s*20(\d\d)$/, "'$1"); if (!v.includes("'")) v += "'" + yy; return v; }
    return "arXiv'" + yy;
  };
  let bi = 0;
  for (const [br, subs] of Object.entries(TAX)) {
    bi++;
    const bn = br.split(' (')[0];
    const det = el('details', 'rl-branch');
    if (bi === 1 || allExpanded) det.open = true;
    const cnt = core.filter(p => Object.values(subs).some(l => p.leaf in l)).length;
    det.appendChild(el('summary', '', `<span>${bi}. ${esc(bn)}</span><small>${cnt} ${I18N[lang].works_unit}</small>`));
    let si = 0;
    for (const [sub, leaves] of Object.entries(subs)) {
      si++;
      det.appendChild(el('h3', 'rl-sub', `${bi}.${si} ${esc(sub.split(' (')[0])}`));
      for (const [leaf, desc] of Object.entries(leaves)) {
        const ps = core.filter(p => p.leaf === leaf).sort((a, b) => a.date.localeCompare(b.date));
        if (!ps.length) continue;
        det.appendChild(el('h4', 'rl-leaf', esc(leaf)));
        det.appendChild(el('p', 'rl-desc', esc(desc.charAt(0).toUpperCase() + desc.slice(1)) + '.'));
        const ul = el('ul', 'rl-list');
        ps.forEach(p => {
          const li = el('li', '', `<b>${esc(p.name || p.short)}</b> <code>${esc(vt(p))}</code> — ${esc((p.desc || p.one || '').replace(/\.$/, ''))}. <a href="https://arxiv.org/abs/${p.arxiv}" target="_blank" rel="noopener">[paper]</a>${p.code ? ` <a href="${esc(p.code)}" target="_blank" rel="noopener">[code]</a>` : ''}`);
          ul.appendChild(li);
        });
        det.appendChild(ul);
      }
    }
    R.appendChild(det);
  }
}

$('#toggleAllRl').onclick = () => {
  allExpanded = !allExpanded;
  $$('#rlist details').forEach(d => { d.open = allExpanded; });
  $('#toggleAllRl').textContent = allExpanded ? I18N[lang].btn_collapse_all : I18N[lang].btn_expand_all;
};

/* Paper Explorer */
const BRANCHES = ['Acquire','Localize','Persist','Verify','Cite','Build','Evaluate','Apply'];
function populateBranchSelect() {
  const sel = $('#secSel');
  const cur = sel.value;
  sel.innerHTML = `<option value="">${I18N[lang].opt_branch}</option>` +
    BRANCHES.map(b => `<option value="${b}">${esc(I18N[lang].branch_map[b])}</option>`).join('');
  sel.value = cur;
}

let shown = 20;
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

['#q','#relSel','#secSel','#modSel','#trainSel','#sortSel'].forEach(s => $(s).addEventListener('input', () => { shown = 20; renderExplorer(); }));
$('#moreBtn').onclick = () => { shown += 30; renderExplorer(); };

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

/* 10 Empirical Takeaways */
function renderLessons() {
  const list = $('#lessonList');
  list.innerHTML = '';
  I18N[lang].lessons.forEach(l => {
    list.appendChild(el('li', '', `<b>${esc(l[0])}</b><p>${esc(l[1])}</p><small>${esc(l[2])}</small>`));
  });
}

/* Gallery */
function renderGallery() {
  const g = $('#gallery');
  g.innerHTML = '';
  I18N[lang].gallery.forEach(f => {
    const img = `assets/fig/${f[0]}.png`;
    const d = el('div', 'gi', `
      <div class="gi-img-wrap"><img src="${img}" alt="${esc(f[1])}" loading="lazy"/></div>
      <div class="gi-meta"><span>${esc(f[1])}</span><a href="${img}" download="${f[0]}.png" onclick="event.stopPropagation()">PNG ↓</a></div>
    `);
    d.onclick = () => openFigure(img, `<b>${esc(f[1])}</b>`);
    g.appendChild(d);
  });
}

/* Mascots */
function renderMascots() {
  const m = $('#mascots');
  m.innerHTML = '';
  I18N[lang].mascots.forEach(x => {
    m.appendChild(el('figure', '', `<img src="assets/mascot/lumi_${x[0]}.png" alt="Lumi ${esc(x[1])}" loading="lazy"/><figcaption><b>${esc(x[1])}</b> · ${esc(x[2])}</figcaption>`));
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
  $$('[data-i18n]').forEach(node => {
    const k = node.dataset.i18n;
    if (dict[k] !== undefined) node.textContent = dict[k];
  });
  $$('[data-i18n-html]').forEach(node => {
    const k = node.dataset.i18nHtml;
    if (dict[k] !== undefined) node.innerHTML = dict[k];
  });
  $$('[data-i18n-placeholder]').forEach(node => {
    const k = node.dataset.i18nPlaceholder;
    if (dict[k] !== undefined) node.placeholder = dict[k];
  });

  $('#toggleAllRl').textContent = allExpanded ? dict.btn_collapse_all : dict.btn_expand_all;
  populateBranchSelect();
  renderClaims();
  renderReadingList();
  renderExplorer();
  renderLeaderboard();
  renderLessons();
  renderGallery();
  renderMascots();
}

$$('.lang-switch button').forEach(b => b.onclick = () => applyLang(b.dataset.lang));
applyLang(lang);

/* ==========================================================================
   BIBTEX COPY, COUNTERS, SCROLL REVEAL & PROGRESS BAR
   ========================================================================== */
$('#copyBib').onclick = () => {
  navigator.clipboard.writeText($('#bib').textContent);
  $('#copyBib').textContent = I18N[lang].btn_copied;
  setTimeout(() => { $('#copyBib').textContent = I18N[lang].btn_copy; }, 1600);
};

/* Animated counters */
const counterIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  counterIO.unobserve(e.target);
  const t = e.target, n = +t.dataset.count, st = performance.now();
  const step = now => {
    const k = Math.min(1, (now - st) / 950);
    t.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}), { threshold: 0.5 });
$$('[data-count]').forEach(x => counterIO.observe(x));

/* Scroll reveal */
const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
}), { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
$$('.reveal').forEach(x => revealIO.observe(x));

/* Scroll progress + active nav link */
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
