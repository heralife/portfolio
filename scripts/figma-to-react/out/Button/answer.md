```jsx
import './Button.css';

function Button({
  size = 'fullwidth',
  loading = false,
  disabled = false,
  children,
  ...rest
}) {
  return (
    <button
      className={[
        'fk',
        'gen-button',
        `gen-button--${size}`,
        loading ? 'gen-button--loading' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="gen-button__ellipses">
          <span className="gen-button__dot gen-button__dot--1" />
          <span className="gen-button__dot gen-button__dot--2" />
          <span className="gen-button__dot gen-button__dot--3" />
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
```

```css
/* ─── Base ─────────────────────────────────────────────── */
.gen-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  border-radius: var(--fk-radius);          /* 8px */
  cursor: pointer;
  font-family: var(--fk-font);
  font-weight: var(--fk-w-semibold);        /* 600 */
  color: var(--fk-white);
  /* Default — gradient center near bottom-left, sweeps right */
  background: radial-gradient(
    ellipse at -4% 100%,
    #d33753 0%,
    #d13660 52.83%,
    #c72d65 100%
  );
}

/* ─── Size variants ─────────────────────────────────────── */
.gen-button--fullwidth {
  width: 100%;
  padding: 14px 0;
  font-size: 16px;
  line-height: 19px;
}

.gen-button--small {
  padding: 16px 24px;
  font-size: 13px;
  line-height: 16px;
}

/* ─── Hover ─────────────────────────────────────────────── */
.gen-button:hover:not(:disabled) {
  background: radial-gradient(
    ellipse at 99% 0%,
    #c72d65 0%,
    #d23760 48.44%,
    #d23755 100%
  );
}

/* ─── Active / Pressed ──────────────────────────────────── */
.gen-button:active:not(:disabled) {
  background: #eb4c60;
}

/* ─── Focus-visible ─────────────────────────────────────── */
/* Outer ring: 4 px solid #222222 (ink)                      */
/* Inner stroke: 2 px inset #d3d3d3 (n4)                     */
.gen-button:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 4px var(--fk-ink),
    inset 0 0 0 2px var(--fk-n4);
}

/* ─── Disabled ──────────────────────────────────────────── */
.gen-button:disabled {
  background: var(--fk-n3);   /* #dddddd */
  cursor: not-allowed;
}

/* ─── Loading ───────────────────────────────────────────── */
/* loading=true also sets HTML disabled, so :disabled already  */
/* matches; class kept for explicit readability.               */
.gen-button--loading {
  background: var(--fk-n3);
  cursor: not-allowed;
}

/* ─── Loading dots ──────────────────────────────────────── */
.gen-button__ellipses {
  display: inline-flex;
  align-items: center;
  gap: 6px;             /* 3 × 8 px + 2 × 6 px gap = 36 px */
}

.gen-button__dot {
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.gen-button__dot--1 {
  background: var(--fk-n2);    /* #ebebeb — dim dot */
}

.gen-button__dot--2,
.gen-button__dot--3 {
  background: var(--fk-white); /* #ffffff — bright dots */
}
```