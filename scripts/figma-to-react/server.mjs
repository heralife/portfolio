// Figma 주소 → React 변환 화면. 내 PC에서만 동작한다.
// 실행: node scripts/figma-to-react/server.mjs  →  http://127.0.0.1:4310
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const PORT = 4310
const here = dirname(fileURLToPath(import.meta.url))
let busy = false

function parseFigmaUrl(value) {
  const url = new URL(value)
  const key = url.pathname.match(/^\/(?:design|file)\/([A-Za-z0-9]+)/)?.[1]
  const node = url.searchParams.get('node-id')?.match(/^(\d+)[-:](\d+)$/)
  if (url.hostname !== 'www.figma.com' || !key || !node) throw new Error('컴포넌트를 선택한 상태의 Figma 주소를 넣어 주세요. (node-id가 있어야 합니다)')
  return { key, nodeId: `${node[1]}:${node[2]}` }
}

const convert = args => new Promise((resolve, reject) => {
  const child = spawn(process.execPath, [join(here, 'convert.mjs'), ...args])
  let error = ''
  child.stderr.on('data', d => { error += d })
  child.stdout.resume()
  child.on('close', code => code === 0 ? resolve() : reject(new Error(error.match(/Error: (.*)/)?.[1] ?? '변환에 실패했습니다.')))
})

/* 미리보기: 생성 코드는 react와 자기 CSS만 불러올 수 있게 제한한다 */
async function preview(dir, name) {
  const result = await build({
    stdin: {
      contents: `import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import C from './${name}.jsx'
createRoot(document.getElementById('root')).render(createElement(C, null, 'Button'))`,
      resolveDir: dir, loader: 'js',
    },
    bundle: true, write: false, outdir: 'preview', format: 'iife', jsx: 'automatic', minify: true,
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [{
      name: 'limit-imports',
      setup(b) {
        b.onResolve({ filter: /.*/ }, a => {
          if (!a.importer.endsWith(`${name}.jsx`)) return
          if (/^react(\/jsx-runtime)?$/.test(a.path) || a.path === `./${name}.css`) return
          return { errors: [{ text: `허용하지 않는 import: ${a.path}` }] }
        })
      },
    }],
  })
  const file = ext => result.outputFiles.find(f => f.path.endsWith(ext))?.text ?? ''
  const safe = s => s.replace(/<\/(script|style)/gi, '<\\/$1')
  return `<!doctype html><meta charset="utf-8"><style>body{display:grid;place-items:center;min-height:90vh;margin:0;padding:16px}${safe(file('.css'))}</style><div id="root"></div><script>${safe(file('.js'))}</script>`
}

createServer(async (req, res) => {
  const send = (status, type, body) => { res.writeHead(status, { 'content-type': type + '; charset=utf-8' }); res.end(body) }
  // 다른 웹사이트가 이 서버를 호출해 구독 사용량을 쓰지 못하게 막는다
  if (req.headers.host !== `127.0.0.1:${PORT}`) return send(403, 'text/plain', 'forbidden')
  if (req.method === 'GET' && req.url === '/') return send(200, 'text/html', readFileSync(join(here, 'page.html')))
  if (req.method !== 'POST' || req.url !== '/convert') return send(404, 'text/plain', 'not found')
  if (req.headers.origin !== `http://127.0.0.1:${PORT}`) return send(403, 'text/plain', 'forbidden')

  if (busy) return send(429, 'application/json', JSON.stringify({ error: '다른 변환이 진행 중입니다.' }))
  busy = true
  try {
    let body = ''
    for await (const chunk of req) { body += chunk; if (body.length > 2000) throw new Error('요청이 너무 큽니다.') }
    const { url, name } = JSON.parse(body)
    if (!/^[A-Z][A-Za-z0-9]{0,40}$/.test(name)) throw new Error('컴포넌트 이름은 영문 대문자로 시작해야 합니다. (예: Button)')
    const { key, nodeId } = parseFigmaUrl(url)
    await convert([key, nodeId, name, 'none'])
    const dir = join(here, 'out', name)
    const read = ext => readFileSync(join(dir, `${name}.${ext}`), 'utf8')
    const out = { jsx: read('jsx'), css: read('css') }
    out.preview = await preview(dir, name).catch(e => `<meta charset="utf-8">미리보기를 만들지 못했습니다: ${e.message.replace(/</g, '&lt;')}`)
    send(200, 'application/json', JSON.stringify(out))
  } catch (e) {
    send(400, 'application/json', JSON.stringify({ error: e.message }))
  } finally {
    busy = false
  }
}).listen(PORT, '127.0.0.1', () => console.log(`http://127.0.0.1:${PORT}`))
