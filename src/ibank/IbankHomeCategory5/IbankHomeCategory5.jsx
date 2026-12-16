import React from 'react';
import icon1 from './IbankHomeCategory5.icon1.svg';
import './IbankHomeCategory5.css';

function IbankHomeCategory5() {
  return (
    <div className="ibankhomecategory5-root">
      <img
        className="ibankhomecategory5-icon"
        src={icon1}
        alt=""
        width={28}
        height={28}
      />
      <p className="ibankhomecategory5-label">
        Pay the {'\n'}bill
      </p>
    </div>
  );
}

export default IbankHomeCategory5;
