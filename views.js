import {stars,coverageNote} from './difficulty.js?v=knowledge-prose-20261209';
import {state,$,$$,esc,icon,date,statuses,on,main,api,upload,heading,units,empty,link,testLink,toast,confirm,formModal,textField,person,requireUser,startTest,modal,media,attachments,uploadInput,copy,taskButton,knowledgeLinks} from './core.js?v=20261109r3';
import {exportDocument} from './export.js?v=20261109r3';
const H=()=>window.PhysicsShared.hierarchy;
const exportsRow=(type,id,kind,label)=>`<div class="row wrap"><span class="muted grow">${esc(label)}</span>${['pdf','docx'].map(f=>`<button class="btn secondary small" data-export="${type}" data-id="${id}" data-kind="${kind}" data-format="${f}">${f==='pdf'?'PDF':'Word'}</button>`).join('')}</div>`;
const paperOptions=rows=>rows.map(p=>`<option value="${p.id}">${esc(p.title)}</option>`).join('');
export function installExports(){taskButton('[data-export]',async(e,b)=>exportDocument(b.dataset.export,b.dataset.id,b.dataset.kind,b.dataset.format));}

export async function home(){
 const catalog=state.catalog;let tests=[];if(state.user)tests=(await api('/tests')).items.slice(0,5);
 function draw(){main(`<div class="welcome-row"><div>${heading('YOUR PHYSICS STUDIO','知识与练习，连成一体。')}<p class="intro">从知识框架到真题测试，再到错题复习，完整保存学习进度。</p></div><div>${units(state.unit)}</div></div><section class="knowledge-hub"><div class="row between wrap"><div><div class="eyebrow">EXPLORE · UNDERSTAND · PRACTISE</div><h2>先建立联系，再用真题检验</h2><p class="muted" style="margin-top:8px">${state.knowledge.notes.toLocaleString()} 篇中英笔记 · ${state.knowledge.maps} 张知识谱系图 · U1–U4</p></div><a class="btn secondary" href="/knowledge.html">打开完整知识库 ↗</a></div><div class="unit-knowledge-grid">${[1,2,3,4].map(u=>`<a class="unit-knowledge-card" href="${esc(state.knowledge.units[u]?.url||'/knowledge.html')}"><span class="unit-tag">U${u}</span><div><strong>${{1:'力学、材料与原子',2:'电学、波与粒子',3:'场及其影响',4:'能量与能源'}[u]}</strong><small>知识框架 · 概念 · 模型 · 真题解析</small></div><span>↗</span></a>`).join('')}</div><div class="row wrap knowledge-shortcuts"><a href="/maps.html">知识谱系图 →</a><a href="/graph.html">笔记关系图 →</a><a href="/exam-analysis.html">考试分析总览 →</a><a href="/practice.html">浏览真题与答案 →</a></div></section><div class="section-head"><h2>开始测试与组卷</h2><span class="muted">UNIT ${state.unit}</span></div>${state.user?.guest?'<p class="notice guest-notice">当前为游客模式 · 试卷、作答、错题和查词记录保存在此浏览器，清理网站数据后将删除。<a href="#/profile">登录账号 →</a></p>':''}<div class="home-grid"><div><section class="hero"><div class="eyebrow">KNOWLEDGE PRACTICE · UNIT ${state.unit}</div><h2>从一个知识点开始</h2><p>选择你的范围，随机十题。<br>概念、计算、论述，循序练习。</p><a class="btn" href="#/select/normal?unit=${state.unit}">开始知识点测试 <span>→</span></a><div class="orbit"></div><div class="orbit o2"></div><div class="orbit o3"></div><div class="orbit-point"></div></section><div class="grid home-secondary"><a class="card quick-card" href="#/select/concept?unit=${state.unit}">${icon('concept',true)}<div class="grow"><h3>概念考察</h3><p class="muted">Concepts · 精准定义</p></div><span class="arrow">→</span></a><a class="card quick-card" href="#/select/discussion?unit=${state.unit}">${icon('discussion',true)}<div class="grow"><h3>论述练习</h3><p class="muted">Written response · 完整踩点</p></div><span class="arrow">→</span></a></div><a class="card quick-card wide" href="#/select/paper?unit=${state.unit}">${icon('history')}<div class="grow"><h3>历年整卷测试</h3><p class="muted">按年份与考季选择，保留原卷顺序与分值</p></div><span class="arrow">→</span></a><a class="btn rose full" style="margin-top:20px" href="#/select/assemble?unit=${state.unit}">${icon('compose',true)}出一份试卷 · 手选 / 自动组卷<span class="grow"></span>→</a><div class="stat-strip">${[[catalog.papers.length,'套正式试卷'],[catalog.counts.concept,'道概念小问'],[catalog.counts.discussion,'道论述小问']].map(([n,label])=>`<div class="stat"><div class="count">${n}</div><div class="muted">${label}</div></div>`).join('')}</div></div><aside class="study-aside"><div class="eyebrow">LEARNING SPACE</div><h3>让学习有迹可循</h3><p class="muted">作答、错题、查词和复习，都在自己的学习空间中。</p><div class="unit-panel">${link('wrong','打开我的错题库','btn soft full')}</div><div class="aside-caption">TEACH & FOLLOW THROUGH</div><a class="mini-link" href="#/teacher">教师管理 · 学生与教室 <span>→</span></a><a class="mini-link" href="#/papers">查看试卷与教室作业 <span>→</span></a><div class="divider"></div><p class="muted">题目沿用原知识库分类，整卷不含样卷。所有试卷与答案按原分值保留。</p></aside></div><section><div class="section-head"><h2>最近的答题卡</h2>${link('profile','查看全部 →','text-button')}</div><div class="card">${tests.length?tests.map((t,i)=>`<div class="activity-row"><span class="quick-number">0${i+1}</span><div class="grow"><a href="${testLink(t)}">${esc(t.title)}</a><div class="muted">${date(t.created)}</div></div><span class="badge ${t.status==='graded'?'rose':''}">${statuses[t.status]}</span><a href="${testLink(t)}" class="text-button">${t.status==='draft'?'继续作答':'查看'} →</a></div>`).join(''):empty(state.user?'完成练习后，答题卡会保存在这里。':'登录后，可以保存答题卡、个人错题和查词记录。')}</div></section>`);}
 draw();on('click','[data-unit]',(e,b)=>{state.unit=Number(b.dataset.unit);draw();});
}

