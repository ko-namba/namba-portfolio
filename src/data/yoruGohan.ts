/**
 * 土日に平日分を買いだめる人向けの、架空の献立。
 * 料理名・分量・写真は実在の店舗の商品ではない。
 * 塩、しょうゆ、油、みそ、酒、砂糖、だし、ごはんは家にあるものとして入れない。
 * once の材料は、何食選んでも週に1つで足りるものとしてまとめる。
 */

export type WeekdayId = 'mon' | 'tue' | 'wed' | 'thu' | 'fri'
export type CourseId = 'main' | 'side' | 'soup'
export type ShopCategory = 'meat' | 'veg' | 'other'
export type MoodId = 'light' | 'lightHearty' | 'cozy' | 'rich' | 'punch'

export interface Ingredient {
  name: string
  quantity: number
  unit: string
  category: ShopCategory
  /** 週に1つで足りるもの。日数ぶん足さない */
  once?: boolean
}

export interface Dish {
  id: string
  name: string
  course: CourseId
  minutes: number
  image: string
  /** ルウを二重に買わせないための説明など */
  note?: string
  ingredients: Ingredient[]
  /** その日の気分で候補を絞るときの分類。1つの料理が複数に入ってよい */
  moods: MoodId[]
  /** カードを開いたときに出す手順。調味料の目安は2人分 */
  steps: string[]
}

export interface Weekday {
  id: WeekdayId
  label: string
}

export interface Course {
  id: CourseId
  label: string
}

export interface ShopLine {
  key: string
  name: string
  quantity: number
  unit: string
  category: ShopCategory
}

export interface ExtraItem {
  id: string
  name: string
}

export type DayMenu = Record<CourseId, string | null>
export type MenuSelection = Record<WeekdayId, DayMenu>

export const weekdays: Weekday[] = [
  { id: 'mon', label: '月曜' },
  { id: 'tue', label: '火曜' },
  { id: 'wed', label: '水曜' },
  { id: 'thu', label: '木曜' },
  { id: 'fri', label: '金曜' },
]

export const courses: Course[] = [
  { id: 'main', label: '主菜' },
  { id: 'side', label: '副菜' },
  { id: 'soup', label: '汁物' },
]

/** 材料の元の量。画面で選ぶ人数は、この2人分を基準に増減する */
export const baseServings = 2
export const servingChoices = [1, 2, 3, 4, 5, 6] as const

export const moods: { id: MoodId; label: string }[] = [
  { id: 'light', label: 'あっさり・軽め' },
  { id: 'lightHearty', label: 'あっさり・でもがっつり' },
  { id: 'cozy', label: 'ほっとする' },
  { id: 'rich', label: 'こってり・濃厚' },
  { id: 'punch', label: 'がっつり・パンチあり' },
]

export type DayMoods = Record<WeekdayId, MoodId | null>

export function freshMoods(): DayMoods {
  return { mon: null, tue: null, wed: null, thu: null, fri: null }
}

export function moodLabel(id: MoodId): string {
  return moods.find((item) => item.id === id)?.label ?? ''
}

export const shopCategories: { id: ShopCategory; label: string }[] = [
  { id: 'meat', label: '肉・魚' },
  { id: 'veg', label: '野菜' },
  { id: 'other', label: 'その他' },
]

const dishImage = (file: string) => `/works/yoru-gohan/dishes/${file}.jpg`

function item(
  category: ShopCategory,
  name: string,
  quantity: number,
  unit: string,
  once = false,
): Ingredient {
  return { category, name, quantity, unit, once }
}

