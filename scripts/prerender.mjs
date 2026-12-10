// Runs after both builds (see "build" in package.json): puts the home page's HTML
// into dist/index.html, then deletes the server build, which isn't deployed.
import { createHash } from 'node:crypto'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const serverEntry = pathToFileURL(`${root}/dist-ssr/entry-server.js`).href
const { render } = await import(serverEntry)

const file = `${root}/dist/index.html`
const html = readFileSync(file, 'utf8')
const empty = '<div id="root"></div>'
if (!html.includes(empty)) throw new Error(`prerender: ${empty} not found in dist/index.html`)

// The inline script in index.html only runs if its hash is in the CSP (vercel.json).
// Fail the build if someone edits one without the other.
for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  const hash = `sha256-${createHash('sha256').update(code).digest('base64')}`
  if (!readFileSync(`${root}/vercel.json`, 'utf8').includes(`'${hash}'`)) {
    throw new Error(`prerender: inline script changed; put '${hash}' in script-src in vercel.json`)
  }
}

writeFileSync(file, html.replace(empty, `<div id="root">${render()}</div>`))
rmSync(`${root}/dist-ssr`, { recursive: true, force: true })
console.log('prerender: home page written into dist/index.html')