export async function selection(mode='normal',params=new URLSearchParams()){
 const catalog=state.catalog,s={unit:[1,2,3,4].includes(Number(params.get('unit')))?Number(params.get('unit')):state.unit,mode,category:['concept','discussion'].includes(mode)?mode:'normal',chapters:[],topics:(params.get('topics')||'').split(',').filter(id=>catalog.topics.some(t=>t.id===id&&t.unit===(Number(params.get('unit'))||state.unit))),source:'topics',topicMatch:'loose',year:'',paper:'',title:'我的物理试卷',custom:false,difficulties:[],browseForm:mode==='assemble'?'part':mode==='normal'?'whole':'part',assemblyMode:'both-ranges',countRange:{min:8,max:12},marksRange:{min:20,max:40},byType:false,counts:{comprehensive:7,choice:3,concept:2},items:[],total:0,cart:new Map(),browseType:'all',randomStructure:'part',search:'',loading:false,saving:false,review:false,keepOrder:false,originalPaper:null};
 const editId=mode==='assemble'?params.get('edit'):null;
 let editRevision=0;
 if(editId){
  if(!requireUser())return;
  const paper=await api('/papers/'+encodeURIComponent(editId));
  if(paper.owner!==state.user.id)throw Error('只能编辑自己创建的试卷');
  const scope=paper.builderScope;
  s.unit=scope?.unit||paper.sourceUnit||paper.questions[0]?.unit||s.unit;
  const view=H().view(catalog,s.unit,scope?.chapters||[],scope?.topics||[]);
  s.chapters=view.selectedChapters;
  s.topics=view.selectedTopics;
  s.topicMatch=paper.topicMatch||'loose';
  s.title=paper.title;
  s.custom=true;
  s.cart=new Map(paper.questions.map(q=>[q.id,q]));
  s.keepOrder=true;
  s.review=true;
  if(paper.sourcePaperId)s.originalPaper={id:paper.sourcePaperId,unit:paper.sourceUnit,ids:paper.ids};
  editRevision=paper.revision??0;
 }
 const cartMarks=()=>[...s.cart.values()].reduce((n,q)=>n+q.marks,0);
 const cartSummary=()=>s.cart.size?cartMarks()+' 分 · 切换筛选后仍保留':'在左侧点击“添加”收录题目';
 const questionForm=q=>q.questionType==='choice'?'独立题':q.entryKind==='part'?'拆分小问':'完整大题';
 const addLabel=added=>added?'已添加 · 移除':'添加';
 function cartButton(q){
  const added=s.cart.has(q.id);
  return `<button type="button" class="btn secondary small" data-add-question="${esc(q.id)}" aria-pressed="${added}">${addLabel(added)}</button>`;
 }
 const opts=()=>({unit:s.unit,category:mode==='assemble'?'all':s.category,structure:s.browseForm,topicMatch:s.topicMatch,difficulties:s.difficulties.join(','),topics:H().scope(catalog,s.unit,s.chapters,s.topics)});
 function cartTypes(){const counts={comprehensive:0,choice:0,concept:0};for(const q of s.cart.values()){counts[q.questionType]++;if(q.isConcept)counts.concept++;}return '综合题 '+counts.comprehensive+' 道（其中概念考察 '+counts.concept+' 道） · 选择题 '+counts.choice+' 道';}
 function updateCart(){
  $('#cart-count').textContent=s.cart.size+' 道';
  $('#cart-summary').textContent=cartSummary();
  $('#cart-type-summary').textContent=cartTypes();
  $('#preview-cart').disabled=!s.cart.size;
  $('#auto-paper').textContent=s.cart.size?'保留已添加题目并随机补题':'自动随机组卷';
  $$('[data-add-question]').forEach(button=>{
   const added=s.cart.has(button.dataset.addQuestion);
   button.textContent=addLabel(added);
   button.setAttribute('aria-pressed',String(added));
   button.closest('.manual-question').classList.toggle('selected',added);
  });
 }
 function pickedStats(){return `已选 ${s.cart.size} 道 · ${cartMarks()} 分 · ${cartTypes()}`;}
 function pickedPreview(){
  return [...s.cart.values()].map((q,index)=>`
   <article class="manual-question" style="margin-bottom:12px">
    <div class="manual-question-heading row wrap">
     <div class="grow"><span class="badge">第 ${index+1} 题</span> <span class="badge">${questionForm(q)}</span>
      <h3>${esc(q.source)}</h3><p class="muted">${q.marks} 分 · ${esc(q.questionTypeLabel)}</p>
     </div>
     <button class="btn secondary small" data-review-move="${index}" data-delta="-1" aria-label="上移第 ${index+1} 题" ${index===0?'disabled':''}>上移</button>
     <button class="btn secondary small" data-review-move="${index}" data-delta="1" aria-label="下移第 ${index+1} 题" ${index===s.cart.size-1?'disabled':''}>下移</button>
     <button class="text-button danger" data-review-delete="${esc(q.id)}" aria-label="删除第 ${index+1} 题">删除</button>
    </div>
    <div class="manual-question-body"><details data-review-question="${esc(q.id)}"><summary>查看题干</summary>
     ${knowledgeLinks(q)}${media(q.questionImages,q.unit,q.text)}
     ${q.contextImages?.length?`<details><summary>完整题干与图示</summary>${media(q.contextImages,q.unit)}</details>`:''}
    </details></div>
   </article>`).join('')||empty('题单已清空，可返回继续添加。');
 }
 function drawReview(){
  main(`${heading('REVIEW YOUR PAPER',editId?'编辑试卷':'预览试卷','调整题目顺序，或返回继续添加。')}<div class="builder-layout">
   <div id="picked-list">${pickedPreview()}</div>
   <aside class="card sticky">
    <label class="field label">试卷名称<input class="input" id="paper-title" maxlength="100" value="${esc(s.title)}"></label>
    <p id="picked-stat" class="notice" aria-live="polite">${esc(pickedStats())}</p>
    <button class="btn full" id="save-reviewed-paper" ${!s.cart.size?'disabled':''}>保存试卷</button>
    <button class="btn secondary full" id="continue-assembly" style="margin-top:10px">返回继续添加题目</button>
    ${editId?`<div class="actions">${link('papers','取消编辑','text-button')}</div>`:''}
   </aside>
  </div>`);
 }
 function updateReview(){
  const open=$$('[data-review-question][open]').map(d=>d.dataset.reviewQuestion);
  $('#picked-list').innerHTML=pickedPreview();
  $$('[data-review-question]').forEach(d=>{d.open=open.includes(d.dataset.reviewQuestion);});
  $('#picked-stat').textContent=pickedStats();
  $('#save-reviewed-paper').disabled=!s.cart.size;
 }
 function assemblySettings(){
 const field=(key,edge,label,value,max)=>`<label class="field label">${label}<input class="input" type="number" min="1" max="${max}" data-interval="${key}:${edge}" aria-label="${label}" value="${value}"></label>`;
 return `<div class="structure-settings"><label class="field label">随机补题的大题形式<select class="input" id="random-structure"><option value="part" ${s.randomStructure==='part'?'selected':''}>按拆分小问抽取</option><option value="whole" ${s.randomStructure==='whole'?'selected':''}>保留完整大题</option></select></label><label class="field label">组卷匹配方式<select class="input" id="assembly-mode" aria-label="组卷匹配方式">${[['score-range','给定分数区间，自动匹配题目'],['count-range','给定题目数量区间，自动匹配分数'],['both-ranges','分数和题目数量区间都指定']].map(([k,v])=>`<option value="${k}" ${s.assemblyMode===k?'selected':''}>${v}</option>`).join('')}</select></label>${!s.byType&&s.assemblyMode!=='score-range'?`<div class="grid" style="grid-template-columns:1fr 1fr;gap:10px">${field('count','min','题目数量下限',s.countRange.min,40)}${field('count','max','题目数量上限',s.countRange.max,40)}</div>`:''}${s.assemblyMode!=='count-range'?`<div class="grid" style="grid-template-columns:1fr 1fr;gap:10px">${field('marks','min','分数下限',s.marksRange.min,300)}${field('marks','max','分数上限',s.marksRange.max,300)}</div>`:''}<p class="notice" id="type-total" ${s.byType?'':'hidden'}>${typeTotal()}</p><p class="muted">${s.byType?'以综合题和选择题的数量合计决定题数，忽略题目数量区间；概念考察不重复计数。':'区间上下限相同可指定一个确定值。'}题量、分数和题型均按最终整卷统计，已添加题目计入目标。完整大题按一道计，含概念小问的整题计入概念考察。</p></div>`;
 }
 function typeTotal(){return '按题型数量组卷：共 '+(Number(s.counts.comprehensive||0)+Number(s.counts.choice||0))+' 道，其中概念考察 '+Number(s.counts.concept||0)+' 道已包含在综合题内。';}
 function assemblyTarget(){return '';}
 function draw(){
  if(s.review){drawReview();return;}
  const v=H().view(catalog,s.unit,s.chapters,s.topics),papers=catalog.papers.filter(p=>p.unit===s.unit).sort((a,b)=>b.session.localeCompare(a.session)),years=[...new Set(papers.map(p=>p.session.slice(0,4)))],whole=mode==='paper'||mode==='assemble'&&s.source==='paper';
  main(`${heading(mode==='assemble'?'BUILD YOUR PAPER':'CHOOSE YOUR FOCUS',mode==='assemble'?'出一份试卷':mode==='paper'?'历年整卷测试':mode==='concept'?'概念考察':mode==='discussion'?'论述练习':'知识点测试',mode==='assemble'?'按知识点挑选，或直接生成一整套历年真题。':'重新进入本页，从完整题池开始；本轮继续测试不会重复。')}<div class="builder-layout"><div><div class="card">${mode==='assemble'?`<label class="field label">试卷名称<input class="input" id="paper-title" maxlength="100" value="${esc(s.title)}" placeholder="例如：Unit 1 力学周测"></label>`:''}<div class="label">选择 Unit</div>${units(s.unit)}${mode==='assemble'?`<div class="source-tabs"><button class="chip ${s.source==='topics'?'active':''}" data-source="topics">按知识点组卷</button><button class="chip ${s.source==='paper'?'active':''}" data-source="paper">历年整套真题</button></div>`:''}${whole?`<div class="section-head"><h3>选择年份</h3></div><div class="chips">${['',...years].map(y=>`<button class="chip ${s.year===y?'active':''}" data-year="${y}">${y?y+' 年':'全部年份'}</button>`).join('')}</div><div class="section-head"><h3>选择考季与试卷</h3></div><div class="list">${papers.filter(p=>!s.year||p.session.startsWith(s.year)).map(p=>`<label class="select-card ${s.paper===p.id?'selected':''}"><input type="radio" name="paper" value="${p.id}" ${s.paper===p.id?'checked':''}><span class="grow"><strong>${esc(p.title)}</strong><span class="muted" style="display:block">${p.count} 道原题 · ${p.marks} 分</span></span></label>`).join('')}</div>`:`${mode==='assemble'?`<div class="divider"></div><label class="checkline"><input id="by-type" type="checkbox" ${s.byType?'checked':''}><span><strong>分别设置题型数量</strong><br><span class="muted">综合题和选择题；概念考察计入综合题</span></span></label>`:''}<div class="section-head"><h3>题目难度<span class="section-count">可多选</span></h3></div><div class="difficulty-filters"><button class="chip ${!s.difficulties.length?'active':''}" data-difficulty="" aria-pressed="${!s.difficulties.length}">全部难度</button>${[1,2,3,4,5].map(n=>`<button class="chip ${s.difficulties.includes(n)?'active':''}" data-difficulty="${n}" aria-label="${n} 星难度" aria-pressed="${s.difficulties.includes(n)}">${stars(n)}</button>`).join('')}</div><details class="difficulty-legend"><summary>分级标准</summary><p>1 星：直接记忆或识别；2 星：一步应用；3 星：多步运算或因果链；4 星：跨考点建模与推断；5 星：高度自主建模、实验评估或复杂综合计算。整题星级取最难小问的星级，每个小问也有独立星级。</p></details>${mode==='assemble'?`<div class="section-head"><h3>浏览题目形式</h3></div><div class="chips">${[['part','拆分小问'],['whole','完整大题'],['all','全部形式']].map(([k,v])=>`<button class="chip ${s.browseForm===k?'active':''}" data-form="${k}">${v}</button>`).join('')}</div>`:''}${mode==='assemble'?`<div class="section-head"><h3>知识点匹配方式</h3></div><label class="field label"><select class="input" id="topic-match" aria-label="知识点匹配方式"><option value="loose" ${s.topicMatch==='loose'?'selected':''}>宽松遵循知识点</option><option value="strict" ${s.topicMatch==='strict'?'selected':''}>严格遵循知识点</option></select></label><p class="muted">严格：题目全部考点都在所选范围内。宽松：包含任一所选考点即可。按题库知识点标注筛选；完整大题按全部小问的考点判断。不细选时使用当前 Unit 或所选章节。</p>`:''}<div class="section-head"><h3>考纲章节<span class="section-count">可多选 · 已选 ${s.chapters.length}</span></h3></div><div class="chips chapter-chips"><button class="chip ${!s.chapters.length?'active':''}" data-chapter="">全部章节</button>${v.chapters.map(c=>`<button class="chip ${c.on?'active':''}" data-chapter="${c.id}">${esc(c.id+' '+c.zh)}<small>${esc(c.en)}</small></button>`).join('')}</div><div class="section-head"><h3>具体知识点<span class="section-count">已选 ${s.topics.length}</span></h3><button class="text-button" id="clear-topics">清空细选</button></div><p class="muted" style="margin-bottom:16px">不细选时，使用${s.chapters.length?'所选章节':'当前 Unit'}中的全部对应知识点。</p><div class="topic-grid">${v.topics.map(t=>`<label class="select-card ${t.on?'selected':''}"><input type="checkbox" name="topic" value="${t.id}" ${t.on?'checked':''}><span class="grow"><span class="badge">${esc(t.syllabusCode||t.chapterCode)}</span><br>${esc(t.title)}</span></label>`).join('')}</div>`}</div>${mode==='assemble'&&!whole?`<div class="section-head"><h2>手动挑选题目</h2><span class="muted">${s.total} 道可选</span></div><div class="card"><label class="field label">手选题型<select class="input" id="browse-type"><option value="all" ${s.browseType==='all'?'selected':''}>全部题型</option><option value="choice" ${s.browseType==='choice'?'selected':''}>选择题</option><option value="comprehensive" ${s.browseType==='comprehensive'?'selected':''}>大题（综合题）</option></select></label><div class="row"><input class="input grow" id="browse-search" placeholder="检索题干 / 年份 / 题号" value="${esc(s.search)}"><button class="btn secondary" id="browse" ${s.loading?'disabled':''}>${s.loading?'读取中…':'列出题目'}</button></div><div style="margin-top:20px" class="list">${s.items.map(q=>`<article class="manual-question ${s.cart.has(q.id)?'selected':''}"><div class="manual-question-heading"><div class="grow"><span class="badge">${esc(q.questionTypeLabel)}</span> <span class="badge">${questionForm(q)}</span><h3>${esc(q.source)}</h3><p class="muted">${q.marks} 分 · ${esc(q.focus||'')}</p></div>${cartButton(q)}</div><div class="manual-question-body">${knowledgeLinks(q)}${media(q.questionImages,q.unit,q.text)}${q.contextImages?.length?`<details><summary>完整题干与图示</summary>${media(q.contextImages,q.unit)}</details>`:''}</div></article>`).join('')}${!s.items.length?empty('选择范围后，点击“列出题目”浏览原题。'):''}</div>${s.items.length<s.total?'<button class="btn secondary full" id="more-items" style="margin-top:20px">加载更多</button>':''}</div>`:''}</div><aside class="card sticky"><div class="eyebrow">YOUR SELECTION</div><h3>${mode==='assemble'?'组卷设置':'准备开始'}</h3><div class="selection-summary"><span class="muted">当前单元</span><div>Unit ${s.unit}</div></div><div class="selection-summary"><span class="muted">练习范围</span><div>${whole?'历年完整真题':s.topics.length?s.topics.length+' 个知识点':s.chapters.length?s.chapters.length+' 个章节':'当前 Unit 全部知识点'}</div></div>${mode==='assemble'&&!whole?`${assemblySettings()}${s.byType?`<div style="margin-top:18px"><label class="quota-row"><span class="grow">综合题数量</span><input class="input" data-quota="comprehensive" aria-label="综合题数量" type="number" min="0" max="40" value="${s.counts.comprehensive}"></label><div style="margin-left:14px;padding-left:12px;border-left:2px solid #e0e6ee"><label class="field label">其中概念考察题数量<input class="input" data-quota="concept" aria-label="其中概念考察题数量" type="number" min="0" max="${s.counts.comprehensive}" value="${s.counts.concept}"></label></div><label class="quota-row"><span class="grow">选择题数量</span><input class="input" data-quota="choice" aria-label="选择题数量" type="number" min="0" max="40" value="${s.counts.choice}"></label><p class="muted">概念考察包含在综合题内，不重复累加题数。</p></div>`:''}${assemblyTarget()}<button class="btn full" id="auto-paper">${s.cart.size?'保留已添加题目并随机补题':'自动随机组卷'}</button><p class="export-note">优先覆盖不同知识点，并按所设范围匹配实际题数与总分。设置题型数量后，以题型数量合计为准；涉及分数的模式仍匹配分数区间。</p><div class="divider"></div><div class="row between"><strong>手选题目</strong><span class="badge" id="cart-count">${s.cart.size} 道</span></div><p class="muted" id="cart-summary" style="margin:10px 0">${cartSummary()}</p><div class="notice" style="margin:12px 0"><strong>手选已选题型数量</strong><p id="cart-type-summary" style="margin-top:6px">${cartTypes()}</p></div><button class="btn soft full" id="preview-cart" style="margin-bottom:10px" ${!s.cart.size?'disabled':''}>预览已选试卷</button><p class="export-note">手选时整题与所属小问重叠，仅保留整题。随机补题接在已添加题目之后，并跳过重叠题目。</p>`:`<p class="muted" style="margin:20px 0">${whole?'保留原卷的题号、顺序与分值。':'每轮随机十道；不足十道时由你确认是否使用剩余题目。'}</p><button class="btn full" id="${mode==='assemble'?'whole-paper':'start-test'}" ${whole&&!s.paper?'disabled':''}>${mode==='assemble'?'预览整套真题':whole?'开始整卷作答':'开始测试 · 随机十道'}</button>`}${mode==='assemble'?'<p class="export-note">题目与答案可导出 Word / PDF；生成后可下载 Excel 试卷分析。</p>':''}</aside></div>`);
 }
 function reset(){s.items=[];s.total=0;s.paper='';s.year='';}
 async function browse(more=false){if(!requireUser())return;s.search=$('#browse-search').value;const o={...opts(),paperType:s.browseType},fingerprint=JSON.stringify({...o,search:s.search});s.loading=true;draw();try{const q=new URLSearchParams({...o,topics:o.topics.join(','),search:s.search,offset:more?s.items.length:0,sort:'question-type'}),r=await api('/questions?'+q);if(fingerprint!==JSON.stringify({...opts(),paperType:s.browseType,search:s.search}))return;s.items=more?s.items.concat(r.items):r.items;s.total=r.total;}finally{s.loading=false;draw();}}
 function paperRequest(automatic,whole){
  const title=s.title.trim();
  if(!title||title.length>100)throw Error('请填写 1–100 字的试卷名称');
  return whole?{unit:s.unit,title,sourcePaperId:s.paper}:{
   ...opts(),title,automatic,fixedIds:[...s.cart.keys()],keepFixedOrder:s.keepOrder,
   assemblyProtocol:'range-v2',assemblyMode:s.assemblyMode,randomStructure:s.randomStructure,
   countRange:{min:Number(s.countRange.min),max:Number(s.countRange.max)},
   marksRange:{min:Number(s.marksRange.min),max:Number(s.marksRange.max)},
   ...(s.byType&&automatic?{typeCounts:Object.fromEntries(Object.entries(s.counts).map(([k,v])=>[k,Number(v)]))}:{})
  };
 }
 async function previewPaper(automatic,whole=false){
  if(s.saving||!requireUser())return;
  const request=paperRequest(automatic,whole),host=$('#main');
  s.saving=true;
  try{
   const draft=await api('/papers/preview',request);
   if(host!==$('#main'))return;
   if(whole!==wholeMode()||JSON.stringify(request)!==JSON.stringify(paperRequest(automatic,whole)))throw Error('组卷设置已变更，请重新预览');
   s.cart=new Map(draft.questions.map(q=>[q.id,q]));
   s.keepOrder=true;
   if(draft.sourcePaperId)s.originalPaper={id:draft.sourcePaperId,unit:draft.sourceUnit,ids:draft.ids};
   s.review=true;
   draw();
   scrollTo(0,0);
  }finally{s.saving=false;}
 }
 async function saveReviewedPaper(){
  if(s.saving||!s.cart.size||!requireUser())return;
  const title=s.title.trim();
  if(!title||title.length>100)throw Error('请填写 1–100 字的试卷名称');
  const ids=[...s.cart.keys()],original=s.originalPaper;
  const sameSource=original&&original.ids.length===ids.length&&original.ids.every((id,index)=>id===ids[index]);
  const body=sameSource?{title,unit:original.unit,sourcePaperId:original.id}:{
   title,fixedIds:ids,keepFixedOrder:true,topicMatch:s.topicMatch
  };
  body.builderScope={unit:s.unit,chapters:s.chapters,topics:s.topics};
  if(editId)body.revision=editRevision;
  const host=$('#main');
  s.saving=true;
  try{
   await api(editId?'/papers/'+encodeURIComponent(editId)+'/edit':'/papers',body);
   if(host===$('#main')){toast('试卷已保存');location.hash='/papers';}
  }finally{s.saving=false;}
 }
 draw();on('change','#topic-match',(e,b)=>{s.topicMatch=b.value;s.items=[];s.total=0;draw();});on('click','[data-unit]',(e,b)=>{s.unit=state.unit=Number(b.dataset.unit);s.chapters=[];s.topics=[];reset();draw();});on('click','[data-source]',(e,b)=>{s.source=b.dataset.source;reset();draw();});on('click','[data-year]',(e,b)=>{s.year=b.dataset.year;s.paper='';draw();});on('change','input[name=paper]',(e,b)=>{s.paper=b.value;if(!s.custom)s.title=catalog.papers.find(p=>p.id===b.value).title;draw();});on('click','[data-chapter]',(e,b)=>{s.chapters=b.dataset.chapter?H().toggle(s.chapters,b.dataset.chapter):[];s.topics=[];s.items=[];s.total=0;draw();});on('change','input[name=topic]',(e,b)=>{s.topics=H().toggle(s.topics,b.value);s.items=[];s.total=0;draw();});on('click','#clear-topics',()=>{s.topics=[];s.items=[];s.total=0;draw();});on('click','[data-category]',(e,b)=>{s.category=b.dataset.category;if(s.category!=='normal')s.browseForm='part';reset();draw();});on('change','#by-type',(e,b)=>{s.byType=b.checked;draw();});on('input','#paper-title',(e,b)=>{s.title=b.value;s.custom=true;});on('input','[data-quota]',(e,b)=>{s.counts[b.dataset.quota]=b.value;const c=$('[data-quota=concept]');if(c)c.max=s.counts.comprehensive;const total=$('#type-total');if(total)total.textContent=typeTotal();});
 on('click','[data-difficulty]',(e,b)=>{const n=Number(b.dataset.difficulty);s.difficulties=n?s.difficulties.includes(n)?s.difficulties.filter(x=>x!==n):[...s.difficulties,n]:[];reset();draw();});on('click','[data-form]',(e,b)=>{s.browseForm=b.dataset.form;if(s.browseForm!=='part')s.category='normal';s.items=[];s.total=0;draw();});
 on('change','#assembly-mode',(e,b)=>{s.assemblyMode=b.value;draw();});on('input','[data-interval]',(e,b)=>{const [k,edge]=b.dataset.interval.split(':');if(k==='count')s.countRange[edge]=b.value;else if(k==='marks')s.marksRange[edge]=b.value;});
 taskButton('#browse',()=>browse());taskButton('#more-items',()=>browse(true));on('change','#browse-type',(e,b)=>{s.browseType=b.value;s.items=[];s.total=0;draw();});
 on('change','#random-structure',(e,b)=>{s.randomStructure=b.value;});
 on('click','[data-add-question]',(e,b)=>{
  const q=s.items.find(q=>q.id===b.dataset.addQuestion);
  if(!q)return;
  if(s.cart.delete(q.id)){updateCart();return;}
  if(q.entryKind==='part'&&[...s.cart.values()].some(p=>p.parent===q.parent&&p.entryKind!=='part')){
   toast('该小问已包含在已添加的整题中');return;
  }
  let merged=0;
  for(const [id,p] of s.cart){
   if(p.parent===q.parent&&(q.entryKind!=='part'||p.part===q.part)){s.cart.delete(id);merged++;}
  }
  s.cart.set(q.id,q);
  if(merged)toast(q.entryKind==='part'?'同一小问只保留一次':'已添加完整大题，并合并所属小问');
  updateCart();
 });
 on('click','[data-look]',async(e,b)=>{const q=s.items.find(q=>q.id===b.dataset.look);await formModal(q.source,`<div>${knowledgeLinks(q)}${media(q.questionImages,q.unit,q.text)}</div>`,'关闭');});
 on('click','[data-review-move]',(e,b)=>{
  if(s.saving)return;
  const rows=[...s.cart],from=Number(b.dataset.reviewMove),delta=Number(b.dataset.delta),to=from+delta;
  if(to<0||to>=rows.length)return;
  [rows[from],rows[to]]=[rows[to],rows[from]];
  s.cart=new Map(rows);
  updateReview();
  const button=$('[data-review-move="'+to+'"][data-delta="'+delta+'"]');
  (button.disabled?$('[data-review-move="'+to+'"]:not(:disabled)'):button)?.focus({preventScroll:true});
 });
 on('click','[data-review-delete]',(e,b)=>{
  if(s.saving)return;
  s.cart.delete(b.dataset.reviewDelete);
  updateReview();
 });
 on('click','#continue-assembly',()=>{
  if(s.saving)return;
  s.review=false;
  s.source='topics';
  draw();
 });
 taskButton('#save-reviewed-paper',saveReviewedPaper);
 taskButton('#preview-cart',()=>previewPaper(false));
 taskButton('#auto-paper',()=>previewPaper(true));
 taskButton('#whole-paper',()=>previewPaper(false,true));
 taskButton('#start-test',async()=>{const o=opts();if(wholeMode()){if(!s.paper)throw new Error('请选择一套真题');o.session=catalog.papers.find(p=>p.id===s.paper).session;}const t=await startTest(o);if(t)location.hash='/exam/'+t.id;});
 function wholeMode(){return mode==='paper'||mode==='assemble'&&s.source==='paper';}
}

