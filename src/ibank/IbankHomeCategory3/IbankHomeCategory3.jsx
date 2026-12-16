import React from 'react';
import './IbankHomeCategory3.css';
import icon1 from './IbankHomeCategory3.icon1.svg';

export default function IbankHomeCategory3({ label = 'Withdraw', children, ...rest }) {
  return (
    <button className="ibankhomecategory3-root" {...rest}>
      <img
        src={icon1}
        alt=""
        width={28}
        height={28}
        className="ibankhomecategory3-icon"
      />
      <span className="ibankhomecategory3-label">
        {children ?? label}
      </span>
    </button>
  );
}
