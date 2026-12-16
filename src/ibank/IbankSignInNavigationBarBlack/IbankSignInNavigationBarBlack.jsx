import './IbankSignInNavigationBarBlack.css';

export default function IbankSignInNavigationBarBlack({ onBack, ...props }) {
  return (
    <nav className="ibanksigninnavigationbarblack-root" {...props}>
      <button
        className="ibanksigninnavigationbarblack-back"
        type="button"
        onClick={onBack}
        aria-label="뒤로 가기"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="M12 0 L3 8 L12 16 Z" fill="#ffffff" />
        </svg>
      </button>
      <span className="ibanksigninnavigationbarblack-title">Sign in</span>
    </nav>
  );
}
