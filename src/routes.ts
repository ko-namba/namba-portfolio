import type { MouseEvent } from 'react'
import type { Project } from './data/projects'
import type { PageId } from './components/Header'
import { sitePages } from './sitePages'

export type CaseStudyId = NonNullable<Project['caseStudyId']>

export interface LocationState {
  page: PageId
  caseStudy: CaseStudyId | null
}

/** 古い #about 形式だけを、ファイルとして配れるパスへ載せ替える */
const legacyPaths: Record<string, string> = Object.fromEntries(
  sitePages.flatMap((item) => (item.legacy ? [[item.legacy, item.path]] : [])),
)

/** 許可したパスだけ移動する。移動したときは true（画面の描画はしない） */
export function redirectLegacyHash(): boolean {
  const raw = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  const path = legacyPaths[raw]
  if (!path) return false
  window.location.replace(path)
  return true
}

export function parseLocation(): LocationState {
  const raw = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const path = raw === '' ? '/' : `/${raw}`
  const found = sitePages.find((item) => item.path === path)
  if (!found) return { page: 'about', caseStudy: null }
  return { page: found.page, caseStudy: found.caseStudy }
}

export function titleFor(location: LocationState): string {
  const found = sitePages.find(
    (item) => item.page === location.page && item.caseStudy === location.caseStudy,
  )
  return found?.title ?? sitePages[0].title
}

export function pathFor(page: PageId, caseStudy?: CaseStudyId | null) {
  if (caseStudy) return `/works/${caseStudy}`
  const found = sitePages.find((item) => item.page === page && item.caseStudy === null)
  return found?.path ?? '/'
}

export function navigate(path: string) {
  if (window.location.pathname === path) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.history.pushState(null, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

/** JSが動くときは画面を切り替え、動かないときは href のページを開く */
export function onLinkClick(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }
  event.preventDefault()
  navigate(event.currentTarget.pathname)
}