const dishDrafts: Omit<Dish, 'steps' | 'moods'>[] = [
  {
    id: 'chicken-salt',
    name: '鶏むねの塩焼き',
    course: 'main',
    minutes: 15,
    image: dishImage('chicken-salt'),
    ingredients: [item('meat', '鶏むね肉', 1, '枚')],
  },
  {
    id: 'teriyaki',
    name: '鶏の照り焼き',
    course: 'main',
    minutes: 20,
    image: dishImage('teriyaki'),
    ingredients: [item('meat', '鶏むね肉', 1, '枚')],
  },
  {
    id: 'ginger-pork',
    name: '豚こましょうが焼き',
    course: 'main',
    minutes: 15,
    image: dishImage('ginger-pork'),
    ingredients: [item('meat', '豚こま肉', 200, 'g'), item('veg', 'もやし', 1, '袋')],
  },
  {
    id: 'stir-fry',
    name: '野菜炒め',
    course: 'main',
    minutes: 15,
    image: dishImage('stir-fry'),
    ingredients: [
      item('meat', '豚こま肉', 150, 'g'),
      item('veg', 'キャベツ', 200, 'g'),
      item('veg', 'ピーマン', 2, '個'),
    ],
  },
  {
    id: 'meat-udon',
    name: '肉うどん',
    course: 'main',
    minutes: 15,
    image: dishImage('meat-udon'),
    ingredients: [
      item('other', 'うどん', 1, '袋'),
      item('meat', '豚こま肉', 80, 'g'),
      item('veg', '長ねぎ', 1, '本', true),
    ],
  },
  {
    id: 'mild-curry',
    name: '甘口チキンカレー',
    course: 'main',
    minutes: 30,
    image: dishImage('mild-curry'),
    note: '余りはカレーうどんに回せます。',
    ingredients: [
      item('meat', '鶏むね肉', 1, '枚'),
      item('veg', '玉ねぎ', 1, '個'),
      item('veg', 'にんじん', 1, '本'),
      item('veg', 'じゃがいも', 2, '個'),
      item('other', 'カレールウ', 1, '箱', true),
    ],
  },
  {
    id: 'curry-udon',
    name: 'カレーうどん',
    course: 'main',
    minutes: 15,
    image: dishImage('curry-udon'),
    note: '甘口カレーの余りを使います。ルウは足しません。',
    ingredients: [item('other', 'うどん', 1, '袋')],
  },
  {
    id: 'mapo-tofu',
    name: '麻婆豆腐',
    course: 'main',
    minutes: 20,
    image: dishImage('mapo-tofu'),
    ingredients: [
      item('other', '豆腐', 1, '丁'),
      item('meat', '豚ひき肉', 150, 'g'),
      item('veg', '長ねぎ', 1, '本', true),
    ],
  },
  {
    id: 'saba-miso',
    name: 'さばの味噌煮',
    course: 'main',
    minutes: 25,
    image: dishImage('saba-miso'),
    ingredients: [item('meat', 'さば', 2, '切れ')],
  },
  {
    id: 'salmon',
    name: '塩鮭',
    course: 'main',
    minutes: 15,
    image: dishImage('salmon'),
    ingredients: [item('meat', '塩鮭', 2, '切れ')],
  },
  {
    id: 'salmon-rice',
    name: '鮭おにぎり',
    course: 'main',
    minutes: 10,
    image: dishImage('salmon-rice'),
    ingredients: [item('meat', '塩鮭', 1, '切れ')],
  },
  {
    id: 'hamburg',
    name: 'ハンバーグ',
    course: 'main',
    minutes: 25,
    image: dishImage('hamburg'),
    ingredients: [
      item('meat', '合いびき肉', 200, 'g'),
      item('veg', '玉ねぎ', 1, '個'),
      item('other', '卵', 1, '個'),
    ],
  },
  {
    id: 'nikujaga',
    name: '肉じゃが',
    course: 'main',
    minutes: 30,
    image: dishImage('nikujaga'),
    ingredients: [
      item('meat', '豚こま肉', 150, 'g'),
      item('veg', 'じゃがいも', 2, '個'),
      item('veg', '玉ねぎ', 1, '個'),
      item('veg', 'にんじん', 1, '本'),
    ],
  },
  {
    id: 'rolled-egg',
    name: 'だし巻き卵',
    course: 'side',
    minutes: 10,
    image: dishImage('rolled-egg'),
    ingredients: [item('other', '卵', 3, '個')],
  },
  {
    id: 'spinach',
    name: 'ほうれん草のおひたし',
    course: 'side',
    minutes: 10,
    image: dishImage('spinach'),
    ingredients: [item('veg', 'ほうれん草', 1, '袋')],
  },
  {
    id: 'kinpira',
    name: 'きんぴらごぼう',
    course: 'side',
    minutes: 15,
    image: dishImage('kinpira'),
    ingredients: [item('veg', 'ごぼう', 1, '本'), item('veg', 'にんじん', 1, '本')],
  },
  {
    id: 'potato-salad',
    name: 'ポテトサラダ',
    course: 'side',
    minutes: 15,
    image: dishImage('potato-salad'),
    ingredients: [
      item('veg', 'じゃがいも', 2, '個'),
      item('veg', 'きゅうり', 1, '本'),
      item('other', '卵', 1, '個'),
    ],
  },
  {
    id: 'hiyayakko',
    name: '冷奴',
    course: 'side',
    minutes: 5,
    image: dishImage('hiyayakko'),
    ingredients: [item('other', '豆腐', 1, '丁'), item('veg', '長ねぎ', 1, '本', true)],
  },
  {
    id: 'hijiki',
    name: 'ひじきの煮物',
    course: 'side',
    minutes: 15,
    image: dishImage('hijiki'),
    ingredients: [item('other', 'ひじき', 1, '袋', true), item('veg', 'にんじん', 1, '本')],
  },
  {
    id: 'cabbage',
    name: 'キャベツの塩もみ',
    course: 'side',
    minutes: 5,
    image: dishImage('cabbage'),
    ingredients: [item('veg', 'キャベツ', 200, 'g')],
  },
  {
    id: 'namul',
    name: 'もやしのナムル',
    course: 'side',
    minutes: 5,
    image: dishImage('namul'),
    ingredients: [item('veg', 'もやし', 1, '袋')],
  },
  {
    id: 'miso',
    name: 'みそ汁',
    course: 'soup',
    minutes: 10,
    image: dishImage('miso-soup'),
    ingredients: [item('other', 'わかめ', 1, '袋', true), item('veg', '長ねぎ', 1, '本', true)],
  },
  {
    id: 'tonjiru',
    name: '豚汁',
    course: 'soup',
    minutes: 20,
    image: dishImage('tonjiru'),
    ingredients: [
      item('meat', '豚こま肉', 100, 'g'),
      item('veg', '大根', 1, '本'),
      item('veg', 'にんじん', 1, '本'),
      item('veg', 'ごぼう', 1, '本'),
      item('veg', '長ねぎ', 1, '本', true),
    ],
  },
  {
    id: 'wakame',
    name: 'わかめスープ',
    course: 'soup',
    minutes: 10,
    image: dishImage('wakame-soup'),
    ingredients: [item('other', 'わかめ', 1, '袋', true), item('veg', '長ねぎ', 1, '本', true)],
  },
  {
    id: 'kakitama',
    name: 'かきたま汁',
    course: 'soup',
    minutes: 10,
    image: dishImage('kakitama'),
    ingredients: [item('other', '卵', 1, '個'), item('veg', '長ねぎ', 1, '本', true)],
  },
]

