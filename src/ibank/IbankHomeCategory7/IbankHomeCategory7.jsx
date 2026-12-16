import React from 'react';
import './IbankHomeCategory7.css';
import icon1 from './IbankHomeCategory7.icon1.svg';

function IbankHomeCategory7({ ...props }) {
  return (
    <button className="ibankhomecategory7-root" {...props}>
      <img
        src={icon1}
        alt=""
        width={28}
        height={28}
        className="ibankhomecategory7-icon"
      />
      <span className="ibankhomecategory7-label">
        Credit
        <br />
        card
      </span>
    </button>
  );
}

export default IbankHomeCategory7;
