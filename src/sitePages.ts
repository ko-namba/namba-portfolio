/** 画面のURL・タイトル・古い#URL。App とビルド時のHTML書き出しが同じ一覧を使う。 */
export const sitePages = [
  {
    path: '/',
    page: 'coding',
    caseStudy: null,
    title: 'Namba Koki Portfolio',
    expect: 'Webページ（LP）制作',
    legacy: 'coding',
  },
  {
    path: '/other',
    page: 'other',
    caseStudy: null,
    title: '個人制作物 | Namba Koki Portfolio',
    expect: '個人制作物',
    legacy: 'other',
  },
  {
    path: '/about',
    page: 'about',
    caseStudy: null,
    title: 'About | Namba Koki Portfolio',
    expect: '難波 昂輝',
    legacy: 'about',
  },
  {
    path: '/works/gomi-biyori',
    page: 'other',
    caseStudy: 'gomi-biyori',
    title: 'ごみ日和 | Namba Koki Portfolio',
    expect: 'ごみ日和',
    legacy: 'works/gomi-biyori',
  },
  {
    path: '/works/yoru-gohan',
    page: 'other',
    caseStudy: 'yoru-gohan',
    title: 'yoru-Gohan | Namba Koki Portfolio',
    expect: 'yoru-Gohan',
    legacy: 'works/yoru-gohan',
  },
] as const
