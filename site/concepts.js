// Observe each item's resting position by compensating for its 30px entrance offset.
const textObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.dataset.reveal = 'visible';
    textObserver.unobserve(entry.target);
  }
}, {rootMargin: '0px 0px 30px 0px'});
for (const item of document.querySelectorAll('[data-reveal-item]')) {
  item.dataset.reveal = 'waiting';
  textObserver.observe(item);
}

const sky = document.querySelector('#sky');
const hint = document.querySelector('#hint');
const primary = new Set([1,2,3,4,5,7,8]);
const clusters={'AI 与数据':[-165,-85],'产品与交互':[151,-55],'软件与工具':[-44,124],'数据与方法':[16,-134]};
const landmarks=new Set([1,2,3,7,8,16]);
const leadProjects=new Set([1,2,3]); // CIMA, ORbit and FlexiLift
const key=document.querySelector('.atlas-key');
for(const [theme,color] of Object.entries(projectThemeColors)){
  const item=document.createElement('li');
  item.style.setProperty('--tone',color);
  item.textContent=theme;
  key.append(item);
}
// Initial positions only. The simulation determines the final layout.
const locations = {
  1:[25,29],7:[17,35],11:[30,22],6:[37,33],10:[10,54],
  3:[81,43],12:[88,37],13:[86,49],14:[76,34],15:[93,44],
  8:[48,70],5:[60,69],21:[58,81],22:[44,79],23:[51,87],20:[38,69],
  2:[61,40],4:[66,51],25:[43,46],16:[67,17],17:[74,13],18:[55,22],
  19:[76,22],24:[30,86]
};
// Each satellite is a documented step, artifact, or subject in its project.
const facets = {
  1:'视频窗口 人物 时间点 时间段 原始动作 动作标注 CVAT 表情标签 视频回看 错误样本 输入接口 检索依据 Qwen 人工复核 报告引用 模拟会话',
  2:'房间 走廊 电梯 楼梯 连廊 地图审核 底图 楼层 跨栋路线 房号查询 局部对照 整层对照',
  3:'柔性面板 开源机械臂 打印件 采购 装配 驱动 机械结构 原型 复位精度 团队选型 末端 运动验证',
  4:'按键映射 摇杆 指针 滚动 拖动 退格 回车 AppKit 模拟器 实体手柄',
  5:'用户 电影 评分 演员 收藏 主键 外键 多表联查 唯一约束 pgAdmin 第三范式',
  6:'空间坐标 原子间距 角度 特征提取 回归 残差 随机森林 能量',
  7:'票据类别 表格输出 原图比对 规则调整 OCR 分区识别 差异复核 输出字段',
  8:'原始课件 Markdown 转换 页码 来源 哈希 切片 全文 文档版本',
  10:'上传 图片地址 字段提示 结构化输出 管理界面',
  11:'文字样例 场景 年龄段 风险等级 评价规则',
  12:'家庭场景 任务频率 空间约束 能力取舍 规划稿',
  13:'物品 负载 夹爪 空间 工况 拿取条件',
  14:'语音提问 风险分类 评分口径 初评 回查',
  15:'产品演示 拖拽示教 任务条件 交互对照',
  16:'历史气温 年份 年均值 移动平均 多项式 测试误差',
  17:'水面艇 视觉数据集 场景 标注 综述',
  18:'角色行为 玩家体验 沉浸感 访谈 问卷',
  19:'国家 地区 年度 指标 数据预览',
  20:'桌面待办 本地保存 定时调度 消息推送 去重',
  21:'点集 坐标 极值 包围矩形 类接口',
  22:'线程 同步 忙等待 指令数 最终计数',
  23:'归并 快速排序 插入排序 选择排序 输入规模 耗时',
  24:'近似解 二分法 割线法 初值 停止条件',
  25:'知识点 双语检查 示例 资料制作 组内分享'
};
// Connect related steps inside the larger projects, using their existing terms.
const detailPaths={
  1:[['视频窗口','时间点','时间段','视频回看'],['原始动作','动作标注','CVAT'],['错误样本','人工复核','报告引用']],
  2:[['底图','楼层','地图审核','整层对照','局部对照'],['走廊','连廊','跨栋路线'],['楼梯','楼层','电梯']],
  3:[['团队选型','开源机械臂','驱动'],['采购','打印件','装配','原型'],['运动验证','复位精度']],
  5:[['用户','收藏','电影','演员'],['主键','外键','多表联查']],
  7:[['原图比对','差异复核','规则调整'],['OCR','分区识别','输出字段','表格输出']],
  8:[['原始课件','转换','全文','切片'],['文档版本','哈希','来源','页码']]
};
const pairs = [
  [1,7,'模型输出的人工复核'],[1,8,'为生成内容保留来源'],[1,11,'儿童场景中的数据评价'],
  [1,6,'用样本检验模型输出'],[2,4,'原型交互与使用反馈'],[2,5,'实体与连接关系建模'],
  [3,13,'机械臂与末端选型'],[3,12,'机器人任务和硬件约束'],[12,13,'家庭任务中的抓取条件'],
  [12,14,'家庭机器人交互'],[12,15,'机器人产品研究'],[13,15,'机器人能力的对照观察'],
  [4,20,'桌面交互工具'],[5,10,'结构化记录的存储与查询'],[7,10,'票据字段提取'],
  [8,25,'课程资料组织'],[8,20,'个人信息工具'],[6,16,'回归模型与误差'],
  [16,19,'按年份组织数据'],[16,24,'数值计算与拟合'],[16,17,'数据来源与观察条件'],
  [11,18,'交互体验的评价方法'],[21,23,'数据结构与算法练习'],[22,23,'操作性能的对照实验'],
  [2,21,'二维空间的几何表示'],[17,19,'数据集与字段梳理']
];
function pageLink(id, section){
  return 'index.html?section='+section+'#p-'+id;
}
function svgElement(tag,attrs,text){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [name,value] of Object.entries(attrs)) node.setAttribute(name,value);
  if(text!==undefined) node.textContent=text;
  return node;
}
function add(parent,tag,attrs,text){
  const node=svgElement(tag,attrs,text);parent.append(node);return node;
}
const viewport=add(sky,'g',{class:'viewport'});
const lines=add(viewport,'g',{});
const dots=add(viewport,'g',{});
const nodes=[], links=[], byElement=new WeakMap();

