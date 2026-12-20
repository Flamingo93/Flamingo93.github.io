export interface MediaItem {
  src: string;
  caption: string;
}

export interface LifeItem {
  label: string;
  title: string;
  description: string;
  icon: string;
  photo?: string;
  photoCaption?: string;
  stats?: string[];
}

export interface ContentPick {
  category: string;
  title: string;
  creator?: string;
  note: string;
  quote?: string;
  cover?: string;
  link?: string;
}

export interface ProductPick {
  name: string;
  tag: string;
  note: string;
  link?: string;
}

export interface PlacePick {
  name: string;
  region: string;
  note: string;
  photo?: string;
  photoCaption?: string;
}

export interface FoodPick {
  name: string;
  location: string;
  note: string;
  link?: string;
}

export interface HighlightItem {
  month: string;
  title?: string;
  text: string;
  metric?: string;
}

export interface Wrapped2026Data {
  isDraft: boolean;
  year: number;
  ownerName: string;
  heroTitle: string;
  heroSubtitle: string;
  wordOfYear: {
    word: string;
    subtitle: string;
    paragraphs: string[];
    photos: MediaItem[];
  };
  lifeChanges: LifeItem[];
  booksAndContent: ContentPick[];
  products: ProductPick[];
  places: PlacePick[];
  foodAndDrinks: FoodPick[];
  highlights: HighlightItem[];
  closingNote: string;
}

