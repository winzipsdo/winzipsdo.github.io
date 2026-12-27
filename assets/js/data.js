/*
 * 站点内容。改了置顶之后：
 *   1. 改这里的 PROJECTS（顺序即页面顺序）；
 *   2. 下面 I18N 里的 hero.lede 和 meta.description 概括了这几个项目，中英文都要跟着改；
 *   3. index.html 里同样的英文文案（hero.lede、<meta name="description">）
 *      和无脚本时显示的 #projects-fallback 列表也要同步。
 * stars / forks / pushedAt 是兜底值：页面打开时会尝试从 GitHub API 取最新数字，
 * 取不到（离线、限流）就显示这里的值。
 * tags 里写字符串的会原样显示；需要翻译的写成 { en, zh }。
 * size 是版面：'wide' 图文左右并排、占满一行；'half' 上图下文，两个相邻的 half 拼成一行。
 * media 是配图，文件都在 assets/media/。items 里每一项：
 *   frame 是外框（phone / window / inset / handheld / kindle，样式在 style.css 的“配图”一节），
 *   有 video 的会在滚动到时静音循环播放，image 就是它的封面；src 和 alt 都可以写成 { en, zh }。
 */

window.SITE = {
  user: 'winzipsdo',
  name: 'Neal Zheng',
  timeZone: 'Asia/Singapore',
};

