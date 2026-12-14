import { useEffect, useRef } from 'react'
import './kit.css'

const cx = (...a) => a.filter(Boolean).join(' ')
const st = s => (s ? 'is-' + s : '')

/* 아이콘: 원본은 Material 계열 아이콘 — 여기서는 같은 용도의 단순 SVG로 대체 */
const PATHS = {
  tab: 'M3 5h18v14H3zM3 9h18',
  business: 'M4 21V4h9v5h7v12zM8 8h1M8 12h1M8 16h1M16 13h1M16 17h1',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  share: 'M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 8.5 4 8l-1 3 2 1v1.5l-2 1 1 3 2-.5L7.5 18l-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z',
  help: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 114 2c-.8.6-1.5 1-1.5 2M12 17v.5',
  bell: 'M6 16V11a6 6 0 1112 0v5l2 2H4zM10 21h4',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
  plus: 'M12 5v14M5 12h14',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M4 12.5l5 5L20 6.5',
  up: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  flat: 'M4 12h16M15 7l5 5-5 5',
  down: 'M3 7l6 6 4-4 8 8M15 17h6v-6',
  pin: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
  bed: 'M3 19V7M3 15h18v4M21 15v-3a3 3 0 00-3-3H9v6',
}
export function Icon({ name, size = 16, className }) {
  return (
    <svg className={cx('dk-icon', size === 24 && 'dk-icon--24', className)} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

/* Button — variant: primary | outline | secondary / icon: 앞·뒤 아이콘 / iconOnly / full */
export function Button({ variant = 'primary', state, icon, iconRight, iconOnly, full, className, children, ...rest }) {
  return (
    <button
      type="button"
      className={cx('dk-btn', `dk-btn--${variant}`, iconOnly && 'dk-btn--icon', full && 'dk-btn--full', st(state), className)}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {!iconOnly && children}
      {iconRight && <Icon name={iconRight} />}
    </button>
  )
}

export function SearchInput({ className, ...rest }) {
  return (
    <label className={cx('dk-search', className)}>
      <input type="search" {...rest} />
      <Icon name="search" />
    </label>
  )
}

/* Badge — color: yellow | green | red | blue | grey | white / solid: 진한 배경 */
export function Badge({ color = 'grey', solid, children }) {
  return <span className={cx('dk-badge', `dk-badge--${color}`, solid && 'is-solid')}>{children}</span>
}

export function ProgressBar({ value }) {
  return (
    <span className="dk-progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span className="dk-progress__bar"><span className="dk-progress__fill" style={{ width: value + '%' }} /></span>
      {value}%
    </span>
  )
}

/* Avatar — 사진 대신 이니셜. color: 기본(회색) | yellow | green | blue | red */
export function Avatar({ initials, color, size, title }) {
  return <span className={cx('dk-avatar', color && `dk-avatar--${color}`, size && `dk-avatar--${size}`)} title={title}>{initials}</span>
}
export function AvatarStack({ items }) {
  return <span className="dk-stack">{items.map((a, i) => <Avatar key={i} {...a} />)}</span>
}

/* Metric card — type: positive | neutral | negative */
const METRIC = {
  positive: { track: 'var(--dk-green-100)', arc: 'var(--dk-green-500)', icon: 'up', ic: 'var(--dk-green-600)' },
  neutral:  { track: 'var(--dk-blue-100)',  arc: 'var(--dk-blue-500)',  icon: 'flat', ic: 'var(--dk-blue-600)' },
  negative: { track: 'var(--dk-red-100)',   arc: 'var(--dk-red-500)',   icon: 'down', ic: 'var(--dk-red-500)' },
}
export function MetricCard({ label, value, type = 'positive', percent = 75 }) {
  const m = METRIC[type], r = 43, c = 2 * Math.PI * r
  return (
    <div className="dk-metric">
      <div className="dk-metric__text">
        <p className="dk-metric__label">{label}</p>
        <p className="dk-metric__value">{value}</p>
      </div>
      <div className="dk-ring" style={{ color: m.ic }}>
        <svg className="dk-ring__svg" viewBox="0 0 95 95">
          <circle cx="47.5" cy="47.5" r={r} fill="none" stroke={m.track} strokeWidth="9" />
          <circle cx="47.5" cy="47.5" r={r} fill="none" stroke={m.arc} strokeWidth="9" strokeLinecap="round"
            strokeDasharray={`${(c * percent) / 100} ${c}`} />
        </svg>
        <Icon name={m.icon} size={24} />
      </div>
    </div>
  )
}

export function Checkbox({ label, indeterminate, ...rest }) {
  const ref = useRef(null)
  useEffect(() => { if (ref.current) ref.current.indeterminate = !!indeterminate }, [indeterminate])
  return (
    <label className="dk-check">
      <input ref={ref} type="checkbox" {...rest} />
      <span className="dk-check__box"><Icon name="check" /></span>
      {label}
    </label>
  )
}

/* Sidebar — dark: 어두운 버전 / items: [{ id, label, icon }] */
export function Sidebar({ brand = 'Workit', dark, items, bottom = [], active, onSelect }) {
  const link = it => (
    <button key={it.id} type="button" className={cx('dk-nav', it.id === active && 'is-active')} onClick={() => onSelect?.(it.id)}>
      <Icon name={it.icon} size={24} />{it.label}
    </button>
  )
  return (
    <aside className={cx('dk-side', dark && 'dk-side--dark')}>
      <div className="dk-side__head"><b>{brand}</b><i>.</i></div>
      <nav className="dk-side__main">{items.map(link)}</nav>
      {bottom.length > 0 && <div className="dk-side__foot">{bottom.map(link)}</div>}
    </aside>
  )
}

export function Topbar({ title, children }) {
  return (
    <header className="dk-top">
      <h2 className="dk-top__title">{title}</h2>
      <div className="dk-top__right">{children}</div>
    </header>
  )
}

/* Card — 목록 카드 */
export function ListingCard({ title, desc, image, meta = [], action = 'View listing details' }) {
  return (
    <article className="dk-card">
      {image
        ? <img className="dk-card__media" src={image} alt={`${title} 그림`} />
        : <div className="dk-card__media" />}
      <div>
        <h3 className="dk-card__title">{title}</h3>
        <p className="dk-card__desc">{desc}</p>
      </div>
      <div className="dk-card__meta">{meta.map(m => <span key={m}>{m}</span>)}</div>
      <Button variant="outline" full>{action}</Button>
    </article>
  )
}

/* Card — 사용자 카드 */
export function UserCard({ name, role, initials, color, stats }) {
  return (
    <article className="dk-card dk-user">
      <Avatar initials={initials} color={color} size="xl" />
      <div>
        <p className="dk-user__name">{name}</p>
        <p className="dk-user__role">{role}</p>
      </div>
      <div className="dk-user__stats">{stats.map(([k, v]) => <div key={k}><small>{k}</small>{v}</div>)}</div>
      <Button variant="outline">View profile</Button>
    </article>
  )
}

/* Table — columns: [{ key, label, render? }] */
export function Table({ columns, rows, selectable }) {
  return (
    <div className="dk-table-wrap">
      <table className="dk-table">
        <thead>
          <tr>
            {selectable && <th className="dk-col-check"><Checkbox aria-label="전체 선택" /></th>}
            {columns.map(c => <th key={c.key}>{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {selectable && <td className="dk-col-check"><Checkbox aria-label={`${i + 1}행 선택`} /></td>}
              {columns.map(c => <td key={c.key}>{c.render ? c.render(r[c.key], r) : r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Company({ name }) {
  return <span className="dk-company"><span className="dk-company__logo">{name[0]}</span>{name}</span>
}
