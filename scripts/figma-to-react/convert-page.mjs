// Figma 디자인(프레임) 전체 → React 페이지 변환 도구
//
// 사용법: node scripts/figma-to-react/convert-page.mjs <파일 key> <프레임 node id> <페이지 이름> [옵션]
//   --api          AI 요청을 Anthropic API로 한다 (기본은 구독 로그인한 Claude Code)
//   --dry          AI에는 요청하지 않고, 어떻게 쪼개질지 계획만 출력한다
//   --limit N      부품을 N개까지만 변환한다 (시험용, 사용량을 아끼려고)
//   --from 파일    Figma에 요청하지 않고, 이미 저장해 둔 nodes JSON을 읽는다
//   --force        이미 변환된 부품도 다시 변환한다 (기본은 이전 결과를 재사용)
//
// 하는 일
//   1. 프레임을 부품(섹션) 단위로 쪼갠다. 한 번에 맡기기에 큰 부품은 한 단계 더 쪼갠다.
//   2. 부품마다 convert.mjs(부품 하나 변환)로 React 코드를 만든다.
//   3. 부품을 디자인의 위치와 간격대로 이어 붙인 페이지(<이름>.jsx/.css)와 preview.html을 만든다.
//      이어 붙이는 일은 AI가 아니라 계산으로 하므로 간격 값이 틀리지 않는다.
//
// 한계: 아이콘·일러스트는 코드가 아니라 SVG 이미지로 넣는다(색·상태를 바꿀 수 없음). 고정 너비(디자인 크기)이며 반응형은 아니다.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { MAX_DESIGN_CHARS, hex, simplify } from './figma-lib.mjs'
import { buildPreview } from './preview-lib.mjs'

const argv = process.argv.slice(2)
const flag = n => argv.includes(n)
const valueOf = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : undefined }
const optionValues = new Set([valueOf('--limit'), valueOf('--from')].filter(Boolean))
const [fileKey, nodeId, pageName] = argv.filter(a => !a.startsWith('--') && !optionValues.has(a))
if (!fileKey || !nodeId || !/^[A-Z][A-Za-z0-9]{0,40}$/.test(pageName ?? '')) {
  console.error('사용법: node convert-page.mjs <파일 key> <프레임 node id> <페이지 이름(예: Landing)> [--api] [--dry] [--limit N] [--from 파일]')
  process.exit(1)
}
const dry = flag('--dry')
const limit = Number(valueOf('--limit') ?? Infinity)
const passFlags = ['--api', '--dry'].filter(flag)

const here = dirname(fileURLToPath(import.meta.url))
const outRoot = join(here, 'out')
const outDir = join(outRoot, pageName)
mkdirSync(outDir, { recursive: true })

/* 1. 프레임 읽기 (한 번 받은 결과는 다시 요청하지 않는다) */
const rawName = id => `figma-raw-${fileKey}-${id.replace(/\W/g, '-')}.json`
const rawPath = join(outDir, rawName(nodeId))
if (!existsSync(rawPath)) {
  const from = valueOf('--from')
  if (from) {
    writeFileSync(rawPath, readFileSync(from))
  } else {
    if (!process.env.FIGMA_TOKEN) throw new Error('환경 변수 FIGMA_TOKEN이 없습니다.')
    const res = await fetch(`https://api.figma.com/v1/files/${fileKey}/nodes?ids=${encodeURIComponent(nodeId)}`, {
      headers: { 'X-Figma-Token': process.env.FIGMA_TOKEN },
    })
    if (res.status === 429) throw new Error(`Figma 요청 횟수 제한에 걸렸습니다. ${(() => { const m = Math.ceil(Number(res.headers.get('retry-after') ?? 60) / 60); return m >= 1440 ? `약 ${Math.ceil(m / 1440)}일` : `약 ${m}분` })()} 뒤에 다시 시도하세요.`)
    if (!res.ok) throw new Error(`Figma API 오류 ${res.status}`)
    writeFileSync(rawPath, JSON.stringify(await res.json()))
  }
}
const root = JSON.parse(readFileSync(rawPath, 'utf8')).nodes[nodeId]?.document
if (!root) throw new Error(`node ${nodeId}를 찾을 수 없습니다.`)
if (root.type === 'CANVAS') throw new Error('Figma 페이지 전체가 선택됐습니다. 화면(프레임) 하나를 선택하고 주소를 복사하세요.')
if (!root.children?.length) throw new Error('이 영역에는 나눌 요소가 없습니다. 부품 하나라면 convert.mjs를 쓰세요.')

