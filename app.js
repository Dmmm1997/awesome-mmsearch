(function(){
const P = window.MAS_PAPERS || [], LB = window.MAS_LEADERBOARD || [];
const $ = s => document.querySelector(s);
const el = (t,c,h) => { const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GEN = new Set(["2510.04201","2510.22521","2603.28767","2603.29620","2602.01756","2606.23221","2607.05382","2610.23269"]);
const secOf = p => GEN.has(p.arxiv) ? 'GEN' : (p.sec || 'ARC');
const BR = {RET:'Acquire',NAV:'Acquire',PER:'Localize',ARC:'Persist',VID:'Persist · video',DOC:'Persist · docs',OMNI:'Persist · omni',SAFE:'Verify',DR:'Cite',GEN:'Cite · generation',DATA:'Build',RL:'Build',EFF:'Build',BENCH:'Evaluate',APP:'Apply',SURVEY:'Survey'};
const COL = {Acquire:'#C9961A',Localize:'#1F9D8B',Persist:'#5B6B8C',Verify:'#7B5CC4',Cite:'#C2457A',Build:'#2F4A6D',Evaluate:'#2D6CB5',Apply:'#8A6D3B',Survey:'#5B6577',Other:'#5B6577'};
const root = b => b.split(' · ')[0];
const TRAIN = {prompt:'Training-free',sft:'SFT',rl:'RL','sft+rl':'SFT+RL',merge:'Merging','n/a':'Benchmark'};
const byShort = {}; P.forEach(p => byShort[p.short] = p);

/* counters */
const io = new IntersectionObserver(es => es.forEach(e => { if(!e.isIntersecting) return; io.unobserve(e.target);
  const t=e.target, n=+t.dataset.count, st=performance.now();
  const f = now => { const k=Math.min(1,(now-st)/1100); t.textContent=Math.round(n*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}), {threshold:.6});
document.querySelectorAll('[data-count]').forEach(x => io.observe(x));

/* modal */
const open = html => { $('#modalBody').innerHTML = html; $('#modal').classList.add('on'); };
$('#modalX').onclick = () => $('#modal').classList.remove('on');
$('#modal').onclick = e => { if(e.target.id==='modal') $('#modal').classList.remove('on'); };
document.addEventListener('keydown', e => { if(e.key==='Escape') $('#modal').classList.remove('on'); });
function openPaper(p){ if(!p) return; const b=BR[secOf(p)]||'Other';
  open(`<p class="venue" style="color:${COL[root(b)]}">${esc(b)} · ${p.rel==='core'?'core work':'related work'}</p><h3>${esc(p.short)}</h3><p class="t">${esc(p.title)}</p>
  <dl><dt>Key idea</dt><dd>${esc(p.one)}</dd><dt>Date</dt><dd>${esc(p.date)}</dd><dt>Modality</dt><dd>${esc((p.mod||[]).join(', ')||'–')}</dd>
  <dt>Training</dt><dd>${TRAIN[p.train]||'–'}</dd><dt>Position</dt><dd>${p.level!=null?'L'+p.level:'–'}${p.vis?' · V'+p.vis:''}</dd>
  ${p.bench&&p.bench.length?`<dt>Evaluated on</dt><dd>${esc(p.bench.join(', '))}</dd>`:''}${p.venue?`<dt>Venue</dt><dd>${esc(p.venue)}</dd>`:''}</dl>
  <div class="acts"><a class="pill dark" target="_blank" href="https://arxiv.org/abs/${p.arxiv}">arXiv</a>${p.code?`<a class="pill" target="_blank" href="${esc(p.code)}">Code / project</a>`:''}</div>`); }

/* verbs */
const V=[['Acquire','§3','search','When and what to search: knowledge boundaries, query and modality routing, structured knowledge, pages and videos from the visual web.','#C9961A','Maturing'],
['Localize','§4','crop','Which pixels matter: crop-then-search, thinking with images meets search, clips, frames and pages.','#1F9D8B','Mature'],
['Persist','§5','doc','Keeping evidence over long horizons: addressable images, folding and offloading, evidence graphs, omni-modal workspaces.','#5B6B8C','Maturing'],
['Verify','§6','verify','Can it be trusted: causal audits of whether vision mattered, process rewards and credit, adversarial evidence and forensics.','#7B5CC4','Emerging'],
['Cite','§7','report','Putting evidence in the output: illustrated reports, region citation, search-to-pixels, search-augmented generation.','#C2457A','Emerging'],
['Build','§8','teach','Harnesses, data that makes vision necessary, cold start vs. RL, environments and efficiency.','#2F4A6D','Maturing'],
['Evaluate','§9','think','Benchmark genealogy, leaderboards, leakage and harness confounds, evidence-level evaluation.','#2D6CB5','Maturing']];
V.forEach(v=>{ const d=el('div','verb',`<img src="assets/mascot/lumi_${v[2]}.png" alt=""/><div><h3>${v[0]}<small>${v[1]} · ${v[5]}</small></h3><p>${v[3]}</p></div>`); d.style.setProperty('--c',v[4]); const _v=$('#verbs'); if(_v) _v.appendChild(d); });


/* reading list (Harness-style) */
(function(){
  const TAX=window.MAS_TAX||{}, R=$('#rlist'); if(!R) return;
  const core=P.filter(p=>p.rel==='core'&&p.leaf);
  const vt=p=>{let v=(p.venue||'').trim(), yy=p.date.slice(2,4); if(v){v=v.replace(/\s*20(\d\d)$/,"'$1"); if(!v.includes("'")) v+="'"+yy; return v;} return "arXiv'"+yy;};
  let bi=0;
  for(const [br,subs] of Object.entries(TAX)){ bi++; const bn=br.split(' (')[0];
    const det=el('details','rl-branch'); if(bi===1) det.open=true;
    det.appendChild(el('summary','',`<span>${bi}. ${bn}</span><small>${core.filter(p=>Object.values(subs).some(l=>p.leaf in l)).length} works</small>`));
    let si=0;
    for(const [sub,leaves] of Object.entries(subs)){ si++;
      det.appendChild(el('h3','rl-sub',`${bi}.${si} ${esc(sub.split(' (')[0])}`));
      for(const [leaf,desc] of Object.entries(leaves)){
        const ps=core.filter(p=>p.leaf===leaf).sort((a,b)=>a.date.localeCompare(b.date)); if(!ps.length) continue;
        det.appendChild(el('h4','rl-leaf',esc(leaf)));
        det.appendChild(el('p','rl-desc',esc(desc.charAt(0).toUpperCase()+desc.slice(1))+'.'));
        const ul=el('ul','rl-list');
        ps.forEach(p=>{ const li=el('li','',`<b>${esc(p.name||p.short)}</b> <code>${esc(vt(p))}</code> — ${esc((p.desc||p.one||'').replace(/\.$/,''))}. <a href="https://arxiv.org/abs/${p.arxiv}" target="_blank">[paper]</a>${p.code?` <a href="${esc(p.code)}" target="_blank">[code]</a>`:''}`); ul.appendChild(li); });
        det.appendChild(ul);
      }
    }
    R.appendChild(det);
  }
})();

/* paper list */
['Acquire','Localize','Persist','Verify','Cite','Build','Evaluate','Apply'].forEach(b=>$('#secSel').insertAdjacentHTML('beforeend',`<option>${b}</option>`));
let shown=20;
function rows(){ const q=$('#q').value.trim().toLowerCase(), rel=$('#relSel').value, sec=$('#secSel').value, mod=$('#modSel').value, tr=$('#trainSel').value;
  let r=P.filter(p=>(rel==='all'||p.rel===rel)&&(!sec||root(BR[secOf(p)]||'')===sec)&&(!mod||(p.mod||[]).includes(mod))&&(!tr||p.train===tr));
  if(q) r=r.filter(p=>(p.short+' '+p.title+' '+p.one+' '+(p.bench||[]).join(' ')).toLowerCase().includes(q));
  const s=$('#sortSel').value; r.sort((a,b)=>s==='new'?b.date.localeCompare(a.date):s==='old'?a.date.localeCompare(b.date):a.short.localeCompare(b.short)); return r; }
function render(){ const r=rows(), tb=$('#plist tbody'); tb.innerHTML=''; $('#count').textContent=r.length+' papers';
  r.slice(0,shown).forEach(p=>{ const b=BR[secOf(p)]||'Other'; const tr=el('tr','',`<td class="d">${p.date.slice(0,7)}</td><td class="n">${esc(p.short)}<small>${esc(p.title)}</small></td><td class="o">${esc(p.one)}</td><td><span class="tag b" style="--c:${COL[root(b)]};background:${COL[root(b)]}">${esc(root(b))}</span></td><td>${p.level!=null?'L'+p.level:''}</td><td><span class="tag">${TRAIN[p.train]||''}</span></td><td>${p.code?'<span class="tag">code</span>':''}</td>`);
    tr.onclick=()=>openPaper(p); tb.appendChild(tr); });
  $('#moreBtn').style.display=r.length>shown?'block':'none'; }
['#q','#relSel','#secSel','#modSel','#trainSel','#sortSel'].forEach(s=>$(s).addEventListener('input',()=>{shown=20;render();}));
$('#moreBtn').onclick=()=>{shown+=30;render();}; render();

/* leaderboard */
const cols=[['m','Agent'],['date','Date'],['MMSearch','MMSearch'],['BCVL','BrowseComp-VL'],['MMSP','MMSearch-Plus'],['MMBC','MM-BrowseComp'],['VDR','VDR-Bench']];
let sk='date', sd=1;
function lb(){ const best={}; cols.slice(2).forEach(([k])=>best[k]=Math.max(...LB.map(r=>r[k]??-1)));
  const R=[...LB].sort((a,b)=>{const x=a[sk],y=b[sk]; if(x==null) return 1; if(y==null) return -1; return (typeof x==='string'?x.localeCompare(y):x-y)*sd;});
  $('#lb').innerHTML=`<thead><tr>${cols.map(([k,n])=>`<th data-k="${k}">${n}${sk===k?(sd>0?' ↑':' ↓'):''}</th>`).join('')}</tr></thead><tbody>`+R.map(r=>`<tr><td>${r.m}<span class="sz">${r.size}</span></td><td>${r.date}</td>${cols.slice(2).map(([k])=>r[k]==null?'<td class="nd">–</td>':`<td class="${r[k]===best[k]?'best':''}">${(+r[k]).toFixed(1)}</td>`).join('')}</tr>`).join('')+'</tbody>';
  document.querySelectorAll('#lb th').forEach(th=>th.onclick=()=>{const k=th.dataset.k; sd=sk===k?-sd:(k==='m'||k==='date'?1:-1); sk=k; lb();}); }
lb();

/* lessons */
const L=[['Localize before you search','Region and multi-entity crops beat whole-image search; forced cropped search lifts Gemini-2.5-Pro from 13.0 to 32.0 on VDR-Bench.','Vision-DeepResearch · HyperEyes · DeepMMSearch-R1'],
['Images must stay addressable','Re-feeding tool-returned images as referenceable state is worth about 9 points (55.97 vs. 46.89).','WeAgent-MMSearch · ODE · LMM-Searcher'],
['Searching is not always better','Indiscriminate retrieval can hurt; a search penalty cuts calls by 32.9% while improving accuracy.','SUPERGLASSES · MMSearch-R1 · SearchGen'],
['Data must make vision necessary','Removing textual shortcuts raises post-first-round visual tool use to 34.6% (vs. at most 6.0%).','RACE · SearchEyes · MMSearch-OPD'],
['Cold start depends on the base model','SFT mainly installs the agent contract; bases that already honor it can learn by RL alone.','WebWatcher · DeepEyesV2 · LiteSearch-VL'],
['Outcome rewards hide behavior','Evidence-level process rewards match accuracy with about half the tool calls.','NTEP-R · REVERSE · ProMMSearchAgent'],
['Credit assignment is the RL bottleneck','Over half of failing rollouts contain tool calls equivalent to those in successful ones.','TAPO · ICA · Neos · AdaVDR'],
['Efficiency is learnable','64.0 accuracy in 2.2 turns vs. 54.1 in 11.6; 93.2% lower reasoning latency.','HyperEyes · SSR'],
['Planning outweighs perception at the frontier','Swapping the planner drops 81.4 → 14.7, while swapping perception stays ≥ 58.9.','Omni-Decision · OmniGAIA · MERRIN'],
['Answers overstate grounding','No agent recovers complete web evidence on more than 8% of questions.','GroundedVDR · Silent Failures · Sci-MMR']];
L.forEach(l=>$('#lessonList')&&$('#lessonList').appendChild(el('li','',`<b>${l[0]}</b><p>${l[1]}</p><small>${l[2]}</small>`)));

/* gallery */
const F=[['fig0_cover','Cover · Stages of multimodal agentic search'],['fig1_overview','Fig. 1 · Overview'],['fig_tree','Fig. 2 · Evolutionary tree'],['fig_arch','Fig. 3 · Unified architecture'],['fig_taxmap','Fig. 4 · Taxonomy'],['fig_paradigms','Fig. 5 · Control-flow paradigms'],['fig_bench','Benchmark genealogy'],['fig_saturation','Benchmark saturation'],['fig_leverage','Leverage hierarchy']];
F.forEach(f=>{ const img=`assets/fig/${f[0]}.png`;
  const d=el('div','gi',`<img src="${img}" alt="${f[1]}" loading="lazy"/><div><span>${f[1]}</span><a href="${img}" download="${f[0]}.png" onclick="event.stopPropagation()">PNG ↓</a></div>`);
  d.onclick=()=>open(`<img class="big" src="${img}"/>`); $('#gallery').appendChild(d); });

/* mascots */
const MS=[['front','Lumi','default'],['search','Acquire','search'],['crop','Localize','crop & zoom'],['browse','Browse','visual web'],['video','Video','frame search'],['doc','Documents','page evidence'],['listen','Audio','omni-modal'],['think','Reason','plan'],['verify','Verify','check evidence'],['report','Synthesize','cited report'],['read','Learn','study'],['teach','Teach','explain'],['wave','Hello','welcome'],['celebrate','Done','solved'],['sleep','Idle','budget saved']];
MS.forEach(m=>$('#mascots').appendChild(el('figure','',`<img src="assets/mascot/lumi_${m[0]}.png" alt="Lumi ${m[1]}" loading="lazy"/><figcaption><b>${m[1]}</b> · ${m[2]}</figcaption>`)));

$('#copyBib').onclick=()=>{ navigator.clipboard.writeText($('#bib').textContent); $('#copyBib').textContent='Copied'; setTimeout(()=>$('#copyBib').textContent='Copy BibTeX',1500); };
})();
