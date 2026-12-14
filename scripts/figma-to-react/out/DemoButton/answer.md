```jsx
import './DemoButton.css';

export default function DemoButton({ variant = 'primary', children, ...props }) {
  return (
    <button
      className={`gen-button gen-button--${variant}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

```css
.gen-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px 35px;
  border-radius: 14px;
  border: none;
  font-size: 20px;
  font-weight: 400;
  line-height: 28px;
  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;
}

/* ── Variants ── */
.gen-button--primary {
  background-color: #191a23;
  color: #ffffff;
}

.gen-button--tertiary {
  background-color: #b9ff66;
  color: #000000;
}

.gen-button--secondary {
  background-color: transparent;
  color: #000000;
  border: 1px solid #191a23;
}

/* ── Focus ── */
.gen-button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
```