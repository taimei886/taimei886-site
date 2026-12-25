// Tai Mei — Artist Archive Data (v0.1)
// All links, exhibition entries, collections, and texts verified from Tai Mei's local archive & Objkt profile.

window.TAIMEI_ARCHIVE = {};
window.TAIMEI_ARCHIVE.PROFILE = {
  name: "TAI MEI",
  nameZh: "台妹",
  legalMark: "Hui-Chun Chung · 鍾惠鈞",
  tagline: "La Tai Mei, La Resistance",
  domain: "https://taimei886.tw",
  location: { en: "Taiwan", zh: "台灣" },
  objktAddress: "tz1LYcURpgZx9pnfUngiu1E6HMVUjvwSvDq7",
  links: {
    objkt: "https://objkt.com/users/tz1LYcURpgZx9pnfUngiu1E6HMVUjvwSvDq7",
    instagram: "https://www.instagram.com/taimei_886/",
    x: "https://x.com/taimei_886",
    substack: "https://substack.com/@taimei886",
    substackEssay1: "https://substack.com/@taimei886/p-163309575",
    substackEssay2: "https://substack.com/@taimei886/p-162853183",
    ntuCuration: "https://objkt.com/curations/objkt/tai-mei's-guide-to-the-glitch-galaxy-b9f8b5f4",
    gdap: "https://gdaptw.org/",
    laTaiMeiToken: "https://objkt.com/tokens/KT1PdzcGyAP4J2K2rb1GWqD2ogcTADqmMwdp/0"
  }
};

window.TAIMEI_ARCHIVE.UI_COPY = {
  en: {
    nav: [
      { id: "opening", code: "00", label: "Opening" },
      { id: "works", code: "01", label: "Works" },
      { id: "exhibitions", code: "02", label: "Exhibitions & Talks" },
      { id: "practice", code: "03", label: "Practice" },
      { id: "archive", code: "04", label: "Archive & Links" }
    ],
    themeLight: "Gallery",
    themeDark: "Darkroom",
    lead: "Taiwanese glitch artist working with photography, code, and custom tools—using error and noise to pull identity out of fixed frames.",
    statusRows: [
      { key: "NOW · 2026–27", val: "/'FU:BAR/ 2k26 — Closer to Resolution (Zagreb · Brussels · Pittsburgh)" },
      { key: "SCREENING · 2026", val: "Huashan 1914 — The Tear Between Images (Taipei Dual-LED)" },
      { key: "INSTRUMENT", val: "Glitch Temple — custom Processing & Rust generative studio" }
    ],
    heroInspect: "Inspect resolution",
    worksHeading: "Selected Works",
    worksHint: "Click any piece to inspect full screen or zoom into its pixel grid.",
    filters: [
      { id: "all", label: "All" },
      { id: "glitch-narrative", label: "Glitch Narrative" },
      { id: "glitch-temple", label: "Glitch Temple" },
      { id: "broken-pixel", label: "Broken Pixel" },
      { id: "typo", label: "Typo" },
      { id: "photo-origin", label: "La Tai Mei (Photo)" }
    ],
    seriesNotes: {
      "glitch-narrative": "Portraits and standardized ID photographs decompressed in Processing—sparked by Memento Mori_Gain&Loss (Absurdharma #3) and developed into The Void Sanctuary series.",
      "glitch-temple": "Taiwanese temple photography routed through code and Glitch Temple—treating temple noise, door gods, and hell halls as a permissionless street gallery.",
      "broken-pixel": "An intimate space with digital disruption: generative code loops, dithered structures, and deadpan experiments.",
      "typo": "Four hands keeping their accidents: calligraphy written with real brush and ink by a 3D printer (Almost Human & Buddy), scanned and glitched in Glitch Temple (built with Sazed) by Tai Mei.",
      "photo-origin": "Origin archive (2022–2024). Before the pixels broke, the camera was already reclaiming 'Tai Mei' on Taiwanese streets."
    },
    exhibitionsHeading: "Exhibitions & Talks",
    docHeading: "Field & Exhibition Plates",
    practiceHeading: "Practice & Notes",
    archiveHeading: "Archive & Links",
    collectionsHeading: "On-Chain Collections (Tezos / Objkt)",
    showAllCollections: "Show all 18 collections",
    showCoreCollections: "Show core collections",
    lightboxNoteToggle: "Series note",
    lightboxLoupe: "Pixel loupe",
    lightboxLoupeOn: "Loupe active",
    lightboxObjkt: "View on Objkt",
    diptychHint: "EN → End Less · 中文 ← 無盡"
  },
  zh: {
    nav: [
      { id: "opening", code: "00", label: "序" },
      { id: "works", code: "01", label: "作品" },
      { id: "exhibitions", code: "02", label: "展覽與演講" },
      { id: "practice", code: "03", label: "創作實踐" },
      { id: "archive", code: "04", label: "檔案與連結" }
    ],
    themeLight: "白牆",
    themeDark: "暗房",
    lead: "台灣故障藝術家，以攝影、程式碼與自製工具創作——藉錯誤與雜訊，把身份從單一框架裡解放出來。",
    statusRows: [
      { key: "進行中 · 2026–27", val: "/'FU:BAR/ 2k26 — Closer to Resolution（札格瑞布 · 布魯塞爾 · 匹茲堡）" },
      { key: "展出 · 2026", val: "華山 1914 —《影像之間的裂隙》雙 LED 同步放映（台北）" },
      { key: "自製樂器", val: "Glitch Temple 故障神廟 — 個人生成與故障影像工作室" }
    ],
    heroInspect: "檢視解析度",
    worksHeading: "精選作品",
    worksHint: "點擊任一作品可全螢幕檢視，或開啟像素放大鏡細看紋理。",
    filters: [
      { id: "all", label: "全部" },
      { id: "glitch-narrative", label: "渾沌敘事" },
      { id: "glitch-temple", label: "故障神廟" },
      { id: "broken-pixel", label: "破碎像素閱讀室" },
      { id: "typo", label: "Typo 寫字而已" },
      { id: "photo-origin", label: "台妹攝影原點" }
    ],
    seriesNotes: {
      "glitch-narrative": "從標準證件照與人物肖像出發，透過 Processing 解壓縮影像；起源於《Memento Mori_Gain&Loss》（Absurdharma #3），延伸發展出《空隙庇護所》系列。",
      "glitch-temple": "將台灣廟宇、門神與麻豆代天府十八地獄場景輸入程式與故障神廟工具，延續台灣廟口無需許可的街頭美術館精神。",
      "broken-pixel": "與數位干擾共處的私密閱讀空間：生成式程式碼、像素抖動與帶點荒謬冷幽默的動態實驗。",
      "typo": "四雙手各自保留意外：3D 列印機握著真毛筆與墨水寫字（Almost Human 與 Buddy），掃描後由台妹送進與 Sazed 共同打造的 Glitch Temple 故障轉化。",
      "photo-origin": "攝影原點檔案（2022–2024）。在像素開始崩裂之前，鏡頭早已在台灣街頭重新奪回「台妹」的名字。"
    },
    exhibitionsHeading: "展覽與演講",
    docHeading: "展覽現場與出版紀錄",
    practiceHeading: "創作實踐與筆記",
    archiveHeading: "檔案與連結",
    collectionsHeading: "鏈上系列索引（Tezos / Objkt）",
    showAllCollections: "展開全部 18 個系列",
    showCoreCollections: "收合至核心系列",
    lightboxNoteToggle: "系列筆記",
    lightboxLoupe: "像素放大鏡",
    lightboxLoupeOn: "放大鏡開啟中",
    lightboxObjkt: "前往 Objkt",
    diptychHint: "英文左讀 End Less · 中文右讀 無盡"
  }
};

