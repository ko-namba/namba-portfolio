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
        ← Other に戻る
      </a>
      <span className="case-study-label">UX Prototype</span>
      <MarkdownDocument source={source} slots={{ app: <YoruGohanPrototype /> }} />
    </article>
  )
}

export default CaseStudyYoruGohan