/** カードを開いたときに出す手順。分量は2人分。家にある調味料の計量は、目安として書いている。 */
const recipes: Record<string, string[]> = {
  'chicken-salt': [
    '鶏むね肉の厚いところに斜めの切れ目を入れ、両面に塩をふる。',
    'フライパンに油を薄くしき、中火で両面に焼き色がつくまで焼く。',
    '中まで火が通ったら、食べやすく切って皿に盛る。',
  ],
  teriyaki: [
    '鶏むね肉に塩をふり、中火のフライパンで両面を焼く。',
    'しょうゆ、酒、砂糖を各大さじ1加えて、とろっとするまで煮からめる。',
    '照りが出たら火を止め、すぐに皿へ移す。',
  ],
  'ginger-pork': [
    '豚こま肉にしょうゆ、酒、おろし生姜を混ぜる。',
    'もやしをさっと炒めて、いったん取り出す。',
    '肉を炒め、もやしを戻して火が通ったら盛りつける。',
  ],
  'stir-fry': [
    'キャベツは一口大、ピーマンは細切り、豚こま肉はほぐしておく。',
    'フライパンに油を熱し、肉の色が変わるまで炒める。',
    '野菜を加えて塩こしょうし、しんなりしたら火を止める。',
  ],
  'meat-udon': [
    'うどんは袋の表示どおりにゆで、湯を切る。',
    '長ねぎと豚こま肉を炒め、水、しょうゆ、酒を加えて煮立たせる。',
    'うどんを入れてひと煮立ちさせ、器に盛る。',
  ],
  'mild-curry': [
    '鶏むね肉、玉ねぎ、にんじん、じゃがいもを一口大に切る。',
    '肉と野菜を炒め、ひたひたの水を加えてやわらかくなるまで煮る。',
    '火を止めてカレールウを溶かし、再び弱火でとろみがつくまで煮て、ごはんにかける。',
  ],
  'curry-udon': [
    'うどんをゆでて、湯を切る。',
    '残りの甘口カレーを、のばす程度の水で温める。',
    'うどんを入れてひと煮立ちさせ、器に盛る。',
  ],
  'mapo-tofu': [
    '豆腐は水気を切って1.5cm角に切り、長ねぎは小口切りにする。',
    '豚ひき肉を炒め、豆腐と水、しょうゆを加えて煮る。',
    '長ねぎを散らして火を止める。',
  ],
  'saba-miso': [
    'さばは熱湯をさっとかけて、臭みを取る。',
    '鍋に水、しょうゆ、みそ、砂糖を入れて煮立たせ、さばを入れる。',
    '落としぶたをして、中まで火が通るまで弱火で煮る。',
  ],
  salmon: [
    '塩鮭の表面の水気をふく。',
    'フライパンに油を薄くしき、皮の側から中火で焼く。',
    '裏返して中まで火が通ったら、皿に盛る。',
  ],
  'salmon-rice': [
    'ごはんを炊いておく。塩鮭は焼いて骨を除き、ほぐす。',
    'ごはんに鮭を混ぜ、塩味を見る。',
    'ぬらした手で、三角形に握る。',
  ],
  hamburg: [
    '玉ねぎはみじん切りにして炒め、冷ます。',
    '合いびき肉、卵、炒めた玉ねぎを粘りが出るまで混ぜ、小判型にする。',
    'フライパンで両面を焼き、中まで火を通して皿に盛る。',
  ],
  nikujaga: [
    'じゃがいも、玉ねぎ、にんじんを食べやすく切る。',
    '豚こま肉を炒め、野菜と水、しょうゆ、砂糖、酒を加えて煮立たせる。',
    'じゃがいもがやわらかくなるまで弱火で煮て、火を止める。',
  ],
  'rolled-egg': [
    '卵を溶き、だしと塩を少し混ぜる。',
    '油をひいた卵焼き器を熱し、卵液の3分の1を流して巻く。',
    '残りの卵液でも同じように巻き、食べやすく切る。',
  ],
  spinach: [
    'ほうれん草を洗い、根元に切れ目を入れる。',
    '塩を加えた湯でゆで、冷水にとって水気をしぼる。',
    '3cmに切り、しょうゆを少々かけて盛る。',
  ],
  kinpira: [
    'ごぼうはささがきにして水にさらし、にんじんは細切りにする。',
    '油で炒め、水、しょうゆ、砂糖を加えて汁気がなくなるまで煮る。',
    '火を止めて、器に盛る。',
  ],
  'potato-salad': [
    'じゃがいもはゆでて、熱いうちにつぶす。卵はゆでてざく切りにする。',
    'きゅうりは薄切りにして塩でもみ、水気をしぼる。',
    'じゃがいもと卵、きゅうりを混ぜて盛る。',
  ],
  hiyayakko: [
    '豆腐は水気を切り、器に盛る。',
    '長ねぎを小口切りにしてのせる。',
    'しょうゆを少々かけて出す。',
  ],
  hijiki: [
    'ひじきは表示どおりに戻し、湯を切る。にんじんは細切りにする。',
    '油で炒め、水、しょうゆ、砂糖を加えて煮含める。',
    '汁気がなくなったら火を止める。',
  ],
  cabbage: [
    'キャベツを細切りにする。',
    '塩をふってもみ、しんなりするまで5分おく。',
    '水気をしぼって、器に盛る。',
  ],
  namul: [
    'もやしのひげ根を除き、さっとゆでて湯を切る。',
    '塩と少量の油を混ぜる。',
    '冷まして、器に盛る。',
  ],
  miso: [
    'わかめは水で戻し、長ねぎは小口切りにする。',
    '鍋の湯を煮立たせ、わかめを入れる。',
    '火を弱めてみそを溶き、長ねぎをのせて火を止める。',
  ],
  tonjiru: [
    '大根、にんじん、ごぼうはいちょう切り、長ねぎは斜め切りにする。',
    '豚こま肉を炒め、野菜と水を加えてやわらかくなるまで煮る。',
    '火を弱めてみそを溶き、長ねぎを加えて火を止める。',
  ],
  wakame: [
    'わかめは水で戻し、長ねぎは小口切りにする。',
    '鍋の湯にわかめを入れて温める。',
    '塩で味をつけ、長ねぎをのせる。',
  ],
  kakitama: [
    '長ねぎは小口切りにし、卵は溶いておく。',
    '鍋の湯を煮立たせ、塩で味をつける。',
    '溶き卵を回し入れ、ふわっと固まったら長ねぎをのせて火を止める。',
  ],
}