/* 2. 부품 단위로 쪼개서 변환 */
const PART_TYPES = ['FRAME', 'GROUP', 'COMPONENT', 'INSTANCE', 'SECTION', 'COMPONENT_SET']
const isPart = c => c.visible !== false && PART_TYPES.includes(c.type) && c.absoluteBoundingBox
const used = new Set([pageName])
const pascal = s => s.normalize('NFKD').replace(/[^A-Za-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)
  .map(w => w[0].toUpperCase() + w.slice(1)).join('')
function uniqueName(parent, layer, i) {
  const base = (parent + (pascal(layer) || `Part${i + 1}`)).slice(0, 48)
  let name = base
  for (let k = 2; used.has(name); k++) name = base + k
  used.add(name)
  return name
}

const converted = []     // 변환된 부품
const skipped = []       // 변환하지 못한 부품과 이유
const lost = []          // 코드로 옮기지 못한 요소
const failed = new Set() // 변환에 실패한 부품 이름 (조립에서 뺀다)
const jobs = []          // AI에 요청할 부품
const assembles = []     // 조립 작업 (자식 → 부모 순서)
const assets = []        // Figma에서 SVG로 내려받을 그림 { id, file, owner? }
const graphics = []      // 통째로 그림인 부품
let count = 0

/* 그림 판별: 글자가 없고 벡터·이미지만 있으면 그림(아이콘·일러스트), 상태바도 그림으로 본다 */
const VECTOR_TYPES = new Set(['VECTOR', 'BOOLEAN_OPERATION', 'STAR', 'POLYGON', 'REGULAR_POLYGON'])
function tally(n, t = { vec: 0, text: 0 }) {
  if (n.visible === false) return t
  if (n.type === 'TEXT') t.text++
  else if (VECTOR_TYPES.has(n.type) || n.fills?.some(p => p.visible !== false && p.type === 'IMAGE')) t.vec++
  n.children?.forEach(c => tally(c, t))
  return t
}
const isGraphic = n => { const t = tally(n); return (t.text === 0 && t.vec >= 1) || /status\s*bars?/i.test(n.name ?? '') }
// Figma가 내보내는 SVG는 그림자·테두리까지 포함한 크기라서, 위치와 크기도 그 기준으로 맞춘다
const withRenderBounds = n => n.absoluteRenderBounds ? { ...n, absoluteBoundingBox: n.absoluteRenderBounds } : n

/* AI에 맡길 부품 안의 아이콘(글자 없는 벡터 묶음)은 SVG 파일로 따로 받고, AI에는 "이 자리에 이 파일"이라고만 알려 준다 */
function markIcons(node, partName) {
  const icons = []
  const walk = n => n.children ? {
    ...n,
    children: n.children.map(c => {
      if (c.visible === false) return c
      const t = tally(c)
      if (c.type !== 'TEXT' && t.text === 0 && t.vec >= 1) {
        const file = `${partName}.icon${icons.length + 1}.svg`
        icons.push({ id: c.id, file: join(outRoot, partName, file) })
        return { ...withRenderBounds(c), type: 'IMAGE_ASSET', children: undefined, fills: undefined, strokes: undefined, effects: undefined, __asset: `./${file}` }
      }
      return walk(c)
    }),
  } : n
  return { node: walk(node), icons }
}

function queueGraphic(name, node) {
  const g = withRenderBounds(node)
  console.log(`[그림] ${name}  (Figma 이름 "${node.name}") SVG 이미지로 가져옵니다. AI는 쓰지 않습니다.`)
  assets.push({ id: node.id, file: join(outRoot, name, `${name}.svg`), owner: name })
  graphics.push({ name, node: g })
  converted.push({ name, layer: node.name, note: 'SVG 이미지' })
  return g
}

function queueLeaf(name, node, size) {
  if (count >= limit) { skipped.push({ name, layer: node.name, reason: `--limit ${limit} 상한` }); return false }
  count++
  const { node: marked, icons } = markIcons(node, name)
  console.log(`[${count}] ${dry ? '계획' : '변환 예정'}: ${name}  (Figma 이름 "${node.name}", 데이터 ${size.toLocaleString()}자${icons.length ? `, 아이콘 ${icons.length}개는 SVG` : ''})`)
  jobs.push({ name, node, marked, icons })
  return true
}

/* 부품 하나를 AI로 변환한다 (이미 같은 입력으로 변환한 결과가 있으면 재사용) */
function runJob(j) {
  const { name, node, marked, icons } = j
  const dir = join(outRoot, name)
  mkdirSync(dir, { recursive: true })
  const hash = createHash('sha1').update('v2' + JSON.stringify(simplify(marked) ?? {})).digest('hex')
  const hashFile = join(dir, '.source-hash')
  const done = existsSync(join(dir, `${name}.jsx`)) && existsSync(join(dir, `${name}.css`))
  // 해시가 없는 예전 결과는, 아이콘이 없는 부품일 때만 그대로 쓴다
  const same = existsSync(hashFile) ? readFileSync(hashFile, 'utf8') === hash : icons.length === 0
  if (done && same && !flag('--force')) {
    console.log(`[재사용] ${name}`)
    converted.push({ name, layer: node.name })
    return
  }
  console.log(`[변환] ${name} ...`)
  // convert.mjs가 Figma에 다시 요청하지 않도록, 이미 받은 값을 캐시 형식으로 저장해 준다
  writeFileSync(join(dir, rawName(node.id)), JSON.stringify({ nodes: { [node.id]: { document: marked } } }))
  const run = spawnSync(process.execPath, [join(here, 'convert.mjs'), fileKey, node.id, name, 'none', ...passFlags], {
    encoding: 'utf8', timeout: 600_000, maxBuffer: 20 * 1024 * 1024,
    env: { ...process.env, CONVERT_CLASS_PREFIX: `${name.toLowerCase()}-` },
  })
  if (run.status !== 0) {
    skipped.push({ name, layer: node.name, reason: run.stderr.match(/Error: (.*)/)?.[1] ?? '변환 실패' })
    failed.add(name)
    return
  }
  writeFileSync(hashFile, hash)
  converted.push({ name, layer: node.name })
}

/* 그림 파일을 Figma에서 SVG로 한꺼번에 내려받는다 */
async function exportAssets() {
  const need = assets.filter(a => !existsSync(a.file))
  for (let i = 0; i < need.length; i += 40) {
    const chunk = need.slice(i, i + 40)
    if (!process.env.FIGMA_TOKEN) throw new Error('그림을 내려받으려면 환경 변수 FIGMA_TOKEN이 필요합니다.')
    const ids = chunk.map(a => a.id).join(',')
    const res = await fetch(`https://api.figma.com/v1/images/${fileKey}?ids=${encodeURIComponent(ids)}&format=svg&svg_outline_text=true`, {
      headers: { 'X-Figma-Token': process.env.FIGMA_TOKEN },
    })
    if (res.status === 429) throw new Error(`Figma 요청 횟수 제한에 걸렸습니다. ${(() => { const m = Math.ceil(Number(res.headers.get('retry-after') ?? 60) / 60); return m >= 1440 ? `약 ${Math.ceil(m / 1440)}일` : `약 ${m}분` })()} 뒤에 다시 시도하세요.`)
    if (!res.ok) throw new Error(`Figma 이미지 API 오류 ${res.status}`)
    const { images } = await res.json()
    for (const a of chunk) {
      mkdirSync(dirname(a.file), { recursive: true })
      const url = images?.[a.id]
      if (url) { writeFileSync(a.file, await (await fetch(url)).text()); continue }
      // 받지 못한 그림: 부품이면 조립에서 빼고, 아이콘이면 빈 그림으로 대신한다
      if (a.owner) { failed.add(a.owner); skipped.push({ name: a.owner, layer: '', reason: 'Figma가 이미지를 만들지 못함' }) }
      else { writeFileSync(a.file, '<svg xmlns="http://www.w3.org/2000/svg"/>'); lost.push(`${basename(a.file)}: 아이콘을 받지 못해 빈 그림으로 대신함`) }
    }
  }
}

function writeGraphicComponents() {
  for (const g of graphics) {
    const dir = join(outRoot, g.name)
    if (failed.has(g.name) || !existsSync(join(dir, `${g.name}.svg`))) continue
    const b = g.node.absoluteBoundingBox
    writeFileSync(join(dir, `${g.name}.jsx`), `import src from './${g.name}.svg'\n\nexport default function ${g.name}(props) {\n  return <img src={src} width={${Math.round(b.width)}} height={${Math.round(b.height)}} alt="" style={{ display: 'block' }} {...props} />\n}\n`)
  }
}

/* 글자·사각형처럼 AI 없이 Figma 값만으로 만들 수 있는 요소 */
const PRIMITIVES = ['TEXT', 'RECTANGLE', 'ELLIPSE', 'LINE']
const r0 = v => Math.round(v)
const solidOf = list => list?.find(p => p.visible !== false && p.type === 'SOLID')
const colorOf = list => { const p = solidOf(list); return p && hex(p.color, p.opacity) }

/* 부품 하나를 변환 대상으로 올리거나, 너무 크면 더 쪼갠다. 페이지에 놓을 노드를 돌려주고, 못 놓으면 null */
function build(node, name, depth) {
  if (depth > 0 && isGraphic(node)) return queueGraphic(name, node)
  const size = JSON.stringify(simplify(node) ?? {}).length
  const kids = (node.children ?? []).filter(isPart)
  const split = depth === 0 || size > MAX_DESIGN_CHARS
  if (!split || !kids.length || depth >= 3) {
    if (size > MAX_DESIGN_CHARS) { skipped.push({ name, layer: node.name, reason: `너무 커서 더 쪼갤 수 없음 (${size.toLocaleString()}자)` }); return null }
    return queueLeaf(name, node, size) ? node : null
  }
  // Figma의 자식 순서는 뒤→앞이다. 그대로 두면 겹침 순서도 같아진다.
  const items = []
  for (const c of node.children ?? []) {
    if (c.visible === false || !c.absoluteBoundingBox) continue
    if (isPart(c)) {
      const childName = uniqueName(name, c.name, items.length)
      const placed = build(c, childName, depth + 1)
      if (placed) items.push({ kind: 'part', name: childName, node: placed })
    } else if (PRIMITIVES.includes(c.type)) {
      items.push({ kind: c.type === 'TEXT' ? 'text' : 'shape', node: c })
      if (c.fills?.some(p => p.visible !== false && p.type !== 'SOLID')) lost.push(`${name} 안의 ${c.type} "${c.name}": 이미지·그라데이션 채움은 빠짐`.slice(0, 90))
    } else {
      lost.push(`${name} 안의 ${c.type} "${c.name ?? ''}": 낱개 벡터는 코드로 옮기지 않음`.slice(0, 90))
    }
  }
  if (!items.length) return null
  assembles.push(() => assemble(name, node, items.filter(i => i.kind !== 'part' || !failed.has(i.name))))
  return node
}

const firstText = n => n.type === 'TEXT' ? n.characters : (n.children ?? []).filter(c => c.visible !== false).map(firstText).find(Boolean)

/* 3. 부품과 글자·도형을 위치와 간격대로 이어 붙이기 (AI 없이 계산) */
function assemble(name, node, items) {
  const f = node.absoluteBoundingBox
  const prefix = `${name.toLowerCase()}-`
  const bg = colorOf(node.fills)
  const box = i => i.node.absoluteBoundingBox
  // 부품만 있고, 위에서 아래로 겹치지 않고 쌓여 있으면 세로로 이어 붙인다. 아니면 좌표로 놓는다.
  const byY = [...items].sort((a, b) => box(a).y - box(b).y)
  const stacked = items.every(i => i.kind === 'part') && byY.every((i, k) => k === 0 || box(i).y >= box(byY[k - 1]).y + box(byY[k - 1]).height - 1)
  const order = stacked ? byY : items

  // 페이지에서 가장 많이 쓰인 글꼴을 구글 폰트에서 불러와 기본 글꼴로 쓴다 (최상위 페이지만)
  const families = {}
  const countFonts = n => { if (n.visible === false) return; if (n.type === 'TEXT' && n.style?.fontFamily) families[n.style.fontFamily] = (families[n.style.fontFamily] ?? 0) + 1; n.children?.forEach(countFonts) }
  countFonts(node)
  const family = name === pageName ? Object.entries(families).sort((a, b) => b[1] - a[1])[0]?.[0] : undefined
  let css = family ? `@import url('https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@400;500;600;700&display=swap');\n` : ''
  css += `.${prefix}page {${family ? ` font-family: '${family}', sans-serif;` : ''} position: relative; box-sizing: border-box; width: ${r0(f.width)}px; margin: 0 auto;${bg ? ` background: ${bg};` : ''}${stacked ? '' : ` height: ${r0(f.height)}px; overflow: hidden;`} }\n`
  let jsx = ''
  const rule = (cls, decls) => { css += `.${cls} { ${decls.filter(Boolean).join('; ')}; }\n` }
  order.forEach((it, k) => {
    const b = box(it)
    const n = k + 1
    const pos = [`left: ${r0(b.x - f.x)}px`, `top: ${r0(b.y - f.y)}px`]
    if (it.kind === 'part') {
      const cls = `${prefix}part${n}`
      const oneLine = tally(it.node).text === 1 ? 'white-space: nowrap' : null
      if (stacked) {
        const prev = k === 0 ? null : box(order[k - 1])
        rule(cls, [`margin: ${r0(b.y - (prev ? prev.y + prev.height : f.y))}px 0 0 ${r0(b.x - f.x)}px`, `width: ${r0(b.width)}px`, oneLine])
      } else {
        rule(cls, ['position: absolute', ...pos, `width: ${r0(b.width)}px`, oneLine])
      }
      // AI가 글자를 children으로 받게 만든 부품(버튼, 링크 등)에는 Figma의 글자를 넘겨 준다
      const generated = existsSync(join(outRoot, it.name, `${it.name}.jsx`)) ? readFileSync(join(outRoot, it.name, `${it.name}.jsx`), 'utf8') : ''
      const label = firstText(it.node)
      jsx += /\bchildren\b/.test(generated) && label
        ? `      <div className="${cls}"><${it.name}>{${JSON.stringify(label)}}</${it.name}></div>\n`
        : `      <div className="${cls}"><${it.name} /></div>\n`
    } else if (it.kind === 'text') {
      const t = it.node, s = t.style ?? {}
      const cls = `${prefix}text${n}`
      const align = { LEFT: 'left', CENTER: 'center', RIGHT: 'right', JUSTIFIED: 'justify' }[s.textAlignHorizontal]
      rule(cls, [
        'position: absolute', ...pos, `width: ${r0(b.width)}px`, 'margin: 0',
        s.fontFamily && `font-family: '${s.fontFamily}', sans-serif`,
        s.fontSize && `font-size: ${s.fontSize}px`, s.fontWeight && `font-weight: ${s.fontWeight}`,
        s.lineHeightPx && `line-height: ${r0(s.lineHeightPx)}px`,
        s.letterSpacing && `letter-spacing: ${s.letterSpacing.toFixed(2)}px`,
        align && `text-align: ${align}`, colorOf(t.fills) && `color: ${colorOf(t.fills)}`,
        t.opacity !== undefined && t.opacity < 1 && `opacity: ${t.opacity}`,
        s.textAutoResize === 'WIDTH_AND_HEIGHT' ? 'white-space: nowrap' : 'white-space: pre-wrap',
      ])
      jsx += `      <p className="${cls}">{${JSON.stringify(t.characters ?? '')}}</p>\n`
    } else {
      const sh = it.node
      const cls = `${prefix}shape${n}`
      const fill = colorOf(sh.fills), stroke = colorOf(sh.strokes)
      const radius = sh.type === 'ELLIPSE' ? '50%' : sh.rectangleCornerRadii ? sh.rectangleCornerRadii.map(v => `${v}px`).join(' ') : sh.cornerRadius ? `${sh.cornerRadius}px` : null
      const shadow = sh.effects?.filter(e => e.visible !== false && e.type === 'DROP_SHADOW').map(e => `${e.offset?.x ?? 0}px ${e.offset?.y ?? 0}px ${e.radius ?? 0}px ${e.spread ?? 0}px ${hex(e.color)}`).join(', ')
      rule(cls, [
        'position: absolute', 'box-sizing: border-box', ...pos, `width: ${r0(b.width)}px`, `height: ${r0(b.height)}px`,
        fill && `background: ${fill}`, radius && `border-radius: ${radius}`,
        stroke && `border: ${sh.strokeWeight ?? 1}px solid ${stroke}`, shadow && `box-shadow: ${shadow}`,
        sh.opacity !== undefined && sh.opacity < 1 && `opacity: ${sh.opacity}`,
      ])
      jsx += `      <div className="${cls}" />\n`
    }
  })
  const imports = order.filter(i => i.kind === 'part').map(p => `import ${p.name} from '../${p.name}/${p.name}.jsx'`).join('\n')
  const dir = join(outRoot, name)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, `${name}.jsx`), `${imports}${imports ? '\n' : ''}import './${name}.css'\n\nexport default function ${name}() {\n  return (\n    <div className="${prefix}page">\n${jsx}    </div>\n  )\n}\n`)
  writeFileSync(join(dir, `${name}.css`), css)
}