export async function exam(id){
 if(!requireUser())return;const t=await api('/tests/'+id);if(t.status!=='draft'){location.hash='/result/'+id;return;}let index=0,timer,saving=false,queue=Promise.resolve(),uploading=false;
 const question=()=>t.questions[index],answer=()=>t.answers[question().id]||(t.answers[question().id]={text:'',choice:'',attachments:[]});
 function mark(){t.skipped=(t.skipped||[]).filter(i=>i!==question().id);$('#saving-label').textContent='等待保存…';clearTimeout(timer);timer=setTimeout(()=>save().catch(e=>toast(e.message)),700);}
 async function save(){clearTimeout(timer);const payload=JSON.parse(JSON.stringify({answers:t.answers,skipped:t.skipped||[]}));saving=true;if($('#saving-label'))$('#saving-label').textContent='保存中…';queue=queue.catch(()=>{}).then(()=>api('/tests/'+id+'/answers',payload));try{await queue;if($('#saving-label'))$('#saving-label').textContent='草稿已保存';}finally{saving=false;}}
 state.cleanup=async()=>{clearTimeout(timer);await save();};
 function draw(){const q=question(),a=answer(),skip=(t.skipped||[]).includes(q.id);main(`${heading('FOCUS ON ONE QUESTION',t.title)}${coverageNote(t.coverage)}<div class="exam-layout"><section class="exam-main"><div class="row between"><span class="eyebrow" style="margin:0">QUESTION ${index+1} / ${t.ids.length}</span><span id="saving-label" class="muted">草稿自动保存</span></div><div class="progress"><div class="progress-fill" style="width:${Math.round((index+1)/t.ids.length*100)}%"></div></div><div class="card"><div class="question-heading"><span class="badge rose">${q.marks} 分</span><div>${esc(q.source)}</div></div>${q.focus?`<div class="question-focus lookup-text" data-unit="${q.unit}">${esc(q.focus)}</div>`:''}${knowledgeLinks(q)}${media(q.questionImages,q.unit,q.text)}${q.contextImages?.length?`<details><summary>完整题干与图示 / Full question and context</summary><p class="notice">本小问可能引用前问数据或图示；只需作答当前所选小问。</p>${media(q.contextImages,q.unit)}</details>`:''}</div>${skip?'<p class="notice warning" style="margin-top:16px">本题已跳过，不计入本次答题卡和总分。继续填写或取消跳过可恢复。</p>':''}<div class="answer-box"><h3>你的作答</h3>${q.answerMode==='choice'?['A','B','C','D'].map(c=>`<button class="option ${a.choice===c?'selected':''}" data-choice="${c}" aria-pressed="${a.choice===c}"><span class="letter">${c}</span><span class="grow">选项 ${c}</span>${a.choice===c?'✓':''}</button>`).join(''):`<textarea class="input ${q.answerMode==='short'?'short':''}" id="answer-text" maxlength="20000" aria-label="你的作答" placeholder="${q.answerMode==='short'?'填写答案或概念定义':'填写答案、计算过程或论述，也可上传手写过程'}">${esc(a.text)}</textarea>${uploadInput()}${attachments(a.attachments,{editable:true})}`}</div><div class="question-nav"><button class="btn secondary" data-step="-1" ${index===0?'disabled':''}>← 上一题</button><button class="btn" data-step="1" ${index===t.ids.length-1?'disabled':''}>下一题 →</button></div><div style="text-align:center;margin:12px 0"><button class="text-button" id="skip">${skip?'取消跳过 · 恢复本题':'跳过本题 · 不计入答题卡'}</button></div><button class="btn danger full" id="finish-test">结束作答 · 生成答题卡</button></section><aside class="exam-aside sticky"><div class="card"><h3>作答进度</h3><div class="question-map">${t.questions.map((q,i)=>`<button data-question="${i}" class="${i===index?'current':''} ${(t.skipped||[]).includes(q.id)?'skipped':t.answers[q.id]?.text||t.answers[q.id]?.choice||t.answers[q.id]?.attachments?.length?'answered':''}" aria-label="第 ${i+1} 题">${i+1}</button>`).join('')}</div><div class="divider"></div><p class="muted">${(t.skipped||[]).length} 道已跳过<br>跳过的题目不进入答题卡。</p></div><div class="notice" style="margin-top:16px">题图中的英文停留 2 秒可查词。手机请长按。<br>切换题目和离开前会保存草稿。</div></aside></div>`);}
 async function move(next){if(uploading)throw new Error('图片上传中，请稍候');await save();index=next;draw();scrollTo(0,0);}
 draw();on('input','#answer-text',(e,b)=>{answer().text=b.value;mark();});on('click','[data-choice]',(e,b)=>{answer().choice=b.dataset.choice;mark();draw();});taskButton('[data-step]',(e,b)=>move(index+Number(b.dataset.step)));taskButton('[data-question]',(e,b)=>move(Number(b.dataset.question)));
 taskButton('#skip',async()=>{if(uploading)throw new Error('图片上传中，请稍候');const q=question(),had=(t.skipped||[]).includes(q.id);t.skipped=had?t.skipped.filter(i=>i!==q.id):[...(t.skipped||[]),q.id];await save();if(!had){const next=t.ids.findIndex((v,i)=>i>index&&!t.skipped.includes(v));if(next>=0)index=next;}draw();scrollTo(0,0);});
 on('change','#answer-upload',async(e,b)=>{const files=[...b.files],a=answer();if(files.length+a.attachments.length>6)throw new Error('每题最多六张图片');uploading=true;try{toast('正在上传图片…');for(const f of files){if(f.size>8*1024*1024)throw new Error('每张图片最大 8 MB');a.attachments.push(await upload(f));}mark();await save();draw();toast('图片已保存');}finally{uploading=false;}});on('click','[data-remove-photo]',async(e,b)=>{answer().attachments=answer().attachments.filter(f=>f.id!==b.dataset.removePhoto);mark();await save();draw();});
 taskButton('#finish-test',async()=>{if(uploading)throw new Error('图片上传中，请稍候');await save();const included=t.ids.filter(i=>!(t.skipped||[]).includes(i));if(!included.length)throw new Error('所有题目均已跳过，请恢复至少一道题');const missing=included.filter(i=>{const a=t.answers[i]||{};return !a.text?.trim()&&!a.choice&&!a.attachments?.length;}).length;if(!await confirm('结束作答？',`本次答题卡收录 ${included.length} 道题，跳过 ${(t.skipped||[]).length} 道。${missing?'其中 '+missing+' 道尚未作答。':''}提交后不能修改答案。`))return;await api('/tests/'+id+'/submit',{});state.cleanup=null;location.hash='/result/'+id;});
}