for(const project of projects){
  const [px,py]=locations[project.id];
  const x=(px-50)*10, y=(py-50)*8;
  const labels=[...new Set([...project.flow,...facets[project.id].split(' ')])];
  const root={project,x,y,label:project.short,root:true};
  root.radius=(landmarks.has(project.id)?7:primary.has(project.id)?4:2)+Math.sqrt(labels.length);
  if(leadProjects.has(project.id)) root.radius*=1.25;
  nodes.push(root);
  const terms=new Map();
  labels.forEach((label,i)=>{
    const angle=i*2.39996+project.id, distance=8+4*Math.sqrt(i);
    const leaf={project,label,x:x+distance*Math.cos(angle),y:y+distance*Math.sin(angle),radius:2.7};
    nodes.push(leaf);
    terms.set(label,leaf);
    const length=24+((i*31+project.id*7)%51);
    links.push({source:root,target:leaf,length});
  });
  const paths=[project.flow,...(detailPaths[project.id] || [])];
  for(const path of paths){
    for(let i=1;i<path.length;i++){
      links.push({source:terms.get(path[i-1]),target:terms.get(path[i]),length:28});
    }
  }
  facets[project.id].split(' ').forEach(label=>{
    for(const step of project.flow){
      if(step!==label && step.includes(label)){
        links.push({source:terms.get(label),target:terms.get(step),length:21});
      }
    }
  });
}
const roots=new Map(nodes.filter(n=>n.root).map(n=>[n.project.id,n]));
for(const [a,b,reason] of pairs) links.push({source:roots.get(a),target:roots.get(b),reason});

