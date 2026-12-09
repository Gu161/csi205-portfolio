const themes = [
  {name:'AI 与数据', color:'#28695e', pale:'#ccdfd5'},
  {name:'产品与交互', color:'#a74d35', pale:'#f0d8bb'},
  {name:'软件与工具', color:'#456588', pale:'#d6e1ec'},
  {name:'数据与方法', color:'#77603c', pale:'#e8dfbc'}
];
const home = document.querySelector('#home');
const detail = document.querySelector('#detail');
let lastLink, homePosition=0;

const projectNumbers=new Map();
document.querySelectorAll('#entries .entry').forEach((entry,index)=>{
  const number=String(index+1).padStart(2,'0');
  projectNumbers.set(entry.hash,number);
  entry.querySelector('.num').textContent=number;
  const tag=entry.querySelector('.tag');
  tag.style.setProperty('--tone',projectThemeColors[tag.textContent.trim()]);
});

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function svg(tag, attrs, text) {
  const node = document.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  if(text !== undefined) node.textContent=text;
  return node;
}
function projectLink(p,text,cls) {
  const a=el('a',text,cls); a.href='#p-'+p.id; return a;
}
function processDiagram(p){
  const fig=el('figure',undefined,'diagram'),list=el('ol',undefined,'flow');
  for(const step of p.flow) list.append(el('li',step));
  fig.append(list,el('figcaption',p.processCaption || p.caption));
  return fig;
}
function comparison(p){
  const fig=el('figure',undefined,'bars');
  for(const [name,value] of [['忙等待',160],['让出执行机会',118]]){
    const line=el('div'),bar=el('i');bar.style.width=(value/160*100)+'%';
    line.append(el('span',name),bar,el('strong',value+' 条指令'));fig.append(line);
  }
  fig.append(el('figcaption',p.caption));return fig;
}
function caseImage(src, caption, englishSrc){
  const figure=el('figure',undefined,'case-source');
  const link=el('a'), image=el('img');
  link.href=src;link.target='_blank';link.rel='noopener';link.setAttribute('aria-label','打开原图');
  image.src=src;image.alt=caption;
  if(englishSrc){image.dataset.zhSrc=src;image.dataset.enSrc=englishSrc;}
  link.append(image);figure.append(link,el('figcaption',caption));
  return figure;
}
function cimaDetails(overview,p){
  overview.append(el('h3','从动作到报告'),
    caseImage('assets/cima/architecture-zh.svg','沿图从左向右读：动作聚合后得到候选行为。证据足够的候选进入本地检索；信息不足的候选保留原因，交给复核者处理。','assets/cima/architecture-en.svg'),
    el('p','报告中的两类依据各有来源。视频时间戳指向实际观察到的动作；RAG（检索增强生成）从本地知识库找出与候选行为相符的条目并保留引用编号。Qwen 根据行为记录与命中资料起草中文观察报告，复核者可以分别检查原片段和引用。'),
    el('h3','按时间窗口复核'),reviewTimeline(p),
    el('h3','前端工作台'));
  const gallery=el('div',undefined,'workbench-gallery');
  gallery.append(caseImage('assets/cima/workbench-import.jpg','先导入一份动作会话，核对载入的记录与会话信息，再进入时间轴选择人物和时间范围。'),
    caseImage('assets/cima/workbench-timeline.jpg','时间轴把不同人物的记录分轨显示。选中一条候选后，可沿来源动作的时间戳回到视频，观察动作前后的经过。'));
  const audit=el('details',undefined,'audit-sample');
  audit.append(el('summary','展开检索示例：21 个候选的处理结果'),
    el('p','这份虚构的 48 月龄会话产生了 21 个候选，其中 1 个命中知识条目，9 个进入检索但没有匹配，另外 11 个因证据不足跳过检索。下方各选一条原始记录，可见只有命中条目带有引用编号。'));
  const list=el('dl');
  for(const [id,status] of [['behavior_0003','命中资料'],['behavior_0001','无匹配条目'],['behavior_0004','证据不足，跳过检索']]){
    list.append(el('dt',id),el('dd',status));
  }
  audit.append(list,el('code','behavior_0003 → nice_cg128_box2_social_communication'));
  overview.append(gallery,audit);
}
function orbitDetails(overview){
  overview.append(el('h3','系统架构'),
    caseImage('assets/orbit/architecture-zh.png','从小程序中的地点选择出发，可以沿架构图查看请求经过哪些模块、路线计算使用哪些地图数据，以及指引怎样回到用户界面。','assets/orbit/architecture-en.png'),
    el('h3','五层楼路网'));
  const figure=caseImage('assets/orbit/five-floors.png','先看总览中各楼层的路网覆盖，再切换 1F–5F，沿走廊查看具体连接。各层的通路并不完全相同；点击地图可放大到原图核对。');
  const controls=el('div',undefined,'floor-controls');
  controls.setAttribute('role','group');controls.setAttribute('aria-label','选择楼层');
  const link=figure.querySelector('a'),image=figure.querySelector('img');
  for(let floor=0;floor<=5;floor++){
    const button=el('button',floor?floor+'F':'五层总览');
    button.type='button';button.setAttribute('aria-pressed',String(floor===0));
    button.addEventListener('click',()=>{
      image.src=floor?'assets/orbit/floor-'+floor+'.png':'assets/orbit/five-floors.png';
      link.href=image.src;
      for(const item of controls.children)item.setAttribute('aria-pressed',String(item===button));
    });
    controls.append(button);
  }
  figure.prepend(controls);
  const uno=el('a','在 UNO 查看团队数字原型报告（Draft 1） ↗','case-outlink');
  uno.href='https://cn.unoanalyzer.com/app/courses/ent207tc_2026/assessments/draft1_digital_prototype/drafts/aa67af24e9b1';
  uno.target='_blank';uno.rel='noopener';
  overview.append(figure,uno);
}
function flexiliftFilm(){
  const figure=el('figure',undefined,'flex-film'),video=el('video');
  video.controls=true;video.playsInline=true;video.preload='metadata';
  video.src='assets/flexilift/pid-demonstration.mp4';video.poster='assets/flexilift/pid-poster.jpg';
  video.setAttribute('aria-label','机械臂寻找抓取点的团队演示');
  figure.append(video,el('figcaption','取自团队 4 月 30 日汇报第 31 页。画面记录的是机械臂在 PID 控制下寻找抓取点；此时可以观察关节运动，末端执行器还未安装。'));
  return figure;
}