/** 気分は重複してよい。どの気分でも、主菜・副菜・汁物が1品以上あるように振っている。 */
const dishMoods: Record<string, MoodId[]> = {
  'chicken-salt': ['light', 'lightHearty'],
  teriyaki: ['lightHearty', 'cozy', 'punch'],
  'ginger-pork': ['punch'],
  'stir-fry': ['light'],
  'meat-udon': ['lightHearty', 'cozy'],
  'mild-curry': ['rich'],
  'curry-udon': ['rich'],
  'mapo-tofu': ['rich', 'punch'],
  'saba-miso': ['rich', 'cozy'],
  salmon: ['light', 'lightHearty'],
  'salmon-rice': ['light', 'cozy'],
  hamburg: ['punch'],
  nikujaga: ['lightHearty', 'rich', 'cozy'],
  'rolled-egg': ['light', 'lightHearty', 'cozy'],
  spinach: ['light'],
  kinpira: ['lightHearty', 'rich', 'punch'],
  'potato-salad': ['lightHearty', 'rich'],
  hiyayakko: ['light'],
  hijiki: ['lightHearty', 'rich', 'cozy'],
  cabbage: ['light'],
  namul: ['light', 'punch'],
  miso: ['light', 'lightHearty', 'cozy'],
  tonjiru: ['lightHearty', 'rich', 'punch', 'cozy'],
  wakame: ['light'],
  kakitama: ['light', 'lightHearty', 'cozy'],
}