window.TAIMEI_ARCHIVE.WORKS = [
  {
    id: "paradox",
    series: "glitch-narrative",
    seriesLabel: { en: "Glitch Narrative", zh: "渾沌敘事" },
    title: { en: "Paradox", zh: "Paradox" },
    year: "2025",
    type: "image",
    src: "media/paradox.webp",
    aspect: "square",
    ratio: 1.0,
    featured: true,
    medium: { en: "ID photograph & generative art in Processing · 6000 × 6000 px", zh: "證件照與 Processing 生成程式 · 6000 × 6000 px" },
    exhibited: { en: "Exhibited in /'FU:BAR/ 2k26 — Closer to Resolution", zh: "展出於 /'FU:BAR/ 2k26 — Closer to Resolution" },
    note: {
      en: "Twelve transformations of the artist's own ID photograph, stepping from dense black-and-white marks down to coarse blocks. Losing legible detail exposes how identity was compressed in the first place.",
      zh: "以藝術家本人的證件照為起點，透過十二格遞減解析度，從細密黑白紋理一步步退成粗大像素。細節消失的同時，反倒顯露出身份最初如何被系統壓縮。"
    },
    objktUrl: "https://objkt.com/tokens/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx/23"
  },
  {
    id: "absurdharma-two-way-paradox",
    series: "glitch-narrative",
    seriesLabel: { en: "Absurdharma", zh: "Absurdharma" },
    title: { en: "The Two Way Paradox_Fame&Disgrace", zh: "The Two Way Paradox_Fame&Disgrace" },
    year: "2025",
    type: "image",
    src: "media/absurdharma-2.webp",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "Stable Diffusion, Flux & Processing · 6000 × 4000 px, 1/1 (#2)", zh: "Stable Diffusion、Flux 與 Processing · 6000 × 4000 px，1/1（#2）" },
    exhibited: { en: "Exhibited in Art on Tezos Berlin — TzAR: Pixels on Tezos (Nov 2025)", zh: "展出於 Art on Tezos 柏林展 — TzAR: Pixels on Tezos（2025 年 11 月）" },
    note: {
      en: "A paradox labyrinth: the core illusion is that any of it is progress—that gaining height is a victory, or losing it is a defeat. In life, every ascent may be the start of a fall, and every fall is a potential trigger for a new climb.",
      zh: "一座悖論迷宮：核心幻覺在於把高低當成前進——爬高未必是勝利，墜落也未必是失敗。每一次攀升都可能是墜落的起點，每一次跌落也可能是下一次攀爬的契機。"
    },
    objktUrl: "https://objkt.com/tokens/KT1M24aWkeJP6diyWoW4DoPFEKAC1ofvqmb2/2"
  },
  {
    id: "solid-a-moment-ago",
    series: "glitch-narrative",
    seriesLabel: { en: "Glitch Narrative", zh: "渾沌敘事" },
    title: { en: "I Was Solid a Moment Ago", zh: "I Was Solid a Moment Ago" },
    year: "2026",
    type: "video",
    src: "media/loop-solid-a-moment-ago.mp4",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "Generative art in Processing, from a digital photograph · 1800 × 1200, ed. 6 (#40)", zh: "數位攝影與 Processing 生成動態 · 1800 × 1200，版數 6（#40）" },
    note: {
      en: "A figure breaking into vertical teal pixel tides, 61 frames at 25fps.",
      zh: "人物在 25fps、61 格動態中逐步消散成垂直青色像素浪潮。"
    },
    objktUrl: "https://objkt.com/tokens/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx/40"
  },
  {
    id: "bolt-from-the-blue",
    series: "glitch-narrative",
    seriesLabel: { en: "Glitch Narrative", zh: "渾沌敘事" },
    title: { en: "A Bolt From the Blue", zh: "晴天霹靂" },
    year: "2026",
    type: "image",
    src: "media/bolt-from-the-blue.webp",
    aspect: "portrait",
    ratio: 0.6669,
    featured: true,
    medium: { en: "Portrait photograph & Processing (#48)", zh: "人像攝影與 Processing（#48）" },
    note: {
      en: "Brick, skin, and teal pixel-sorting held right before the frame dissolves into rain.",
      zh: "紅磚、身體與青綠像素排序停駐在畫面即將潰散成雨絲的那一秒。"
    },
    objktUrl: "https://objkt.com/tokens/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx/48"
  },
  {
    id: "do-not-interrupt-deity",
    series: "glitch-temple",
    seriesLabel: { en: "Glitch Temple", zh: "故障神廟" },
    title: { en: "Do Not Interrupt the Deity", zh: "請勿打擾神明" },
    year: "2026",
    type: "image",
    src: "media/do-not-interrupt-deity.webp",
    aspect: "landscape",
    ratio: 1.4995,
    featured: true,
    medium: { en: "Temple photograph & Glitch Temple · Minted on Objkt (#28)", zh: "台灣廟宇攝影與 Glitch Temple · Objkt #28" },
    note: {
      en: "Gilded temple sculpture broken into dithered color blocks inside Glitch Temple.",
      zh: "台灣廟宇神像在 Glitch Temple 裡拆解成抖動色塊，金漆與雕飾仍在雜訊裡發光。"
    },
    objktUrl: "https://objkt.com/tokens/KT1G4mz8Jv7PGqQiZM38g6AaRVziZ6ydM8FJ/28"
  },
  {
    id: "not-screaming-just-rendering",
    series: "glitch-narrative",
    seriesLabel: { en: "Glitch Narrative", zh: "渾沌敘事" },
    title: { en: "Not screaming, just rendering", zh: "沒有尖叫，只是在渲染" },
    year: "2025",
    type: "video",
    src: "media/loop-not-screaming.mp4",
    aspect: "portrait",
    ratio: 0.786,
    featured: true,
    medium: { en: "Motion · ID photo & Processing · 787 × 1000 px, 25 fps (#32)", zh: "動態 · 證件照與 Processing · 787 × 1000 px，25 fps（#32）" },
    note: {
      en: "The Void Sanctuary portrait pushed into continuous RGB scanline drift.",
      zh: "《空隙庇護所》肖像進入持續偏移的 RGB 掃描線動態循環。"
    },
    objktUrl: "https://objkt.com/tokens/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx/32"
  },
  {
    id: "small-talk",
    series: "broken-pixel",
    seriesLabel: { en: "Broken Pixel Reading Room", zh: "破碎像素閱讀室" },
    title: { en: "Small Talk", zh: "Small Talk" },
    year: "2026",
    type: "video",
    src: "media/loop-small-talk.mp4",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "Motion · Processing 4 & Glitch Temple · 1200 × 800, ed. 6 (#148)", zh: "動態 · Processing 4 與 Glitch Temple · 1200 × 800，版數 6（#148）" },
    note: {
      en: "Two quiet figures in pitch black, geometric symbols flickering in their hair while pixel static boils across the table between them.",
      zh: "漆黑裡靜坐對話的兩位女子，幾何符號在髮間閃爍，桌面上翻湧著細碎的像素雜訊。"
    },
    objktUrl: "https://objkt.com/tokens/KT1EcCZ6sD2fHp2sHDC6VMenc8ybeXNZWedU/148"
  },
  {
    id: "1936-2026",
    series: "glitch-narrative",
    seriesLabel: { en: "Algorithm Victims Ruin Art History", zh: "Algorithm Victims Ruin Art History" },
    title: { en: "1936-2026", zh: "1936-2026" },
    year: "2026",
    type: "video",
    src: "media/loop-1936-2026.mp4",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "After Chen Chin's Applying Makeup (1936) · Processing & AI · 1800 × 1200, ed. 13 (#27)", zh: "致敬陳進《化粧》（1936）· Processing 與 AI · 1800 × 1200，版數 13（#27）" },
    note: {
      en: "Ninety years after Chen Chin's 1936 painting Applying Makeup (化粧), reinterpreted through Processing halftone and pixel sorting: women are no longer being sorted—this time, women hold the power to sort and decide.",
      zh: "九十年後以 Processing 半色調與像素排序重釋陳進 1936 年名作《化粧》：女性不再是被系統篩選的對象，這一次，由台灣女性掌握排序與決定的主導權。"
    },
    objktUrl: "https://objkt.com/tokens/KT1QwwPAJEhXryd1JRA3mP1Tf34jyxnCfaAp/27"
  },
  {
    id: "silk-gorge",
    series: "glitch-temple",
    seriesLabel: { en: "PERMANENT", zh: "PERMANENT" },
    title: { en: "Silk Gorge", zh: "Silk Gorge" },
    year: "2026",
    type: "video",
    src: "media/loop-silk-gorge.mp4",
    aspect: "portrait",
    ratio: 0.6667,
    featured: true,
    medium: { en: "Motion · Processing 4 & Glitch Temple · 1200 × 1800, 1/1 (#286)", zh: "動態 · Processing 4 與 Glitch Temple · 1200 × 1800，1/1（#286）" },
    note: {
      en: "144-frame generative glitch animation built in Processing 4 via Glitch Temple.",
      zh: "透過 Glitch Temple 與 Processing 4 生成的 144 幀動態故障作品。"
    },
    objktUrl: "https://objkt.com/tokens/KT1FYCpBuouzkRScrs265RsNDJS4PehNm7Bz/286"
  },
  {
    id: "every-window",
    series: "broken-pixel",
    seriesLabel: { en: "ZERO DAY", zh: "ZERO DAY" },
    title: { en: "Every Window I Opened to Get Here", zh: "Every Window I Opened to Get Here" },
    year: "2026",
    type: "image",
    src: "media/every-window.webp",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "ZERO DAY · 6000 × 4000 px, ed. 21 (#13)", zh: "ZERO DAY · 6000 × 4000 px，版數 21（#13）" },
    note: {
      en: "My desktop is the real world leaking through.",
      zh: "我的桌面，是現實世界滲透進來的地方。"
    },
    objktUrl: "https://objkt.com/tokens/KT1KUhsNNnZSWUuNJiUC8q7VSwkKsDrEpXhu/13"
  },
  {
    id: "salt-on-the-tongue",
    series: "broken-pixel",
    seriesLabel: { en: "Error Terrain", zh: "Error Terrain" },
    title: { en: "Salt on the tongue", zh: "Salt on the tongue" },
    year: "2026",
    type: "image",
    src: "media/salt-on-the-tongue.webp",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "Sicao Green Tunnel (Tainan) & Processing · 6000 × 4000 px, ed. 15 (#34)", zh: "台南四草綠色隧道攝影與 Processing · 6000 × 4000 px，版數 15（#34）" },
    note: {
      en: "In the original frame, time is frozen in the slow patient crawl of a mangrove forest. I accelerated the cycle of growth and collapse through code—a centuries time lapse of Sicao Green Tunnel in Tainan.",
      zh: "以台南四草綠色隧道紅樹林為原片，透過程式碼加速生長與崩塌的循環——一段跨越數百年的紅樹林縮時。"
    },
    objktUrl: "https://objkt.com/tokens/KT1GgC9Nis15vwZ37H9jLDMMSQKJvhy94LFi/34"
  },
  {
    id: "keep-monkey-out",
    series: "glitch-temple",
    seriesLabel: { en: "Glitch Temple", zh: "故障神廟" },
    title: { en: "Keep monkey out of heaven", zh: "Keep monkey out of heaven" },
    year: "2026",
    type: "video",
    src: "media/loop-keep-monkey-out.mp4",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "Madou Daitian Temple heaven scenes & Glitch Temple · 1800 × 1200, ed. 7 (#33)", zh: "麻豆代天府天堂景與 Glitch Temple · 1800 × 1200，版數 7（#33）" },
    note: {
      en: "South Heavenly Gate (Nantianmen) photographed in Madou Daitian Temple's heaven scenes and transformed through Glitch Temple.",
      zh: "攝於麻豆代天府天堂景的南天門，經由 Glitch Temple 轉化：孫悟空大鬧天宮的界線，後來成了取經路上來去自如的旋轉門。"
    },
    objktUrl: "https://objkt.com/tokens/KT1G4mz8Jv7PGqQiZM38g6AaRVziZ6ydM8FJ/33"
  },
  {
    id: "afterlife-continued",
    series: "glitch-temple",
    seriesLabel: { en: "Glitch Temple", zh: "故障神廟" },
    title: { en: "The Afterlife Continued", zh: "The Afterlife Continued" },
    year: "2026",
    type: "image",
    src: "media/afterlife-continued.webp",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "Madou Daitian Temple hell scenes & Glitch Temple · 6000 × 4000 px, 1/1 (#27)", zh: "麻豆代天府十八地獄攝影與 Glitch Temple · 6000 × 4000 px，1/1（#27）" },
    note: {
      en: "Bodies fragment, authority flickers, and the afterlife continues despite its technical difficulties.",
      zh: "攝於麻豆代天府十八地獄景並經由 Glitch Temple 轉化：身體碎裂、權威閃爍，陰間仍在技術故障之中繼續運轉。"
    },
    objktUrl: "https://objkt.com/tokens/KT1G4mz8Jv7PGqQiZM38g6AaRVziZ6ydM8FJ/27"
  },
  {
    id: "the-void-sanctuary",
    series: "glitch-narrative",
    seriesLabel: { en: "Glitch Narrative", zh: "渾沌敘事" },
    title: { en: "The Void Sanctuary", zh: "空隙庇護所" },
    year: "2025",
    type: "image",
    src: "media/vs-21-void-sanctuary.webp",
    aspect: "square",
    ratio: 1.0,
    featured: true,
    medium: { en: "ID photograph & Processing · 6000 × 6000 px · 1/1 (#21)", zh: "證件照與 Processing · 6000 × 6000 px · 1/1（#21）" },
    exhibited: { en: "Exhibited at Huashan 1914 Creative Park — The Tear Between Images (2026)", zh: "展出於華山 1914 文化創意產業園區《影像之間的裂隙》（2026）" },
    note: {
      en: "Opening work of the six-piece Void Sanctuary mini-series, sparked by Memento Mori_Gain&Loss (Absurdharma #3).",
      zh: "六件組《空隙庇護所》迷你系列首件作品，起源於《Memento Mori_Gain&Loss》（Absurdharma #3）。"
    },
    objktUrl: "https://objkt.com/tokens/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx/21"
  },
  {
    id: "two-factor-auth",
    series: "glitch-temple",
    seriesLabel: { en: "Glitch Temple", zh: "故障神廟" },
    title: { en: "Two-Factor Authentication", zh: "雙重驗證" },
    year: "2026",
    type: "video",
    src: "media/loop-two-factor-auth.mp4",
    aspect: "landscape",
    ratio: 1.3333,
    featured: true,
    medium: { en: "Motion · Taiwanese Door Gods & Glitch Temple", zh: "動態 · 台灣門神與 Glitch Temple" },
    note: {
      en: "Taiwanese Door Gods (門神), still screening visitors at the temple gate in RGB static.",
      zh: "台灣門神，還在廟口用 RGB 雜訊做雙重驗證。"
    },
    objktUrl: "https://objkt.com/collections/KT1G4mz8Jv7PGqQiZM38g6AaRVziZ6ydM8FJ"
  },
  {
    id: "end-less",
    series: "typo",
    seriesLabel: { en: "Typo", zh: "Typo 寫字而已" },
    title: { en: "End | Less", zh: "盡 | 無（無盡）" },
    year: "2026",
    type: "diptych",
    src: "media/typo-end.webp",
    srcPair: "media/typo-less.webp",
    aspect: "diptych",
    ratio: 1.36,
    featured: true,
    medium: { en: "Diptych · 3D-printer brush & ink (Almost Human, Buddy), glitched in Glitch Temple (Tai Mei & Sazed) · 4000 × 6000 px each", zh: "雙聯作 · 3D 列印機毛筆墨水（Almost Human、Buddy），台妹與 Sazed 打造之 Glitch Temple 故障轉化 · 各 4000 × 6000 px" },
    note: {
      en: "Half of Endless. Read left to right in English: End, Less. Read right to left like traditional Chinese columns: 無盡 (Less, End). The directional reversal is itself a typo.",
      zh: "「無盡」的兩半。英文由左至右讀作 End Less；傳統中文由右至左讀作「無盡」。方向互換本身，就是一場錯字。"
    },
    objktUrl: "https://objkt.com/collections/KT1M5qoW3RVRWGe1HyCd3EDdJGqJjDnv7wJz"
  },
  {
    id: "serenity",
    series: "glitch-temple",
    seriesLabel: { en: "Glitch Temple", zh: "故障神廟" },
    title: { en: "Serenity", zh: "Serenity" },
    year: "2024",
    type: "image",
    src: "media/serenity.webp",
    aspect: "landscape",
    ratio: 1.5,
    featured: true,
    medium: { en: "Temple photograph & Processing · 6000 × 4000 px, 1/1 (#1)", zh: "台灣廟宇攝影與 Processing · 6000 × 4000 px，1/1（#1）" },
    note: {
      en: "The first work in Glitch Temple (2024): traditional Taiwanese temple beam architecture stretched into horizontal strata of turquoise, gold, and vermilion.",
      zh: "《故障神廟》系列第一件作品（2024）：傳統台灣廟宇樑柱與彩繪在演算法裡延展成青綠、金黃與朱紅的橫向層理。"
    },
    objktUrl: "https://objkt.com/tokens/KT1G4mz8Jv7PGqQiZM38g6AaRVziZ6ydM8FJ/1"
  },
  {
    id: "picnic-dress-concrete",
    series: "glitch-narrative",
    seriesLabel: { en: "Glitch Narrative", zh: "渾沌敘事" },
    title: {
      en: "There is a specific kind of violence in wearing a picnic dress to a concrete knife fight",
      zh: "There is a specific kind of violence in wearing a picnic dress to a concrete knife fight"
    },
    year: "2025",
    type: "video",
    src: "media/loop-urban-whirl-glitch.mp4",
    aspect: "landscape",
    ratio: 1.7778,
    featured: true,
    medium: { en: "Photograph & Processing pixel-sorting · 1280 × 720 (#33)", zh: "攝影與 Processing 像素排序動態 · 1280 × 720（#33）" },
    note: {
      en: "Skatebowl photography fed through GenerateMe's ultimateSort—pink picnic dress cutting straight across concrete and eagle wings.",
      zh: "以滑板碗池攝影進入 Processing 像素排序動態——粉紅格紋洋裝在水泥與老鷹壁畫間疾馳切過。"
    },
    objktUrl: "https://objkt.com/tokens/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx/33"
  },
  {
    id: "photo-urban-whirl",
    series: "photo-origin",
    seriesLabel: { en: "La Tai Mei, La Resistance", zh: "La Tai Mei, La Resistance" },
    title: { en: "Urban Whirl", zh: "Urban Whirl" },
    year: "2024",
    type: "image",
    src: "media/photo-urban-whirl.webp",
    aspect: "landscape",
    ratio: 1.4995,
    featured: false,
    medium: { en: "Digital photography · Exhibited at Huashan 1914 (Fragments · Essence · Emerge)", zh: "數位攝影 · 華山 1914《碎念成形》展出" },
    note: {
      en: "Exhibited in Fragments · Essence · Emerge on the Huashan 1914 Elevator LED Wall (Dec 2024 – Jan 2025).",
      zh: "展出於華山 1914 電梯 LED 牆《碎念成形》（2024 年 12 月 – 2025 年 1 月）。"
    },
    objktUrl: "https://objkt.com/collections/KT1PdzcGyAP4J2K2rb1GWqD2ogcTADqmMwdp"
  },
  {
    id: "impermanence",
    series: "glitch-narrative",
    seriesLabel: { en: "The Void Sanctuary", zh: "空隙庇護所" },
    title: { en: "Impermanence", zh: "無常" },
    year: "2025",
    type: "image",
    src: "media/impermanence.webp",
    aspect: "square",
    ratio: 1.0,
    featured: false,
    medium: { en: "ID photo, Processing, Illustrator, Photoshop · 4000 × 4000 px · 1/1 (#37)", zh: "證件照、Processing、Illustrator、Photoshop · 4000 × 4000 px · 1/1（#37）" },
    note: {
      en: "A different temperature of disappearing. Everything is already becoming pixel-ash. Process study for The Void Sanctuary.",
      zh: "另一種溫度的消失。一切都已經正在化為像素灰燼。《空隙庇護所》系列延伸研究。"
    },
    objktUrl: "https://objkt.com/tokens/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx/37"
  },
  {
    id: "face-data-deleting",
    series: "glitch-narrative",
    seriesLabel: { en: "The Void Sanctuary", zh: "空隙庇護所" },
    title: { en: "My face is just data that hasn't finished deleting yet", zh: "我的臉只是還沒刪完的資料" },
    year: "2025",
    type: "image",
    src: "media/face-data-deleting.webp",
    aspect: "portrait",
    ratio: 0.6667,
    featured: false,
    medium: { en: "Digital photograph, Processing, Illustrator · 4000 × 6000 px · 1/1 (#31)", zh: "數位攝影、Processing、Illustrator · 4000 × 6000 px · 1/1（#31）" },
    note: {
      en: "A memento mori for the information age. Part of The Void Sanctuary archive.",
      zh: "資訊時代的死亡提醒（Memento Mori），收錄於《空隙庇護所》系列。"
    },
    objktUrl: "https://objkt.com/tokens/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx/31"
  },
  {
    id: "void-sanctuary-1bit-study",
    series: "glitch-narrative",
    seriesLabel: { en: "The Void Sanctuary", zh: "空隙庇護所" },
    title: { en: "The Void Sanctuary — 1-Bit Portrait Study", zh: "空隙庇護所 — 單色肖像研究" },
    year: "2025",
    type: "image",
    src: "media/void-sanctuary-portrait.webp",
    aspect: "square",
    ratio: 1.0,
    featured: false,
    medium: { en: "ID photograph & 1-bit dithering in Processing · Process study", zh: "證件照與 Processing 單色抖動 · 研究稿" },
    note: {
      en: "The standardized state ID photo decompressed into an open 1-bit pixel field.",
      zh: "將標準證件照解壓縮為開放的單色像素場域。"
    },
    objktUrl: "https://objkt.com/collections/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx"
  },
  {
    id: "void-sanctuary-red-matrix",
    series: "glitch-narrative",
    seriesLabel: { en: "The Void Sanctuary", zh: "空隙庇護所" },
    title: { en: "Void Sanctuary — Red Overprint", zh: "空隙庇護所 — 朱紅疊印" },
    year: "2025",
    type: "image",
    src: "media/void-sanctuary-red-matrix.webp",
    aspect: "portrait",
    ratio: 0.6665,
    featured: false,
    medium: { en: "ID photograph, Processing, Illustrator · Void Sanctuary study", zh: "證件照、Processing、Illustrator ·《空隙庇護所》研究稿" },
    note: {
      en: "Double-overlaid cobalt and vermilion matrix from The Void Sanctuary archive, colliding portrait frames, barcodes, and pixel skulls.",
      zh: "《空隙庇護所》檔案中的鈷藍與朱紅雙層疊印矩陣，讓肖像、條碼與像素骷髏正面交錯。"
    },
    objktUrl: "https://objkt.com/collections/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx"
  },
  {
    id: "void-sanctuary-id-source",
    series: "glitch-narrative",
    seriesLabel: { en: "The Void Sanctuary", zh: "空隙庇護所" },
    title: { en: "Standardized ID Photo (Source)", zh: "標準證件照（原始母片）" },
    year: "2025",
    type: "image",
    src: "media/void-sanctuary-id-source.webp",
    aspect: "portrait",
    ratio: 0.787,
    featured: false,
    medium: { en: "Standardized Taiwanese ID photograph · Source image for The Void Sanctuary & Paradox", zh: "標準台灣證件照 ·《空隙庇護所》與《Paradox》原始母片" },
    note: {
      en: "The un-glitched starting frame—the compressed state format that Paradox and The Void Sanctuary decompress.",
      zh: "尚未故障化的起點畫面——《Paradox》與《空隙庇護所》試圖解壓縮的標準證件格式。"
    }
  },
  {
    id: "nantianmen-left-chat",
    series: "glitch-temple",
    seriesLabel: { en: "Glitch Temple", zh: "故障神廟" },
    title: { en: "Nantianmen Left the Chat", zh: "南天門已離開聊天室" },
    year: "2026",
    type: "image",
    src: "media/nantianmen-left-chat.webp",
    aspect: "landscape",
    ratio: 1.4995,
    featured: false,
    medium: { en: "Temple photograph & Glitch Temple · 1/1 (#32)", zh: "廟宇攝影與 Glitch Temple · 1/1（#32）" },
    note: {
      en: "Vermilion temple archway and guardian statue breaking into neon static.",
      zh: "朱紅南天門牌樓與守門神將散入霓虹雜訊。"
    },
    objktUrl: "https://objkt.com/tokens/KT1G4mz8Jv7PGqQiZM38g6AaRVziZ6ydM8FJ/32"
  },
  {
    id: "just-writing",
    series: "typo",
    seriesLabel: { en: "Typo", zh: "Typo 寫字而已" },
    title: { en: "Just Writing", zh: "寫字而已" },
    year: "2026",
    type: "image",
    src: "media/typo-just-writing.webp",
    aspect: "portrait",
    ratio: 0.7269,
    featured: false,
    medium: { en: "3D-printer brush & ink, glitched in Glitch Temple · 4360 × 6000 px", zh: "3D 列印機毛筆墨水與 Glitch Temple · 4360 × 6000 px" },
    note: {
      en: "The calligraphy says 'just writing characters', with a quiet side column marked VPN. The paper stays calm while pixels creep in along the margins.",
      zh: "「寫字而已」，旁款靜靜寫著 VPN。紙面保持安靜，像素沿著邊緣悄然逼近。"
    },
    objktUrl: "https://objkt.com/collections/KT1M5qoW3RVRWGe1HyCd3EDdJGqJjDnv7wJz"
  },
  {
    id: "void-sanctuary-matrix",
    series: "glitch-narrative",
    seriesLabel: { en: "The Void Sanctuary", zh: "空隙庇護所" },
    title: { en: "Void Sanctuary Study", zh: "空隙庇護所研究" },
    year: "2025",
    type: "image",
    src: "media/void-sanctuary-matrix.webp",
    aspect: "square",
    ratio: 1.0,
    featured: false,
    medium: { en: "ID photographs, skulls & Processing", zh: "證件照、骷髏與 Processing" },
    note: {
      en: "Blue portraits, red strip sequences, and skull iterations scattered across a single pixel lattice.",
      zh: "藍調肖像、紅格序列與骷髏切片散落於同一張像素格網。"
    },
    objktUrl: "https://objkt.com/collections/KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx"
  },
  {
    id: "broken-pixel-scanline",
    series: "broken-pixel",
    seriesLabel: { en: "Broken Pixel Reading Room", zh: "破碎像素閱讀室" },
    title: { en: "Framed Interference", zh: "框內干擾" },
    year: "2025",
    type: "image",
    src: "media/broken-pixel-scanline.webp",
    aspect: "square",
    ratio: 1.0,
    featured: false,
    medium: { en: "Generative glitch in Processing", zh: "Processing 生成故障藝術" },
    note: {
      en: "Stark black-and-white scanlines interrupted by an offset RGB interior frame.",
      zh: "銳利黑白掃描線之中切出一道錯位的 RGB 內框。"
    },
    objktUrl: "https://objkt.com/collections/KT1EcCZ6sD2fHp2sHDC6VMenc8ybeXNZWedU"
  },
  {
    id: "photo-refuse-to-behave",
    series: "photo-origin",
    seriesLabel: { en: "La Tai Mei, La Resistance", zh: "La Tai Mei, La Resistance" },
    title: { en: "Refuse to Behave", zh: "Refuse to Behave" },
    year: "2024",
    type: "image",
    src: "media/photo-refuse-to-behave.webp",
    aspect: "portrait",
    ratio: 0.6669,
    featured: false,
    medium: { en: "Digital photography · Exhibited at Huashan 1914 (Fragments · Essence · Emerge)", zh: "數位攝影 · 華山 1914《碎念成形》展出" },
    note: {
      en: "From the La Tai Mei, La Resistance photography archive, exhibited at Huashan 1914.",
      zh: "來自《La Tai Mei, La Resistance》攝影檔案，展出於華山 1914。"
    },
    objktUrl: "https://objkt.com/collections/KT1PdzcGyAP4J2K2rb1GWqD2ogcTADqmMwdp"
  },
  {
    id: "photo-sisyphus",
    series: "photo-origin",
    seriesLabel: { en: "La Tai Mei, La Resistance", zh: "La Tai Mei, La Resistance" },
    title: { en: "Sisyphus", zh: "Sisyphus" },
    year: "2022",
    type: "image",
    src: "media/photo-sisyphus.webp",
    aspect: "portrait",
    ratio: 0.6669,
    featured: false,
    medium: { en: "Digital photography · Exhibited at Huashan 1914 (Fragments · Essence · Emerge)", zh: "數位攝影 · 華山 1914《碎念成形》展出" },
    note: {
      en: "From the La Tai Mei, La Resistance photography archive, exhibited at Huashan 1914.",
      zh: "來自《La Tai Mei, La Resistance》攝影檔案，展出於華山 1914。"
    },
    objktUrl: "https://objkt.com/collections/KT1PdzcGyAP4J2K2rb1GWqD2ogcTADqmMwdp"
  }
];

