import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {
  Button, SearchInput, Badge, ProgressBar, Avatar, AvatarStack, MetricCard, Checkbox,
  Sidebar, Topbar, ListingCard, UserCard, Table, Company, Icon,
} from '../dash-kit/components'
import bostonImg from '../dash-kit/img/boston.svg'
import miamiImg from '../dash-kit/img/miami.svg'
import newyorkImg from '../dash-kit/img/newyork.svg'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'tab' },
  { id: 'units', label: 'Available units', icon: 'business' },
  { id: 'invoices', label: 'Invoices', icon: 'shield' },
  { id: 'projects', label: 'Projects', icon: 'clock' },
  { id: 'social', label: 'Social media', icon: 'share' },
  { id: 'integrations', label: 'Integrations', icon: 'grid' },
  { id: 'docs', label: 'Documentation', icon: 'bookmark' },
]
const NAV_BOTTOM = [{ id: 'settings', label: 'Settings', icon: 'settings' }, { id: 'help', label: 'Help center', icon: 'help' }]

const palette = {
  Grey: ['#fafafa', '#f1f1f1', '#eaecee', '#d6dade', '#a8b0b9', '#717d8a', '#4f5b67', '#373f47', '#242d35', '#0c1116'],
  Blue: ['#f7f7fb', '#d8d8fe', '#b3b3fd', '#8484f8', '#6e6ef7', '#4040f2', '#3333d1', '#2323be', '#181894', '#0d0d54'],
  Red: ['#fff4ec', '#ffe8d7', '#ffccb0', '#ffa988', '#ff886b', '#ff513a', '#db302a', '#b71d23', '#931222', '#7a0b21'],
  Green: ['#f6fff0', '#e6fbd9', '#c9f8b4', '#a0ec8a', '#79d969', '#44c13c', '#2ba52e', '#1e8a29', '#0f5b1d', '#073e16'],
  Yellow: ['#fffeec', '#fff9cf', '#fff19f', '#ffe86f', '#ffde4b', '#ffcf0f', '#dbad0a', '#b78d07', '#7b5c03', '#4f3903'],
}
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]

const rows = [
  { name: 'Miami development', company: 'Sony', status: ['yellow', 'In review'], progress: 62, team: [{ initials: 'HS', color: 'green' }, { initials: 'KJ', color: 'blue' }] },
  { name: 'Boston family home', company: 'Nike', status: ['green', 'Approved'], progress: 100, team: [{ initials: 'MP', color: 'yellow' }, { initials: '+5', color: 'yellow' }] },
  { name: 'Denver townhouse', company: 'Adobe', status: ['red', 'Cancelled'], progress: 7, team: [{ initials: 'LT' }] },
  { name: 'Seattle waterfront', company: 'Stripe', status: ['blue', 'In progress'], progress: 35, team: [{ initials: 'RW', color: 'red' }, { initials: 'EB', color: 'green' }] },
]
const columns = [
  { key: 'name', label: 'Project' },
  { key: 'company', label: 'Company', render: v => <Company name={v} /> },
  { key: 'status', label: 'Status', render: ([c, t]) => <Badge color={c}>{t}</Badge> },
  { key: 'progress', label: 'Progress', render: v => <ProgressBar value={v} /> },
  { key: 'team', label: 'Team', render: v => <AvatarStack items={v} /> },
]
const team = [
  ['Robert Whistable', 'RW', undefined], ['Francois Boateng', 'FB', 'blue'], ['Elliot Bradbury', 'EB', 'green'], ['Sophie Bunn', 'SB', 'yellow'],
]