const ok = build(root, pageName, 0)

/* 변환 실행: 그림 받기 → AI 변환 → 조립 */
if (!dry && ok) {
  for (const j of jobs) assets.push(...j.icons.map(i => ({ id: i.id, file: i.file })))
  await exportAssets()
  writeGraphicComponents()
  jobs.forEach(runJob)
  assembles.forEach(run => run())
}

/* 4. 결과 알림 */
console.log('\n===== 결과 =====')
console.log(`변환된 부품: ${converted.length}개${dry ? ' (계획만 세웠고 AI에는 요청하지 않았습니다)' : ''}`)
converted.forEach(p => console.log(`  - ${p.name}  ← "${p.layer}"${p.note ? ` (${p.note})` : ''}`))
if (skipped.length) { console.log(`\n변환하지 못한 부품: ${skipped.length}개`); skipped.forEach(s => console.log(`  - ${s.name} ("${s.layer}"): ${s.reason}`)) }
if (lost.length) { console.log(`\n코드로 옮기지 못한 요소: ${lost.length}개`); lost.slice(0, 10).forEach(l => console.log(`  - ${l}`)) }
if (dry) process.exit(0)
if (!ok) throw new Error('변환된 부품이 없어 페이지를 만들지 못했습니다.')

const pageDir = join(outRoot, pageName)
const html = await buildPreview(pageDir, pageName, outRoot, { background: '#fff' })
writeFileSync(join(pageDir, 'preview.html'), html)
console.log(`\n페이지: ${join(pageDir, `${pageName}.jsx`)}`)
console.log(`미리보기: ${join(pageDir, 'preview.html')}`)