window.TAIMEI_ARCHIVE.EXHIBITIONS = [
  {
    year: "2026–27",
    kind: { en: "Exhibition · Invited", zh: "受邀展覽" },
    title: { en: "/ 'FU:BAR / 2k26 — Closer to Resolution", zh: "/ 'FU:BAR / 2k26 — Closer to Resolution" },
    detail: {
      en: "Curated by Bee Nix & Kaspar Ravel (Format C). Folded miniature A5 gallery exhibition featuring Paradox (2025) alongside Rosa Menkman, Antonio Roberts (hellocatfood), Somnath Bhatt, Karen Robnú, Zoë Wolfe, and Bad Dad.",
      zh: "由 Bee Nix 與 Kaspar Ravel 策展（Format C）。折頁式微型立體展場，展出《Paradox》（2025），同場藝術家包含 Rosa Menkman、hellocatfood、Somnath Bhatt 等。"
    },
    place: { en: "Zagreb · Brussels · Pittsburgh", zh: "札格瑞布 · 布魯塞爾 · 匹茲堡" }
  },
  {
    year: "2026",
    kind: { en: "Public Installation", zh: "戶外雙螢幕展演" },
    title: { en: "The Tear Between Images — Huashan 1914 Creative Park", zh: "《影像之間的裂隙》— 華山 1914 文化創意產業園區" },
    detail: {
      en: "Synchronized dual-LED outdoor exhibition presented with GDAP alongside Anna Malina, Aempatia, Marta Timmer, jonCates, and ex_mortal.",
      zh: "與 GDAP 合作呈現之戶外雙面 LED 同步放映，參展藝術家包含 Anna Malina、Aempatia、Marta Timmer、jonCates 與 ex_mortal。"
    },
    links: [
      { label: { en: "Essay: The Tear ↗", zh: "文章：The Tear ↗" }, url: "https://x.com/taimei_886/status/2089517349590413539" },
      { label: { en: "Essay: The Interval ↗", zh: "文章：The Interval ↗" }, url: "https://x.com/taimei_886/status/2089535187118084304" }
    ],
    place: { en: "Taipei, Taiwan", zh: "台北，台灣" }
  },
  {
    year: "2025",
    kind: { en: "Group Exhibition", zh: "國際聯展" },
    title: { en: "Art on Tezos Berlin — TzAR: Pixels on Tezos", zh: "Art on Tezos 柏林展 — TzAR: Pixels on Tezos" },
    detail: {
      en: "Community curation by Kyle Flemmer & Tezos Art Review (Nov 6–9, 2025, Berlin), featuring The Two Way Paradox_Fame&Disgrace as part of the Art on Tezos Berlin exhibition.",
      zh: "由 Kyle Flemmer 與 Tezos Art Review 策展之社群單元（2025/11/06–11/09，德國柏林），展出《The Two Way Paradox_Fame&Disgrace》，名列 Art on Tezos Berlin 參展藝術家陣容。"
    },
    links: [
      { label: { en: "Exhibition Post ↗", zh: "展覽貼文 ↗" }, url: "https://www.instagram.com/p/DQ8KIG1D3vo/" }
    ],
    place: { en: "Berlin, Germany", zh: "柏林，德國" }
  },
  {
    year: "2025",
    kind: { en: "Guest Lecture", zh: "大學客座演講" },
    title: { en: "Tai Mei's Guide to the Glitch Galaxy (The Broken Image: Glitch)", zh: "《台妹的雜訊宇宙指南》— 崩壞的圖像：故障藝術" },
    detail: {
      en: "90-minute guest lecture & live mobile glitch workshop for Sociology of the Image (影像社會學), National Taiwan University (NTU).",
      zh: "國立臺灣大學《影像社會學》課程客座演講與現場手機故障工作坊，探討「台妹」污名翻轉、蘇富比事件與《虛空聖殿》創作實踐。"
    },
    place: { en: "National Taiwan University, Taipei", zh: "國立臺灣大學，台北" }
  },
  {
    year: "2025",
    kind: { en: "Publication & Talk", zh: "專冊訪談" },
    title: { en: "The Spirit of Glitch: Tai Mei — 《 glitch ◆ school 》", zh: "《The Spirit of Glitch: Tai Mei》— glitch.school 專冊" },
    detail: {
      en: "42-page interview reader by jonCates (glitch.school), recorded May 15, 2025 at Glitch Art Gallery popUp, Project Space 110.",
      zh: "jonCates（glitch.school）訪談 42 頁專冊，2025 年 5 月 15 日錄製於 Project Space 110 快閃故障藝廊。"
    },
    place: { en: "Taipei, Taiwan", zh: "台北，台灣" }
  },
  {
    year: "2024–25",
    kind: { en: "Photography Exhibition", zh: "攝影展演" },
    title: { en: "Fragments · Essence · Emerge (碎念成形) — Huashan 1914", zh: "《碎念成形》— 華山 1914 園區電梯 LED 牆" },
    detail: {
      en: "Photography exhibition curated by Hao-Chun Hsu (許皓鈞) with mind the G(d)AP on the Huashan 1914 Elevator LED Wall (Dec 2024 – Jan 2025), alongside 木, 林劭謙, 厲聿謙, 許皓鈞, and 黃照宇.",
      zh: "由許皓鈞策展、mind the G(d)AP 呈現之攝影展演，展出於華山 1914 電梯 LED 牆（2024 年 12 月 – 2025 年 1 月），參展藝術家包含許皓鈞、木、林劭謙、厲聿謙、台妹與黃照宇。"
    },
    place: { en: "Taipei, Taiwan", zh: "台北，台灣" }
  },
  {
    year: "2024",
    kind: { en: "Solo Exhibition", zh: "個人展覽" },
    title: { en: "Tai Mei Glitch Solo Show (台妹故障藝術個展)", zh: "台妹故障藝術個展（Tai Mei Glitch Solo Show）" },
    detail: {
      en: "Curated by jonCates at Art Gong (龍山藝術宮), Longshan Cultural & Creative Base, Nov 8 – Nov 30, 2024.",
      zh: "jonCates 策展，展出於台北龍山文創基地「龍山藝術宮」（2024/11/08–11/30）。"
    },
    place: { en: "Taipei, Taiwan", zh: "台北，台灣" }
  },
  {
    year: "2024",
    kind: { en: "Exhibition", zh: "聯展" },
    title: { en: "Made In Taiwan — GDAP Exhibition", zh: "Made In Taiwan — GDAP 聯展" },
    detail: {
      en: "Collaborative Taiwanese street photography and digital art showcase with Almost Human and GDAP.",
      zh: "與 Almost Human 及台灣生成與數位藝術協會（GDAP）共同呈現之台灣街頭攝影與數位藝術聯展。"
    },
    place: { en: "Taipei, Taiwan", zh: "台北，台灣" }
  }
];