export default function DashKit() {
  const navigate = useNavigate()
  const [navA, setNavA] = useState('dashboard')
  const [navB, setNavB] = useState('settings')
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <Header />
      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '6rem 2rem 4rem', minHeight: '80vh' }}>
        <button
          onClick={() => navigate('/#works')}
          style={{ display: 'inline-flex', gap: '.4rem', alignItems: 'center', fontSize: '.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '2rem' }}
        >
          <HiArrowLeft size={18} /> 목록으로
        </button>
        <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, color: 'var(--text)', letterSpacing: '-1px' }}>
          Figma → React 업무 화면 컴포넌트 (Dashboard UI Kit)
        </h1>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, maxWidth: 720, margin: '1rem 0 .5rem' }}>
          Figma Community의 &lsquo;Dashboard UI Kit + Design System&rsquo; 파일을 Figma API로 읽어 색상 팔레트 50단계와 컴포넌트 상태값을
          디자인 토큰과 React 컴포넌트(Sidebar · Topbar · Button · Search · Badge · Progress · Avatar · Metric Card · Checkbox · Table · Card)로 옮기고,
          완성 화면(Dashboard · Team)까지 조립했습니다. 구현은 Claude Code(AI 코딩 에이전트)에 지시해 진행했습니다.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '.8rem', marginBottom: '2rem' }}>
          원본 디자인: &lsquo;Dashboard UI Kit + Design System (Community)&rsquo; — Figma Community 무료 파일. 원본의 사진은 사용하지 않고, 인물은 이니셜 아바타로, 집은 직접 그린 그림으로 대체했습니다. 원본 폰트(General Sans)는 시스템 폰트로 대체했습니다.
        </p>

        <div className="dk" style={{ background: '#fff', borderRadius: 16, boxShadow: 'var(--shadow-lg)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <Block title="완성 화면 — Dashboard" note="Sidebar(Light) · Topbar · Metric Card × 3 · Search · Listing Card">
            <Frame>
              <Sidebar items={NAV} bottom={NAV_BOTTOM} active={navA} onSelect={setNavA} brand="Investly" />
              <div style={{ flex: 1, minWidth: 0, background: '#fff' }}>
                <Topbar title="Your dashboard">
                  <Button variant="outline" iconOnly icon="bell" aria-label="알림" />
                  <Button variant="outline" iconOnly icon="search" aria-label="검색" />
                </Topbar>
                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 16 }}>
                    <MetricCard label="Todays sales" value="2,456" type="positive" percent={80} />
                    <MetricCard label="New Products" value="221" type="neutral" percent={70} />
                    <MetricCard label="Inventory" value="1,425" type="negative" percent={45} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h3 style={{ margin: 0, fontSize: 24, lineHeight: '36px', fontWeight: 600 }}>Your favorites</h3>
                    <SearchInput placeholder="Try ‘Miami beachhouse’" aria-label="검색" />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 16 }}>
                    <ListingCard image={bostonImg} title="Boston family home" desc="A beautiful townhouse in the heart of Miami’s down town district. With 3 bedrooms and a heated pool." meta={['Boston', '5 bedroom', 'Villa']} />
                    <ListingCard image={miamiImg} title="Miami beach house" desc="A beautiful townhouse in the heart of Miami’s down town district. With 3 bedrooms and a heated pool." meta={['Boston', '5 bedroom', 'Villa']} />
                    <ListingCard image={newyorkImg} title="New York Townhouse" desc="A beautiful townhouse in the heart of Miami’s down town district. With 3 bedrooms and a heated pool." meta={['Boston', '5 bedroom', 'Villa']} />
                  </div>
                </div>
              </div>
            </Frame>
          </Block>

          <Block title="완성 화면 — Team" note="Sidebar(Dark) · Topbar · Avatar · User Card">
            <Frame>
              <Sidebar dark items={NAV} bottom={NAV_BOTTOM} active={navB} onSelect={setNavB} />
              <div style={{ flex: 1, minWidth: 0, background: '#fff' }}>
                <Topbar title="Team">
                  <Button variant="primary" iconRight="plus">New user</Button>
                  <Button variant="outline" iconOnly icon="bell" aria-label="알림" />
                  <Avatar initials="KJ" color="blue" size="lg" />
                </Topbar>
                <div style={{ padding: 24, display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 16 }}>
                  {team.map(([n, i, c]) => (
                    <UserCard key={n} name={n} role="Product manager" initials={i} color={c} stats={[['Projects', 24], ['Tasks', 132], ['Insights', 31]]} />
                  ))}
                </div>
              </div>
            </Frame>
          </Block>

          <Block title="Table" note="Table Cells: Checkbox · Brand · Badge · Progress · Avatar Stack">
            <Table selectable columns={columns} rows={rows} />
          </Block>

          <Block title="Button" note="Primary · Outline · Secondary × Default / Hover / Focus / Inactive · Icon only · Full width">
            {['primary', 'outline', 'secondary'].map(v => (
              <Row key={v}>
                <Button variant={v}>Button</Button>
                <Button variant={v} state="hover">Hover</Button>
                <Button variant={v} state="focus">Focus</Button>
                <Button variant={v} state="inactive" disabled>Inactive</Button>
                <Button variant={v} iconRight="plus">New entry</Button>
                <Button variant={v} iconOnly icon="search" aria-label="검색" />
              </Row>
            ))}
            <div style={{ maxWidth: 305 }}><Button variant="outline" full>View listing details</Button></div>
          </Block>

          <Block title="Badge · Progress · Avatar · Checkbox" note="Badge 6색 × Subtle/Solid · Progress Bar · Avatar Single/Stack · Checkbox">
            <Row>
              {['yellow', 'green', 'red', 'blue', 'grey', 'white'].map(c => <Badge key={c} color={c}>{c}</Badge>)}
            </Row>
            <Row>
              {['yellow', 'green', 'red', 'blue', 'grey', 'white'].map(c => <Badge key={c} color={c} solid>{c}</Badge>)}
            </Row>
            <Row>
              <ProgressBar value={7} /><ProgressBar value={35} /><ProgressBar value={62} /><ProgressBar value={100} />
            </Row>
            <Row>
              <Avatar initials="HS" color="green" /><Avatar initials="+5" color="yellow" /><Avatar initials="KJ" color="blue" /><Avatar initials="LT" />
              <AvatarStack items={[{ initials: 'A', color: 'blue' }, { initials: 'B', color: 'green' }, { initials: 'C', color: 'yellow' }]} />
            </Row>
            <Row>
              <Checkbox label="This is an option" /><Checkbox label="Checked" defaultChecked /><Checkbox label="Indeterminate" indeterminate />
            </Row>
          </Block>

          <Block title="Design Tokens" note="Colors — Grey · Blue · Red · Green · Yellow × 50~900 (Figma 값 그대로)">
            {Object.entries(palette).map(([name, list]) => (
              <div key={name}>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{name}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10,minmax(0,1fr))', gap: 6 }}>
                  {list.map((c, i) => (
                    <div key={c} style={{ fontSize: 10 }}>
                      <div style={{ height: 36, borderRadius: 6, background: c, border: '1px solid #eaecee' }} />
                      <div style={{ marginTop: 3, color: '#4f5b67' }}>{steps[i]}</div>
                      <div style={{ color: '#a8b0b9' }}>{c.toUpperCase()}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <Row><Icon name="pin" /><Icon name="bed" /><Icon name="more" /><Icon name="close" /></Row>
          </Block>
        </div>
      </main>
      <Footer />
    </>
  )
}

function Frame({ children }) {
  return (
    <div style={{ overflowX: 'auto', border: '1px solid #eaecee', borderRadius: 12 }}>
      <div style={{ display: 'flex', minWidth: 1040, background: '#fff' }}>{children}</div>
    </div>
  )
}
function Block({ title, note, children }) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{title}</h2>
        <p style={{ margin: '2px 0 0', fontSize: 12, color: '#717d8a' }}>{note}</p>
      </div>
      {children}
    </section>
  )
}
function Row({ children }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>{children}</div>
}
