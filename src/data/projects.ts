/** 1作品のデータの形 */
export interface Project {
  id: number
  title: string
  label: string
  /** 自分が担当した内容 */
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
    label: 'UX Prototype',
    contribution: '課題整理から画面まで自分で制作。主菜・副菜・汁物、作り方、買い物リスト',
    caseStudyId: 'yoru-gohan',
    image: '/works/yoru-gohan/thumb.jpg',
    category: 'other',
  },
  {
    id: 7,
    title: 'ごみ日和',
    label: 'UX Case Study',
    contribution: '調査、課題整理、画面デザインまで自分で制作',
    caseStudyId: 'gomi-biyori',
    image: '/works/gomi-biyori/thumb.jpg',
    category: 'other',
  },
  {
    id: 1,
    title: 'MoneyMind',
    label: 'AI App',
    contribution: '画面、API、データベースまで一人で実装して公開',
    url: 'https://moneymind-ai-zeta.vercel.app',
    image: '/works/moneymind.jpg',
    githubUrl: 'https://github.com/ko-namba/moneymind-ai',
    category: 'other',
  },
  {
    id: 8,
    title: 'クレリライフ（ご葬儀）',
    label: 'LP',
    contribution: 'カンプを実装。費用・不安・声へのページ内移動とスマホ表示',
    url: 'https://www.cleri-net.or.jp/cleri-life/sougi/',
    image: '/works/sougi.jpg',
    category: 'web',
  },
  {
    id: 9,
    title: 'クレリライフ（相続税）',
    label: 'LP',
    contribution: 'カンプを実装。項目ごとのページ内移動とスマホ表示',
    url: 'https://www.cleri-net.or.jp/cleri-life/souzokuzei/',
    image: '/works/souzokuzei.jpg',
    category: 'web',
  },
  {
    id: 10,
    title: 'デバンダス.net',
    label: 'LP',
    contribution: 'カンプを実装。登録・依頼の導線、質問の開閉、スマホ表示',
    url: 'https://kumikatsu.kobe.coop/debandas/',
    image: '/works/debandas.jpg',
    category: 'web',
  },
  {
    id: 2,
    title: '平和を未来へつなぐメッセージ',
    label: 'LP',
    contribution: 'カンプを HTML / CSS / JavaScript で実装。スマホ表示まで対応',
    url: 'https://kumikatsu.kobe.coop/heiwavoice/',
    image: '/works/heiwavoice.jpg',
    category: 'web',
  },
  {
    id: 3,
    title: 'こどもの100か月',
    label: 'LP',
    contribution: 'カンプを HTML / CSS / JavaScript で実装。スマホ表示まで対応',
    url: 'https://www.kobe.coop.or.jp/special/100months/',
    image: '/works/100months.jpg',
    category: 'web',
  },
  {
    id: 4,
    title: 'ミールキット',
    label: 'LP',
    contribution: 'カンプを HTML / CSS / JavaScript で実装。スマホ表示まで対応',
    url: 'https://maikuru.coop-kobe.net/mealkit/',
    image: '/works/mealkit.jpg',
    category: 'web',
  },
  {
    id: 5,
    title: 'クレリライフ（納骨）',
    label: 'LP',
    contribution: 'カンプを HTML / CSS / JavaScript で実装。スマホ表示まで対応',
    url: 'https://www.cleri-net.or.jp/cleri-life/noukotsu/',
    image: '/works/noukotsu.jpg',
    category: 'web',
  },
  {
    id: 6,
    title: 'クレリライフ（家族葬）',
    label: 'LP',
    contribution: 'カンプを HTML / CSS / JavaScript で実装。スマホ表示まで対応',
    url: 'https://www.cleri-net.or.jp/cleri-life/family-funeral/',
    image: '/works/family-funeral.jpg',
    category: 'web',
  },
]