window.TAIMEI_ARCHIVE.DOC_PLATES = [
  {
    id: "doc-huashan",
    type: "image",
    src: "media/doc-huashan-led.webp",
    ratio: 3.0,
    title: { en: "Huashan 1914 — The Tear Between Images (LED Corner Cube)", zh: "華山 1914 —《影像之間的裂隙》（LED 轉角立方螢幕）" },
    meta: { en: "Tai Mei's Glitch Temple wrapped on the Huashan 1914 outdoor LED monolith · Taipei, 2026", zh: "台妹《故障神廟》戶外轉角 LED 實景 · 台北，2026" }
  },
  {
    id: "doc-fubar",
    type: "image",
    src: "media/doc-fubar-ctr.webp",
    ratio: 1.7773,
    title: { en: "/'FU:BAR/ 2k26 — Closer to Resolution", zh: "/'FU:BAR/ 2k26 — Closer to Resolution 折頁微型展場" },
    meta: { en: "Folded A5 3D miniature gallery · Paradox at bottom-left", zh: "A5 折頁立體展場 · 左下為《Paradox》" }
  },
  {
    id: "doc-huashan-clip",
    type: "video",
    src: "media/loop-huashan-tear.mp4",
    ratio: 1.1765,
    title: { en: "The Tear Between Images — Screen A Excerpt", zh: "《影像之間的裂隙》— Screen A 節錄" },
    meta: { en: "Original LED projection sequence (2560 × 2176) · Huashan 1914, 2026", zh: "戶外 LED 投影原始序列節錄（2560 × 2176）· 華山 1914，2026" }
  },
  {
    id: "doc-tezos-berlin-artists",
    type: "image",
    src: "media/doc-tezos-berlin-artists.webp",
    ratio: 1.0,
    title: { en: "Art on Tezos Berlin — Exhibiting Artists", zh: "Art on Tezos 柏林展 — 參展藝術家名單" },
    meta: { en: "Berlin, Nov 6–9, 2025 · TAI MEI listed in the exhibition roster", zh: "德國柏林，2025/11/06–11/09 · TAI MEI 名列參展藝術家陣容" }
  },
  {
    id: "doc-tezos-berlin-curation",
    type: "image",
    src: "media/doc-tezos-berlin-curation.webp",
    ratio: 0.7085,
    title: { en: "Art on Tezos — Community Curation (TzAR: Pixels on Tezos)", zh: "Art on Tezos — 社群策展海報（TzAR: Pixels on Tezos）" },
    meta: { en: "Curated by Kyle Flemmer & Tezos Art Review · Berlin, Nov 2025", zh: "Kyle Flemmer 與 Tezos Art Review 策展 · 柏林，2025 年 11 月" }
  },
  {
    id: "doc-glitch-school",
    src: "media/doc-glitch-school.webp",
    ratio: 0.7727,
    title: { en: "The Spirit of Glitch: Tai Mei — 《 glitch ◆ school 》", zh: "《The Spirit of Glitch: Tai Mei》— glitch.school" },
    meta: { en: "42-page interview reader by jonCates · Project Space 110, 2025", zh: "jonCates 訪談 42 頁專冊 · Project Space 110，2025" }
  },
  {
    id: "doc-huashan-photo-2024",
    src: "media/doc-huashan-photo-2024.webp",
    ratio: 0.5,
    title: { en: "Fragments · Essence · Emerge (碎念成形)", zh: "《碎念成形》— 華山 1914 電梯 LED 牆" },
    meta: { en: "Curated by Hao-Chun Hsu · G(d)AP, Dec 2024 – Jan 2025", zh: "許皓鈞策展 · mind the G(d)AP，2024/12–2025/01" }
  },
  {
    id: "doc-longshan",
    src: "media/doc-longshan-solo.webp",
    ratio: 1.0,
    title: { en: "Tai Mei Glitch Solo Show — Art Gong (龍山藝術宮)", zh: "台妹故障藝術個展 — 龍山藝術宮" },
    meta: { en: "Curated by jonCates · Longshan Cultural & Creative Base, 2024", zh: "jonCates 策展 · 龍山文創基地，2024" }
  }
];