export const dishes: Dish[] = dishDrafts.map((draft) => {
  const steps = recipes[draft.id]
  const dishMood = dishMoods[draft.id]
  if (!steps) {
    throw new Error(`作り方がありません: ${draft.id}`)
  }
  if (!dishMood || dishMood.length === 0) {
    throw new Error(`気分がありません: ${draft.id}`)
  }
  return { ...draft, steps, moods: dishMood }
})

/** その曜日に最初から出す候補。お気に入りは、同じ区分でここに無くても追加で出せる。 */
export const dayChoices: Record<WeekdayId, Record<CourseId, string[]>> = {
  mon: {
    main: ['chicken-salt', 'ginger-pork', 'teriyaki', 'hamburg', 'nikujaga', 'stir-fry'],
    side: ['rolled-egg', 'spinach', 'cabbage', 'hiyayakko', 'kinpira'],
    soup: ['miso', 'wakame', 'kakitama', 'tonjiru'],
  },
  tue: {
    main: ['meat-udon', 'stir-fry', 'ginger-pork', 'mapo-tofu', 'saba-miso', 'salmon'],
    side: ['namul', 'kinpira', 'potato-salad', 'hijiki', 'cabbage'],
    soup: ['tonjiru', 'miso', 'wakame', 'kakitama'],
  },
  wed: {
    main: ['mild-curry', 'mapo-tofu', 'chicken-salt', 'hamburg', 'curry-udon', 'nikujaga'],
    side: ['spinach', 'hiyayakko', 'rolled-egg', 'kinpira', 'potato-salad'],
    soup: ['wakame', 'miso', 'tonjiru', 'kakitama'],
  },
  thu: {
    main: ['curry-udon', 'salmon-rice', 'stir-fry', 'saba-miso', 'teriyaki', 'meat-udon'],
    side: ['hijiki', 'cabbage', 'potato-salad', 'namul', 'hiyayakko'],
    soup: ['miso', 'kakitama', 'wakame', 'tonjiru'],
  },
  fri: {
    main: ['salmon', 'ginger-pork', 'hamburg', 'mapo-tofu', 'mild-curry', 'salmon-rice'],
    side: ['rolled-egg', 'kinpira', 'hiyayakko', 'spinach', 'namul'],
    soup: ['kakitama', 'miso', 'tonjiru', 'wakame'],
  },
}

