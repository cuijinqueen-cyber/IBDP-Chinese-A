/**
 * 《了不起的盖茨比》IBDP 中文 A 精读 Tracker 数据
 * 四大维度：情节发展 · 人物形象 · 文学手法 · 作用分析
 */
window.GATSBY_DATA = {
  meta: {
    title: "了不起的盖茨比",
    author: "F. Scott Fitzgerald",
    authorZh: "弗·司各特·菲茨杰拉德",
    year: 1925,
    subtitle: "精读 Tracker · IBDP 中文 A",
    lenses: [
      { id: "plot", label: "情节发展", desc: "冲突推进、转折与结构节奏" },
      { id: "character", label: "人物形象", desc: "性格、动机、关系与塑造手法" },
      { id: "technique", label: "文学手法", desc: "象征、叙事、意象、对比等" },
      { id: "effect", label: "作用分析", desc: "手法如何服务主题与读者感受" },
    ],
  },

  plotArc: [
    { ch: 1, phase: "开端", label: "引介世界与绿光", tension: 2 },
    { ch: 2, phase: "开端", label: "灰烬谷与双重生活", tension: 3 },
    { ch: 3, phase: "发展", label: "派对与神秘盖茨比", tension: 3 },
    { ch: 4, phase: "发展", label: "身世叙事与旧情", tension: 4 },
    { ch: 5, phase: "发展", label: "重逢的情感高点", tension: 5 },
    { ch: 6, phase: "发展", label: "过去被拆穿", tension: 5 },
    { ch: 7, phase: "高潮", label: "对峙、车祸与崩塌", tension: 9 },
    { ch: 8, phase: "结局", label: "谋杀与孤独收场", tension: 8 },
    { ch: 9, phase: "尾声", label: "葬礼与美国梦反思", tension: 4 },
  ],

  characters: [
    {
      id: "gatsby",
      name: "杰·盖茨比",
      nameEn: "Jay Gatsby",
      role: "悲剧理想主义者",
      color: "#2a9d8f",
      traits: ["执念", "自我塑造", "浪漫空想", "慷慨而隔绝"],
      arc: "从神秘富豪 → 痴情追梦人 → 被利用的替罪者 → 梦想幻灭的象征",
      methods: "传闻塑造、服饰与派对场面、反复称呼「old sport」、绿光动作、回叙童年与军旅",
      quotes: [
        "他朝黑暗中伸出双臂，仿佛想抓住什么遥不可及的东西。",
        "不能重来过去？当然可以！",
      ],
    },
    {
      id: "daisy",
      name: "黛西·布坎南",
      nameEn: "Daisy Buchanan",
      role: "欲望客体 / 阶级符号",
      color: "#c9a227",
      traits: ["妩媚软弱", "金钱依附", "逃避责任", "声音迷人"],
      arc: "白衣公主幻象 → 重燃旧情又退缩 → 车祸肇事者 → 与汤姆一同消失",
      methods: "白色意象、声音隐喻（「充满金钱」）、对话中的轻浮与突然的真诚",
      quotes: [
        "我希望她做一个美丽的小傻瓜。",
        "她的声音充满了金钱。",
      ],
    },
    {
      id: "nick",
      name: "尼克·卡拉韦",
      nameEn: "Nick Carraway",
      role: "叙述者 / 道德观察者",
      color: "#264653",
      traits: ["自我标榜宽容", "既入局又旁观", "可能不可靠", "最终审判者"],
      arc: "中西部新来者 → 牵线人 → 幻灭者 → 葬礼守望者与叙事者",
      methods: "第一人称内聚焦、事后回忆结构、价值评判夹叙夹议",
      quotes: [
        "我是我所认识的为数不多的诚实的人之一。",
        "于是我们奋力向前划，逆流而上，不停地被推回到过去。",
      ],
    },
    {
      id: "tom",
      name: "汤姆·布坎南",
      nameEn: "Tom Buchanan",
      role: "旧钱权力与暴力",
      color: "#9b2226",
      traits: ["蛮横", "种族偏见", "占有欲", "虚伪道德"],
      arc: "炫耀力量与情妇 → 调查盖茨比 → 旅馆对峙获胜 → 嫁祸脱身",
      methods: "身体描写（厚实、具侵略性）、伪科学言论、空间控制（车、旅馆房间）",
      quotes: ["文明正在分崩离析。", "他是私酒贩子。"],
    },
    {
      id: "jordan",
      name: "乔丹·贝克",
      nameEn: "Jordan Baker",
      role: "现代女郎镜像",
      color: "#52796f",
      traits: ["冷淡自持", "轻微不诚实", "观察敏锐"],
      arc: "引介社交圈 → 透露盖茨比与黛西旧情 → 与尼克若即若离 → 分手",
      methods: "高尔夫作弊传闻、姿态描写、作为信息中介",
      quotes: ["我讨厌粗心的人。我讨厌自己也是其中之一。"],
    },
    {
      id: "myrtle",
      name: "茉特尔·威尔逊",
      nameEn: "Myrtle Wilson",
      role: "下层欲望的悲剧载体",
      color: "#bc6c25",
      traits: ["虚荣", "渴望跃升", "被物化"],
      arc: "与汤姆幽会炫耀 → 被打伤 → 冲向黄车身亡",
      methods: "感官描写、化妆与衣饰变化、灰烬谷对照",
      quotes: [],
    },
    {
      id: "wilson",
      name: "乔治·威尔逊",
      nameEn: "George Wilson",
      role: "被碾压的底层",
      color: "#6c757d",
      traits: ["苍白无力", "宗教幻觉", "绝望复仇"],
      arc: "灰烬谷修车 → 发现妻子不忠 → 误杀盖茨比后自杀",
      methods: "灰白面容、艾克伯格之眼的误读、行动迟缓后的爆发",
      quotes: ["上帝看见了一切。"],
    },
  ],

  techniqueIndex: [
    { id: "symbol", name: "象征", examples: ["绿光", "灰烬谷", "艾克伯格之眼", "黄车", "东卵/西卵"] },
    { id: "narrative", name: "叙事视角", examples: ["第一人称内聚焦", "事后回忆", "不可靠叙述", "多声部转述"] },
    { id: "imagery", name: "意象 / 色彩", examples: ["白", "绿", "黄/金", "灰", "灯光与雾"] },
    { id: "contrast", name: "对比 / 并置", examples: ["新旧金钱", "派对喧嚣与葬礼冷清", "梦想与现实"] },
    { id: "irony", name: "反讽", examples: ["了不起的称号", "无人赴葬", "替罪羊结构"] },
    { id: "motif", name: "母题重复", examples: ["时间不可逆", "注视/被注视", "汽车"] },
    { id: "setting", name: "场景象征化", examples: ["豪宅", "旅馆房间", "游泳池"] },
    { id: "dialogue", name: "对话与声音", examples: ["old sport", "黛西的声音", "汤姆的训诫腔"] },
  ],

  chapters: [
    {
      id: 1,
      title: "第一章",
      subtitle: "中西部来客与码头绿光",
      phase: "开端",
      plot: {
        summary:
          "尼克自中西部来到西卵，拜访东卵的表妹黛西与汤姆，结识乔丹；夜归时看见邻居盖茨比朝海湾对岸伸出双臂，追逐一点绿光。",
        beats: [
          { type: "exposition", text: "尼克以父亲教诲开篇，确立自我道德框架与回忆叙事姿态。" },
          { type: "setting", text: "东卵（旧钱）与西卵（新钱）地理分野被引入。" },
          { type: "conflict", text: "汤姆的种族言论与对情妇的暗示，暴露婚姻裂缝与暴力气质。" },
          { type: "hook", text: "章末绿光场景，以神秘动作悬置盖茨比形象，启动全书欲望主线。" },
        ],
        structureNote: "由远及近：时代与自我 → 布坎南家社交场 → 个人私密凝视（绿光），完成「世界—关系—象征」三层铺垫。",
      },
      characters: [
        {
          id: "nick",
          focus: "自诩宽容、实则带评判；以旁观者身份进入故事。",
          evidence: "开篇道德训诫 + 对汤姆的厌恶感",
        },
        {
          id: "daisy",
          focus: "白衣、轻笑、忽而感伤；魅力与空洞并存。",
          evidence: "白色长裙与沙发上飘忽的姿态；「希望女儿做小傻瓜」",
        },
        {
          id: "tom",
          focus: "体格强悍、话语专制，旧钱特权的肉身化。",
          evidence: "伪科学种族论；对社交空间的支配",
        },
        {
          id: "gatsby",
          focus: "尚未正面出场，仅以夜色中的姿态被「看见」。",
          evidence: "伸出双臂 / 颤抖 / 绿光",
        },
      ],
      techniques: [
        {
          name: "第一人称事后叙述",
          category: "narrative",
          quote: "我年纪还轻、阅历不深的时候……",
          analysis: "建立回忆滤镜：读者所得皆经尼克筛选，为不可靠性与价值判断埋线。",
          effect: "拉近读者与「见证者」距离，同时保留评判缝隙，便于主题反讽。",
        },
        {
          name: "空间象征（东卵/西卵）",
          category: "setting",
          quote: "东卵的白色宫殿……西卵则……",
          analysis: "地理并置即阶级并置：旧钱优雅冷漠 vs 新钱张扬暴发。",
          effect: "把社会阶层冲突写成可感知的地图，后文盖茨比「隔湾相望」因此具有制度性悲剧意味。",
        },
        {
          name: "绿光象征首次出现",
          category: "symbol",
          quote: "暮色中一点绿色的灯光在遥远码头闪烁。",
          analysis: "绿＝希望/青春/未成熟；光弱且远＝可望不可即。",
          effect: "以极简视觉意象浓缩「美国梦＋爱情执念」，成为贯穿全书的情感锚点。",
        },
        {
          name: "色彩意象（白）",
          category: "imagery",
          quote: "她们穿着白衣……",
          analysis: "白色附着于黛西：纯洁幻象与上层审美；后文将揭开其空洞与自私。",
          effect: "制造理想化滤镜，为后续幻灭提供对照落差。",
        },
      ],
      prompts: [
        "尼克开篇的自我陈述，是在建立可信度，还是在自我美化？请用后文章节验证。",
        "绿光若去掉「伸出双臂」的动作，象征力量会削弱多少？动作如何参与人物塑造？",
      ],
    },
    {
      id: 2,
      title: "第二章",
      subtitle: "灰烬谷、广告牌之眼与双重生活",
      phase: "开端",
      plot: {
        summary:
          "尼克随汤姆路过灰烬谷，见艾克伯格医生巨眼广告牌与威尔逊修车行；在纽约公寓目睹汤姆与茉特尔的姘居，并以暴力收场。",
        beats: [
          { type: "setting", text: "灰烬谷作为富人世界的「废渣带」被详细呈现。" },
          { type: "symbol", text: "艾克伯格之眼高悬，形成无声「注视」。" },
          { type: "conflict", text: "汤姆带尼克进入秘密公寓，阶级越界与道德败坏并置。" },
          { type: "climax-mini", text: "汤姆打断茉特尔鼻子，暴力撕破虚荣派对。" },
        ],
        structureNote: "本章是「另一半美国」：与东卵宴饮对照，揭示繁荣下的荒原与被牺牲者。",
      },
      characters: [
        {
          id: "myrtle",
          focus: "进入纽约后衣饰、语气立刻「升级」，暴露跃升欲望。",
          evidence: "换装、买狗、模仿上层谈吐",
        },
        {
          id: "tom",
          focus: "把人当所有物；暴力维持控制。",
          evidence: "掌掴茉特尔",
        },
        {
          id: "wilson",
          focus: "灰扑扑、虚弱、被蒙在鼓里。",
          evidence: "与灰烬谷融为一体的外貌描写",
        },
        {
          id: "nick",
          focus: "声称想离开却留下旁观，暴露窥视欲与共谋感。",
          evidence: "「我既在场内又在场外」式的自我剖白",
        },
      ],
      techniques: [
        {
          name: "灰烬谷象征",
          category: "symbol",
          quote: "一片灰烬的荒原……灰人……",
          analysis: "工业废墟＝道德荒原；被剥削阶级的视觉化。",
          effect: "打破爵士时代金粉叙事，为主题「梦的代价」提供地理与阶级证据。",
        },
        {
          name: "艾克伯格之眼",
          category: "symbol",
          quote: "一双巨大的眼睛……凝视着这片灰濛濛的土地。",
          analysis: "褪色广告＝缺席的上帝/商业社会的伪神圣注视。",
          effect: "制造「被观看却无人负责」的伦理真空，为后文威尔逊的宗教误读铺垫。",
        },
        {
          name: "场景对比",
          category: "contrast",
          quote: "从灰烬谷到纽约公寓的喧闹",
          analysis: "荒原 ↔ 感官放纵；同一制度的两面。",
          effect: "强化反讽：上层的享乐建立在下层的灰烬之上。",
        },
        {
          name: "感官意象与暴力突转",
          category: "imagery",
          quote: "血……纸巾……",
          analysis: "派对的气味、酒、笑声被一记耳光切断。",
          effect: "暴露汤姆式男性暴力，打碎茉特尔的戏剧性自我幻想。",
        },
      ],
      prompts: [
        "为何菲茨杰拉德让「上帝」以广告牌形式出现？这对「美国梦」有何讽刺？",
        "尼克在本章的「不离开」，如何动摇他「诚实旁观者」的自我定位？",
      ],
    },
    {
      id: 3,
      title: "第三章",
      subtitle: "盛宴、传闻与盖茨比现身",
      phase: "发展",
      plot: {
        summary:
          "尼克参加盖茨比奢华派对，听闻关于主人的种种传奇谣言；酒后驾车事故穿插其中；终于与盖茨比正式相识，并收到与乔丹单独谈话的暗示。",
        beats: [
          { type: "spectacle", text: "派对场面极尽铺陈：音乐、灯光、客人如潮。" },
          { type: "mystery", text: "关于盖茨比的互相矛盾传闻制造神话感。" },
          { type: "meeting", text: "尼克与盖茨比相认，反差于传闻的礼貌与克制。" },
          { type: "foil", text: "醉驾与车祸小插曲，预示汽车母题的危险性。" },
        ],
        structureNote: "以「看不见的主人」结构延迟揭晓，使盖茨比成为被叙述出来的传奇，而非直接写实人物。",
      },
      characters: [
        {
          id: "gatsby",
          focus: "露面后出人意料地年轻、礼貌，常用「old sport」。",
          evidence: "微笑的描写；语言面具",
        },
        {
          id: "nick",
          focus: "自称是少数受邀请者之一，享受被选中的特殊感。",
          evidence: "正式邀请函 vs 不请自来的众人",
        },
        {
          id: "jordan",
          focus: "冷静穿行于流言，后与盖茨比密谈。",
          evidence: "成为情节信息传递枢纽",
        },
      ],
      techniques: [
        {
          name: "传闻叙事 / 多声部塑造",
          category: "narrative",
          quote: "有人说他杀过人……有人说他是德国间谍……",
          analysis: "人物先由他人话语构成，真实被延宕。",
          effect: "强化神秘光环，也暗示「身份是被讲述出来的」——与盖茨比自我虚构呼应。",
        },
        {
          name: "场面铺陈（累积句法）",
          category: "imagery",
          quote: "一盘盘的……成群的……",
          analysis: "清单式描写营造过量与空洞的狂欢。",
          effect: "感官饱和后显出精神贫瘠，批判爵士时代享乐主义。",
        },
        {
          name: "微笑特写",
          category: "imagery",
          quote: "那种稀有的微笑，带着永恒的安慰……",
          analysis: "把盖茨比魅力写成几乎超自然的关注力。",
          effect: "使读者（与尼克）被吸引，为后文理想化与幻灭做情感投资。",
        },
        {
          name: "汽车母题预演",
          category: "motif",
          quote: "派对散场的车祸",
          analysis: "财富工具失控的微型寓言。",
          effect: "为第七章致命车祸埋下结构回声。",
        },
      ],
      prompts: [
        "「old sport」这一称呼如何服务于盖茨比的阶级扮演？",
        "派对越热闹，主人越孤独——找出文本中支持这一悖论的细节。",
      ],
    },
    {
      id: 4,
      title: "第四章",
      subtitle: "名单、身世表演与五年前的爱情",
      phase: "发展",
      plot: {
        summary:
          "尼克列举夏日赴宴宾客名单；盖茨比驾车带尼克进城，出示牛津照片与奖牌讲述身世；午餐遇狼狈的商业伙伴；乔丹向尼克讲述盖茨比与黛西的旧恋，并请求尼克安排重逢。",
        beats: [
          { type: "catalogue", text: "宾客名单如社会群像，冷漠记录来去的名字。" },
          { type: "performance", text: "车中自述＋物证展示，盖茨比主动「证明」自己。" },
          { type: "backstory", text: "乔丹回叙战时恋情与黛西婚嫁，补全动机。" },
          { type: "plot-engine", text: "重逢计划启动，尼克成为结构性牵线人。" },
        ],
        structureNote: "「现在的炫富证明」与「过去的爱情叙事」并置，揭示一切财富积累指向一个私人目标。",
      },
      characters: [
        {
          id: "gatsby",
          focus: "急于取信于尼克；身世叙述破绽与魅力并存。",
          evidence: "过于完整的故事、突然出示的「证据」",
        },
        {
          id: "daisy",
          focus: "（回叙中）战前的脆弱与被家庭/金钱推动的婚姻选择。",
          evidence: "婚前哭泣、珍珠项链",
        },
        {
          id: "jordan",
          focus: "叙事助手：冷静转述，推动情节。",
          evidence: "长段回叙的承担者",
        },
      ],
      techniques: [
        {
          name: "名单体 / 目录修辞",
          category: "irony",
          quote: "从外地来的有……",
          analysis: "以冷冰冰的名单呈现社交空虚，许多人只留下丑闻注脚。",
          effect: "预示盖茨比死后门庭冷落——热闹本就无情。",
        },
        {
          name: "不可靠自我叙述",
          category: "narrative",
          quote: "盖茨比的身世说明书",
          analysis: "讲述越光滑，越像排练过的剧本。",
          effect: "让读者与尼克一起半信半疑，主题上指向「自我发明的美国人」。",
        },
        {
          name: "嵌入叙事（乔丹回叙）",
          category: "narrative",
          quote: "五年前……",
          analysis: "视角暂时移交，补尼克不在场的过去。",
          effect: "扩大信息量，同时提醒：黛西形象始终经过他者转述。",
        },
        {
          name: "黄色汽车意象",
          category: "imagery",
          quote: "那辆华丽的轿车",
          analysis: "黄/金＝财富炫耀，亦暗含虚假与危险。",
          effect: "把盖茨比的成功物质化，并埋下致命工具的种子。",
        },
      ],
      prompts: [
        "为何盖茨比需要尼克「相信」他？信任在情节功能与人物心理上各起什么作用？",
        "黛西的婚姻选择中，家庭、金钱与情感各占怎样的比重？",
      ],
    },
    {
      id: 5,
      title: "第五章",
      subtitle: "重逢：时钟、豪宅与失焦的绿光",
      phase: "发展",
      plot: {
        summary:
          "尼克安排盖茨比与黛西在自家重逢；起初尴尬僵硬，随后情感爆发；二人参观盖茨比豪宅，黛西为衬衫落泪；盖茨比谈及绿光，雾中它显得不再那么遥远。",
        beats: [
          { type: "rising", text: "重逢前盖茨比的紧张、过度准备（鲜花、草坪）。" },
          { type: "turning", text: "时钟几乎落地的喜剧动作，打破僵局。" },
          { type: "peak", text: "衬衫场景：物欲与情感缠绕的泪水。" },
          { type: "symbol-shift", text: "绿光因「黛西在场」而意义动摇。" },
        ],
        structureNote: "全书情感高点之一，却同时开始瓦解象征——得到「对象」后，梦想反而失重。",
      },
      characters: [
        {
          id: "gatsby",
          focus: "从神话跌回笨拙凡人；幸福中夹杂惊惧。",
          evidence: "浑身湿透、语无伦次、后光彩焕发",
        },
        {
          id: "daisy",
          focus: "感动与物质眩晕交织；泪水指向奢华本身。",
          evidence: "「这些衬衫太美了」",
        },
        {
          id: "nick",
          focus: "自觉多余的牵线人，最后悄然离开。",
          evidence: "第三人在场制造的窥视结构",
        },
      ],
      techniques: [
        {
          name: "时钟道具（时间母题）",
          category: "motif",
          quote: "那座搁钟……",
          analysis: "差点砸落的时钟＝试图「让时间停下/倒流」的喜剧化象征。",
          effect: "把盖茨比「重来过去」的妄念视觉化，轻喜剧下藏悲剧命题。",
        },
        {
          name: "物象移情（衬衫）",
          category: "imagery",
          quote: "衬衫像万花筒一样……",
          analysis: "情感投射到商品；爱与炫富难以剥离。",
          effect: "暗示黛西所回应的不仅是人，更是成功的物质证明——梦想对象被物化。",
        },
        {
          name: "象征的自我消解",
          category: "symbol",
          quote: "绿光……再也不像……那么遥远了",
          analysis: "象征因现实兑现而贬值。",
          effect: "精妙点出：梦想靠「距离」存活；抵达即开始幻灭。",
        },
        {
          name: "天气与情绪同步",
          category: "imagery",
          quote: "雨……转晴",
          analysis: "外部天气跟随重逢情绪弧线。",
          effect: "浪漫小说套路被征用，同时为后文酷暑高压对峙做对照。",
        },
      ],
      prompts: [
        "衬衫之泪更像爱，还是更像对财富的感动？文本如何保持暧昧？",
        "绿光「变近」是幸福还是危机的开始？结合后文论证。",
      ],
    },
    {
      id: 6,
      title: "第六章",
      subtitle: "詹姆斯·盖兹：过去被叙述拆穿",
      phase: "发展",
      plot: {
        summary:
          "尼克补叙盖茨比本名詹姆斯·盖兹的底层出身与自我改造神话；汤姆偶遇派对并起疑；盖茨比坚持要黛西承认只爱过他，尼克警告「过去无法重来」。",
        beats: [
          { type: "revelation", text: "真实出身被叙述者揭示，拆掉传奇面具。" },
          { type: "conflict", text: "汤姆进入盖茨比的世界，敌意与调查开始。" },
          { type: "theme", text: "「不能重复过去」对话，点明核心哲学冲突。" },
          { type: "foreshadow", text: "黛西对派对的不适，显示她终将退回旧钱安全区。" },
        ],
        structureNote: "信息顺序刻意后置：先让读者爱上传奇，再揭露其虚构性，形成叙事伦理上的同情与清醒并存。",
      },
      characters: [
        {
          id: "gatsby",
          focus: "自我创造的美国人；执念达到教条程度。",
          evidence: "「当然可以重来！」",
        },
        {
          id: "tom",
          focus: "以阶级嗅觉识别威胁，开始掌握主动。",
          evidence: "对「新钱」的轻蔑与追问",
        },
        {
          id: "daisy",
          focus: "被派对的粗粝社交冒犯，显出旧钱品味边界。",
          evidence: "观看派对时的反应",
        },
      ],
      techniques: [
        {
          name: "叙述者全知补叙",
          category: "narrative",
          quote: "他的父母是……无能的农人",
          analysis: "尼克此时已掌握后见之明，打破严格限知。",
          effect: "让悲剧命运提前笼罩人物，读者在「已知出身」中看他继续表演。",
        },
        {
          name: "美国梦互文 / 自我改造神话",
          category: "motif",
          quote: "每日作息表与誓词",
          analysis: "清教徒式自律清单讽刺地通向非法致富。",
          effect: "揭示美国梦话术与非法手段的缝合，深化社会批判。",
        },
        {
          name: "对白点题",
          category: "dialogue",
          quote: "你不能重来过去。",
          analysis: "尼克理性 vs 盖茨比意志的台词对决。",
          effect: "把情节冲突提升为时间哲学冲突，是主题句级表达。",
        },
        {
          name: "戏剧反讽",
          category: "irony",
          quote: "盖茨比相信黛西会否定与汤姆的一切",
          analysis: "读者已感其不可能，人物仍坚信。",
          effect: "悲剧预期拉满，后续旅馆崩塌更具必然性。",
        },
      ],
      prompts: [
        "若第六章提前到开篇公布出身，盖茨比形象会如何改变？",
        "「重来过去」在爱情、阶级、叙事三个层面上各意味什么？",
      ],
    },
    {
      id: 7,
      title: "第七章",
      subtitle: "对峙、黄车与失控的夏日",
      phase: "高潮",
      plot: {
        summary:
          "酷暑中众人聚集；汤姆察觉奸情；旅馆房间爆发对峙，汤姆揭盖茨比的私酒生意；黛西崩溃摇摆；归途中黄车撞死茉特尔；汤姆引导威尔逊指向盖茨比；盖茨比选择为黛西顶罪。",
        beats: [
          { type: "pressure", text: "酷热天气作为压力锅，压缩所有人物。" },
          { type: "climax", text: "广场饭店对峙：爱情誓言 vs 阶级与真相。" },
          { type: "catastrophe", text: "灰烬谷车祸，茉特尔死亡。" },
          { type: "reversal", text: "叙事与道德责任开始错位：真凶与顶罪者分离。" },
        ],
        structureNote: "高潮章：语言对决 → 物理灾难 → 嫁祸布局，三节拍完成命运逆转。",
      },
      characters: [
        {
          id: "tom",
          focus: "从慌乱到掌控：用事实、阶级与话术摧毁对手。",
          evidence: "揭发黑产；事后对威尔逊的「指引」",
        },
        {
          id: "daisy",
          focus: "无法在两人之间做永恒抉择；最终退回安全与惯性。",
          evidence: "「我爱过你，也爱过他」式摇摆；驾车肇事",
        },
        {
          id: "gatsby",
          focus: "信念崩裂仍选择守护黛西，英雄与愚忠并存。",
          evidence: "守候窗外；承认自己开车",
        },
        {
          id: "myrtle",
          focus: "误认黄车冲出，死于对「出口」的幻觉。",
          evidence: "奔跑的动作与尸体描写",
        },
      ],
      techniques: [
        {
          name: "天气象征（酷暑）",
          category: "imagery",
          quote: "空气灼热……",
          analysis: "自然压迫外化心理与社会高压。",
          effect: "使冲突爆发显得环境必然，而非偶然口角。",
        },
        {
          name: "封闭空间对峙（旅馆房间）",
          category: "setting",
          quote: "广场饭店的房间",
          analysis: "把阶级、性与合法性压缩在同一舞台。",
          effect: "戏剧性强；汤姆的「事实」在封闭空间中更具摧毁力。",
        },
        {
          name: "车祸作为结构转折",
          category: "symbol",
          quote: "黄车……残尸",
          analysis: "汽车＝欲望机器失控；黄＝金钱的致死面。",
          effect: "私人三角恋升级为公共罪案，主题从浪漫转向道德与阶级暴力。",
        },
        {
          name: "视角限制与延迟解密",
          category: "narrative",
          quote: "尼克当时未目睹撞击全程",
          analysis: "信息碎片化，真相在后续拼合。",
          effect: "制造悬疑，并强调「叙述」如何决定罪责归属。",
        },
        {
          name: "顶罪的反讽",
          category: "irony",
          quote: "盖茨比准备承担罪责",
          analysis: "最理想化者承担最脏的后果。",
          effect: "完成「了不起」的道德反转：高尚加速灭亡。",
        },
      ],
      prompts: [
        "黛西的「摇摆」是性格软弱，还是旧钱秩序对她的回收？",
        "若无汤姆对威尔逊的几句话，第七章结局会怎样？话术如何成为凶器？",
      ],
    },
    {
      id: 8,
      title: "第八章",
      subtitle: "守夜、误读的眼睛与游泳池",
      phase: "结局",
      plot: {
        summary:
          "盖茨比向尼克讲述与黛西相爱的过去；他坚持等待黛西的电话；威尔逊在艾克伯格之眼下产生宗教幻觉，寻至盖茨比庄园；盖茨比在泳池中被枪杀，威尔逊自杀。",
        beats: [
          { type: "backstory", text: "爱情起源补叙，使死亡更具挽歌感。" },
          { type: "suspense", text: "无电话的等待，希望的最后燃烧。" },
          { type: "false-sight", text: "威尔逊将广告牌之眼当作上帝指引。" },
          { type: "death", text: "泳池中的枪声：梦幻舞台上的暴死。" },
        ],
        structureNote: "死亡发生在「水」中——清洗/洗礼的反讽场所；与派对陆地喧嚣形成终局对照。",
      },
      characters: [
        {
          id: "gatsby",
          focus: "至死相信黛西会来电；浪漫执念抵达宗教高度。",
          evidence: "拒绝离开；回忆中的神圣化黛西",
        },
        {
          id: "wilson",
          focus: "悲痛转化为被操纵的复仇工具。",
          evidence: "「上帝看见了一切」",
        },
        {
          id: "nick",
          focus: "警告无效；成为唯一清醒的哀悼预演者。",
          evidence: "白天的劝离与无奈",
        },
      ],
      techniques: [
        {
          name: "挽歌式回叙",
          category: "narrative",
          quote: "他怎样走进黛西的家……",
          analysis: "死前安放最美回忆，结构如安魂曲。",
          effect: "最大化悲剧感染力，使读者在知晓结局后仍被理想打动。",
        },
        {
          name: "象征误读（眼睛）",
          category: "symbol",
          quote: "上帝看见了一切",
          analysis: "商业广告被当成神圣审判，真理缺席。",
          effect: "控诉现代社会：道德指引失灵，只剩误读与暴力。",
        },
        {
          name: "场景选择（游泳池）",
          category: "setting",
          quote: "他终于使用了那个泳池",
          analysis: "夏天将尽才下水＝时机永远错位。",
          effect: "用生活细节的「迟了」呼应命运的「迟了」。",
        },
        {
          name: "寂静与声音对照",
          category: "contrast",
          quote: "电话没有响",
          analysis: "以「未发生」的声音写绝望。",
          effect: "无声比哭喊更残酷，斩断最后幻想。",
        },
      ],
      prompts: [
        "威尔逊的「上帝」与灰烬谷广告牌，如何共同完成对现代性的讽刺？",
        "盖茨比之死是偶然误杀，还是结构上「梦必须死」？",
      ],
    },
    {
      id: 9,
      title: "第九章",
      subtitle: "葬礼、散场与逆流的船",
      phase: "尾声",
      plot: {
        summary:
          "尼克操办后事，旧日宾客纷纷缺席；盖茨比父亲到来；葬礼凄清；尼克与乔丹、汤姆最后交锋后返回中西部，并以绿光与逆流行船的意象收束全作。",
        beats: [
          { type: "aftermath", text: "热闹世界的势利本质以「缺席」曝光。" },
          { type: "judgment", text: "尼克对东方的弃绝与对盖茨比的盖棺定论。" },
          { type: "coda", text: "绿光升格为民族性隐喻：美国人永向未来伸手。" },
          { type: "close", text: "逆流船只意象：历史与欲望的无力。", },
        ],
        structureNote: "尾声从个案悲剧扩展为文明诊断；个人挽歌 → 时代寓言。",
      },
      characters: [
        {
          id: "nick",
          focus: "从参与者变为守墓人与最终阐释者。",
          evidence: "张罗葬礼；谴责汤姆黛西；抒情结尾",
        },
        {
          id: "gatsby",
          focus: "死后形象由尼克重估为「比他们更值得」。",
          evidence: "价值判断句",
        },
        {
          id: "tom",
          focus: "毫无悔意，以「正当防卫叙事」自我开脱。",
          evidence: "街头偶遇对白",
        },
        {
          id: "daisy",
          focus: "彻底缺席，用沉默完成背叛。",
          evidence: "不露面、不来电",
        },
      ],
      techniques: [
        {
          name: "反讽结构（葬礼）",
          category: "irony",
          quote: "曾经车水马龙……此刻寥寥",
          analysis: "热闹与凄清的极端对照。",
          effect: "坐实社交关系的虚伪，完成对爵士时代人际关系的判决。",
        },
        {
          name: "评价性叙述",
          category: "narrative",
          quote: "他们是粗心的人……",
          analysis: "尼克发出道德终审。",
          effect: "引导读者立场，但也暴露叙述者权威——可讨论其是否过分自信。",
        },
        {
          name: "绿光的主题升华",
          category: "symbol",
          quote: "那盏绿灯……一年年在我们眼前退去的未来",
          analysis: "从黛西码头之光 → 美国集体未来幻象。",
          effect: "个人悲剧寓言化，使小说超越三角恋，成为时代史诗。",
        },
        {
          name: "终句意象（逆流的船）",
          category: "imagery",
          quote: "于是我们奋力向前划，逆流而上……",
          analysis: "动态悖论：越向前越被推回过去。",
          effect: "余韵悠长，把「时间不可逆」写成民族命运的无力感。",
        },
      ],
      prompts: [
        "尼克说盖茨比「比他们所有人加起来都好」——这一判断可靠吗？",
        "结尾从「他的绿光」滑向「我们的未来」，叙述人称变化如何扩大主题？",
      ],
    },
  ],
};