window.PROJECTS = [
  {
    repo: 'partyjs',
    kind: { en: 'Web app', zh: '网页应用' },
    language: 'TypeScript',
    stars: 2,
    forks: 0,
    pushedAt: '2026-12-01T19:57:31Z',
    tagline: {
      en: 'A party-games hub that lives in the browser.',
      zh: '装在浏览器里的聚会游戏合集。',
    },
    summary: {
      en: 'Dice, Liar Card, Crocodile Dentist, Othello, Gomoku and more. Open the link, pass one phone around the table, and play. No app, no sign-up. Built with React, TypeScript and Vite.',
      zh: '骰子、骗子牌、鳄鱼拔牙、黑白棋、五子棋……打开链接，一部手机传着玩，不用装应用，也不用注册。基于 React、TypeScript 与 Vite。',
    },
    facts: [{ value: '10', en: 'games', zh: '款游戏' }],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    size: 'wide',
    media: {
      scene: 'party',
      items: [
        {
          frame: 'phone',
          image: 'assets/media/party-crocodile-dentist.webp',
          width: 520,
          height: 1040,
          alt: {
            en: 'Crocodile Dentist: a green crocodile mouth full of teeth to press',
            zh: '鳄鱼拔牙：张着大嘴、等人按牙的绿色鳄鱼',
          },
        },
        {
          frame: 'phone',
          image: 'assets/media/party-home.webp',
          width: 520,
          height: 1040,
          alt: {
            en: 'The PartyJS home screen with ten game cards',
            zh: 'PartyJS 首页，排着十个游戏卡片',
          },
        },
        {
          frame: 'phone',
          image: 'assets/media/party-othello.webp',
          width: 520,
          height: 1040,
          alt: {
            en: 'An Othello board on a phone',
            zh: '手机上的黑白棋棋盘',
          },
        },
      ],
    },
    links: [
      { kind: 'play', href: 'https://winzipsdo.github.io/partyjs/' },
    ],
  },
  {
    repo: 'sweeping-monk',
    alias: '赭',
    kind: { en: 'Chrome extension', zh: 'Chrome 扩展' },
    language: 'JavaScript',
    stars: 8,
    forks: 2,
    pushedAt: '2026-12-04T08:39:34Z',
    tagline: {
      en: 'Sweep the tabs, settle the mind.',
      zh: '扫地，也扫心地。',
    },
    summary: {
      en: 'Arc-style vertical tabs in Chrome’s side panel, split into spaces and kept in two-way sync with the tab strip. Child tabs, fallen leaves on tabs you have not opened in a while, and search across tabs and 30 days of history. Plain JS and CSS; your data stays local.',
      zh: 'Arc 风格的 Chrome 竖向标签栏，放在侧边栏里：标签按空间分组，和 Chrome 自带的标签栏双向同步。支持子标签，久未打开的标签上会积起落叶，按 / 可搜索标签页和近 30 天的历史。原生 JS 与 CSS，数据只留在本机。',
    },
    facts: [
      { value: '0', en: 'dependencies', zh: '依赖' },
      { value: '30', en: 'days of searchable history', zh: '天历史可搜索' },
    ],
    tags: ['Manifest V3', { en: 'Side panel', zh: '侧边栏' }, { en: 'Vertical tabs', zh: '竖向标签' }, { en: 'Plain JS', zh: '原生 JS' }],
    size: 'wide',
    media: {
      scene: 'monk',
      items: [
        {
          frame: 'window',
          image: { en: 'assets/media/monk-spaces-en.webp', zh: 'assets/media/monk-spaces-zh.webp' },
          video: { en: 'assets/media/monk-spaces-en.mp4', zh: 'assets/media/monk-spaces-zh.mp4' },
          width: 1240,
          height: 842,
          alt: {
            en: 'Chrome with a vertical tab sidebar, switching between personal, work and study spaces',
            zh: '带竖向标签侧边栏的 Chrome，在个人、工作、学习几个空间之间切换',
          },
        },
        {
          frame: 'inset',
          image: { en: 'assets/media/monk-leaves-en.webp', zh: 'assets/media/monk-leaves-zh.webp' },
          video: { en: 'assets/media/monk-leaves-en.mp4', zh: 'assets/media/monk-leaves-zh.mp4' },
          width: 720,
          height: 448,
          alt: {
            en: 'A cursor sweeping fallen leaves off a tab that has not been opened for two hours',
            zh: '鼠标把落叶从两小时没打开的标签上扫掉',
          },
        },
      ],
    },
    links: [
      { kind: 'site', href: 'https://winzipsdo.github.io/sweeping-monk/' },
      { kind: 'download', href: 'https://github.com/winzipsdo/sweeping-monk/releases/latest' },
    ],
  },
  {
    repo: 'ghostty-starship-wasteland',
    kind: { en: 'Terminal theme', zh: '终端主题' },
    language: 'GLSL',
    stars: 0,
    forks: 0,
    pushedAt: '2026-12-05T18:07:26Z',
    tagline: {
      en: 'A Pip-Boy phosphor terminal for the wasteland.',
      zh: '给终端换上 Pip-Boy 的磷光屏。',
    },
    summary: {
      en: 'Green phosphor and New Vegas amber palettes for Ghostty, a matching Starship prompt, and a CRT shader with scanlines, curvature, bloom and flicker. Fan-made, inspired by Fallout.',
      zh: '为 Ghostty 准备的绿色磷光与新维加斯琥珀两套配色、配套的 Starship 提示符，以及带扫描线、屏幕弧度、辉光和闪烁的 CRT 着色器。粉丝自制，灵感来自《辐射》。',
    },
    facts: [],
    tags: ['Ghostty', 'Starship', 'GLSL', { en: 'CRT shader', zh: 'CRT 着色器' }],
    size: 'wide',
    media: {
      scene: 'wasteland',
      items: [
        {
          frame: 'window',
          image: 'assets/media/wasteland.webp',
          video: 'assets/media/wasteland.mp4',
          width: 1240,
          height: 586,
          alt: {
            en: 'A terminal glowing in green phosphor, with a radiation-sign prompt',
            zh: '泛着绿色磷光的终端，提示符是一个辐射标志',
          },
        },
      ],
      swatches: [
        ['#071107', '#1f5f25', '#4aff5a', '#b6f7b6', '#ffb000', '#ff5f4a'],
        ['#140c02', '#4d340a', '#ffb000', '#ffdca8', '#d4a574', '#ff6b3d'],
      ],
    },
    links: [],
  },
  {
    repo: 'cardputer-jet',
    alias: 'MOONSKIM',
    kind: { en: 'Firmware · Cardputer-Adv', zh: '固件 · Cardputer-Adv' },
    language: 'C++',
    stars: 0,
    forks: 0,
    pushedAt: '2026-11-23T12:06:43Z',
    tagline: {
      en: 'Tilt to fly a voxel fighter jet over a moonlit sea.',
      zh: '倾斜机身，驾驶体素战机掠过月光下的海面。',
    },
    summary: {
      en: 'Steer with the BMI270 IMU, chase rings for combos in a 45-second Ring Run, or cruise in Free Flight. Procedural islands and clouds, a jet sculpted from 914 voxels at boot, synthesized sound, and not a single image or audio asset file.',
      zh: '用 BMI270 陀螺仪操控，在 45 秒的 Ring Run 里穿环连击，或者在 Free Flight 里随便飞。岛屿和云朵程序生成，战机开机时由 914 个体素现场雕出，音效实时合成，没有一张图片或一段音频素材。',
    },
    facts: [
      { value: '60', en: 'fps on device', zh: 'fps 满帧' },
      { value: '914', en: 'voxels in the jet', zh: '个体素的战机' },
      { value: '×8', en: 'max combo', zh: '最高连击' },
    ],
    tags: ['M5Stack', 'PlatformIO', 'C++17', 'IMU'],
    size: 'half',
    media: {
      scene: 'jet',
      items: [
        {
          frame: 'handheld',
          image: 'assets/media/jet.webp',
          video: 'assets/media/jet.mp4',
          width: 960,
          height: 540,
          alt: {
            en: 'Pixel-art jet flying through a golden ring over a night sea, then banking, at sunset and by day',
            zh: '像素战机在夜海上穿过金色圆环，之后是侧飞、日落和白天的画面',
          },
        },
      ],
    },
    links: [],
  },
  {
    repo: 'cardputer-vinyl',
    kind: { en: 'Firmware · Cardputer-Adv', zh: '固件 · Cardputer-Adv' },
    language: 'C++',
    stars: 0,
    forks: 0,
    pushedAt: '2026-12-06T13:38:02Z',
    tagline: {
      en: 'A sprite-stacked pixel turntable that really plays.',
      zh: '一台真的能放歌的像素黑胶唱片机。',
    },
    summary: {
      en: 'Pick an album from the shelf, watch it drop onto a spinning platter, and play FLAC, MP3 or WAV from microSD. Three visualizers (switch with V), and DJ scratches on J, K and L, or press H and twist the device to scratch by hand.',
      zh: '从唱片架上挑一张专辑，看它落到转盘上，从 microSD 卡播放 FLAC、MP3 或 WAV。三种可视化效果（按 V 切换），按 J、K、L 搓碟，按 H 后扭动机身还能手动搓碟。',
    },
    facts: [
      { value: '3', en: 'visualizers', zh: '种可视化' },
      { value: '4', en: 'scratch moves', zh: '种搓碟手法' },
      { value: '240×135', en: 'pixels', zh: '像素' },
    ],
    tags: ['M5Stack', 'PlatformIO', 'FLAC · MP3 · WAV', { en: 'Sprite stacking', zh: '切片堆叠' }],
    size: 'half',
    media: {
      scene: 'vinyl',
      items: [
        {
          frame: 'handheld',
          image: 'assets/media/vinyl.webp',
          video: 'assets/media/vinyl.mp4',
          width: 960,
          height: 540,
          alt: {
            en: 'Pixel-art album covers sliding past, then a record dropping onto a turntable',
            zh: '像素风的专辑封面依次滑过，一张唱片落到转盘上',
          },
        },
      ],
    },
    links: [
      { kind: 'preview', href: 'https://winzipsdo.github.io/cardputer-vinyl/' },
    ],
  },
  {
    repo: 'kindle-score-reader',
    alias: '琴谱',
    kind: { en: 'E-reader app', zh: '电子书应用' },
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    pushedAt: '2026-12-27T04:04:03Z',
    tagline: {
      en: 'Piano scores that re-flow for an old Kindle.',
      zh: '让旧 Kindle 变成会自己排版的琴谱。',
    },
    summary: {
      en: 'Scores are written as LilyPond source and engraved to vector graphics, then a small offline app lays out the lines and pages for whatever screen it runs on. Tap left or right to turn the page, and read repeats as printed or written out in playing order. Comes with Für Elise and Canon in D, and runs in any browser too.',
      zh: '谱子用 LilyPond 写成源文件，排成矢量图，再由一个离线小程序按屏幕大小现排每一行、每一页。点左右两侧翻页，反复记号可以按原谱看，也可以按演奏顺序展开。自带《致爱丽丝》和《D 大调卡农》，在普通浏览器里也能看。',
    },
    facts: [
      { value: '2', en: 'scores included', zh: '首自带曲目' },
      { value: '1–4', en: 'bars per line, picked to fit', zh: '小节一行，按屏幕挑选' },
    ],
    tags: ['Kindle', 'LilyPond', 'Python', { en: 'E-ink', zh: '墨水屏' }],
    size: 'wide',
    media: {
      scene: 'score',
      items: [
        {
          frame: 'kindle',
          image: 'assets/media/score-kindle.webp',
          width: 1072,
          height: 1448,
          alt: {
            en: 'The first page of Für Elise on a Kindle, four bars to a line',
            zh: 'Kindle 上的《致爱丽丝》第一页，每行四小节',
          },
        },
        {
          frame: 'phone',
          image: 'assets/media/score-phone.webp',
          width: 600,
          height: 1200,
          alt: {
            en: 'The same page on a phone, re-flowed to two bars a line',
            zh: '同一首曲子在手机上，自动改成每行两小节',
          },
        },
      ],
    },
    links: [],
  },
];

