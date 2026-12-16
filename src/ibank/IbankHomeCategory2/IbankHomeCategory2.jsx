import React from 'react';
import './IbankHomeCategory2.css';
import icon1 from './IbankHomeCategory2.icon1.svg';

export default function IbankHomeCategory2() {
  return (
    <div className="ibankhomecategory2-root">
      <img
        className="ibankhomecategory2-icon"
        src={icon1}
        alt=""
        width={28}
        height={28}
      />
      <span className="ibankhomecategory2-label">Transfer</span>
    </div>
  );
}
