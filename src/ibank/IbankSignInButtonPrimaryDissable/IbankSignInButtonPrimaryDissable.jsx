import './IbankSignInButtonPrimaryDissable.css';

export default function IbankSignInButtonPrimaryDissable({ children, ...props }) {
  return (
    <button
      className="ibanksigninbuttonprimarydissable-button"
      {...props}
    >
      {children ?? 'Sign in'}
    </button>
  );
}
