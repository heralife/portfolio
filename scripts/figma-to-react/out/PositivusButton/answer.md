```jsx
import './PositivusButton.css';

/**
 * @param {'primary'|'secondary'|'tertiary'} variant
 */
export default function PositivusButton({ variant = 'primary', children, ...rest }) {
  return (
    <button className={`pv gen-btn gen-btn--${variant}`} {...rest}>
      {children}
    </button>
  );
}
```

```css
/* PositivusButton.css */

.gen-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 20px 35px;
  border-radius: var(--pv-radius);

  font-family: var(--pv-font);
  font-size: 20px;
  font-weight: 400;
  line-height: 28px;

  white-space: nowrap;
  cursor: pointer;
  box-sizing: border-box;

  /* 1px 투명 테두리로 secondary 와 높이 일치 */
  border: 1px solid transparent;
}

/* ── Variants ─────────────────────────────── */

.gen-btn--primary {
  background-color: var(--pv-dark);
  color: var(--pv-white);
  border-color: transparent;
}

.gen-btn--tertiary {
  background-color: var(--pv-green);
  color: var(--pv-black);
  border-color: transparent;
}

.gen-btn--secondary {
  background-color: transparent;
  color: var(--pv-black);
  border-color: var(--pv-dark);
}

/* ── States ───────────────────────────────── */

.gen-btn:focus-visible {
  outline: 2px solid #9747ff; /* Figma COMPONENT_SET stroke */
  outline-offset: 2px;
}

.gen-btn:disabled {
  cursor: not-allowed;
}
```