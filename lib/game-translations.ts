import type { Game } from "./types";
import type { Locale } from "./i18n";

type ShortTranslation = { title: string; summary: string };

const translations: Record<"zh" | "es", Record<string, ShortTranslation>> = {
  zh: {
    "mirror-moves": { title: "镜子动作", summary: "两人像镜子一样，模仿对方缓慢又有趣的动作。" },
    "story-chain": { title: "故事接龙", summary: "每人加一句话，一起编出意想不到的家庭故事。" },
    "color-hunt": { title: "颜色寻宝", summary: "在倒计时内寻找彩虹各种颜色的安全物品。" },
    "sock-toss": { title: "袜子投篮", summary: "把卷起的袜子投向自制目标，并创造不同计分挑战。" },
    "backyard-obstacle-path": { title: "后院障碍路线", summary: "设计一条安全路线，包含跨步、绕行、平衡和欢呼。" },
    "blanket-island": { title: "毯子小岛", summary: "一起想办法，让所有人站上不断缩小的小岛。" },
    "twenty-questions-junior": { title: "神秘物品", summary: "用聪明的是非问题猜出一个日常物品。" },
    "paper-tower-team": { title: "纸塔团队", summary: "用纸和少量胶带搭出最高的独立纸塔。" },
    "animal-charades": { title: "动物猜动作", summary: "模仿一种神秘动物，让其他人来猜。" },
    "nature-bingo-walk": { title: "自然宾果散步", summary: "在户外探索，共同寻找清单上的自然发现。" },
    "freeze-dance": { title: "音乐木头人", summary: "音乐响起就跳舞，暂停时摆出最有趣的安全姿势。" },
    "treasure-map": { title: "藏宝图寻宝", summary: "跟随自制地图和简单线索，找到隐藏的家庭宝藏。" },
    "balloon-keep-up": { title: "气球不落地", summary: "合作让气球一直留在空中，不碰到地面。" },
    "telephone": { title: "趣味传话", summary: "把一句话悄悄传一圈，看看最后发生了怎样的变化。" },
    "shadow-tracing": { title: "影子描画", summary: "描下玩具或自然物的影子，再把轮廓变成想象画。" },
    "red-light-green-light": { title: "红灯绿灯", summary: "绿灯前进、红灯停下，在穿越场地时练习倾听。" },
    "memory-tray": { title: "记忆托盘", summary: "观察一组小物品，盖起来后尽量回忆更多。" },
    "pillowcase-race": { title: "枕套接力", summary: "用枕套运送柔软物品，完成简单的步行接力。" },
    "would-you-rather": { title: "你会选哪个？", summary: "在两个有趣选项中选择，并分享出人意料的理由。" },
    "leaf-rubbings": { title: "树叶拓印画廊", summary: "用纸和蜡笔显现叶片形状和纹理，办一场家庭画展。" },
    "hot-cold-hunt": { title: "冷热寻宝", summary: "用“更热”和“更冷”的提示，引导玩家找到隐藏物品。" },
    "paper-airplane-lab": { title: "纸飞机实验室", summary: "折叠、试飞并改进纸飞机，进行友好的家庭实验。" },
    "cloud-stories": { title: "云朵故事", summary: "观察云朵形状，把它们编进共同创作的户外故事。" },
    "kitchen-band": { title: "厨房节奏乐队", summary: "用安全家用物品当乐器，创作家庭节奏。" },
    "alphabet-hunt": { title: "字母寻宝", summary: "在标牌、包装或书籍中寻找从A到Z的字母。" },
    "human-knot-lite": { title: "团队解结", summary: "通过耐心沟通，解开温和的手拉手谜题。" },
    "cup-stack": { title: "叠杯挑战", summary: "用轻质杯子搭建不同高塔，进行创意限时挑战。" },
    "four-corners": { title: "四个角", summary: "选择一个角落、听主持人报数，在快速回合中不断移动。" },
    "minute-challenges": { title: "一分钟挑战", summary: "尝试一系列快速家用挑战，为自己的进步加油。" },
    "compliment-circle": { title: "赞美圆圈", summary: "围成一圈传递真诚友善的观察，让每个人都被看见。" },
  },
  es: {
    "mirror-moves": { title: "Movimientos de espejo", summary: "En parejas, imiten movimientos lentos y divertidos como un espejo viviente." },
    "story-chain": { title: "Historia encadenada", summary: "Creen una historia familiar sorprendente, una frase por persona." },
    "color-hunt": { title: "Búsqueda de colores", summary: "Encuentren objetos seguros de todos los colores del arcoíris contra el reloj." },
    "sock-toss": { title: "Tiro de calcetines", summary: "Lancen calcetines enrollados a objetivos caseros e inventen puntuaciones." },
    "backyard-obstacle-path": { title: "Circuito de obstáculos", summary: "Diseñen un circuito seguro para caminar, esquivar, equilibrarse y animar." },
    "blanket-island": { title: "Isla de manta", summary: "Colaboren para que todo el grupo quepa en una isla que se encoge." },
    "twenty-questions-junior": { title: "Objeto misterioso", summary: "Hagan preguntas de sí o no para descubrir un objeto cotidiano secreto." },
    "paper-tower-team": { title: "Torre de papel", summary: "Construyan la torre independiente más alta con papel y un poco de cinta." },
    "animal-charades": { title: "Mímica de animales", summary: "Muévanse como un animal misterioso mientras los demás adivinan." },
    "nature-bingo-walk": { title: "Bingo de naturaleza", summary: "Exploren al aire libre y encuentren tesoros naturales de una lista compartida." },
    "freeze-dance": { title: "Baile congelado", summary: "Bailen con la música y congélense en una pose divertida cuando pare." },
    "treasure-map": { title: "Mapa del tesoro", summary: "Sigan un mapa casero y pistas sencillas hasta un tesoro familiar." },
    "balloon-keep-up": { title: "Globo en el aire", summary: "Trabajen juntos para que un globo no toque el suelo." },
    "telephone": { title: "Teléfono divertido", summary: "Susurren un mensaje por el círculo y descubran cómo cambia." },
    "shadow-tracing": { title: "Dibujos de sombras", summary: "Tracen sombras de juguetes o naturaleza y conviértanlas en dibujos." },
    "red-light-green-light": { title: "Luz roja, luz verde", summary: "Avancen con verde y congélense con rojo mientras practican escuchar." },
    "memory-tray": { title: "Bandeja de memoria", summary: "Observen varios objetos, cúbranlos y recuerden tantos como puedan." },
    "pillowcase-race": { title: "Relevo con funda", summary: "Transporten objetos blandos en una funda por un relevo caminando." },
    "would-you-rather": { title: "¿Qué preferirías?", summary: "Elijan entre dos posibilidades divertidas y expliquen la respuesta." },
    "leaf-rubbings": { title: "Galería de hojas", summary: "Revelen formas y texturas de hojas con papel y crayones." },
    "hot-cold-hunt": { title: "Búsqueda frío-caliente", summary: "Usen pistas de frío y caliente para encontrar un objeto escondido." },
    "paper-airplane-lab": { title: "Laboratorio de aviones", summary: "Doblen, prueben y mejoren aviones de papel con experimentos familiares." },
    "cloud-stories": { title: "Historias de nubes", summary: "Encuentren formas en las nubes y conviértanlas en una historia compartida." },
    "kitchen-band": { title: "Banda de cocina", summary: "Creen un ritmo familiar con objetos seguros como instrumentos." },
    "alphabet-hunt": { title: "Búsqueda del alfabeto", summary: "Busquen letras de la A a la Z en carteles, envases o libros." },
    "human-knot-lite": { title: "Enredo en equipo", summary: "Deshagan un suave rompecabezas de manos con paciencia y comunicación." },
    "cup-stack": { title: "Reto de vasos", summary: "Construyan torres con vasos ligeros en rondas creativas." },
    "four-corners": { title: "Cuatro esquinas", summary: "Elijan una esquina, escuchen al líder y muévanse en rondas inclusivas." },
    "minute-challenges": { title: "Retos de un minuto", summary: "Prueben retos rápidos con objetos de casa y celebren la mejora personal." },
    "compliment-circle": { title: "Círculo de cumplidos", summary: "Compartan observaciones amables para que todos se sientan valorados." },
  },
};

export function localizeGame(game: Game, locale: Locale): Game {
  if (locale === "en") return game;
  const translated = translations[locale][game.slug];
  return translated ? { ...game, ...translated } : game;
}

export function localizeGames(games: Game[], locale: Locale) {
  return games.map((game) => localizeGame(game, locale));
}