function highlight(node){
  const neighbors=new Set([node]);
  for(const link of links){
    const connected=link.source===node || link.target===node;
    if(connected){neighbors.add(link.source);neighbors.add(link.target);}
    link.line.classList.toggle('lit',connected);
    link.line.classList.toggle('muted',!!node && !connected);
  }
  for(const n of nodes){
    n.element.classList.toggle('lit',n===node);
    n.element.classList.toggle('muted',!!node && !neighbors.has(n));
  }
  sky.classList.toggle('graph-active',!!node);
  hint.textContent=node ? (node.root?node.project.title:node.project.short+' · '+node.label) : '选择节点，查看项目';
  portfolioLanguage.render(hint);
}
for(const link of links){
  link.line=add(lines,'line',{class:link.reason?'edge':'twig'});
  if(link.reason){
    link.line.dataset.a=link.source.project.id;link.line.dataset.b=link.target.project.id;
    add(link.line,'title',{},link.reason);
  }
}
for(const n of [...nodes.filter(n=>!n.root),...roots.values()]){
  const p=n.project;
  const a=add(dots,'a',{class:n.root?'project-node':'facet-node',href:pageLink(p.id,'graph'),
    'data-node':p.id,tabindex:n.root?0:-1,'aria-label':n.root?p.title:p.short+' · '+n.label});
  if(n.root && landmarks.has(p.id)) a.classList.add('landmark');
  a.style.setProperty('--tone',projectThemeColors[p.theme]);
  n.element=a;
  byElement.set(a,n);
  add(a,'title',{},n.root?p.title:n.label);
  add(a,'circle',{r:n.root?n.radius+3:n.radius+1.5,fill:'transparent'});
  add(a,'circle',{r:n.radius,fill:projectThemeColors[p.theme],class:n.root?'core':'leaf'});
  const label=add(a,'text',{y:n.radius+15,'text-anchor':'middle',class:'node-name'},n.label);
  if(n.root && leadProjects.has(p.id)){
    label.setAttribute('y',n.radius+2);
    label.setAttribute('dy','1.2em');
  }
  a.onpointerenter=a.onfocus=()=>highlight(n);
  a.onpointerleave=a.onblur=()=>highlight(null);
}
const simulation=d3.forceSimulation(nodes)
  .force('links',d3.forceLink(links).distance(l=>l.reason?91:l.length).strength(l=>l.reason ? .18 : .34))
  .force('repulsion',d3.forceManyBody().strength(n=>n.root?-97:-15).distanceMax(440))
  .force('horizontal',d3.forceX(n=>clusters[n.project.theme][0]).strength(.054))
  .force('vertical',d3.forceY(n=>clusters[n.project.theme][1]).strength(.05))
  .force('spacing',d3.forceCollide(n=>n.radius+2))
  .alphaDecay(.022).on('tick',()=>paint()).stop();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const entranceDuration=720;
let graphEntranceSeen=false;
let entranceFrame=0;
function paint(fold=0){
  for(const n of nodes){
    const root=roots.get(n.project.id);
    n.drawX=n.x+fold*((root.x-n.x)*.28-root.x*.06);
    n.drawY=n.y+fold*((root.y-n.y)*.28-root.y*.06);
    n.element.setAttribute('transform',`translate(${n.drawX} ${n.drawY})`);
  }
  for(const {source,target,line} of links){
    line.setAttribute('x1',source.drawX);line.setAttribute('y1',source.drawY);
    line.setAttribute('x2',target.drawX);line.setAttribute('y2',target.drawY);
  }
}
function stopEntrance(keepPosition=false){
  if(!entranceFrame) return;
  cancelAnimationFrame(entranceFrame);
  entranceFrame=0;
  if(keepPosition){
    for(const n of nodes){n.x=n.drawX;n.y=n.drawY;}
  }else paint();
}
function enterGraph(){
  const start=performance.now();
  function unfold(now){
    const remaining=Math.max(0,1-(now-start)/entranceDuration);
    paint(remaining*remaining);
    entranceFrame=remaining ? requestAnimationFrame(unfold) : 0;
  }
  unfold(start);
}
const camera={x:0,y:0,k:1};
let fitScale=1;
function setView(){
  viewport.setAttribute('transform',`translate(${camera.x} ${camera.y}) scale(${camera.k})`);
  sky.classList.toggle('zoom-labels',camera.k>1.6*fitScale);
}
function fit(){
  const w=sky.clientWidth,h=sky.clientHeight;
  if(!w || !h) return;
  const xs=nodes.map(n=>n.x), ys=nodes.map(n=>n.y);
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
  sky.setAttribute('viewBox',`0 0 ${w} ${h}`);
  fitScale=.9*Math.min(w/(right-left+20),h/(bottom-top+20));
  sky.style.setProperty('--label-size',Math.max(11,12/fitScale)+'px');
  camera.k=fitScale;camera.x=(w-(left+right)*camera.k)/2;camera.y=(h-(top+bottom)*camera.k)/2;
  setView();
}
function zoom(factor,x,y){
  const k=Math.min(8*fitScale,Math.max(.25*fitScale,camera.k*factor));
  camera.x=x-(x-camera.x)*k/camera.k;camera.y=y-(y-camera.y)*k/camera.k;
  camera.k=k;setView();
}
let pinchScale=null;
sky.addEventListener('wheel',e=>{
  if(!e.ctrlKey) return;
  e.preventDefault();
  if(pinchScale!==null) return;
  const rect=sky.getBoundingClientRect();
  const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?sky.clientHeight:1);
  zoom(Math.exp(-Math.max(-500,Math.min(500,delta))*.002),e.clientX-rect.left,e.clientY-rect.top);
},{passive:false});
// Safari sends gesture events for trackpad pinches.
sky.addEventListener('gesturestart',e=>{
  e.preventDefault();
  pinchScale=e.scale;
},{passive:false});
sky.addEventListener('gesturechange',e=>{
  if(pinchScale===null || !(e.scale>0)) return;
  e.preventDefault();
  const rect=sky.getBoundingClientRect();
  zoom(e.scale/pinchScale,e.clientX-rect.left,e.clientY-rect.top);
  pinchScale=e.scale;
},{passive:false});
sky.addEventListener('gestureend',()=>{pinchScale=null;});
sky.addEventListener('keydown',e=>{
  const step=e.shiftKey?100:34;
  switch(e.key){
    case '+': case '=': zoom(1.25,sky.clientWidth/2,sky.clientHeight/2);break;
    case '-': zoom(.8,sky.clientWidth/2,sky.clientHeight/2);break;
    case 'ArrowLeft': camera.x+=step;break;
    case 'ArrowRight': camera.x-=step;break;
    case 'ArrowUp': camera.y+=step;break;
    case 'ArrowDown': camera.y-=step;break;
    case 'Home': fit();break;
    default:return;
  }
  e.preventDefault();setView();
});
let gesture=null, suppressClick=false;
sky.addEventListener('dragstart',e=>e.preventDefault());
sky.addEventListener('pointerdown',e=>{
  if(e.button!==0 || gesture) return;
  const anchor=e.target.closest('a'),node=byElement.get(anchor);
  if(!node) return;
  if(!graphEntranceSeen){
    graphEntranceSeen=true;
    for(const n of nodes){n.x=n.drawX;n.y=n.drawY;}
  }
  stopEntrance(true);
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,startX:node.x,startY:node.y,node,dragged:false};
  suppressClick=false;
  anchor.setPointerCapture(e.pointerId);
});
sky.addEventListener('pointermove',e=>{
  if(gesture?.id!==e.pointerId) return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(!gesture.dragged && Math.hypot(dx,dy)<4) return;
  const n=gesture.node;
  if(!gesture.dragged) simulation.alpha(Math.max(.35,simulation.alpha())).alphaTarget(.23).restart();
  gesture.dragged=true;sky.classList.add('dragging');
  n.fx=gesture.startX+dx/camera.k;
  n.fy=gesture.startY+dy/camera.k;
});
function release(e){
  if(gesture?.id!==e.pointerId) return;
  const {node,dragged}=gesture;
  gesture=null;suppressClick=dragged;
  if(dragged){
    node.fx=node.fy=null;
    simulation.alphaTarget(0);
    if(reduced.matches){simulation.stop().tick(300);paint();}
  }
  sky.classList.remove('dragging');
}
for(const type of ['pointerup','pointercancel','lostpointercapture']) sky.addEventListener(type,release);
sky.addEventListener('click',e=>{
  if(suppressClick && e.detail!==0){e.preventDefault();e.stopPropagation();}
  suppressClick=false;
},true);

