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
