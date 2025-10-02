// src/pages/IPOListPage.jsx

import React from 'react';
import IPOListItem from '../components/IPOListItem';
import { ipoData } from '../data/ipos';
import './IPOListPage.css';

const IPOListPage = () => {
  return (
    <div className="ipo-list-page">
      <h1>IPO list page</h1>
      
      <div className="ipo-table-container">
        
        {/* Table Headers matching the PFA design */}
        <div className="ipo-list-header">
          <div className="col header-company">Company / Issue date</div>
          <div className="col header-size">Issue size</div>
          <div className="col header-price">Price range</div>
          <div className="col header-invest">Min Invest/qty</div>
        </div>

        {/* List of IPO Items */}
        {ipoData.map(ipo => (
          <IPOListItem key={ipo.id} ipo={ipo} />
        ))}
      </div>
    </div>
  );
};

export default IPOListPage;