/* 界面文案。HTML 里用 data-i18n="key" 引用。 */
window.I18N = {
  en: {
    'meta.title': 'Neal Zheng',
    'meta.description': 'Neal Zheng (winzipsdo): a Chrome tab sidebar, party games for the browser, a wasteland terminal theme, pixel-art firmware for the M5Stack Cardputer, and a piano score reader for old Kindles.',
    'a11y.skip': 'Skip to content',
    'a11y.home': 'Neal Zheng, home',
    'nav.label': 'Sections',
    'nav.projects': 'Projects',
    'nav.idle': 'Idle',
    'nav.github': 'GitHub',
    'toggle.lang': '中',
    'toggle.langLabel': '切换到中文',
    'toggle.toDark': 'Switch to dark theme',
    'toggle.toLight': 'Switch to light theme',
    'hero.place': 'Singapore',
    'hero.lede': 'I make small things for the screens I spend my days with: a calmer tab bar for Chrome, party games for the browser, a wasteland terminal, pixel toys for a pocket computer, and piano scores for an old Kindle.',
    'hero.cta': 'Browse projects',
    'hero.github': 'Open GitHub profile',
    'hero.clock': 'Local time in Singapore',
    'projects.title': 'Pinned projects',
    'projects.lede': 'The repositories pinned on my GitHub profile, in the order they appear there.',
    'media.pause': 'Pause animation',
    'media.play': 'Play animation',
    'desk.label': 'Six projects on six screens',
    'desk.monkImage': 'assets/media/monk-spaces-en.webp',
    'link.source': 'Source',
    'link.context': ' ({repo})',
    'link.play': 'Play in browser',
    'link.site': 'Website',
    'link.download': 'Download',
    'link.preview': 'Preview in browser',
    'meta.stars.one': '1 star',
    'meta.stars.many': '{n} stars',
    'meta.forks.one': '1 fork',
    'meta.forks.many': '{n} forks',
    'meta.updated': 'Updated {t}',
    'meta.alias': 'also known as',
    'idle.title': 'Idle',
    'idle.lede': 'This page began as a place to stare into space. The lyrics stayed.',
    'idle.portrait': 'Pixel portrait of Neal with a small dinosaur on top',
    'idle.next': 'Another lyric',
    'idle.pause': 'Pause',
    'idle.play': 'Resume',
    'footer.colophon': 'Plain HTML, CSS and JavaScript. No build step, no dependencies.',
    'footer.kami': ' Typeset after',
    'footer.end': '.',
    'footer.bom': 'Browser info',
  },
  zh: {
    'meta.title': 'Neal Zheng',
    'meta.description': 'Neal Zheng（winzipsdo）的个人主页：Chrome 竖向标签栏、浏览器聚会游戏、废土风终端主题、M5Stack Cardputer 上的像素固件，以及旧 Kindle 上的钢琴谱阅读器。',
    'a11y.skip': '跳到正文',
    'a11y.home': 'Neal Zheng，回到首页',
    'nav.label': '页面导航',
    'nav.projects': '项目',
    'nav.idle': '发呆',
    'nav.github': 'GitHub',
    'toggle.lang': 'EN',
    'toggle.langLabel': 'EN, switch to English',
    'toggle.toDark': '切换到深色主题',
    'toggle.toLight': '切换到浅色主题',
    'hero.place': '新加坡',
    'hero.lede': '给每天对着的屏幕做点小东西：更安静的 Chrome 标签栏、浏览器里的聚会游戏、废土风的终端、掌上电脑里的像素玩具，还有旧 Kindle 上的钢琴谱。',
    'hero.cta': '看看项目',
    'hero.github': '打开 GitHub 主页',
    'hero.clock': '新加坡当地时间',
    'projects.title': '置顶项目',
    'projects.lede': '我在 GitHub 个人主页上置顶的仓库，按置顶顺序排列。',
    'media.pause': '暂停动画',
    'media.play': '播放动画',
    'desk.label': '六块屏幕上的六个项目',
    'desk.monkImage': 'assets/media/monk-spaces-zh.webp',
    'link.source': '源码',
    'link.context': '（{repo}）',
    'link.play': '在线试玩',
    'link.site': '官网',
    'link.download': '下载',
    'link.preview': '在线预览',
    'meta.stars.one': '{n} 星标',
    'meta.stars.many': '{n} 星标',
    'meta.forks.one': '{n} 复刻',
    'meta.forks.many': '{n} 复刻',
    'meta.updated': '{t}更新',
    'meta.alias': '又名',
    'idle.title': '发呆',
    'idle.lede': '这里最初只是一个用来发呆的页面，歌词留了下来。',
    'idle.portrait': 'Neal 的像素头像，头顶趴着一只小恐龙',
    'idle.next': '换一句',
    'idle.pause': '暂停',
    'idle.play': '继续',
    'footer.colophon': '纯 HTML、CSS 与 JavaScript，无构建、零依赖。',
    'footer.kami': '排版参照',
    'footer.end': '。',
    'footer.bom': '浏览器信息',
  },
};
