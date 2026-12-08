import type { MouseEvent } from 'react'
import type { Project } from './data/projects'
import type { PageId } from './components/Header'

export type CaseStudyId = NonNullable<Project['caseStudyId']>

export interface LocationState {
  page: PageId
  caseStudy: CaseStudyId | null
}

/** 古い #about 形式のURLを、ファイルとして配れる /about に載せ替える */
export function redirectLegacyHash() {
  const raw = window.location.hash.replace(/^#\/?/, '')
  if (!raw) return
  const path = raw === 'coding' ? '/' : `/${raw}`
  window.location.replace(path)
}

export function parseLocation(): LocationState {
  const raw = window.location.pathname.replace(/^\/+|\/+$/g, '')
  if (raw === 'works/gomi-biyori' || raw === 'works/yoru-gohan') {
    const caseStudy = raw.replace('works/', '') as CaseStudyId
    return { page: 'other', caseStudy }
  }
  if (raw === 'other' || raw === 'about') {
    return { page: raw, caseStudy: null }
  }
  return { page: 'coding', caseStudy: null }
}

export function pathFor(page: PageId, caseStudy?: CaseStudyId | null) {
  if (caseStudy) return `/works/${caseStudy}`
  if (page === 'coding') return '/'
  return `/${page}`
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