window.TAIMEI_ARCHIVE.PRACTICE_SECTIONS = {
  en: [
    {
      heading: "Un-breaking Identity",
      body: [
        "My work starts with the camera and moves into open-source code and generative tools. The standardized ID photo is the first interruption: a state format designed to compress a living person into a flat, unambiguous file. Glitch is how I decompress that frame.",
        "I chose the name Tai Mei in 2021 by taking a slur used to shrink Taiwanese women and running it as my own program. Born into the first generation after martial law ended in Taiwan, I work out of a reality that international systems routinely treat as an error. When a viewer says they do not see the politics, that seamlessness belongs to the system they live inside."
      ]
    },
    {
      heading: "Glitch as a Spirit",
      body: [
        "I think of glitch as a Spirit—an ethos of permissionless freedom rooted in Taiwanese temple streets: loud, layered, crowded with color, incense, and contradiction.",
        "I taught myself Processing and GenerateMe scripts through dialogue with AI, then built Glitch Temple with Sazed as my own studio instrument. Now my practice moves between photography, code, AI tools, and ink on paper—including Typo, where a 3D printer writes with a real brush (Almost Human and Buddy) before I pull those scanned sheets through Glitch Temple. At every step, a brush splits or a pixel slips, and we decide which accidents to keep."
      ]
    }
  ],
  zh: [
    {
      heading: "解壓縮身份",
      body: [
        "我的創作從攝影開始，延伸到開源程式與生成工具。標準化的證件照本身就是第一場暴力壓縮——要求一個活生生的人被扁平化為毫無模糊空間的檔案。我用故障去解壓縮它，讓像素成為另一種還原。",
        "2021 年我選擇以「台妹」作為數位藝術家代號，把原本用來貶低台灣女性的標籤拆解成自己能執行的程式。身為台灣解嚴後成長的第一代，我們每日活在世界地緣政治代碼的裂縫裡。作品之所以具有政治性，源於這個無法迴避的日常脈絡本身。"
      ]
    },
    {
      heading: "作為一種精神的 Glitch",
      body: [
        "對我而言，Glitch 是一種精神（Spirit），一種無需許可的創作自由，很像台灣廟宇——喧鬧、繁複、色彩滿溢，本來就是最生猛的街頭美術館。",
        "我以對話方式向 AI 學習 Processing 與 GenerateMe 開源腳本，並與 Sazed 一步步打造出自己的創作樂器 Glitch Temple。在與 Almost Human、Buddy、Sazed 合作的《Typo》系列裡，3D 列印機握著真實毛筆與墨水在紙上寫字，再由我掃描送進 Glitch Temple 進行故障轉化。筆鋒分岔、墨水暈開、像素錯位——我們一起決定哪些意外值得留下。"
      ]
    }
  ]
};

