import React from 'react';
import './IbankHomeCategory6.css';
import icon1 from './IbankHomeCategory6.icon1.svg';

export default function IbankHomeCategory6({ ...props }) {
  return (
    <div className="ibankhomecategory6-root" {...props}>
      <img
        className="ibankhomecategory6-icon"
        src={icon1}
        alt=""
        width={28}
        height={28}
      />
      <p className="ibankhomecategory6-label">
        Save<br />online
      </p>
    </div>
  );
}
