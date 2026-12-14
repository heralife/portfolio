import { useId } from 'react'
import './kit.css'

const cx = (...a) => a.filter(Boolean).join(' ')
// state: 데모에서 hover/pressed/focus 모습을 고정해 보여 주기 위한 값 (실사용에서는 생략)
const st = s => (s ? 'is-' + s : '')

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const CalendarIcon = () => (
  <svg className="fk-input__icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)
const ErrorIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 4.5v4M8 11v.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

/* ── Button ── variant: primary | secondary | tertiary / size: small | full */
export function Button({ variant = 'primary', size = 'small', state, loading, disabled, className, children, ...rest }) {
  return (
    <button
      type="button"
      className={cx('fk-btn', `fk-btn--${variant}`, `fk-btn--${size}`, st(state), loading && 'is-loading', className)}
      disabled={disabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="fk-dots" aria-label="로딩 중"><i /><i /><i /></span> : children}
    </button>
  )
}

/* ── Input ── label / helper / error / icon */
export function Input({ label, helper, error, icon = false, state, className, ...rest }) {
  const id = useId()
  return (
    <div className={cx('fk-field', className)}>
      <label htmlFor={id} className={cx('fk-input', label && 'has-label', error && 'is-error', st(state))}>
        {label && <span className="fk-input__label">{label}</span>}
        <span className="fk-input__row">
          <input id={id} className="fk-input__control" aria-invalid={!!error || undefined} {...rest} />
          {icon && <CalendarIcon />}
        </span>
      </label>
      {error
        ? <p className="fk-error"><ErrorIcon />{error}</p>
        : helper && <p className="fk-helper">{helper}</p>}
    </div>
  )
}

/* ── Chip ── selected 토글 */
export function Chip({ selected, state, children, ...rest }) {
  return (
    <button type="button" aria-pressed={!!selected} className={cx('fk-chip', st(state))} {...rest}>
      {children}
    </button>
  )
}

/* ── Underline Tabs ── items: [{ id, label, icon? }] */
export function Tabs({ items, value, onChange }) {
  return (
    <div role="tablist" className="fk-tabs">
      {items.map(it => (
        <button
          key={it.id} type="button" role="tab" aria-selected={it.id === value}
          className="fk-tab" onClick={() => onChange?.(it.id)}
        >
          {it.icon && <span className="fk-tab__icon">{it.icon}</span>}
          <span className="fk-tab__label">{it.label}</span>
        </button>
      ))}
    </div>
  )
}

/* ── Pill Tabs ── */
export function PillTabs({ items, value, onChange }) {
  return (
    <div role="tablist" className="fk-pills">
      {items.map(it => (
        <button
          key={it.id} type="button" role="tab" aria-selected={it.id === value}
          className="fk-pill" onClick={() => onChange?.(it.id)}
        >
          {it.label}
        </button>
      ))}
    </div>
  )
}

/* ── Checkbox ── */
export function Checkbox({ label, state, ...rest }) {
  return (
    <label className={cx('fk-check', st(state))}>
      <input type="checkbox" {...rest} />
      <span className="fk-check__box"><CheckIcon /></span>
      {label}
    </label>
  )
}

/* ── Toggle ── */
export function Toggle({ label, state, ...rest }) {
  return (
    <label className={cx('fk-toggle', st(state))}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="fk-toggle__track"><span className="fk-toggle__thumb"><CheckIcon /></span></span>
      {label}
    </label>
  )
}