window.TAIMEI_ARCHIVE.OBJKT_COLLECTIONS = [
  { name: "Broken Pixel Reading Room", items: 136, contract: "KT1EcCZ6sD2fHp2sHDC6VMenc8ybeXNZWedU", core: true },
  { name: "Glitch Narrative", items: 43, contract: "KT1VTYatCWzec7r47EPaFRjdfg1cwB2RFnVx", core: true },
  { name: "La Tai Mei La Resistance", items: 41, contract: "KT1PdzcGyAP4J2K2rb1GWqD2ogcTADqmMwdp", core: true },
  { name: "Error Terrain", items: 40, contract: "KT1GgC9Nis15vwZ37H9jLDMMSQKJvhy94LFi", core: true },
  { name: "Glitch Temple", items: 34, contract: "KT1G4mz8Jv7PGqQiZM38g6AaRVziZ6ydM8FJ", core: true },
  { name: "Typo", items: 8, contract: "KT1M5qoW3RVRWGe1HyCd3EDdJGqJjDnv7wJz", core: true },
  { name: "Made In Taiwan", items: 10, contract: "KT1MYSLmsPfv4T6XBDqTnjJZLwNboKVSeCFq", core: true },
  { name: "OE by TM", items: 16, contract: "KT1P6WFSeeEq19FQSaE3Jp51AWzbHaLanxxw", core: false },
  { name: "Tai Yu", items: 15, contract: "KT1Sansv1BhbH3HrV6kfEGNCRjfgbM6jT8Zk", core: false },
  { name: "Psithurism", items: 15, contract: "KT1Scvw3RYrJkkhJmxuMpfUwHsBaZ7BTyVSx", core: false },
  { name: "ZERO DAY", items: 12, contract: "KT1KUhsNNnZSWUuNJiUC8q7VSwkKsDrEpXhu", core: false },
  { name: "Echoes of Formosa", items: 9, contract: "KT1ShTQ4UMbDyzw9GbuWvc7poZaWTrVjxZck", core: false },
  { name: "Isle of Boba", items: 7, contract: "KT1A9dYyFL6kwiaHq6As9jPUek4g7nrxsztW", core: false },
  { name: "Void", items: 7, contract: "KT1FbX4K9snKcby24MyXn1yAnCbUXXVfsG4A", core: false },
  { name: "Fleeting Moments", items: 6, contract: "KT19NdQbMBRCUEmVtumwu2YmWGssFKCHXxby", core: false },
  { name: "Absurdharma", items: 4, contract: "KT1M24aWkeJP6diyWoW4DoPFEKAC1ofvqmb2", core: false },
  { name: "Fight Club, Taiwan", items: 4, contract: "KT19xtM1Tcuu7GWqU3abW3LbE2zYm3v5FjeH", core: false },
  { name: "Dreamscape", items: 4, contract: "KT1XQ5p2QjAZT6MuxzAngJ3zAJELiPvpcES6", core: false }
];