// Compute the resting layout before showing its first frame.
simulation.tick(320).alpha(0).alphaDecay(.13);
paint(reduced.matches ? 0 : 1);fit();
let graphInView=false,active=false;
function syncVisibility(){
  const next=graphInView && !document.hidden;
  if(next===active) return;
  active=next;
  if(!active){
    stopEntrance();
    if(gesture) release({pointerId:gesture.id});
    simulation.stop().alphaTarget(0).alpha(0);
  }else if(!graphEntranceSeen){
    graphEntranceSeen=true;
    if(!reduced.matches) enterGraph();
  }
}
new IntersectionObserver(([entry])=>{
  if(entry.intersectionRatio>=.65) graphInView=true;
  else if(entry.intersectionRatio<=.5) graphInView=false;
  syncVisibility();
},{threshold:[0,.5,.65,1]}).observe(sky);
document.addEventListener('visibilitychange',syncVisibility);
window.addEventListener('pagehide',()=>{graphInView=false;syncVisibility();});
window.addEventListener('pageshow',e=>{
  if(e.persisted){
    const rect=sky.getBoundingClientRect();
    graphInView=Math.min(rect.bottom,innerHeight)-Math.max(0,rect.top)>=rect.height*.65;
    syncVisibility();
  }
});
reduced.addEventListener('change',()=>{
  if(reduced.matches){
    stopEntrance();
    if(!gesture){simulation.stop().tick(60);paint();}
  }else if(!graphEntranceSeen){
    paint(1);
  }
});
new ResizeObserver(fit).observe(sky);
for(const card of document.querySelectorAll('.card')) card.href=pageLink(card.dataset.p,'works');

portfolioLanguage.render();
