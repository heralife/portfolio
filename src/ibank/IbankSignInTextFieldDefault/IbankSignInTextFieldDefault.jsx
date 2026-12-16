import './IbankSignInTextFieldDefault.css';

export default function IbankSignInTextFieldDefault({ placeholder = 'Text input', ...props }) {
  return (
    <input
      className="ibanksignintextfielddefault-root"
      placeholder={placeholder}
      {...props}
    />
  );
}
