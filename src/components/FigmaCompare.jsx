import { Link } from 'react-router-dom'

const rows = [
  ['만든 화면', 'iBank 모바일 앱 (로그인·홈)', '학습 분석 대시보드 (1개)'],
  ['Figma 접근', '개인 토큰 발급', '브라우저 로그인 후 승인'],
  ['Figma에서 받는 것', '색·크기·위치 같은 디자인 데이터', 'React(Tailwind) 코드 초안과 그림 주소'],
  ['코드 만들기', '변환 도구를 만들어 부품마다 AI에게 요청', '받은 초안을 프로젝트에 맞게 다듬기'],
  ['주로 손본 것', '빠진 아이콘, 카드 크기', '글꼴, 줄바꿈, 그림 용량'],
  ['어울리는 때', '자동 변환 도구가 필요할 때', 'AI 도구와 함께 화면을 만들 때'],
]

const pages = {
  api: { to: '/mcp-dashboard', label: 'MCP 방식으로 만든 화면 보기 →' },
  mcp: { to: '/ibank', label: 'API 방식으로 만든 화면 보기 →' },
}

export default function FigmaCompare({ current }) {
  const column = current === 'api' ? 1 : 2
  const cell = i => ({
    padding: '10px 12px', borderBottom: '1px solid var(--border)', verticalAlign: 'top',
    background: i === column ? 'var(--bg-alt)' : 'transparent',
    fontWeight: i === 0 ? 600 : 400,
  })
  return (
    <section style={{ marginBottom: '2.5rem', color: 'var(--text)' }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>Figma API 방식과 Figma MCP 방식의 차이</h2>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12, lineHeight: 1.7 }}>
        둘 다 Figma 디자인을 React 화면으로 바꾸는 일이고, 중간 작업을 누가 해 주는지가 다릅니다. 색칠한 칸이 이 페이지의 방식입니다.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', minWidth: 520, borderCollapse: 'collapse', fontSize: 13, textAlign: 'left', lineHeight: 1.6 }}>
          <thead>
            <tr>
              {['구분', 'Figma API 방식', 'Figma MCP 방식'].map((head, i) => (
                <th key={head} style={{ ...cell(i), fontWeight: 600, textAlign: 'left' }}>{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row[0]}>
                {row.map((text, i) => <td key={i} style={cell(i)}>{text}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Link to={pages[current].to} style={{ display: 'inline-block', marginTop: 12, fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>
        {pages[current].label}
      </Link>
    </section>
  )
}