function reviewTimeline(p){
  const figure=el('figure',undefined,'review-timeline');
  const video=el('video');
  video.controls=true;
  video.playsInline=true;
  video.preload='metadata';
  video.width=1024;
  video.height=400;
  video.src='assets/cima/review-timeline.mp4';
  video.poster='assets/cima/review-timeline.png';
  video.setAttribute('aria-label','呼名与转头的合成时间轴');
  figure.append(video,el('figcaption',p.caption));
  return figure;
}
function evaluationGrid(p){
  const figure=el('figure'),plot=el('div',undefined,'evaluation-grid');
  for(let group=1;group<=5;group++){
    const row=el('div');
    row.append(el('b',String(group).padStart(2,'0')));
    for(let sample=0;sample<5;sample++) row.append(el('i'));
    plot.append(row);
  }
  plot.setAttribute('aria-hidden','true');
  figure.append(plot,el('figcaption',p.caption));
  return figure;
}
function climateTimeline(p){
  const figure=el('figure'),periods=el('div',undefined,'climate-periods');
  periods.append(el('span',p.flow[0]),el('span',p.flow[2]));
  figure.append(periods,el('figcaption',p.caption));
  return figure;
}
function entityFigure(p){
  const fig=el('figure',undefined,'entities');
  const cards=el('div',undefined,'tables');
  for(const [name,fields] of [['用户',['用户编号']],['收藏',['用户编号','电影编号']],['电影',['电影编号']]]){
    const table=el('div');table.append(el('strong',name));fields.forEach(f=>table.append(el('span',f)));cards.append(table);
  }
  fig.append(cards,el('figcaption',p.caption));return fig;
}
function geometry(p){
  const fig=el('figure',undefined,'geometry');
  const s=svg('svg',{viewBox:'0 0 430 145',role:'img','aria-label':'六个示例点和由坐标极值决定的包围矩形'});
  s.append(svg('rect',{x:83,y:20,width:252,height:103,fill:'#e3f0e7',stroke:'#28695e','stroke-dasharray':'5 3'}));
  for(const [x,y] of [[83,62],[160,20],[335,52],[115,95],[191,123],[274,85]]) s.append(svg('circle',{cx:x,cy:y,r:5,fill:'#28695e'}));
  fig.append(s,el('figcaption',p.caption));return fig;
}
function bisectionFigure(p){
  const fig=el('figure',undefined,'geometry');
  const diagram=svg('svg',{viewBox:'0 0 560 180',role:'img','aria-label':'连续三次二分的区间示意'});
  for(const [y,left,right] of [[32,60,500],[86,60,280],[140,170,280]]){
    const mid=(left+right)/2;
    diagram.append(svg('line',{x1:60,x2:500,y1:y,y2:y,stroke:'#dedfdc','stroke-width':2}),
      svg('line',{x1:left,x2:right,y1:y,y2:y,stroke:'var(--tone)','stroke-width':5}),
      svg('circle',{cx:mid,cy:y,r:6,fill:'white',stroke:'var(--tone)','stroke-width':2}));
  }
  fig.append(diagram,el('figcaption',p.caption));
  return fig;
}
function originalFigure(p){
  const figure=el('figure',undefined,'original'),a=el('a'),img=el('img');a.href='assets/'+p.image;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','打开原图');
  img.src=a.href;img.alt=p.caption;a.append(img);figure.append(a,el('figcaption',p.caption));return figure;
}
const originQuery=new URLSearchParams(location.search);
const returnSection=originQuery.get('section');
const conceptReturn=['works','graph'].includes(returnSection)?'concept-b.html#'+returnSection:null;
const graphBack=document.querySelector('#graph-back');
if(conceptReturn){
  graphBack.href='concept-b.html#graph';
  graphBack.lastElementChild.textContent='回到图谱';
}
function showDetail(p){
  const theme=themes.find(t=>t.name===p.theme);detail.style.setProperty('--tone',theme.color);
  detail.replaceChildren();
  const heading=el('section',undefined,'case-heading');
  if(conceptReturn && returnSection!=='graph'){
    const back=el('a',returnSection==='works'?'← 返回精选作品':'← 返回首页','back');
    back.href=conceptReturn;heading.append(back);
  }
  const title=el('h1',p.title);title.tabIndex=-1;
  heading.append(el('p',p.theme+'　/　PROJECT '+projectNumbers.get('#p-'+p.id),'eyebrow'),title);
  const story=el('div',undefined,'case-bands');
  const background=el('section'),overview=el('section'),contribution=el('section');
  background.append(el('h2','项目背景'),el('p',p.background));
  overview.append(el('h2','项目介绍'),el('p',p.method));
  if(p.id===1) cimaDetails(overview,p);
  else if(p.id===2) orbitDetails(overview);
  else if(p.id===5) overview.append(entityFigure(p));
  else if(p.id===11) overview.append(evaluationGrid(p));
  else if(p.id===16) overview.append(climateTimeline(p));
  else if(p.id===21) overview.append(geometry(p));
  else if(p.id===22) overview.append(comparison(p));
  else if(p.id===24) overview.append(bisectionFigure(p));
  else overview.append(processDiagram(p));
  if(p.image) overview.append(originalFigure(p));
  if(p.id===3) overview.append(flexiliftFilm());
  contribution.append(el('h2','个人贡献'));
  if(p.skills.length){
    const list=el('ul',undefined,'contribution-skills');
    for(const skill of p.skills) list.append(el('li',skill));
    contribution.append(list);
  }
  contribution.append(el('p',p.contribution));
  story.append(background,overview,contribution);
  const related=el('section',undefined,'related');related.append(el('h2','同方向项目'));
  const nav=el('div');
  for(const item of projects.filter(item=>item.id!==p.id && item.theme===p.theme)) nav.append(projectLink(item,item.short+' ↗'));
  related.append(nav);detail.append(heading,story,related);
  document.title=p.short+' · 郭家豪';title.focus({preventScroll:true});
}
function route(){
  const hash=location.hash.slice(1),p=projects.find(p=>'p-'+p.id===hash);
  graphBack.hidden=!p;
  document.querySelector('#home-back').hidden=Boolean(p);
  document.body.classList.toggle('project-detail',Boolean(p));
  if(p){
    detail.dataset.id=String(p.id);
    if(!home.hidden){homePosition=window.scrollY;lastLink=document.activeElement;}
    home.hidden=true;detail.hidden=false;showDetail(p);window.scrollTo(0,0);return;
  }
  const wasDetail=!detail.hidden;
  detail.hidden=true;home.hidden=false;document.title='郭家豪 · 项目索引';
  if(wasDetail && (!hash||hash==='index'||hash==='atlas') && lastLink?.isConnected){
    lastLink.focus({preventScroll:true});window.scrollTo(0,homePosition);
  } else if(hash) document.getElementById(hash==='atlas'?'index':hash)?.scrollIntoView();
}
function renderRoute() {
  route();
  portfolioLanguage.render();
}
window.addEventListener('hashchange',renderRoute);
renderRoute();
