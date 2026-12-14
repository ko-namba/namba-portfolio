/** 折り返しで割らない語句にする */
function phrase(text: string) {
  return [...text].join('\u2060')
}

/** 1作品のデータの形 */
export interface Project {
  id: number
  title: string
  label: string
  /** 自分が担当した内容。空ならカードに出さない */
  contribution: string
  /** 外部サイトのURL（ケーススタディのときは省略可） */
  url?: string
  /** 内部ケーススタディのID（あるとカードからページへ移動） */
  caseStudyId?: 'gomi-biyori' | 'yoru-gohan'
  /** サムネイル画像（public 配下） */
  image?: string
  /** リポジトリURL（任意） */
  githubUrl?: string
  category: 'web' | 'other'
}

/** 作品一覧 */
export const projects: Project[] = [
  {
    id: 11,
    title: 'yoru-Gohan',
    label: '画面設計・実装',
    contribution: '曜日ごとに主菜・副菜・汁物を選ぶと、買い物リストが1つになる。その場で操作できる',
    caseStudyId: 'yoru-gohan',
    image: '/works/yoru-gohan/thumb.jpg',
    category: 'other',
  },
  {
    id: 7,
    title: 'ごみ日和',
    label: '画面設計',
    contribution: '調査から画面デザインまで。登録を求めず、出し忘れを責めない',
    caseStudyId: 'gomi-biyori',
    image: '/works/gomi-biyori/thumb.jpg',
    category: 'other',
  },
  {
    id: 1,
    title: 'MoneyMind',
    label: '公開アプリ',
    contribution:
      '「ランチ500円」と書くと、金額とカテゴリに分けて記録する。Next.jsで画面、保存、文章の読み取りまで一人で実装して公開',
    url: 'https://moneymind-ai-zeta.vercel.app',
    image: '/works/moneymind.jpg',
    githubUrl: 'https://github.com/ko-namba/moneymind-ai',
    category: 'other',
  },
  {
    id: 8,
    title: 'クレリライフ（ご葬儀）',
    label: '公開LP',
    contribution: `費用、不安、声へページ内で移動し、${phrase('見出しの上に余白を残して止まる')}。${phrase('狭い画面では')}、セットのアイコンと文字を${phrase('幅に合わせて縮める')}。`,
    url: 'https://www.cleri-net.or.jp/cleri-life/sougi/',
    image: '/works/sougi.jpg',
    category: 'web',
  },
  {
    id: 9,
    title: 'クレリライフ（相続税）',
    label: '公開LP',
    contribution: `相続人、税額、不動産、知識へページ内で移動し、${phrase('見出しの上に余白を残して止まる')}。${phrase('狭い画面では')}、本文の文字を${phrase('幅に合わせて縮める')}。`,
    url: 'https://www.cleri-net.or.jp/cleri-life/souzokuzei/',
    image: '/works/souzokuzei.jpg',
    category: 'web',
  },
  {
    id: 10,
    title: 'デバンダス.net',
    label: '公開LP',
    contribution:
      `登録と依頼の2つの導線を分ける。質問は開閉し、ページ内の移動は上の画像を読み終えてから${phrase('位置を決める')}。`,
    url: 'https://kumikatsu.kobe.coop/debandas/',
    image: '/works/debandas.jpg',
    category: 'web',
  },
  {
    id: 2,
    title: '平和を未来へつなぐメッセージ',
    label: '公開LP',
    contribution:
      `431件のメッセージは、最初は一部だけ表示する。${phrase('はみ出した')}文だけ全文を開き、${phrase('背景は20種類を繰り返す')}。`,
    url: 'https://kumikatsu.kobe.coop/heiwavoice/',
    image: '/works/heiwavoice.jpg',
    category: 'web',
  },
  {
    id: 3,
    title: 'こどもの100か月',
    label: '公開LP',
    contribution:
      `誕生前から8歳まで、5つのタブで中身を切り替える。選んだタブだけ、${phrase('幅と文字が大きくなる')}。`,
    url: 'https://www.kobe.coop.or.jp/special/100months/',
    image: '/works/100months.jpg',
    category: 'web',
  },
  {
    id: 4,
    title: 'ミールキット',
    label: '公開LP',
    contribution:
      `週替わりメニューは毎週更新する想定だったので、${phrase('その部分')}は${phrase('コンポーネントにして')}更新しやすくしました。いつ本番へ上げても、${phrase('指定した時刻')}に切り替わるようにしています。`,
    url: 'https://maikuru.coop-kobe.net/mealkit/',
    image: '/works/mealkit.jpg',
    category: 'web',
  },
  {
    id: 5,
    title: 'クレリライフ（納骨）',
    label: '公開LP',
    contribution: `樹木葬と海帰葬へページ内で移動し、${phrase('見出しの上に余白を残して止まる')}。${phrase('狭い画面では')}、背景に重ねた色を外す。`,
    url: 'https://www.cleri-net.or.jp/cleri-life/noukotsu/',
    image: '/works/noukotsu.jpg',
    category: 'web',
  },
  {
    id: 6,
    title: 'クレリライフ（家族葬）',
    label: '公開LP',
    contribution: `長所と短所、スタッフの声、組合員の声へ${phrase('ページ内で移動し')}、${phrase('見出しの上に余白を残して止まる')}。${phrase('狭い画面では')}、写真の見せる位置を${phrase('幅に合わせる')}。`,
    url: 'https://www.cleri-net.or.jp/cleri-life/family-funeral/',
    image: '/works/family-funeral.jpg',
    category: 'web',
  },
]

/** プロフィールの先頭で見せる作品。公開LP、画面設計、操作できる試作 */
const spotlightOrder = [10, 7, 11]

export const spotlightProjects = spotlightOrder.flatMap((id) => {
  const found = projects.find((project) => project.id === id)
  return found ? [found] : []
})
