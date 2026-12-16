import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FigmaCompare from '../components/FigmaCompare'
import Main from '../mcp-dashboard/Main.jsx'

export default function McpDashboard() {
  const navigate = useNavigate()
  const boxRef = useRef(null)
  const [scale, setScale] = useState(0.7)

  useEffect(() => {
    window.scrollTo(0, 0)
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1440))
    observer.observe(boxRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '6rem 2rem 4rem', minHeight: '80vh' }}>
        <button
          onClick={() => navigate('/#works')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20, fontSize: 14, color: '#717171' }}
        >
          <HiArrowLeft /> 포트폴리오로 돌아가기
        </button>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>학습 분석 대시보드 — Figma MCP로 만들기</h1>
        <p style={{ fontSize: 14, color: '#5e5e5e', marginTop: 10, lineHeight: 1.7, maxWidth: 720 }}>
          Figma MCP로 디자인 정보와 코드를 받아 React 화면으로 만든 결과입니다. 아래 화면은 이미지가 아니라 실제 React 코드입니다.
        </p>
        <div ref={boxRef} style={{ margin: '2rem 0', aspectRatio: '1440 / 1162', overflow: 'hidden', borderRadius: 16, border: '1px solid #e8e8ee' }}>
          <div className="mcp-dash" style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}>
            <Main />
          </div>
        </div>
        <FigmaCompare current="mcp" />
        <section style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.8 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: 'var(--text)' }}>어떻게 만들었나</h2>
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <li>Claude Code에 Figma MCP를 연결하고, 화면 주소로 디자인 정보와 React(Tailwind) 코드를 받았습니다.</li>
            <li>프로젝트에 맞게 타입 표기를 제거하고, Tailwind 스타일을 이 화면 안에서만 적용되는 CSS로 바꿨습니다.</li>
            <li>원본과 비교해 글꼴과 글자 줄바꿈을 보정하고, 실제 회사 로고는 가상의 이름으로 바꿨으며, 사진 용량을 줄였습니다.</li>
            <li>한계: 화면 1개이며 1440px 기준 위치 고정(작은 화면에서는 전체를 축소), 필터 열기 같은 동작은 없습니다.</li>
          </ul>
          <p style={{ marginTop: 16, fontSize: 12 }}>
            디자인 출처: Figma Community 파일 “Analytics Dashboard” (원작자 저작물, 연습용으로만 사용). 작업은 Claude Code(AI 코딩 에이전트)에 지시해 진행했습니다.
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
