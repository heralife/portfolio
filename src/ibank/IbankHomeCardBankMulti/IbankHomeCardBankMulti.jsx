import React from 'react';
import './IbankHomeCardBankMulti.css';
import icon1 from './IbankHomeCardBankMulti.icon1.svg';
import icon2 from './IbankHomeCardBankMulti.icon2.svg';

function IbankHomeCardBankMulti() {
  return (
    <div className="ibankhomecardbankmulti-container" tabIndex={0}>
      <div className="ibankhomecardbankmulti-rect34" />
      <div className="ibankhomecardbankmulti-rect2" />
      <div className="ibankhomecardbankmulti-card">
        <img
          src={icon1}
          alt=""
          width={375}
          height={264}
          className="ibankhomecardbankmulti-bg"
        />
        <span className="ibankhomecardbankmulti-name">John Smith</span>
        <span className="ibankhomecardbankmulti-card-label">Amazon Platinium</span>
        <div className="ibankhomecardbankmulti-card-number">
          <span className="ibankhomecardbankmulti-num-start">&nbsp;4756&nbsp;</span>
          <img
            src={icon2}
            alt=""
            width={82}
            height={5}
            className="ibankhomecardbankmulti-circles"
          />
          <span className="ibankhomecardbankmulti-num-end">&nbsp;9018</span>
        </div>
        <span className="ibankhomecardbankmulti-balance">$3.469.52</span>
      </div>
    </div>
  );
}

export default IbankHomeCardBankMulti;