export const defaultSelection: MenuSelection = {
  mon: { main: 'chicken-salt', side: 'rolled-egg', soup: 'miso' },
  tue: { main: 'meat-udon', side: 'namul', soup: 'tonjiru' },
  wed: { main: 'mild-curry', side: 'spinach', soup: 'wakame' },
  thu: { main: 'curry-udon', side: 'hijiki', soup: 'miso' },
  fri: { main: 'salmon', side: 'hiyayakko', soup: 'kakitama' },
}

/** 区分ごとの「別のメニュー」で順に入れ替える、平日5日分。1件目が最初の献立。 */
export const menuSets: { name: string; selection: MenuSelection }[] = [
  { name: '定番', selection: defaultSelection },
  {
    name: '魚多め',
    selection: {
      mon: { main: 'saba-miso', side: 'hijiki', soup: 'miso' },
      tue: { main: 'salmon', side: 'spinach', soup: 'wakame' },
      wed: { main: 'teriyaki', side: 'cabbage', soup: 'kakitama' },
      thu: { main: 'salmon-rice', side: 'hiyayakko', soup: 'miso' },
      fri: { main: 'ginger-pork', side: 'namul', soup: 'tonjiru' },
    },
  },
  {
    name: '煮込み',
    selection: {
      mon: { main: 'nikujaga', side: 'kinpira', soup: 'tonjiru' },
      tue: { main: 'mapo-tofu', side: 'hiyayakko', soup: 'miso' },
      wed: { main: 'mild-curry', side: 'potato-salad', soup: 'wakame' },
      thu: { main: 'curry-udon', side: 'cabbage', soup: 'kakitama' },
      fri: { main: 'meat-udon', side: 'namul', soup: 'miso' },
    },
  },
]

export type DayOffers = Record<WeekdayId, Record<CourseId, string[]>>

const dishMap = new Map(dishes.map((dish) => [dish.id, dish]))

export function copySelection(source: MenuSelection): MenuSelection {
  return {
    mon: { ...source.mon },
    tue: { ...source.tue },
    wed: { ...source.wed },
    thu: { ...source.thu },
    fri: { ...source.fri },
  }
}

export function freshSelection(): MenuSelection {
  const blank = (): DayMenu => ({ main: null, side: null, soup: null })
  return { mon: blank(), tue: blank(), wed: blank(), thu: blank(), fri: blank() }
}

/** ほかの曜日で、同じ区分として選ばれている料理。 */
export function takenOnOtherDays(selection: MenuSelection, course: CourseId, day: WeekdayId): string[] {
  return weekdays.flatMap((item) => {
    if (item.id === day) return []
    const id = selection[item.id][course]
    return id ? [id] : []
  })
}

/** ほかの曜日で選ばれた料理を除いて、その日の候補を作る。 */
export function offerIdsAvoidingTaken(
  day: WeekdayId,
  course: CourseId,
  picked: string | null,
  previousIds: string[],
  blockedIds: string[],
  preferUnseen: boolean,
  mood: MoodId | null = null,
): string[] {
  const blocked = new Set(blockedIds)
  const pool = dishes
    .filter((dish) => {
      if (dish.course !== course) return false
      if (dish.id === picked) return true
      if (blocked.has(dish.id)) return false
      if (mood && !dish.moods.includes(mood)) return false
      return true
    })
    .map((dish) => dish.id)
  const allowed = new Set(pool)
  const prev = previousIds.filter((id) => allowed.has(id) && id !== picked)
  const prevSet = new Set(previousIds)
  const rest = pool.filter((id) => id !== picked && !prev.includes(id))
  const unseen = rest.filter((id) => !prevSet.has(id))
  const seen = rest.filter((id) => prevSet.has(id))
  const ordered = preferUnseen
    ? [...(picked ? [picked] : []), ...unseen, ...prev]
    : [...(picked ? [picked] : []), ...prev, ...unseen, ...seen]
  const count = dayChoices[day][course].length
  return ordered.filter((id, index, list) => list.indexOf(id) === index).slice(0, count)
}

