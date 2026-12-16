import './IbankSignInButtonLink.css';

export default function IbankSignInButtonLink({ children, ...props }) {
  return (
    <a className="ibanksigninbuttonlink-root" {...props}>
      {children}
    </a>
  );
}
