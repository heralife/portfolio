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
