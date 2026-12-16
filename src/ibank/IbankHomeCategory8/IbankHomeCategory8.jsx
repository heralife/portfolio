import React from 'react';
import './IbankHomeCategory8.css';
import icon1 from './IbankHomeCategory8.icon1.svg';

export default function IbankHomeCategory8({ ...props }) {
  return (
    <div className="ibankhomecategory8-root" tabIndex={0} {...props}>
      <div className="ibankhomecategory8-card">
        <img
          className="ibankhomecategory8-icon"
          src={icon1}
          alt=""
          width={28}
          height={28}
        />
        <span className="ibankhomecategory8-label">
          Transaction<br />report
        </span>
      </div>
    </div>
  );
}