export const wrapped2026: Wrapped2026Data = {
  isDraft: false,
  year: 2026,
  ownerName: '常智超',
  heroTitle: '2026 in Review',
  heroSubtitle: '这一年的关键词、变化、热爱与高光碎片',
  wordOfYear: {
    word: '向上',
    subtitle: 'Upward · 复利仍在积累，内心愈发自洽',
    paragraphs: [
      '如果要用一个词来概括我的 2026，我想是「向上」。这一年发生了很多正向的事：和很爱很爱的人步入了婚姻，在大模型行业一线继续打怪升级，第一次做出了能赚到钱的 AI 个人项目，也在播客、篮球和旅行里找到了更松弛的日常节奏。很多今天的收获，其实来自三年前做出的选择；而此时此刻，复利还在继续积累，我自己也变得越来越自洽。',
    ],
    photos: [],
  },
  lifeChanges: [
    {
      icon: '💍',
      label: '家庭与爱',
      title: '我结婚了',
      description:
        '今年人生最大的变化，是和一位很好很好的妻子步入了婚姻。从订婚、拍婚纱照，到婚礼、回门、请客，我们一起走过了每一个仪式感满满的阶段，相处得非常融洽。和她在一起，让我感到更加完整，也更加心安。',
    },
    {
      icon: '🤖',
      label: '工作与角色',
      title: '在大模型一线，把数据“卖”给训练团队',
      description:
        '今年在大模型数据方向取得了不错的进展，亲眼看着模型能力一步步变强，个人收获也很多。AI 时代生产本身越来越不再稀缺，真正稀缺的是把产出的价值传递给使用方的“销售”能力——我的角色就像连接数据生产与各个训练团队的桥梁，而与人沟通协作恰好是我的优势所在。',
    },
    {
      icon: '✨',
      label: '副业与表达',
      title: '小红书 100 粉 & AI 婚纱照：第一次靠自己的产品赚到钱',
      description:
        '今年受 Zara Zhang 的影响，开始认真运营自己的小红书账号，分享关于 AI 的想法和自己做的小产品。最有成就感的作品是「AI 婚纱照」项目——我和老婆的这组 AI 婚纱照收获了 1 万多浏览、170 多个点赞，还在小红书个人售卖里卖出了 500 多元。虽然只是个 side project，但这是我人生中第一次通过自己做的产品赚到钱，是一种非常特别的体验。今年一共攒下了 100 位粉丝，而第 100 位粉丝正好是我的妻子。我也很认同 Zara 的一句话：宣传 100 遍自己的产品都不为过——世界上这么多人，注意力极其稀缺，只有不厌其烦地一次次讲出去，才有可能被人看见、被人认可。',
      photo: '/img/2026/ai-wedding.jpg',
      photoCaption: '我和老婆的 AI 婚纱照 · 吾家有喜',
      stats: ['1万+ 浏览', '170+ 点赞', '首次产品变现 ¥500+', '100 粉丝（第 100 位是妻子）'],
    },
    {
      icon: '⏳',
      label: '决策与复利',
      title: '三年前的伏笔，今年开花结果',
      description:
        '想起贝索斯的一句话：今天的成绩，往往来自三年前做出的决策。三年前在即刻看到大家对 ChatGPT 的惊叹，决定蓄力跳出舒适圈，花近一年准备面试，机缘巧合走进了大模型行业。AI 赛道瞬息万变，当下决策的质量还要留给未来检验；但把自己浸泡在知识密度高、离世界前沿最近的环境里，决策大概率不会太差。',
    },
    {
      icon: '🏀',
      label: '运动与取舍',
      title: '挥洒汗水的篮球局，与告别旧习惯的坦然',
      description:
        '回看 2019 年写的简介，健身、钢琴如今已没怎么坚持，理财也只剩佛系的基金定投。不过今年参加了不少公司的篮球活动，偶尔也有高光时刻。虽然清楚自己在对抗性运动上的身体上限，也在权衡这项高风险运动未来还要不要继续——但下周的公司圣诞大战，先全力以赴拼一把再说！',
    },
  ],
  booksAndContent: [
    {
      category: '播客 · 快乐源泉',
      title: '《二的三次方》椿萱并茂系列',
      creator: '二的三次方 · 肆笑 COMEDY',
      cover: '/img/2026/chunxuanbingmao.jpg',
      note: '作为重度播客用户，今年带给我最多欢乐的就是这个系列，非常喜欢这套主播阵容。我有个小习惯——在喜欢的播客下面写评论时会顺手带上时间戳。之后只要有人点赞，我收到通知就会瞬间想起当时的心情，点一下时间戳还能精准跳回那个片段再细品一遍，特别有滋味。',
    },
    {
      category: '播客 · 人生自洽',
      title: '《三个火呛手》OG 系列 · 张博洋那一期',
      creator: '三个火呛手',
      note: '虽然是一档插科打诨、段子密集的喜剧播客，但张博洋从生物学角度对人生意义的解读却让我豁然开朗：人活着归根结底是为了让快乐相关的四种激素分泌——努力、放纵、亲密欢喜、家人幸福，都能在这个框架下自洽。这个观点至今都很影响我，当时还顺手写下过一段感悟：',
      quote:
        '多巴胺管预期与奖励、内啡肽管止痛与解压、催产素管亲密与信任、血清素管情绪与稳定。周末的上午，我听着播客，独自在球场练习投篮。篮球空心入网的瞬间，是预期被满足，多巴胺分泌；身体很疲惫，痛苦被缓解，内啡肽分泌；听着播客，感受周末的轻松平静，是血清素；回到家有人等我，被爱的感受，是催产素。',
    },
    {
      category: '音乐 · 年末单曲循环',
      title: '《恋爱选择》（Love Options）',
      creator: 'BESTie',
      note: '年末意外翻红的一首老歌，用一句俗套但贴切的话说，唱出了“经济上行期的美”。老派的歌词配上经典的 K-pop 曲风，听着就让人心情大好——尤其喜欢松鼠队长那段大炮 RAP，既有力量又很可爱。',
    },
  ],
  products: [
    {
      name: 'Claude Code',
      tag: 'AI · 改变工作方式',
      note: '今年对我影响最大的工具，彻底改变了我的日常工作流。中间也尝试过切换到 Pi，想自己折腾插件和工具链，但折腾出来的体验还是比不上 Claude Code 这种“现成喂到嘴边”的顺滑——真正好用的 Agent harness 工具，背后藏着无数影响体感的小细节。',
    },
    {
      name: '清闲人体工学椅 + 午睡眼罩 & 毯子',
      tag: '办公 · 午休神器',
      note: '今年买得非常值的一套装备。椅子本身支撑很舒服，更重要的是让我中午也能踏踏实实睡个好觉；配套的清闲午睡眼罩和毯子同样在线，实打实地把工作日午休质量拉满了。',
    },
    {
      name: '备婚严选 · 高质量喜糖礼盒',
      tag: '备婚 · 分享喜悦',
      note: '备婚时和老婆一起精挑细选采购的喜糖礼盒，不仅送出去很有质感、体面大方，而且是真的好吃。把这份礼盒递给朋友的时候，能真切感受到我们是在把喜悦分享出去。',
    },
  ],
  places: [
    {
      name: '大理 & 丽江',
      region: '云南 · 公司团建意外之喜',
      photo: '/img/2026/yunnan-snow-mountain.jpg',
      photoCaption: '玉龙雪山下的云南小分队',
      note: '今年最惊喜的一趟旅行！公司团建去大理，我们又组了个小分队顺路去了丽江。一群大男孩一起玩格外放松，久违地找回了当年在新疆旅行时那种舒服的 social 人格。难忘洱海边的骑行、丽江的设计师酒店、玉龙雪山拍照、下山后热腾腾的牛肉锅，还去打卡了大冰的小屋。',
    },
    {
      name: '山西 · 婚礼主场',
      region: '人生重要一站',
      note: '刚从云南回来，紧接着就回山西办婚礼。接待了从天南海北赶来的亲朋好友，整个流程热闹又顺畅，圆满收官！',
    },
    {
      name: '丽水 & 横店',
      region: '浙江 · 十一假期',
      note: '就在上海周边，第一次尝试包车游，整体节奏还挺惬意。不过这一趟也让我越来越觉得国内常规景区渐渐有点大同小异、少了点新鲜刺激，下一趟旅行已经开始期待走出国门了。',
    },
  ],
  foodAndDrinks: [
    {
      name: 'Fikawaka · 菲力牛排能量碗',
      location: '上海 · 公司楼下',
      note: '今年吃得最多的一道日常硬菜。虽然小贵，但每次吃完身体都很舒服、没有负担，平均每周都要打卡好几次，堪称工作日续命标配。',
    },
    {
      name: '玉龙雪山下山后的牛肉锅',
      location: '云南 · 丽江',
      note: '从玉龙雪山拍完照下来，吹完山风坐进店里吃上一锅热气腾腾的牛肉锅——旅行里的食物总是带着当时的氛围加成，格外令人难忘。',
    },
  ],
  highlights: [
    {
      month: 'SIDE PROJECT',
      title: '第一次靠自己的 AI 产品赚到钱',
      metric: '1万+ 浏览 · ¥500+ 收入 · 第 100 粉是妻子',
      text: '受 Zara Zhang 启发在小红书分享 AI 想法与产品，把我和老婆的 AI 婚纱照做成了小项目。不厌其烦地宣传自己的产品，第一次体会到“做出来并且卖出去”的快乐。',
    },
    {
      month: 'MINDSET',
      title: '周末上午的四种激素时刻',
      metric: '多巴胺 · 内啡肽 · 血清素 · 催产素',
      text: '在球场听着播客独自投篮，回家有人等着——普通到不能再普通的周末，却把人生的意义和快乐的底层逻辑彻底想通了。',
    },
    {
      month: 'TRAVEL',
      title: '玉龙雪山下的轻松小分队',
      metric: '云南 · 大理 & 丽江',
      text: '洱海骑行、雪山蓝天、热气腾腾的牛肉锅，和同事们一起玩出了久违的松弛感与舒服的 social 状态。',
    },
    {
      month: 'MILESTONE',
      title: '吾家有喜，顺利礼成',
      metric: '山西 · 婚礼主场',
      text: '从云南回来马不停蹄回山西办婚礼，天南海北的朋友相聚一堂，和妻子圆满走过人生最重要的仪式。',
    },
    {
      month: '2026.12',
      title: '写下这篇总结的舒服周末',
      metric: '篮球 · 喜人奇妙夜 · 重启博客',
      text: '下周就要迎来公司篮球圣诞大战；这个周末打完球、窝着看《喜人奇妙夜》，顺手翻新了七年没动的个人博客，给 2026 画上一个温暖的句号。',
    },
  ],
  closingNote:
    '2027 年，想继续把更多值得记忆的时刻留在脑子里——就像写下这篇总结的这个周末，打打篮球，看看《喜人奇妙夜》，松弛又舒服。',
};
