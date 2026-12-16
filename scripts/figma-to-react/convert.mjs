// Figma 컴포넌트 → React 코드 변환 도구
// 사용법: node scripts/figma-to-react/convert.mjs <파일 key> <node id> <컴포넌트 이름> [토큰 CSS 경로] [--api] [--dry]
// 필요한 것: 환경 변수 FIGMA_TOKEN(이미 받아 둔 데이터가 있으면 생략 가능)
//
// AI에 요청하는 방식 두 가지
//   기본  : 구독 계정으로 로그인한 Claude Code를 실행 (추가 비용 없음)
//   --api : Anthropic API를 SDK로 직접 호출 (토큰만큼 과금). 환경 변수 CONVERT_MODE=api 로도 켤 수 있다.
//           인증은 환경 변수 ANTHROPIC_API_KEY, 모델은 CONVERT_MODEL(기본 claude-opus-5-5)
//   --dry : AI에 요청하지 않고 요청 내용(prompt.txt)만 만든 뒤 끝낸다. 호출 전에 확인할 때 쓴다.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { MAX_DESIGN_CHARS, simplify } from './figma-lib.mjs'

const argv = process.argv.slice(2)
const useApi = argv.includes('--api') || process.env.CONVERT_MODE === 'api'
const dryRun = argv.includes('--dry')
const [fileKey, nodeId, name, tokenPath = 'src/figma-kit/tokens.css'] = argv.filter(a => !a.startsWith('--'))
if (!fileKey || !nodeId || !/^[A-Z][A-Za-z0-9]*$/.test(name ?? '')) {
  console.error('사용법: node convert.mjs <파일 key> <node id> <컴포넌트 이름(예: Button)> [--api] [--dry]')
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

/* 2. 코드 생성에 필요한 값만 추리기 (공통 코드는 figma-lib.mjs) */
if (node.type === 'CANVAS') throw new Error('페이지 전체가 선택됐습니다. Figma에서 버튼 같은 컴포넌트 하나를 선택하고 주소를 복사하세요.')
const design = simplify(node)
if (JSON.stringify(design).length > MAX_DESIGN_CHARS) throw new Error('선택한 영역이 너무 큽니다. 더 작은 컴포넌트를 선택하세요.')
writeFileSync(join(outDir, 'design.json'), JSON.stringify(design, null, 2))

/* 3. AI에게 코드 요청 */
const classPrefix = process.env.CONVERT_CLASS_PREFIX ?? 'gen-' // 페이지 변환에서는 부품마다 다른 접두어를 받는다
const tokens = tokenPath === 'none' ? '(없음. Figma 값을 그대로 씁니다.)' : readFileSync(join(here, '../..', tokenPath), 'utf8')
const prompt = `아래 Figma 컴포넌트를 React 컴포넌트로 만들어 주세요.

규칙
- 함수 이름은 ${name}, default export. CSS 파일은 './${name}.css'를 import.
- 클래스 접두어는 ${classPrefix}.
- 색상은 아래 토큰에 같은 값이 있으면 CSS 변수를 쓰고, 없으면 Figma 값을 그대로 씁니다.
- Figma의 variant는 props로 구현합니다. State처럼 상태를 뜻하는 값은 CSS(:hover, :active, :focus-visible, :disabled)로 구현합니다.
- 로딩 상태가 있다면 마우스와 키보드 모두 눌리지 않아야 합니다.
- 버튼이면 children과 나머지 HTML 속성을 그대로 전달하고, 글자 길이에 따라 너비가 늘어나게 합니다.
- 키보드 포커스 표시는 항상 넣습니다.
- Figma 데이터에 없는 디자인 값은 지어내지 않습니다.
- asset 값이 있는 요소는 이미 받아 둔 그림(SVG) 파일입니다. 그 경로를 그대로 import해(예: import icon1 from './Name.icon1.svg') <img src={icon1} alt="" width height>로 넣고, 새로 그리지 않습니다. 위치(at)가 있으면 그 위치에 둡니다.
- 답은 jsx 코드 블록 하나와 css 코드 블록 하나만 출력합니다.

토큰 (선언된 클래스 안에서 유효)
${tokens}

Figma 데이터
${JSON.stringify(design)}
`
writeFileSync(join(outDir, 'prompt.txt'), prompt)

const SYSTEM = '당신은 Figma 디자인을 React 코드로 옮기는 퍼블리셔입니다.'
if (dryRun) {
  console.log(`요청 내용만 만들었습니다. (${useApi ? 'API' : 'Claude Code'} 방식, 입력 ${prompt.length.toLocaleString()}자) AI에는 요청하지 않았습니다.`)
  console.log(`확인: ${join(outDir, 'prompt.txt')}`)
  process.exit(0)
}

let result
if (useApi) {
  /* 방식 2: Anthropic API를 SDK로 직접 호출 (토큰만큼 과금) */
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const model = process.env.CONVERT_MODEL ?? 'claude-opus-5-5'
  if (!process.env.ANTHROPIC_API_KEY) throw new Error('환경 변수 ANTHROPIC_API_KEY가 없습니다. (--api 방식은 API 키가 필요합니다)')
  const client = new Anthropic()
  console.log(`API에 요청하는 중… (모델 ${model}, 입력 ${prompt.length.toLocaleString()}자)`)
  let message
  try {
    message = await client.messages.create({
      model,
      max_tokens: 16000,
      system: SYSTEM,
      messages: [{ role: 'user', content: prompt }],
    })
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new Error('API 키가 올바르지 않습니다.')
    if (e instanceof Anthropic.RateLimitError) throw new Error('API 요청 한도에 걸렸습니다. 잠시 뒤 다시 시도하세요.')
    if (e instanceof Anthropic.APIConnectionError) throw new Error('API에 연결하지 못했습니다. 인터넷 연결을 확인하세요.')
    if (e instanceof Anthropic.APIError) throw new Error(`API 오류 ${e.status}: ${e.message}`)
    throw e
  }
  if (message.stop_reason === 'refusal') throw new Error('AI가 이 요청에 응답하지 않았습니다. 선택한 컴포넌트를 바꿔 다시 시도하세요.')
  if (message.stop_reason === 'max_tokens') throw new Error('답이 길어서 중간에 끊겼습니다. 더 작은 컴포넌트를 선택하세요.')
  result = message.content.filter(b => b.type === 'text').map(b => b.text).join('')
  console.log(`사용량: 입력 ${message.usage.input_tokens.toLocaleString()} · 출력 ${message.usage.output_tokens.toLocaleString()} 토큰`)
} else {
  /* 방식 1: 구독 로그인한 Claude Code 실행. 구독을 쓰도록 API 키 환경 변수는 넘기지 않는다 */
  const env = { ...process.env }
  delete env.ANTHROPIC_API_KEY
  delete env.ANTHROPIC_AUTH_TOKEN
  delete env.FIGMA_TOKEN

  const localCli = join(homedir(), '.local', 'bin', 'claude.exe')
  console.log(`AI에게 요청하는 중… (입력 ${prompt.length.toLocaleString()}자)`)
  const run = spawnSync(
    existsSync(localCli) ? localCli : 'claude',
    ['-p', '--tools', '', '--strict-mcp-config', '--setting-sources', '', '--output-format', 'json',
      '--system-prompt', SYSTEM],
    { input: prompt, encoding: 'utf8', env, cwd: tmpdir(), timeout: 300_000, maxBuffer: 20 * 1024 * 1024 },
  )
  if (run.status !== 0) throw new Error(`Claude Code 실행 실패: ${run.stderr || run.stdout || run.error}`)
  const answer = JSON.parse(run.stdout)
  if (answer.is_error) throw new Error(`AI 응답 오류: ${answer.result}`)
  result = answer.result
}
writeFileSync(join(outDir, 'answer.md'), result)

/* 4. 코드 블록을 파일로 저장 */
for (const [lang, file] of [['jsx', `${name}.jsx`], ['css', `${name}.css`]]) {
  const block = result.match(new RegExp('```' + lang + '\\r?\\n([\\s\\S]*?)```'))
  if (!block) throw new Error(`${lang} 코드 블록이 없습니다. out/${name}/answer.md를 확인하세요.`)
  writeFileSync(join(outDir, file), block[1])
}
console.log(`저장 완료: ${outDir}`)
