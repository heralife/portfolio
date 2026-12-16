import React from 'react';
import './IbankHomeCategory.css';
import icon1 from './IbankHomeCategory.icon1.svg';

function IbankHomeCategory({ ...props }) {
  return (
    <div className="ibankhomecategory-root" tabIndex={0} {...props}>
      <img
        className="ibankhomecategory-icon"
        src={icon1}
        alt=""
        width={28}
        height={28}
      />
      <p className="ibankhomecategory-text">{"Account \nand Card"}</p>
    </div>
  );
}

export default IbankHomeCategory;
