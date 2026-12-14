import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { sitePages } from '../src/sitePages.ts'

const dist = path.resolve('dist')

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const serverEntry = path.join(dist, 'server', 'entry-server.js')
const { render } = await import(pathToFileURL(serverEntry).href)

for (const route of sitePages) {
  globalThis.window = {
    location: { pathname: route.path, hash: '' },
  }
  const appHtml = render()
  if (!appHtml.includes(route.expect)) {
    throw new Error(`${route.path} のHTMLに「${route.expect}」がありません`)
  }
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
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
