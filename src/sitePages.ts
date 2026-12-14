/** 画面のURL・タイトル・古い#URL。App とビルド時のHTML書き出しが同じ一覧を使う。 */
export const sitePages = [
  {
    path: '/',
    page: 'about',
    caseStudy: null,
    title: '難波昂輝 | Web実装のポートフォリオ',
    description:
      '難波昂輝のポートフォリオ。制作会社でDTPを3年、Web実装を1年から担当しています。',
    expect: '難波 昂輝',
    legacy: 'about',
  },
  {
    path: '/about',
    page: 'about',
    caseStudy: null,
    title: '難波昂輝 | Web実装のポートフォリオ',
    description:
      '難波昂輝のポートフォリオ。制作会社でDTPを3年、Web実装を1年から担当しています。',
    expect: '難波 昂輝',
    legacy: '',
  },
  {
    path: '/lp',
    page: 'coding',
    caseStudy: null,
    title: '公開したLP | 難波昂輝',
    description:
      'デザイナーのカンプから実装した公開LP。ページ内の移動や、ボタンを押したあとの動きまで担当しています。',
    expect: '公開したLP',
    legacy: 'coding',
  },
  {
    path: '/other',
    page: 'other',
    caseStudy: null,
    title: '自分で設計した画面 | 難波昂輝',
    description: '課題の整理から自分で作った画面。ごみ日和、yoru-Gohan、MoneyMind。',
    expect: '自分で設計した画面',
    legacy: 'other',
  },
  {
    path: '/works/gomi-biyori',
    page: 'other',
    caseStudy: 'gomi-biyori',
    title: 'ごみ日和 | 難波昂輝',
    description:
      '初めてゴミ出しをする人向けの画面設計。調査から、アカウント登録をしない判断まで書いています。',
    expect: 'ごみ日和',
    legacy: 'works/gomi-biyori',
  },
  {
    path: '/works/yoru-gohan',
    page: 'other',
    caseStudy: 'yoru-gohan',
    title: 'yoru-Gohan | 難波昂輝',
    description: '平日5日分の献立と買い物リストを、その場で操作できる試作です。',
    expect: 'yoru-Gohan',
    legacy: 'works/yoru-gohan',
  },
] as const
