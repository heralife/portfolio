import './IbankSignInTextFieldDefaultIconRight.css';

function IbankSignInTextFieldDefaultIconRight({ placeholder = 'Password', ...props }) {
  return (
    <div className="ibanksignintextfielddefaulticonright-container">
      <input
        className="ibanksignintextfielddefaulticonright-input"
        placeholder={placeholder}
        {...props}
      />
      <span
        className="ibanksignintextfielddefaulticonright-icon"
        aria-hidden="true"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0.5 4 L14.5 4 L7.5 12 Z" fill="#cacaca" />
        </svg>
      </span>
    </div>
  );
}

export default IbankSignInTextFieldDefaultIconRight;
