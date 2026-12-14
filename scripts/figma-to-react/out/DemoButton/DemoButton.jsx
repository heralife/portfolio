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
