import React from 'react';
import './IbankHomeCategory9.css';
import icon1 from './IbankHomeCategory9.icon1.svg';

function IbankHomeCategory9() {
  return (
    <div className="ibankhomecategory9-container" tabIndex={0}>
      <img
        className="ibankhomecategory9-icon"
        src={icon1}
        alt=""
        width={28}
        height={28}
      />
      <span className="ibankhomecategory9-label">Beneficiary</span>
    </div>
  );
}

export default IbankHomeCategory9;
