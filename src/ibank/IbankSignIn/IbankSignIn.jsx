import IbankSignInIconsFingerprint from '../IbankSignInIconsFingerprint/IbankSignInIconsFingerprint.jsx'
import IbankSignInButtonPrimaryDissable from '../IbankSignInButtonPrimaryDissable/IbankSignInButtonPrimaryDissable.jsx'
import IbankSignInIllustration from '../IbankSignInIllustration/IbankSignInIllustration.jsx'
import IbankSignInTextFieldDefault from '../IbankSignInTextFieldDefault/IbankSignInTextFieldDefault.jsx'
import IbankSignInTextFieldDefaultIconRight from '../IbankSignInTextFieldDefaultIconRight/IbankSignInTextFieldDefaultIconRight.jsx'
import IbankSignInSystemTabBarDisplayDown from '../IbankSignInSystemTabBarDisplayDown/IbankSignInSystemTabBarDisplayDown.jsx'
import IbankSignInSystemStatusBarsWhite from '../IbankSignInSystemStatusBarsWhite/IbankSignInSystemStatusBarsWhite.jsx'
import IbankSignInNavigationBarBlack from '../IbankSignInNavigationBarBlack/IbankSignInNavigationBarBlack.jsx'
import IbankSignInButtonLink from '../IbankSignInButtonLink/IbankSignInButtonLink.jsx'
import './IbankSignIn.css'

export default function IbankSignIn() {
  return (
    <div className="ibanksignin-page">
      <div className="ibanksignin-shape1" />
      <p className="ibanksignin-text2">{"Welcome Back"}</p>
      <p className="ibanksignin-text3">{"Hello there, sign in to continue"}</p>
      <p className="ibanksignin-text4">{"Forgot your password ?"}</p>
      <div className="ibanksignin-part5"><IbankSignInIconsFingerprint /></div>
      <p className="ibanksignin-text6">{"Don't have an account? "}</p>
      <div className="ibanksignin-part7"><IbankSignInButtonPrimaryDissable>{"Sign in"}</IbankSignInButtonPrimaryDissable></div>
      <div className="ibanksignin-part8"><IbankSignInIllustration /></div>
      <div className="ibanksignin-part9"><IbankSignInTextFieldDefault /></div>
      <div className="ibanksignin-part10"><IbankSignInTextFieldDefaultIconRight /></div>
      <div className="ibanksignin-part11"><IbankSignInSystemTabBarDisplayDown /></div>
      <div className="ibanksignin-part12"><IbankSignInSystemStatusBarsWhite /></div>
      <div className="ibanksignin-part13"><IbankSignInNavigationBarBlack /></div>
      <div className="ibanksignin-part14"><IbankSignInButtonLink>{"Sign Up"}</IbankSignInButtonLink></div>
    </div>
  )
}
