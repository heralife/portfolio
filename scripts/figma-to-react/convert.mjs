// Figma 컴포넌트 → React 코드 변환 도구
// 사용법: node scripts/figma-to-react/convert.mjs <파일 key> <node id> <컴포넌트 이름> [토큰 CSS 경로]
// 필요한 것: 환경 변수 FIGMA_TOKEN, 구독 계정으로 로그인한 Claude Code
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const [fileKey, nodeId, name, tokenPath = 'src/figma-kit/tokens.css'] = process.argv.slice(2)
if (!fileKey || !nodeId || !/^[A-Z][A-Za-z0-9]*$/.test(name ?? '')) {
  console.error('사용법: node convert.mjs <파일 key> <node id> <컴포넌트 이름(예: Button)>')
  process.exit(1)
}

const here = dirname(fileURLToPath(import.meta.url))
const outDir = join(here, 'out', name)
mkdirSync(outDir, { recursive: true })

/* 1. Figma에서 컴포넌트 읽기 (한 번 받은 결과는 다시 요청하지 않는다) */
const rawPath = join(outDir, `figma-raw-${fileKey}-${nodeId.replace(/\W/g, '-')}.json`)
if (!existsSync(rawPath)) {
  if (!process.env.FIGMA_TOKEN) throw new Error('환경 변수 FIGMA_TOKEN이 없습니다.')
  const res = await fetch(`https://api.figma.com/v1/files/${fileKey}/nodes?ids=${encodeURIComponent(nodeId)}`, {
    headers: { 'X-Figma-Token': process.env.FIGMA_TOKEN },
  })
  if (res.status === 429) throw new Error(`Figma 요청 횟수 제한에 걸렸습니다. 약 ${Math.ceil(Number(res.headers.get('retry-after') ?? 60) / 60)}분 뒤에 다시 시도하세요.`)
  if (!res.ok) throw new Error(`Figma API 오류 ${res.status}`)
  writeFileSync(rawPath, JSON.stringify(await res.json()))
}
const node = JSON.parse(readFileSync(rawPath, 'utf8')).nodes[nodeId]?.document
if (!node) throw new Error(`node ${nodeId}를 찾을 수 없습니다.`)

/* 2. 코드 생성에 필요한 값만 추리기 */
const hex = ({ r, g, b, a = 1 }, opacity = 1) =>
  '#' + [r, g, b, a * opacity].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').replace(/ff$/, '')
const paint = p => p.type === 'SOLID'
  ? hex(p.color, p.opacity)
  : { type: p.type, handles: p.gradientHandlePositions, stops: p.gradientStops?.map(s => [hex(s.color), s.position]) }
const paints = list => list?.filter(p => p.visible !== false).map(paint)

function simplify(n) {
  if (n.visible === false) return null
  const box = n.absoluteBoundingBox
  const out = {
    name: n.name,
    type: n.type,
    size: box && [Math.round(box.width), Math.round(box.height)],
    fills: paints(n.fills),
    strokes: paints(n.strokes),
    strokeWeight: n.strokes?.length ? n.strokeWeight : undefined,
    radius: n.cornerRadius,
    layout: n.layoutMode,
    padding: n.layoutMode && [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].map(v => v ?? 0),
    gap: n.itemSpacing,
    opacity: n.opacity,
    effects: n.effects?.filter(e => e.visible !== false).map(e => ({
      type: e.type, color: e.color && hex(e.color), offset: e.offset, blur: e.radius, spread: e.spread,
    })),
    text: n.characters,
    font: n.style && { size: n.style.fontSize, weight: n.style.fontWeight, lineHeight: Math.round(n.style.lineHeightPx) },
    children: n.children?.map(simplify).filter(Boolean),
  }
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v !== undefined && !(Array.isArray(v) && !v.length)))
}
if (node.type === 'CANVAS') throw new Error('페이지 전체가 선택됐습니다. Figma에서 버튼 같은 컴포넌트 하나를 선택하고 주소를 복사하세요.')
const design = simplify(node)
if (JSON.stringify(design).length > 60_000) throw new Error('선택한 영역이 너무 큽니다. 더 작은 컴포넌트를 선택하세요.')
writeFileSync(join(outDir, 'design.json'), JSON.stringify(design, null, 2))

/* 3. AI에게 코드 요청 */
const tokens = tokenPath === 'none' ? '(없음. Figma 값을 그대로 씁니다.)' : readFileSync(join(here, '../..', tokenPath), 'utf8')
const prompt = `아래 Figma 컴포넌트를 React 컴포넌트로 만들어 주세요.

규칙
- 함수 이름은 ${name}, default export. CSS 파일은 './${name}.css'를 import.
- 클래스 접두어는 gen-.
- 색상은 아래 토큰에 같은 값이 있으면 CSS 변수를 쓰고, 없으면 Figma 값을 그대로 씁니다.
- Figma의 variant는 props로 구현합니다. State처럼 상태를 뜻하는 값은 CSS(:hover, :active, :focus-visible, :disabled)로 구현합니다.
- 로딩 상태가 있다면 마우스와 키보드 모두 눌리지 않아야 합니다.
- 버튼이면 children과 나머지 HTML 속성을 그대로 전달하고, 글자 길이에 따라 너비가 늘어나게 합니다.
- 키보드 포커스 표시는 항상 넣습니다.
- Figma 데이터에 없는 디자인 값은 지어내지 않습니다.
- 답은 jsx 코드 블록 하나와 css 코드 블록 하나만 출력합니다.

토큰 (선언된 클래스 안에서 유효)
${tokens}

Figma 데이터
${JSON.stringify(design)}
`
writeFileSync(join(outDir, 'prompt.txt'), prompt)

/* 구독 로그인을 사용하도록 API 키 환경 변수는 넘기지 않는다 */
const env = { ...process.env }
delete env.ANTHROPIC_API_KEY
delete env.ANTHROPIC_AUTH_TOKEN
delete env.FIGMA_TOKEN

const localCli = join(homedir(), '.local', 'bin', 'claude.exe')
console.log(`AI에게 요청하는 중… (입력 ${prompt.length.toLocaleString()}자)`)
const run = spawnSync(
  existsSync(localCli) ? localCli : 'claude',
  ['-p', '--tools', '', '--strict-mcp-config', '--setting-sources', '', '--output-format', 'json',
    '--system-prompt', '당신은 Figma 디자인을 React 코드로 옮기는 퍼블리셔입니다.'],
  { input: prompt, encoding: 'utf8', env, cwd: tmpdir(), timeout: 300_000, maxBuffer: 20 * 1024 * 1024 },
)
if (run.status !== 0) throw new Error(`Claude Code 실행 실패: ${run.stderr || run.stdout || run.error}`)
const answer = JSON.parse(run.stdout)
if (answer.is_error) throw new Error(`AI 응답 오류: ${answer.result}`)
writeFileSync(join(outDir, 'answer.md'), answer.result)

/* 4. 코드 블록을 파일로 저장 */
for (const [lang, file] of [['jsx', `${name}.jsx`], ['css', `${name}.css`]]) {
  const block = answer.result.match(new RegExp('```' + lang + '\\r?\\n([\\s\\S]*?)```'))
  if (!block) throw new Error(`${lang} 코드 블록이 없습니다. out/${name}/answer.md를 확인하세요.`)
  writeFileSync(join(outDir, file), block[1])
}
console.log(`저장 완료: ${outDir}`)