export async function result(id,params=new URLSearchParams()){
 if(!requireUser())return;let t=await api('/tests/'+id),index=Math.max(0,t.questions.findIndex(q=>q.id===params.get('question'))),grading=false;
 async function reload(){t=await api('/tests/'+id);draw();}
 function draw(){const q=t.questions[index],a=t.answers[q.id]||{},g=t.grades[q.id],allGraded=t.status==='graded';main(`${heading('ANSWER SHEET & REVIEW',t.title,statuses[t.status])}${coverageNote(t.coverage)}<div class="row wrap between" style="margin-bottom:24px"><div class="result-score">${allGraded?t.totalScore:'—'} <small>/ ${t.maxMarks} 分</small></div><div class="actions">${t.canGrade&&!grading?'<button class="btn" id="begin-grade">开始批改</button>':''}${!state.user?.guest&&!t.readOnly&&t.status==='submitted'&&!t.reviewer?'<button class="btn secondary" id="assign-reviewer">提交教师批改</button>':''}${!t.readOnly&&['random','wrong'].includes(t.mode)&&t.status!=='draft'?'<button class="btn soft" id="continue-test">继续测试 · 本轮不重复</button>':''}</div></div><div class="exam-layout"><section><div class="card"><span class="badge rose">${q.marks} 分</span><h3 class="question-heading" style="margin-top:8px">${esc(q.source)}</h3>${q.focus?`<div class="question-focus lookup-text" data-unit="${q.unit}">${esc(q.focus)}</div>`:''}${knowledgeLinks(q)}${media(q.questionImages,q.unit,q.text)}${q.contextImages?.length?`<details><summary>完整题干与图示</summary>${media(q.contextImages,q.unit)}</details>`:''}<div class="divider"></div><h3>原作答</h3><p class="pre" style="margin-top:12px">${esc(a.choice?'选项 '+a.choice:a.text||'未填写文字答案')}</p>${attachments(a.attachments)}${g?`<p class="${g.score<q.marks?'wrong-text':''}"><strong>得分 ${g.score} / ${q.marks}</strong>${g.automatic?' · 选择题自动批改':''}</p>${g.comment?`<p class="pre notice">批注：${esc(g.comment)}</p>`:''}`:''}${q.answerImages?.length||q.correct?`<details ${grading?'open':''}><summary>标准答案与评分点</summary>${q.correct?`<p class="notice">正确选项：${esc(q.correct)}</p>`:''}${media(q.answerImages,q.unit,'')}</details>`:''}${q.explanation?`<details><summary>简明样例答案 / Model answer</summary><div class="pre lookup-text" data-unit="${q.unit}">${esc(q.explanation)}</div></details>`:''}${grading&&q.answerMode!=='choice'?`<div class="divider"></div><div class="grid"><label class="label">本题得分（满分 ${q.marks}）<input id="grade-score" class="input" type="number" min="0" max="${q.marks}" step="1" value="${g?.score??''}" required></label><label class="label">批注（可选）<textarea id="grade-comment" class="input" maxlength="4000" style="min-height:90px">${esc(g?.comment||'')}</textarea></label></div>`:''}</div><div class="question-nav"><button class="btn secondary" data-review-step="-1" ${index===0?'disabled':''}>← 上一题</button><button class="btn" data-review-step="1" ${index===t.questions.length-1?'disabled':''}>${grading?'保存并到下一题':'下一题'} →</button></div>${grading?'<button class="btn rose full" id="finish-grade" style="margin-top:18px">完成批改 · 返回作答账号</button>':''}</section><aside class="exam-aside sticky"><div class="card"><h3>答题卡目录</h3><div class="question-map">${t.questions.map((q,i)=>`<button data-review-q="${i}" class="${index===i?'current':''} ${t.grades[q.id]?t.grades[q.id].score<q.marks?'wrong':'answered':''}" aria-label="第 ${i+1} 题">${i+1}</button>`).join('')}</div></div><div class="card" style="margin-top:16px"><h3>导出记录</h3><div class="divider"></div>${exportsRow('test',id,'card','答题卡')}${allGraded?`<div class="divider"></div>${exportsRow('test',id,'analysis','试卷解析')}`:''}</div></aside></div>`);}
 async function saveGrade(){if(!grading||t.questions[index].answerMode==='choice')return;const q=t.questions[index],value=$('#grade-score').value;if(value==='')throw new Error('请填写本题得分，未得分填 0');const score=Number(value);if(!Number.isInteger(score)||score<0||score>q.marks)throw new Error('得分必须是满分范围内的整数');await api('/tests/'+id+'/grade',{grades:{[q.id]:{score,comment:$('#grade-comment').value}}});}
 draw();taskButton('#begin-grade',async()=>{await api('/tests/'+id+'/grade',{});grading=true;await reload();});taskButton('[data-review-step]',async(e,b)=>{await saveGrade();index+=Number(b.dataset.reviewStep);await reload();scrollTo(0,0);});taskButton('[data-review-q]',async(e,b)=>{await saveGrade();index=Number(b.dataset.reviewQ);await reload();scrollTo(0,0);});taskButton('#finish-grade',async()=>{await saveGrade();await api('/tests/'+id+'/grade',{finish:true});grading=false;await reload();toast('批改已完成，原账号可以查看解析和错题');});taskButton('#assign-reviewer',async()=>{const me=await api('/me'),id2=await person(me.bindings.filter(b=>b.status==='accepted'&&b.role==='student'),'选择批改教师');if(id2){await api('/tests/'+id+'/assign',{id:id2});await reload();toast('已提交教师批改');}});taskButton('#continue-test',async()=>{const next=await startTest({previous:id});if(next)location.hash='/exam/'+next.id;});
}
