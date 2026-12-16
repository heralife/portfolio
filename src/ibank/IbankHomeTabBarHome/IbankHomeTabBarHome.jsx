import React from 'react';
import './IbankHomeTabBarHome.css';
import icon1 from './IbankHomeTabBarHome.icon1.svg';
import icon2 from './IbankHomeTabBarHome.icon2.svg';
import icon3 from './IbankHomeTabBarHome.icon3.svg';
import icon4 from './IbankHomeTabBarHome.icon4.svg';

function IbankHomeTabBarHome() {
  return (
    <div className="ibankhometabbarhome-root">
      <div className="ibankhometabbarhome-bg" />

      {/* Home (active pill) */}
      <div className="ibankhometabbarhome-home-tab">
        <img
          src={icon2}
          alt=""
          width={20}
          height={20}
          className="ibankhometabbarhome-home-icon"
        />
        <span className="ibankhometabbarhome-home-text">Home</span>
      </div>

      {/* Search icon */}
      <img
        src={icon4}
        alt=""
        width={24}
        height={24}
        className="ibankhometabbarhome-icon4"
      />

      {/* Icon3 */}
      <img
        src={icon3}
        alt=""
        width={24}
        height={24}
        className="ibankhometabbarhome-icon3"
      />

      {/* Icon1 */}
      <img
        src={icon1}
        alt=""
        width={24}
        height={24}
        className="ibankhometabbarhome-icon1"
      />
    </div>
  );
}

export default IbankHomeTabBarHome;
