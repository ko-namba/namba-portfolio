import source from '../content/yoru-gohan.md?raw'
import { MarkdownDocument } from '../content/markdown'
import { onLinkClick, pathFor } from '../routes'
import YoruGohanPrototype from './YoruGohanPrototype'
import './CaseStudyGomiBiyori.css'
import './YoruGohanPrototype.css'

function CaseStudyYoruGohan() {
  return (
    <article className="case-study case-study-yoru">
      <a className="case-study-back" href={pathFor('other')} onClick={onLinkClick}>
        ← 自分で設計した画面へ
      </a>
      <span className="case-study-label">画面設計・実装</span>
      <MarkdownDocument source={source} slots={{ app: <YoruGohanPrototype /> }} />
    </article>
  )
}

export default CaseStudyYoruGohan
