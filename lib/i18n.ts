export type Locale = "en" | "zh" | "es";

export const localeOptions: Array<{ value: Locale; label: string; short: string }> = [
  { value: "en", label: "English", short: "EN" },
  { value: "zh", label: "简体中文", short: "中文" },
  { value: "es", label: "Español", short: "ES" },
];

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "zh" || value === "es";
}

export const ui = {
  en: {
    language: "Language", homeLabel: "Family Game Finder home", browse: "Browse games", favorites: "Favorites", about: "About",
    eyebrow: "Less searching. More playing.", heroTitleBefore: "Find a game", heroTitleAccent: "everyone", heroTitleAfter: "will enjoy.",
    heroText: "Tell us who’s playing and what kind of day you’re having. We’ll find simple, family-tested ideas that fit.",
    trust1: "Curated rules", trust2: "Age-aware matches", trust3: "Always free", chooseMoment: "Choose your moment", popularWays: "Popular ways to play", browseAll: "Browse all games",
    collectionRain: "Rainy day", collectionRainText: "Indoor fun that saves the afternoon", collectionNo: "No supplies", collectionNoText: "Start playing with what you have: people",
    collectionMixed: "Mixed ages", collectionMixedText: "Ideas that help everyone join in", collectionEnergy: "Burn some energy", collectionEnergyText: "Move, laugh, and reset together",
    readyNow: "Ready right now", familyFavorites: "Family favorites", realLife: "Made for real life", howTitle: "From “what should we do?” to playing in under a minute.",
    step1: "Tell us the basics", step1Text: "Group size, ages, and where you’re playing.", step2: "Get thoughtful matches", step2Text: "We rank only safe, compatible games and explain why.", step3: "Start playing", step3Text: "Clear setup, rules, variations, and safety notes.",
    finderTitle: "Who’s ready to play?", updateSearch: "Update your search", players: "Players", youngest: "Youngest age", oldest: "Oldest age", where: "Where are you playing?", indoors: "Indoors", outdoors: "Outdoors", either: "Either",
    moreFilters: "More ways to narrow it down", optional: "Optional", mood: "Game mood", surprise: "Surprise us", active: "Active", quiet: "Quiet", creative: "Creative", educational: "Educational", teamwork: "Teamwork", party: "Party",
    timeAvailable: "Time available", anyLength: "Any length", minutes10: "10 minutes", minutes20: "20 minutes", minutes45: "45 minutes", supplies: "Supplies", anything: "Anything", noSupplies: "No supplies", household: "Household items", special: "Special supplies okay",
    activity: "Activity level", anyLevel: "Any level", low: "Low", medium: "Medium", high: "High", playStyle: "Play style", cooperative: "Cooperative", competitive: "Competitive", accessibility: "Accessibility", noPreference: "No preference", seated: "Seated play", lowMobility: "Low mobility", lowNoise: "Low noise", visualSimple: "Visual simplicity",
    findGames: "Find our games", formNote: "No sign-up. No personal details. Just good games.", gameShelf: "Your game shelf", ideasFor: "ideas for", ages: "ages", ranked: "games, ranked for your family.", indoorOrOutdoor: "Indoor or outdoor", bestMatches: "Best matches", safetyFixed: "Safety rules stay fixed; optional preferences shape the order.", found: "Here’s what we found", widen: "Let’s widen the search", reset: "Reset filters",
    needsNoSupplies: "Needs no supplies.", fitsWithin: "Fits within {minutes} minutes.", fitsPlayers: "Fits {players} players, ages {ages}.", flexible: "Flexible on", exactNone: "No safe matches fit this group yet. Try changing the setting or widening the age range—player and age safety rules were not relaxed.", exactSome: "We found {count} exact {word}. Other ideas keep your group, ages, setting, and accessibility needs fixed while relaxing optional preferences.", match: "match", matches: "matches",
    any: "any", time: "Time", place: "Place", viewGame: "View game", suppliesSuffix: "supplies", backGames: "Back to games", energy: "Energy", prep: "Prep", whatNeed: "What you need", nothingNeeded: "Nothing at all—just your players.", beforeStart: "Before you start", howPlay: "How to play", rules: "Rules", howEnds: "How it ends", makeOwn: "Make it your own", playSafely: "Play safely", adultFirst: "Adult judgment and supervision always come first.", print: "Use your browser’s print option", keepPlaying: "Keep playing", similarGames: "Similar games", detailsLanguageNote: "Detailed instructions remain in the reviewed English source for this release.",
    save: "Save", saved: "Saved", saveFavorite: "Save to favorites", removeFavorite: "Remove from favorites", loadingFavorites: "Loading your saved games…", noFavorites: "No favorites yet", noFavoritesText: "Tap the heart on any game to keep it handy on this device.", favoriteTitle: "Favorite games", favoriteText: "Saved privately in this browser—no account needed.",
    footerText: "Good ideas for real family moments.", allGames: "All games", safetyPrivacy: "Safety & privacy", finePrint: "Always adapt activities to your family and supervise children appropriately.",
    aboutEyebrow: "Made for families", aboutTitle: "Good games, clearly explained.", aboutIntro: "Family Game Finder helps caregivers spend less time searching and more time connecting.", aboutHow: "How recommendations work", aboutHowText: "We first check player count, every child’s age, location, and requested accessibility needs. Those safety-related choices never get relaxed. We then rank compatible games by optional preferences and explain when a preference is flexible.", aboutCurated: "Curated, not invented", aboutCuratedText: "Every game is stored with the website and includes reviewed setup, rules, ending conditions, adaptations, and safety notes. The site does not use AI to invent rules or send your search to a third party.", aboutPrivate: "Private by default", aboutPrivateText: "There are no accounts, advertisements, or child profiles. Favorite games stay only in this browser. We never ask for children’s names, birthdays, photos, school, or location.", aboutSafety: "Safety", aboutSafetyText: "Our notes are a starting point, not a replacement for adult judgment. Adapt every activity to the players, environment, weather, and abilities present.",
  },
  zh: {
    language: "语言", homeLabel: "家庭游戏查找器首页", browse: "浏览游戏", favorites: "收藏", about: "关于",
    eyebrow: "少些寻找，多些玩乐。", heroTitleBefore: "找到一个", heroTitleAccent: "全家人", heroTitleAfter: "都喜欢的游戏。",
    heroText: "告诉我们有谁参加、今天适合怎样的活动，我们会推荐简单、适合家庭的游戏。",
    trust1: "规则经过整理", trust2: "按年龄匹配", trust3: "始终免费", chooseMoment: "选择此刻所需", popularWays: "热门游戏方式", browseAll: "浏览全部游戏",
    collectionRain: "雨天游戏", collectionRainText: "适合室内的快乐活动", collectionNo: "无需道具", collectionNoText: "有人就能马上开始",
    collectionMixed: "混龄游戏", collectionMixedText: "让不同年龄都能参与", collectionEnergy: "释放活力", collectionEnergyText: "一起动起来、欢笑和放松",
    readyNow: "现在就能玩", familyFavorites: "家庭热门游戏", realLife: "为真实家庭生活设计", howTitle: "不到一分钟，从“不知道玩什么”到开始游戏。",
    step1: "告诉我们基本情况", step1Text: "人数、年龄和游戏地点。", step2: "获得合适推荐", step2Text: "只推荐安全、兼容的游戏，并说明原因。", step3: "开始玩", step3Text: "清楚的准备、规则、变化玩法和安全提示。",
    finderTitle: "谁准备好玩了？", updateSearch: "更新搜索条件", players: "人数", youngest: "最小年龄", oldest: "最大年龄", where: "在哪里玩？", indoors: "室内", outdoors: "室外", either: "均可",
    moreFilters: "更多筛选方式", optional: "可选", mood: "游戏类型", surprise: "给我惊喜", active: "活力", quiet: "安静", creative: "创意", educational: "益智", teamwork: "合作", party: "聚会",
    timeAvailable: "可用时间", anyLength: "不限时长", minutes10: "10分钟", minutes20: "20分钟", minutes45: "45分钟", supplies: "道具", anything: "均可", noSupplies: "无需道具", household: "家用物品", special: "可用特殊道具",
    activity: "活动强度", anyLevel: "不限强度", low: "低", medium: "中", high: "高", playStyle: "游戏方式", cooperative: "合作", competitive: "竞赛", accessibility: "无障碍需求", noPreference: "无偏好", seated: "坐着玩", lowMobility: "低活动量", lowNoise: "低噪音", visualSimple: "视觉简单",
    findGames: "查找游戏", formNote: "无需注册，不收集个人信息，只有好玩的游戏。", gameShelf: "你的游戏架", ideasFor: "个适合", ages: "年龄", ranked: "的游戏，已按适合程度排序。", indoorOrOutdoor: "室内或室外", bestMatches: "最佳匹配", safetyFixed: "安全条件不会放宽；可选偏好只影响排序。", found: "我们找到了这些", widen: "试试放宽搜索", reset: "重置筛选",
    needsNoSupplies: "无需道具。", fitsWithin: "可在{minutes}分钟内完成。", fitsPlayers: "适合{players}人，年龄{ages}岁。", flexible: "已灵活调整", exactNone: "目前没有完全安全匹配的游戏。可尝试更改地点或扩大年龄范围；人数和年龄安全规则不会放宽。", exactSome: "找到{count}个完全匹配。其他建议仍固定人数、年龄、地点和无障碍要求，只放宽可选偏好。", match: "匹配", matches: "匹配",
    any: "不限", time: "时间", place: "地点", viewGame: "查看游戏", suppliesSuffix: "道具", backGames: "返回游戏列表", energy: "强度", prep: "准备", whatNeed: "需要什么", nothingNeeded: "什么都不需要，只要参与者。", beforeStart: "开始前", howPlay: "怎么玩", rules: "规则", howEnds: "如何结束", makeOwn: "变化玩法", playSafely: "安全游戏", adultFirst: "成人判断和监督永远最重要。", print: "使用浏览器的打印功能", keepPlaying: "继续玩", similarGames: "相似游戏", detailsLanguageNote: "此版本的详细说明仍显示经过审核的英文原文。",
    save: "收藏", saved: "已收藏", saveFavorite: "加入收藏", removeFavorite: "取消收藏", loadingFavorites: "正在加载收藏…", noFavorites: "还没有收藏", noFavoritesText: "点击游戏上的爱心，即可保存在此设备上。", favoriteTitle: "收藏的游戏", favoriteText: "仅保存在此浏览器中，无需账户。",
    footerText: "适合真实家庭时光的好点子。", allGames: "全部游戏", safetyPrivacy: "安全与隐私", finePrint: "请根据家庭情况调整活动，并妥善监督儿童。",
    aboutEyebrow: "为家庭设计", aboutTitle: "好游戏，清楚说明。", aboutIntro: "家庭游戏查找器帮助照护者少花时间搜索，多花时间陪伴。", aboutHow: "推荐方式", aboutHowText: "我们首先检查人数、每个孩子的年龄、地点和无障碍需要。这些安全条件绝不会放宽，然后再按时间、活动量和道具等偏好排序。", aboutCurated: "人工整理，不凭空生成", aboutCuratedText: "每个游戏都随网站保存，并包含经过检查的准备、规则、结束方式、变化玩法和安全提示。网站不会使用AI编造规则，也不会把搜索发送给第三方。", aboutPrivate: "默认保护隐私", aboutPrivateText: "没有账户、广告或儿童档案。收藏只保存在当前浏览器。我们不会询问儿童姓名、生日、照片、学校或位置。", aboutSafety: "安全", aboutSafetyText: "安全提示不能代替成人判断。请根据参与者、环境、天气和能力调整每项活动。",
  },
  es: {
    language: "Idioma", homeLabel: "Inicio de Buscador de Juegos Familiares", browse: "Explorar juegos", favorites: "Favoritos", about: "Acerca de",
    eyebrow: "Menos búsqueda. Más juego.", heroTitleBefore: "Encuentra un juego que", heroTitleAccent: "todos", heroTitleAfter: "disfruten.",
    heroText: "Cuéntanos quién juega y qué tipo de día tienen. Encontraremos ideas sencillas y familiares que encajen.",
    trust1: "Reglas seleccionadas", trust2: "Según la edad", trust3: "Siempre gratis", chooseMoment: "Elige el momento", popularWays: "Formas populares de jugar", browseAll: "Ver todos los juegos",
    collectionRain: "Día de lluvia", collectionRainText: "Diversión interior para salvar la tarde", collectionNo: "Sin materiales", collectionNoText: "Empiecen a jugar con solo reunir a la familia",
    collectionMixed: "Edades mixtas", collectionMixedText: "Ideas para que todos participen", collectionEnergy: "Gastar energía", collectionEnergyText: "Muévanse, rían y recarguen juntos",
    readyNow: "Listos ahora", familyFavorites: "Favoritos familiares", realLife: "Hecho para la vida real", howTitle: "De “¿qué hacemos?” a jugar en menos de un minuto.",
    step1: "Cuéntanos lo básico", step1Text: "Tamaño del grupo, edades y lugar.", step2: "Recibe buenas opciones", step2Text: "Clasificamos juegos seguros y compatibles y explicamos por qué.", step3: "Empiecen a jugar", step3Text: "Preparación, reglas, variantes y seguridad claras.",
    finderTitle: "¿Quién está listo para jugar?", updateSearch: "Actualizar búsqueda", players: "Jugadores", youngest: "Edad menor", oldest: "Edad mayor", where: "¿Dónde van a jugar?", indoors: "Interior", outdoors: "Exterior", either: "Cualquiera",
    moreFilters: "Más formas de filtrar", optional: "Opcional", mood: "Tipo de juego", surprise: "Sorpréndenos", active: "Activo", quiet: "Tranquilo", creative: "Creativo", educational: "Educativo", teamwork: "En equipo", party: "Fiesta",
    timeAvailable: "Tiempo disponible", anyLength: "Cualquier duración", minutes10: "10 minutos", minutes20: "20 minutos", minutes45: "45 minutos", supplies: "Materiales", anything: "Cualquiera", noSupplies: "Sin materiales", household: "Objetos de casa", special: "Se permiten materiales especiales",
    activity: "Nivel de actividad", anyLevel: "Cualquier nivel", low: "Bajo", medium: "Medio", high: "Alto", playStyle: "Estilo de juego", cooperative: "Cooperativo", competitive: "Competitivo", accessibility: "Accesibilidad", noPreference: "Sin preferencia", seated: "Juego sentado", lowMobility: "Poca movilidad", lowNoise: "Poco ruido", visualSimple: "Simplicidad visual",
    findGames: "Encontrar juegos", formNote: "Sin registro. Sin datos personales. Solo buenos juegos.", gameShelf: "Tu estante de juegos", ideasFor: "ideas para", ages: "edades", ranked: "clasificados para tu familia.", indoorOrOutdoor: "Interior o exterior", bestMatches: "Mejores opciones", safetyFixed: "Las reglas de seguridad se mantienen; las preferencias opcionales ordenan los resultados.", found: "Esto encontramos", widen: "Ampliemos la búsqueda", reset: "Restablecer filtros",
    needsNoSupplies: "No necesita materiales.", fitsWithin: "Cabe en {minutes} minutos.", fitsPlayers: "Ideal para {players} jugadores, edades {ages}.", flexible: "Flexible en", exactNone: "Todavía no hay opciones seguras para este grupo. Prueba otro lugar o amplía las edades; las reglas de seguridad no se modifican.", exactSome: "Encontramos {count} {word} exactas. Las demás ideas mantienen grupo, edades, lugar y accesibilidad, y flexibilizan preferencias opcionales.", match: "coincidencia", matches: "coincidencias",
    any: "cualquiera", time: "Tiempo", place: "Lugar", viewGame: "Ver juego", suppliesSuffix: "materiales", backGames: "Volver a juegos", energy: "Energía", prep: "Preparación", whatNeed: "Qué necesitas", nothingNeeded: "Nada: solo los jugadores.", beforeStart: "Antes de empezar", howPlay: "Cómo jugar", rules: "Reglas", howEnds: "Cómo termina", makeOwn: "Adáptalo", playSafely: "Jueguen con seguridad", adultFirst: "El criterio y la supervisión de un adulto son lo primero.", print: "Usa la opción de impresión del navegador", keepPlaying: "Sigan jugando", similarGames: "Juegos similares", detailsLanguageNote: "Las instrucciones detalladas permanecen en la fuente revisada en inglés en esta versión.",
    save: "Guardar", saved: "Guardado", saveFavorite: "Guardar en favoritos", removeFavorite: "Quitar de favoritos", loadingFavorites: "Cargando juegos guardados…", noFavorites: "Aún no hay favoritos", noFavoritesText: "Toca el corazón de un juego para guardarlo en este dispositivo.", favoriteTitle: "Juegos favoritos", favoriteText: "Guardados en este navegador, sin necesidad de cuenta.",
    footerText: "Buenas ideas para momentos familiares reales.", allGames: "Todos los juegos", safetyPrivacy: "Seguridad y privacidad", finePrint: "Adapta siempre las actividades a tu familia y supervisa a los niños adecuadamente.",
    aboutEyebrow: "Hecho para familias", aboutTitle: "Buenos juegos, explicados con claridad.", aboutIntro: "Family Game Finder ayuda a quienes cuidan a pasar menos tiempo buscando y más tiempo conectando.", aboutHow: "Cómo funcionan las recomendaciones", aboutHowText: "Primero comprobamos jugadores, edades, lugar y necesidades de accesibilidad. Esas condiciones de seguridad nunca se flexibilizan. Después ordenamos por preferencias como tiempo, actividad y materiales.", aboutCurated: "Seleccionado, no inventado", aboutCuratedText: "Cada juego se almacena con el sitio e incluye preparación, reglas, final, adaptaciones y seguridad revisadas. El sitio no usa IA para inventar reglas ni envía la búsqueda a terceros.", aboutPrivate: "Privado por defecto", aboutPrivateText: "No hay cuentas, anuncios ni perfiles infantiles. Los favoritos se quedan en este navegador. Nunca pedimos nombres, cumpleaños, fotos, escuela o ubicación de los niños.", aboutSafety: "Seguridad", aboutSafetyText: "Nuestras notas son un punto de partida, no sustituyen el criterio adulto. Adapta cada actividad a las personas, el entorno, el clima y las capacidades.",
  },
} as const;

export function format(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, String(value)), template);
}

export function labelFor(locale: Locale, value: string) {
  const labels: Record<string, keyof typeof ui.en> = {
    active: "active", quiet: "quiet", creative: "creative", educational: "educational", teamwork: "teamwork", party: "party",
    low: "low", medium: "medium", high: "high", indoor: "indoors", outdoor: "outdoors", either: "either",
    cooperative: "cooperative", competitive: "competitive", none: "noSupplies", household: "household", special: "special",
  };
  const key = labels[value];
  return key ? ui[locale][key] : value;
}
