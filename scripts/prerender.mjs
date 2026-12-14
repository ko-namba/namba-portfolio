import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { sitePages } from '../src/sitePages.ts'

const dist = path.resolve('dist')
const origin = 'https://namba-portfolio.vercel.app'

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const serverEntry = path.join(dist, 'server', 'entry-server.js')
const { render } = await import(pathToFileURL(serverEntry).href)

function meta(html, attr, key, value) {
  const pattern = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`)
  const next = `<meta ${attr}="${key}" content="${value}" />`
  if (!pattern.test(html)) {
    throw new Error(`meta ${attr}="${key}" が index.html にありません`)
  }
  return html.replace(pattern, next)
}

for (const route of sitePages) {
  globalThis.window = {
    location: { pathname: route.path, hash: '' },
  }
  const appHtml = render()
  if (!appHtml.includes(route.expect)) {
    throw new Error(`${route.path} のHTMLに「${route.expect}」がありません`)
  }
  const pageUrl = route.path === '/' ? `${origin}/` : `${origin}${route.path}`
  const html = meta(
    meta(
      meta(
        template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
          .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`),
        'name',
        'description',
        route.description,
      ),
      'property',
      'og:title',
      route.title,
    ),
    'property',
    'og:description',
    route.description,
  ).replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${pageUrl}" />`,
  )
  const out =
    route.path === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, route.path, 'index.html')
  await mkdir(path.dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log('saved', path.relative(dist, out))
}

await rm(path.join(dist, 'server'), { recursive: true, force: true })
console.log('prerender done')
