import IbankHomeTabBarHome from '../IbankHomeTabBarHome/IbankHomeTabBarHome.jsx'
import IbankHomeGroup273 from '../IbankHomeGroup273/IbankHomeGroup273.jsx'
import IbankHomeAvatar from '../IbankHomeAvatar/IbankHomeAvatar.jsx'
import IbankHomeCategory from '../IbankHomeCategory/IbankHomeCategory.jsx'
import IbankHomeCategory2 from '../IbankHomeCategory2/IbankHomeCategory2.jsx'
import IbankHomeCategory3 from '../IbankHomeCategory3/IbankHomeCategory3.jsx'
import IbankHomeCategory4 from '../IbankHomeCategory4/IbankHomeCategory4.jsx'
import IbankHomeCategory5 from '../IbankHomeCategory5/IbankHomeCategory5.jsx'
import IbankHomeCategory6 from '../IbankHomeCategory6/IbankHomeCategory6.jsx'
import IbankHomeCategory7 from '../IbankHomeCategory7/IbankHomeCategory7.jsx'
import IbankHomeCategory8 from '../IbankHomeCategory8/IbankHomeCategory8.jsx'
import IbankHomeCategory9 from '../IbankHomeCategory9/IbankHomeCategory9.jsx'
import IbankHomeSystemTabBarDisplayDown from '../IbankHomeSystemTabBarDisplayDown/IbankHomeSystemTabBarDisplayDown.jsx'
import IbankHomeSystemStatusBarsWhite from '../IbankHomeSystemStatusBarsWhite/IbankHomeSystemStatusBarsWhite.jsx'
import IbankHomeCardBankMulti from '../IbankHomeCardBankMulti/IbankHomeCardBankMulti.jsx'
import './IbankHome.css'

export default function IbankHome() {
  return (
    <div className="ibankhome-page">
      <div className="ibankhome-shape1" />
      <div className="ibankhome-part2"><IbankHomeTabBarHome /></div>
      <div className="ibankhome-part3"><IbankHomeGroup273 /></div>
      <p className="ibankhome-text4">{"Hi, Push Puttichai"}</p>
      <div className="ibankhome-part5"><IbankHomeAvatar /></div>
      <div className="ibankhome-part6"><IbankHomeCategory /></div>
      <div className="ibankhome-part7"><IbankHomeCategory2 /></div>
      <div className="ibankhome-part8"><IbankHomeCategory3>{"Withdraw"}</IbankHomeCategory3></div>
      <div className="ibankhome-part9"><IbankHomeCategory4 /></div>
      <div className="ibankhome-part10"><IbankHomeCategory5 /></div>
      <div className="ibankhome-part11"><IbankHomeCategory6 /></div>
      <div className="ibankhome-part12"><IbankHomeCategory7 /></div>
      <div className="ibankhome-part13"><IbankHomeCategory8 /></div>
      <div className="ibankhome-part14"><IbankHomeCategory9 /></div>
      <div className="ibankhome-part15"><IbankHomeSystemTabBarDisplayDown /></div>
      <div className="ibankhome-part16"><IbankHomeSystemStatusBarsWhite /></div>
      <div className="ibankhome-part17"><IbankHomeCardBankMulti /></div>
    </div>
  )
}
