import { createElement, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FigmaCompare from '../components/FigmaCompare'
import IbankSignIn from '../ibank/IbankSignIn/IbankSignIn.jsx'
import IbankHome from '../ibank/IbankHome/IbankHome.jsx'

const screens = [
  ['Sign in', IbankSignIn, 812],
  ['Home', IbankHome, 864],
]

export default function Ibank() {
  const navigate = useNavigate()
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <style>{'.ibank-frame img { max-width: none; } .ibank-frame p, .ibank-frame h1, .ibank-frame h2 { margin: 0; }'}</style>
      <Header />
      <main style={{ maxWidth: 1040, margin: '0 auto', padding: '6rem 2rem 4rem', minHeight: '80vh' }}>
        <button
          onClick={() => navigate('/#works')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20, fontSize: 14, color: '#717171' }}
        >
          <HiArrowLeft /> 포트폴리오로 돌아가기
        </button>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>iBank 모바일 앱 화면 — Figma 주소로 React 변환</h1>
        <p style={{ fontSize: 14, color: '#5e5e5e', marginTop: 10, lineHeight: 1.7, maxWidth: 720 }}>
          Figma 화면 주소를 넣으면 화면 전체를 부품 단위로 나눠 React 코드로 바꾸는 변환 도구로 만든 결과입니다.
          아래 두 화면(로그인·홈)은 사람이 그린 것이 아니라 도구가 만든 코드이며, 원본과 크기·위치를 비교해 검수했습니다.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, justifyContent: 'center', margin: '2.5rem 0', background: '#f3f1fb', borderRadius: 16, padding: '2.5rem 1rem' }}>
          {screens.map(([name, Screen, height]) => (
            <figure key={name} style={{ margin: 0, textAlign: 'center' }}>
              <div className="ibank-frame" style={{ width: 375, height, overflow: 'hidden', borderRadius: 36, boxShadow: '0 20px 50px rgba(40,20,120,.25)', border: '8px solid #1b1b1f', boxSizing: 'content-box', background: '#fff', position: 'relative' }}>
                {createElement(Screen)}
              </div>
              <figcaption style={{ marginTop: 12, fontSize: 13, color: '#717171' }}>{name}</figcaption>
            </figure>
          ))}
        </div>
        <FigmaCompare current="api" />
        <section style={{ fontSize: 14, color: '#444', lineHeight: 1.8 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>어떻게 만들었나</h2>
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <li>Figma API로 화면(프레임) 데이터를 읽어, 너무 크면 부품 단위로 쪼갭니다.</li>
            <li>각 부품은 AI(LLM, Claude Code)가 React 컴포넌트와 CSS로 변환합니다.</li>
            <li>글자·사각형 같은 단순 요소는 AI 없이 Figma 값을 그대로 계산해 배치합니다.</li>
            <li>아이콘·일러스트·상태바는 SVG 이미지로 받아 그대로 넣습니다.</li>
            <li>한계: 화면 폭 375px 고정, 일부 글꼴 두께·카드 크기에 작은 차이가 있어 사람의 검수가 필요합니다. 사진(아바타)은 SVG로 내려받은 그림입니다.</li>
          </ul>
          <p style={{ marginTop: 16, fontSize: 12, color: '#717171' }}>
            디자인 출처: Figma Community 파일 “iBank – Banking &amp; E-Money Management App | FinPay UI Kit” (원작자 저작물, 변환 연습용으로만 사용). 도구와 페이지 구현은 Claude Code에 지시해 진행했습니다.
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
