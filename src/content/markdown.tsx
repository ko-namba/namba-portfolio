import { Fragment, type ReactNode } from 'react'

type Block =
  | { type: 'h1'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'slot'; id: string }

function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n/g, '\n').trim().split('\n')
  const chunks: string[][] = []
  let current: string[] = []
  for (const line of lines) {
    if (line.trim() === '') {
      if (current.length) chunks.push(current)
      current = []
    } else {
      current.push(line.trim())
    }
  }
  if (current.length) chunks.push(current)
  return chunks.map(classify)
}

function classify(lines: string[]): Block {
  const first = lines[0]
  if (first === '{{app}}') return { type: 'slot', id: 'app' }
  if (first.startsWith('### ')) return { type: 'h3', text: first.slice(4) }
  if (first.startsWith('## ')) return { type: 'h2', text: first.slice(3) }
  if (first.startsWith('# ')) return { type: 'h1', text: first.slice(2) }
  if (lines.every((line) => line.startsWith('> '))) {
    return { type: 'quote', text: lines.map((line) => line.slice(2)).join('') }
  }
  if (lines.every((line) => line.startsWith('|')) && lines.length >= 2) {
    const cells = lines
      .filter((line) => !/^\|\s*-+/.test(line))
      .map((line) =>
        line
          .split('|')
          .slice(1, -1)
          .map((cell) => cell.trim()),
      )
    const [headers, ...rows] = cells
    return { type: 'table', headers: headers ?? [], rows }
  }
  if (lines.every((line) => /^\d+\.\s/.test(line))) {
    return { type: 'ol', items: lines.map((line) => line.replace(/^\d+\.\s/, '')) }
  }
  if (lines.every((line) => line.startsWith('- '))) {
    return { type: 'ul', items: lines.map((line) => line.slice(2)) }
  }
  return { type: 'p', text: lines.join('') }
}

function inline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*/g
  let last = 0
  let match: RegExpExecArray | null
  let index = 0
  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      nodes.push(<Fragment key={`t${index}`}>{text.slice(last, match.index)}</Fragment>)
      index += 1
    }
    nodes.push(<strong key={`b${index}`}>{match[1]}</strong>)
    index += 1
    last = match.index + match[0].length
  }
  if (last < text.length) nodes.push(<Fragment key={`t${index}`}>{text.slice(last)}</Fragment>)
  return nodes
}

function ListItem({ text, meta }: { text: string; meta: boolean }) {
  const labeled = text.match(/^\*\*(.+?)\*\*\s*(.*)$/)
  if (meta && labeled) {
    return (
      <li>
        <span className="label">{labeled[1]}</span>
        <span>{inline(labeled[2])}</span>
      </li>
    )
  }
  return <li>{inline(text)}</li>
}

function renderBlock(block: Block, key: number, slots: Record<string, ReactNode>, meta: boolean) {
  if (block.type === 'slot') return <Fragment key={key}>{slots[block.id] ?? null}</Fragment>
  if (block.type === 'h1') {
    return (
      <h1 key={key} className="case-study-title">
        {block.text}
      </h1>
    )
  }
  if (block.type === 'h2') return <h2 key={key}>{block.text}</h2>
  if (block.type === 'h3') return <h3 key={key}>{block.text}</h3>
  if (block.type === 'quote') {
    return (
      <blockquote key={key} className="case-study-quote">
        {inline(block.text)}
      </blockquote>
    )
  }
  if (block.type === 'ul') {
    return (
      <ul key={key} className={meta ? 'case-study-meta' : undefined}>
        {block.items.map((item) => (
          <ListItem key={item} text={item} meta={meta} />
        ))}
      </ul>
    )
  }
  if (block.type === 'ol') {
    const principles = block.items.every((item) => item.startsWith('**'))
    return (
      <ol key={key} className={principles ? 'case-study-principles' : undefined}>
        {block.items.map((item) => (
          <ListItem key={item} text={item} meta={false} />
        ))}
      </ol>
    )
  }
  if (block.type === 'table') {
    return (
      <div key={key} className="case-study-table-wrap">
        <table className="case-study-table">
          <thead>
            <tr>
              {block.headers.map((header) => (
                <th key={header}>{inline(header)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.join('|')}>
                {row.map((cell, index) => (
                  <td key={`${cell}-${index}`}>{inline(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return (
    <p key={key} className={meta ? 'case-study-lead' : undefined}>
      {inline(block.text)}
    </p>
  )
}

/** ケーススタディの説明文。最初の見出しより前は導入、以降は節に分ける。 */
export function MarkdownDocument({
  source,
  slots = {},
}: {
  source: string
  slots?: Record<string, ReactNode>
}) {
  const blocks = parseBlocks(source)
  const hero: Block[] = []
  const sections: Block[][] = []
  for (const block of blocks) {
    if (block.type === 'h2') sections.push([block])
    else if (sections.length === 0) hero.push(block)
    else sections[sections.length - 1].push(block)
  }

  let leadDone = false
  return (
    <>
      <header className="case-study-hero">
        {hero.map((block, index) => {
          const isLead = block.type === 'p' && !leadDone
          if (isLead) leadDone = true
          return renderBlock(block, index, slots, isLead || block.type === 'ul')
        })}
      </header>
      {sections.map((section) => (
        <section key={section[0].type === 'h2' ? section[0].text : 'section'} className="case-study-section">
          {section.map((block, index) => renderBlock(block, index, slots, false))}
        </section>
      ))}
    </>
  )
}

/** アプリ内の使い方。見出しは使わず、本文と箇条書きだけを出す。 */
export function MarkdownPlain({ source }: { source: string }) {
  const blocks = parseBlocks(source).filter((block) => block.type !== 'h1' && block.type !== 'slot')
  return (
    <div className="yg-guide">
      {blocks.map((block, index) => renderBlock(block, index, {}, false))}
    </div>
  )
}