/** 1つの区分について、全曜日の候補から、ほかの日で選んだ料理を外す。 */
export function offersAvoidingTaken(
  selection: MenuSelection,
  previous: DayOffers,
  course: CourseId,
  dayMoods: DayMoods = freshMoods(),
): DayOffers {
  const next: DayOffers = {
    mon: { ...previous.mon },
    tue: { ...previous.tue },
    wed: { ...previous.wed },
    thu: { ...previous.thu },
    fri: { ...previous.fri },
  }
  for (const day of weekdays) {
    next[day.id] = {
      ...next[day.id],
      [course]: offerIdsAvoidingTaken(
        day.id,
        course,
        selection[day.id][course],
        previous[day.id][course],
        takenOnOtherDays(selection, course, day.id),
        false,
        dayMoods[day.id],
      ),
    }
  }
  return next
}

export function freshOffers(): DayOffers {
  return {
    mon: { main: [...dayChoices.mon.main], side: [...dayChoices.mon.side], soup: [...dayChoices.mon.soup] },
    tue: { main: [...dayChoices.tue.main], side: [...dayChoices.tue.side], soup: [...dayChoices.tue.soup] },
    wed: { main: [...dayChoices.wed.main], side: [...dayChoices.wed.side], soup: [...dayChoices.wed.soup] },
    thu: { main: [...dayChoices.thu.main], side: [...dayChoices.thu.side], soup: [...dayChoices.thu.soup] },
    fri: { main: [...dayChoices.fri.main], side: [...dayChoices.fri.side], soup: [...dayChoices.fri.soup] },
  }
}

export function sameSelection(a: MenuSelection, b: MenuSelection): boolean {
  return weekdays.every((day) =>
    courses.every((course) => a[day.id][course.id] === b[day.id][course.id]),
  )
}

function offerIdsFor(
  day: WeekdayId,
  course: CourseId,
  picked: string | null,
  previousIds: string[],
): string[] {
  const count = dayChoices[day][course].length
  const prev = new Set(previousIds)
  const pool = dishes.filter((dish) => dish.course === course).map((dish) => dish.id)
  const rest = pool.filter((id) => id !== picked)
  const unseen = rest.filter((id) => !prev.has(id))
  const seen = rest.filter((id) => prev.has(id))
  const ids = [...(picked ? [picked] : []), ...unseen, ...seen].filter(
    (id, index, list) => list.indexOf(id) === index,
  )
  return ids.slice(0, count)
}

/** 選んだ料理を先頭にし、前回出ていない料理を優先して候補を組み直す。 */
export function offersForSelection(selection: MenuSelection, previous: DayOffers): DayOffers {
  const next = freshOffers()
  for (const day of weekdays) {
    for (const course of courses) {
      next[day.id][course.id] = offerIdsFor(
        day.id,
        course.id,
        selection[day.id][course.id],
        previous[day.id][course.id],
      )
    }
  }
  return next
}

/** 1つの区分だけ、候補を組み直す。ほかの区分の候補はそのまま。 */
export function offersForCourse(
  selection: MenuSelection,
  previous: DayOffers,
  course: CourseId,
): DayOffers {
  const next = freshOffers()
  for (const day of weekdays) {
    for (const item of courses) {
      next[day.id][item.id] =
        item.id === course
          ? offerIdsFor(day.id, course, selection[day.id][course], previous[day.id][course])
          : [...previous[day.id][item.id]]
    }
  }
  return next
}

export function dishById(id: string): Dish {
  const dish = dishMap.get(id)
  if (!dish) {
    throw new Error(`不明な料理です: ${id}`)
  }
  return dish
}

export function knownDishIds(ids: string[]): string[] {
  return ids.filter((id) => dishMap.has(id))
}

export function ingredientKey(item: Pick<Ingredient, 'name' | 'unit'>): string {
  return `${item.name}|${item.unit}`
}

