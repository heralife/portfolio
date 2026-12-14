import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Button, Input, Chip, Tabs, PillTabs, Checkbox, Toggle } from '../figma-kit/components'

const swatches = [
  ['Shade 02', '#222222'], ['Primary 02', '#ff385c'], ['Primary 01', '#f6475f'], ['Accent 02', '#d03660'],
  ['Accent 01', '#f6d7df'], ['Error 02', '#c13515'], ['Error 01', '#fef8f6'], ['Discount', '#008a05'],
  ['Link', '#004cc4'], ['Neutral 08', '#5e5e5e'], ['Neutral 07', '#717171'], ['Neutral 06', '#b0b0b0'],
  ['Neutral 05', '#c2c2c2'], ['Neutral 04', '#d3d3d3'], ['Neutral 03', '#dddddd'], ['Neutral 02', '#ebebeb'],
  ['Neutral 01', '#f7f7f7'],
]
const type = [
  ['Header', 22, 26, 600], ['Body 18', 18, 24, 400], ['Body 16', 16, 19, 400], ['Body 14', 14, 17, 400],
  ['Body 13', 13, 16, 400], ['Body 12', 12, 14, 400], ['Micro', 10, 12, 600],
]

export default function FigmaKit() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('stays')
  const [pill, setPill] = useState('dates')
  const [chip, setChip] = useState(true)
  const [on, setOn] = useState(true)
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <Header />
      <main style={{ maxWidth: 1040, margin: '0 auto', padding: '6rem 2rem 4rem', minHeight: '80vh' }}>
        <button
          onClick={() => navigate('/#works')}
          style={{ display: 'inline-flex', gap: '.4rem', alignItems: 'center', fontSize: '.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '2rem' }}
        >
          <HiArrowLeft size={18} /> 목록으로
        </button>

        <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: 'var(--text)', letterSpacing: '-1px' }}>
          Figma → React 디자인 시스템
        </h1>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, maxWidth: 680, margin: '1rem 0 .5rem' }}>
          Figma Community의 &lsquo;Airbnb UI Kit (Community)&rsquo; 파일을 Figma API로 읽어 색상·글자·그림자·컴포넌트 상태값을
          그대로 디자인 토큰(CSS 변수)과 React 컴포넌트 6종(Button · Input · Chip · Tabs · Checkbox · Toggle)으로 옮겼습니다.
          구현은 Claude Code(AI 코딩 에이전트)에 지시해 진행했습니다.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '.8rem', marginBottom: '2rem' }}>
          원본 디자인: &lsquo;Airbnb UI Kit (Community)&rsquo; — Figma Community 무료 파일. 이 페이지는 해당 디자인 값을 React로 구현한 결과물입니다.
        </p>

        <div className="fk" style={{ background: '#fff', borderRadius: 16, padding: '2rem', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <Block title="Button" note="Primary · Secondary · Tertiary × Default / Hover / Pressed / Focus / Loading / Disabled">
            {['primary', 'secondary', 'tertiary'].map(v => (
              <Row key={v}>
                <Button variant={v}>Button</Button>
                <Button variant={v} state="hover">Hover</Button>
                <Button variant={v} state="pressed">Pressed</Button>
                <Button variant={v} state="focus">Focus</Button>
                <Button variant={v} loading>Loading</Button>
                <Button variant={v} disabled>Disabled</Button>
              </Row>
            ))}
            <div style={{ maxWidth: 520 }}><Button variant="primary" size="full">Full width</Button></div>
          </Block>

          <Block title="Input" note="Default · Focus · Error / Label · Helper text · Icon">
            <Row wrap>
              <Input label="Label" placeholder="Placeholder text" helper="Optional helper text" icon />
              <Input label="Label" defaultValue="Filling the input with real text" state="focus" />
              <Input label="Label" placeholder="Placeholder text" error="Error message" icon />
              <Input placeholder="Label off" />
            </Row>
          </Block>

          <Block title="Chip" note="Default · Hover · Pressed · Select · Focus">
            <Row>
              <Chip>Default</Chip>
              <Chip state="hover">Hover</Chip>
              <Chip state="pressed">Pressed</Chip>
              <Chip selected={chip} onClick={() => setChip(!chip)}>Select</Chip>
              <Chip state="focus">Focus</Chip>
            </Row>
          </Block>

          <Block title="Tabs" note="Underline Tabs · Pill Tabs">
            <Tabs
              value={tab} onChange={setTab}
              items={[{ id: 'stays', label: 'Stays' }, { id: 'experiences', label: 'Experiences' }, { id: 'online', label: 'Online' }]}
            />
            <div><PillTabs value={pill} onChange={setPill} items={[{ id: 'dates', label: 'Choose dates' }, { id: 'flex', label: 'I’m flexible' }]} /></div>
          </Block>

          <Block title="Checkbox · Toggle" note="Unchecked · Checked · Hover · Focus / Off · On">
            <Row wrap>
              <Checkbox label="Unchecked" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox label="Hover" state="hover" />
              <Checkbox label="Focus" state="focus" defaultChecked />
            </Row>
            <Row wrap>
              <Toggle label="Off" />
              <Toggle label={on ? 'On' : 'Off'} checked={on} onChange={e => setOn(e.target.checked)} />
              <Toggle label="Hover" state="hover" />
              <Toggle label="Focus" state="focus" />
            </Row>
          </Block>

          <Block title="Design Tokens" note="Colors · Typography — Figma 값 그대로">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(120px,1fr))', gap: 10 }}>
              {swatches.map(([n, c]) => (
                <div key={n} style={{ fontSize: 12 }}>
                  <div style={{ height: 44, borderRadius: 8, background: c, border: '1px solid #ebebeb' }} />
                  <div style={{ marginTop: 4, fontWeight: 600 }}>{n}</div>
                  <div style={{ color: '#717171' }}>{c.toUpperCase()}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 }}>
              {type.map(([n, s, l, w]) => (
                <div key={n} style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                  <span style={{ width: 90, color: '#717171', fontSize: 12 }}>{s}/{l}</span>
                  <span style={{ fontSize: s, lineHeight: l + 'px', fontWeight: w }}>{n} — The quick brown fox</span>
                </div>
              ))}
            </div>
          </Block>
        </div>
      </main>
      <Footer />
    </>
  )
}

function Block({ title, note, children }) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>{title}</h2>
        <p style={{ fontSize: 12, color: '#717171', marginTop: 2 }}>{note}</p>
      </div>
      {children}
    </section>
  )
}
function Row({ children, wrap }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: wrap ? 24 : 16, alignItems: 'center' }}>{children}</div>
}
