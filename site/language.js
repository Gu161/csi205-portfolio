const portfolioLanguage = (() => {
  const translations = new Map(Object.entries({
    "连续三次二分的区间示意": "Three successive intervals in a bisection search",
    "二分法示意。圆点是当前中点；每次根据函数值的符号保留包含根的一半区间。": "Bisection example. The circle marks the midpoint. At each step the signs of the function values determine which half contains the root.",
    "从动作到报告": "From actions to a report",
    "沿图从左向右读：动作聚合后得到候选行为。证据足够的候选进入本地检索；信息不足的候选保留原因，交给复核者处理。": "Read from left to right. Grouped actions become candidate behaviours. A candidate with sufficient evidence enters local retrieval; otherwise its review flag and reason are retained.",
    "报告中的两类依据各有来源。视频时间戳指向实际观察到的动作；RAG（检索增强生成）从本地知识库找出与候选行为相符的条目并保留引用编号。Qwen 根据行为记录与命中资料起草中文观察报告，复核者可以分别检查原片段和引用。": "The report draws on two kinds of evidence. Video timestamps identify the observed actions. Retrieval-augmented generation (RAG) finds relevant entries in a local knowledge base and retains their citation IDs. Qwen uses the observations and retrieved material to draft a Chinese report. A reviewer can check the footage and the references separately.",
    "按时间窗口复核": "Reviewing a time window",
    "前端工作台": "The review interface",
    "先导入一份动作会话，核对载入的记录与会话信息，再进入时间轴选择人物和时间范围。": "The import screen is the starting point. Check which session and records have been loaded before choosing a person and time range in the timeline.",
    "时间轴把不同人物的记录分轨显示。选中一条候选后，可沿来源动作的时间戳回到视频，观察动作前后的经过。": "The timeline gives each person a separate track. Selecting a candidate exposes the source timestamps so the reviewer can revisit what happened immediately before and after an action.",
    "展开检索示例：21 个候选的处理结果": "Explore retrieval results for 21 candidates",
    "这份虚构的 48 月龄会话产生了 21 个候选，其中 1 个命中知识条目，9 个进入检索但没有匹配，另外 11 个因证据不足跳过检索。下方各选一条原始记录，可见只有命中条目带有引用编号。": "The synthetic session for a 48-month-old child produced 21 candidates. One retrieved a reference, nine were searched without a match, and eleven had insufficient evidence to enter retrieval. One example of each status appears below. Only the matched record carries a citation ID.",
    "命中资料": "Reference found",
    "无匹配条目": "No matching entry",
    "证据不足，跳过检索": "Insufficient evidence; retrieval skipped",
    "系统架构": "System architecture",
    "从小程序中的地点选择出发，可以沿架构图查看请求经过哪些模块、路线计算使用哪些地图数据，以及指引怎样回到用户界面。": "Start at location selection in the mini program and follow the request through the architecture. The diagram connects the routing modules and map data to the directions returned to the interface.",
    "五层楼路网": "Route networks across five floors",
    "先看总览中各楼层的路网覆盖，再切换 1F–5F，沿走廊查看具体连接。各层的通路并不完全相同；点击地图可放大到原图核对。": "Start with the overview, then select floors 1F–5F to follow individual corridor connections. The available paths differ by floor. Open the full-size drawing to inspect a particular link.",
    "选择楼层": "Select a floor",
    "五层总览": "Overview",
    "在 UNO 查看团队数字原型报告（Draft 1） ↗": "Open the team’s digital prototype report on UNO (Draft 1) ↗",
    "机械臂寻找抓取点的团队演示": "Team demonstration of the arm searching for a grasp point",
    "取自团队 4 月 30 日汇报第 31 页。画面记录的是机械臂在 PID 控制下寻找抓取点；此时可以观察关节运动，末端执行器还未安装。": "From slide 31 of the team’s 30 April presentation. The arm is seeking a grasp point under PID control. The footage shows joint motion at a stage when the end effector had yet to be installed.",
    "项目背景": "Background", "项目介绍": "The project", "个人贡献": "My contribution",
    "呼名与转头的合成时间轴": "Synthetic timeline of a name call and head turn",
    "合成案例。绿色范围是 8.4 至 8.9 秒的报告选区。8.5 秒的转头计入选区，8 秒的呼名保留作判断依据，9 秒的下一条动作在选区之外。": "Synthetic example. The green interval is the report window from 8.4 to 8.9 seconds. The head turn at 8.5 seconds counts inside it. The call at 8 seconds provides context, and the next action at 9 seconds falls outside the window.",
    "每行代表一类场景，每个方块代表一条样例。五类场景共 25 条合成样例。": "Each row is one scenario category and each square one example: 25 synthetic examples across five categories.",
    "先用 1961 至 2009 年的数据拟合模型，再用 2010 至 2015 年的数据检验预测。": "The model is fitted on 1961–2009 and its predictions are tested on 2010–2015.",
    "CIMA · 错叠帧封面": "CIMA \u00b7 Filmstrip cover",
    "校园二楼线稿": "Second-floor campus plan",
    "CIMA，16至22秒原视频帧及对应标注": "CIMA video frames and annotations, 16 to 22 seconds",
    "动作编码": "Action codes",
    "行为编码": "Behaviour codes",
    "手近下颌": "Hand by chin",
    "双唇张开": "Lips apart",
    "双手分开": "Hands apart",
    "双手内收": "Hands inward",
    "手在胸前": "Hands at chest",
    "手向对侧": "Hand across",
    "张口与下颌附近的手部活动": "Mouth open, hand near chin",
    "双手在胸前往复移动": "Hands moving across the chest",
    "动作与行为均为人工演示编码": "Actions and behaviours manually coded for this demo",
    "原片 16–22 秒，每秒选一帧，结合相邻画面为每帧人工选一个可见动作。下轨把同一人物连续的 3 条和 4 条动作分别归成两段。两轨的英文标识均为封面演示用码。": "One frame per second from 16 to 22 seconds. Each action was labelled by hand using the surrounding footage. The first three actions and the next four form two behaviour segments. Both tracks use demonstration codes.",
    '郭家豪 · 作品优先': 'Selected Work · Jiahao Guo',
    '郭家豪 · 项目索引': 'Project Index · Jiahao Guo',
    '郭家豪的交互式项目图谱，包含项目方法、个人分工与作品记录。': 'Explore Jiahao Guo’s projects, contributions, methods and results.',
    '跳到内容': 'Skip to content', '跳到正文': 'Skip to content', '页面导航': 'Site navigation',
    '作品': 'Work', '图谱': 'Atlas', '简历': 'Résumé', '精选作品': 'Selected Work',
    '查看项目索引': 'View project index', '儿童行为观察': 'Child behaviour observation', '校园导航': 'Campus navigation', '校园二楼扫描平面图': 'Scanned floor plan of the campus second floor',
    '查看项目': 'View project', '项目图谱': 'Project Atlas', '项目索引': 'Project Index',
    '选择一个项目，探索它与其他作品的联系。': 'Choose a project to explore how it connects to the others.',
    '图谱颜色对应的项目方向': 'Project categories by colour', '项目与方法的交互图谱': 'Interactive atlas of projects and methods',
    '个人简历': 'Résumé', '郭家豪': 'Jiahao Guo', 'Jiahao Guo / 郭家豪': 'Jiahao Guo',
    '教育背景': 'Education', '西交利物浦大学': 'Xi’an Jiaotong-Liverpool University',
    '人工智能与先进计算学院 · 数据科学与大数据技术本科': 'School of AI and Advanced Computing · BSc in Data Science and Big Data Technology',
    '2024.09 – 2028.06（预计）': 'Sep 2024 – Jun 2028 (expected)', '实习经历': 'Internships',
    '先峰时空': 'Xianfeng Shikong', '科沃斯': 'ECOVACS', '· 票据 OCR 实习': '· Document OCR intern',
    '· 机器人产品研究实习': '· Robotics product research intern', '回到顶部 ↑': 'Back to top ↑',
    '返回项目索引': 'Back to project index', '返回首页': 'Back to home', '返回精选作品': 'Back to selected work',
    '回到图谱': 'Back to atlas', '项目背景与分工': 'Background and contribution', '怎么做': 'Approach',
    '结果与证据': 'Results and evidence', '项目原图': 'Project images', '方法与记录': 'Methods and records',
    '同方向项目': 'Related projects', '项目流程示意': 'Project workflow', '打开原图': 'Open original image',
    'AI 与数据': 'AI and Data', '产品与交互': 'Product and Interaction', '软件与工具': 'Software and Tools',
    '数据与方法': 'Data and Methods', '选择节点，查看项目': 'Select a node to explore its project',
    'CIMA / 模拟会话验证': 'CIMA / Simulated sessions', '输入动作': 'Input actions', '行为候选': 'Candidate behaviours',
    '每个方点代表 20 条记录。两端分别统计输入和输出；单个候选可包含的动作数会变化。': 'Each square represents 20 records. The columns count inputs and outputs separately. The number of actions in a candidate can vary.',
    '用户编号': 'User ID', '电影编号': 'Film ID',
    '收藏关系的局部概念图，字段名为中文示意。一位用户可以收藏多部电影，同一部电影也可被多人收藏。': 'A user can save multiple films, and many users can save the same film. The diagram shows how the favourites table links them.',
    '六个示例点和由坐标极值决定的包围矩形': 'Six points and the bounding rectangle defined by their coordinate extrema',
    '教学示意：边框由横纵坐标的四个极值确定。': 'The minimum and maximum coordinates on each axis define the four edges.',
    '让出执行机会': 'Yielding', '160 条指令': '160 instructions', '118 条指令': '118 instructions'
  }));
  // Facets and relationships retain their original identifiers in the force layout.
  const terms = [
    ['视频窗口 人物 时间点 时间段 原始动作 动作标注 CVAT 表情标签 视频回看 错误样本 输入接口 检索依据 Qwen 人工复核 报告引用 模拟会话', 'Video window|Person|Timestamp|Time interval|Raw action|Action annotation|CVAT|Expression label|Video replay|Error sample|Input interface|Retrieved evidence|Qwen|Human review|Report citation|Simulated session'],
    ['房间 走廊 电梯 楼梯 连廊 地图审核 底图 楼层 跨栋路线 房号查询 局部对照 整层对照', 'Room|Corridor|Lift|Stairs|Skybridge|Map review|Base map|Floor|Inter-building route|Room lookup|Close-up comparison|Whole-floor comparison'],
    ['柔性面板 开源机械臂 打印件 采购 装配 驱动 机械结构 原型 复位精度 团队选型 末端 运动验证', 'Flexible panel|Open-source arm|Printed part|Procurement|Assembly|Actuation|Mechanical structure|Prototype|Return accuracy|Component selection|End effector|Motion testing'],
    ['按键映射 摇杆 指针 滚动 拖动 退格 回车 AppKit 模拟器 实体手柄', 'Button mapping|Joystick|Pointer|Scroll|Drag|Backspace|Return|AppKit|Simulator|Physical controller'],
    ['用户 电影 评分 演员 收藏 主键 外键 多表联查 唯一约束 pgAdmin 第三范式', 'User|Film|Rating|Actor|Favourites|Primary key|Foreign key|Table joins|Unique constraint|pgAdmin|Third normal form'],
    ['空间坐标 原子间距 角度 特征提取 回归 残差 随机森林 能量', '3D coordinates|Atomic distance|Angle|Feature extraction|Regression|Residual|Random forest|Energy'],
    ['票据类别 表格输出 原图比对 规则调整 OCR 分区识别 差异复核 输出字段', 'Document type|Table output|Source image check|Rule revision|OCR|Region recognition|Discrepancy review|Output fields'],
    ['原始课件 Markdown 转换 页码 来源 哈希 切片 全文 文档版本', 'Original slides|Markdown|Conversion|Page number|Source|Hash|Chunk|Full text|Document version'],
    ['上传 图片地址 字段提示 结构化输出 管理界面', 'Upload|Image URL|Field prompts|Structured output|Management interface'],
    ['文字样例 场景 年龄段 风险等级 评价规则', 'Text example|Scenario|Age group|Risk level|Evaluation rule'],
    ['家庭场景 任务频率 空间约束 能力取舍 规划稿', 'Home scenario|Task frequency|Space constraint|Capability trade-off|Draft plan'],
    ['物品 负载 夹爪 空间 工况 拿取条件', 'Object|Payload|Gripper|Space|Operating conditions|Grasp conditions'],
    ['语音提问 风险分类 评分口径 初评 回查', 'Spoken question|Risk category|Scoring criteria|Initial assessment|Review'],
    ['产品演示 拖拽示教 任务条件 交互对照', 'Product demo|Hand-guided teaching|Task conditions|Interaction comparison'],
    ['历史气温 年份 年均值 移动平均 多项式 测试误差', 'Historical temperature|Year|Annual mean|Moving average|Polynomial|Test error'],
    ['水面艇 视觉数据集 标注 综述', 'Surface vessel|Vision dataset|Annotation|Literature review'],
    ['角色行为 玩家体验 沉浸感 访谈 问卷', 'Character behaviour|Player experience|Immersion|Interview|Questionnaire'],
    ['国家 地区 年度 指标 数据预览', 'Country|Region|Year|Indicator|Data preview'],
    ['桌面待办 本地保存 定时调度 消息推送 去重', 'Desktop tasks|Local storage|Scheduling|Notifications|Deduplication'],
    ['点集 坐标 极值 包围矩形 类接口', 'Point set|Coordinates|Extrema|Bounding rectangle|Class interface'],
    ['线程 同步 忙等待 指令数 最终计数', 'Thread|Synchronisation|Busy waiting|Instruction count|Final count'],
    ['归并 快速排序 插入排序 选择排序 输入规模 耗时', 'Merge sort|Quicksort|Insertion sort|Selection sort|Input size|Runtime'],
    ['近似解 二分法 割线法 初值 停止条件', 'Approximation|Bisection|Secant method|Initial value|Stopping condition'],
    ['知识点 双语检查 示例 资料制作 组内分享', 'Topic|Bilingual review|Example|Resource preparation|Team sharing'],
    ['模型输出的人工复核 为生成内容保留来源 儿童场景中的数据评价 用样本检验模型输出 原型交互与使用反馈 实体与连接关系建模 机械臂与末端选型 机器人任务和硬件约束 家庭任务中的抓取条件 家庭机器人交互 机器人产品研究 机器人能力的对照观察 桌面交互工具 结构化记录的存储与查询 票据字段提取 课程资料组织 个人信息工具 回归模型与误差 按年份组织数据 数值计算与拟合 数据来源与观察条件 交互体验的评价方法 数据结构与算法练习 操作性能的对照实验 二维空间的几何表示 数据集与字段梳理', 'Human review of model outputs|Provenance of generated content|Evaluating data in child-focused settings|Testing model outputs with examples|Prototype interaction and user feedback|Modelling entities and connections|Arm and end effector selection|Robot tasks and hardware constraints|Grasping conditions in household tasks|Home robot interaction|Robot product research|Comparing robot capabilities|Desktop interaction tools|Storing and querying structured records|Extracting document fields|Organising course resources|Personal information tools|Regression and error|Organising data by year|Numerical computation and fitting|Data sources and observation conditions|Evaluating interactive experiences|Data structure and algorithm exercises|Comparing operation performance|Geometry in two dimensions|Documenting datasets and fields']
  ];
  for (const [labels, values] of terms) {
    const english = values.split('|');
    labels.split(' ').forEach((label, i) => translations.set(label, english[i]));
  }
  for (const project of projects) {
    const english = englishProjects[project.id];
    for (const field of ['short', 'title', 'question', 'about', 'method', 'result', 'caption', 'background', 'contribution']) {
      translations.set(project[field], english[field]);
    }
    if (project.processCaption) translations.set(project.processCaption, english.processCaption);
    project.skills.forEach((skill, i) => translations.set(skill, english.skills[i]));
    project.flow.forEach((step, i) => translations.set(step, english.flow[i]));
  }

  function toEnglish(text) {
    if (translations.has(text)) return translations.get(text);
    if (/^\d+ 秒$/.test(text)) return text.replace(" 秒", " s");
    if (text.startsWith('← ')) return '← ' + toEnglish(text.slice(2));
    if (text.endsWith(' ↗')) return toEnglish(text.slice(0, -2)) + ' ↗';
    for (const divider of [' · ', '　/　PROJECT ']) {
      if (text.includes(divider)) return text.split(divider).map(toEnglish).join(divider.trim() === '·' ? divider : ' / PROJECT ');
    }
    return text;
  }

  const storageKey = 'jiahao-portfolio-language';
  const currentURL = new URL(location.href);
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  let language = (currentURL.searchParams.get('lang') || saved) === 'en' ? 'en' : 'zh';
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const button = document.querySelector('#language-switch');

  function text(source) {
    return language === 'en' ? toEnglish(source) : source;
  }

  function render(root = document.documentElement) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script,style,noscript,#language-switch')) continue;
      const original = originalText.get(node) ?? node.data;
      if (!/[\u3400-\u9fff]/.test(original)) continue;
      originalText.set(node, original);
      const value = original.replace(/\S(?:[\s\S]*\S)?/, part => text(part));
      if (node.data !== value) node.data = value;
    }
    for (const element of root.querySelectorAll('[aria-label],img[alt],meta[name="description"]')) {
      if (element === button) continue;
      let originals = originalAttributes.get(element);
      if (!originals) originalAttributes.set(element, originals = new Map());
      for (const name of ['aria-label', 'alt', 'content']) {
        if (!element.hasAttribute(name)) continue;
        if (!originals.has(name)) originals.set(name, element.getAttribute(name));
        element.setAttribute(name, text(originals.get(name)));
      }
    }
    for (const image of root.querySelectorAll('img[data-zh-src][data-en-src]')) {
      const src = language === 'en' ? image.dataset.enSrc : image.dataset.zhSrc;
      if (image.getAttribute('src') !== src) image.src = src;
      image.closest('a').href = src;
    }
    // Explicit language on cross-page links also works when file URLs have separate storage.
    for (const link of root.querySelectorAll('a[href*=".html"]')) {
      const href = link.getAttribute('href');
      if (!/^(concept-b|index)\.html(?:[?#]|$)/.test(href)) continue;
      const url = new URL(href, location.href);
      url.searchParams.set('lang', language);
      link.setAttribute('href', href.split(/[?#]/)[0] + url.search + url.hash);
    }
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
    button.textContent = language === 'en' ? '中文' : 'EN';
    button.lang = language === 'en' ? 'zh-CN' : 'en';
    button.setAttribute('aria-label', language === 'en' ? '切换为中文' : 'Switch to English');
  }

  button.addEventListener('click', () => {
    language = language === 'en' ? 'zh' : 'en';
    try { localStorage.setItem(storageKey, language); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    // Some browsers restrict replaceState on local files.
    try { history.replaceState(history.state, '', url.href); } catch {}
    render();
  });
  return { render };
})();
