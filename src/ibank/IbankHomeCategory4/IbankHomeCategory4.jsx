import React from 'react';
import './IbankHomeCategory4.css';
import icon1 from './IbankHomeCategory4.icon1.svg';

export default function IbankHomeCategory4({ ...props }) {
  return (
    <div className="ibankhomecategory4-root" tabIndex={0} {...props}>
      <img
        src={icon1}
        alt=""
        width={28}
        height={28}
        className="ibankhomecategory4-icon"
      />
      <span className="ibankhomecategory4-label">
        Mobile<br />prepaid
      </span>
    </div>
  );
}