/** その日の候補と、同じ区分で候補に無いお気に入り。選択中の料理は候補の先頭に残す。 */
export function dishesForDay(
  day: WeekdayId,
  course: CourseId,
  favorites: string[],
  selectedId: string | null,
  offerIds?: string[],
  blockedIds: string[] = [],
  mood: MoodId | null = null,
) {
  const blocked = new Set(blockedIds)
  const matchesMood = (id: string) => {
    if (!mood || id === selectedId) return true
    const dish = dishMap.get(id)
    return !!dish && dish.moods.includes(mood)
  }
  const fixedIds = [...(offerIds ?? dayChoices[day][course])].filter(
    (id) => (id === selectedId || !blocked.has(id)) && matchesMood(id),
  )
  const selected = selectedId ? dishMap.get(selectedId) : undefined
  if (selected && selected.course === course && selectedId && !fixedIds.includes(selectedId)) {
    fixedIds.unshift(selectedId)
  }
  const extraIds: string[] = []
  for (const id of favorites) {
    const dish = dishMap.get(id)
    if (!dish || dish.course !== course || blocked.has(id) || fixedIds.includes(id) || extraIds.includes(id)) continue
    if (!matchesMood(id)) continue
    extraIds.push(id)
  }
  return {
    fixed: fixedIds.map((id) => dishById(id)),
    extra: extraIds.map((id) => dishById(id)),
  }
}

/** 2人分の量を、選んだ人数に直す。0にはしない。 */
export function scaleQuantity(quantity: number, servings: number): number {
  const people = servingChoices.includes(servings as (typeof servingChoices)[number]) ? servings : baseServings
  const rounded = Math.round((quantity * people) / baseServings)
  if (quantity > 0 && rounded < 1) return 1
  return rounded
}

/** 選んだ主菜・副菜・汁物の材料を足す。消した行は戻さない。量は人数で変える。 */
export function buildShoppingList(selection: MenuSelection, removed: string[], servings = baseServings): ShopLine[] {
  const lines = new Map<string, ShopLine>()
  for (const day of weekdays) {
    for (const course of courses) {
      const id = selection[day.id][course.id]
      if (!id) continue
      const dish = dishById(id)
      for (const ingredient of dish.ingredients) {
        const key = ingredientKey(ingredient)
        if (removed.includes(key)) continue
        const current = lines.get(key)
        if (!current) {
          lines.set(key, {
            key,
            name: ingredient.name,
            quantity: ingredient.quantity,
            unit: ingredient.unit,
            category: ingredient.category,
          })
        } else if (ingredient.once) {
          current.quantity = Math.max(current.quantity, ingredient.quantity)
        } else {
          current.quantity += ingredient.quantity
        }
      }
    }
  }
  return [...lines.values()].map((line) => ({
    ...line,
    quantity: scaleQuantity(line.quantity, servings),
  }))
}

export function shoppingNotes(selection: MenuSelection, servings = baseServings): string[] {
  const selected = weekdays.flatMap((day) =>
    courses.flatMap((course) => {
      const id = selection[day.id][course.id]
      return id ? [id] : []
    }),
  )
  const people = servingChoices.includes(servings as (typeof servingChoices)[number]) ? servings : baseServings
  const notes = [
    `分量は${people}人分です。塩、しょうゆ、油、みそ、酒、砂糖、だし、ごはんは、家にあるものとして入れていません。`,
    '肉、魚、卵、豆腐、野菜の多くは、選んだ日数と人数で足します。わかめ、ひじき、長ねぎ、カレールウは、何日選んでも日数では足さず、人数ぶんだけにします。',
  ]
  const hasCurry = selected.includes('mild-curry')
  const hasCurryUdon = selected.includes('curry-udon')
  if (hasCurry && hasCurryUdon) {
    notes.push('カレーうどんは甘口カレーの余りを使うので、カレールウは甘口カレーの分だけです。')
  } else if (hasCurryUdon) {
    notes.push('カレーうどんはカレーの余りを使う想定です。余りが無いときは、甘口カレーも選ぶとルウが足ります。')
  }
  return notes
}

export function amountLabel(line: Pick<ShopLine, 'quantity' | 'unit'>): string {
  return `${line.quantity}${line.unit}`
}
