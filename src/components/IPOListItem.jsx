// src/components/IPOListItem.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './IPOListItem.css';

const IPOListItem = ({ ipo }) => {
  const navigate = useNavigate();

  const handleRowClick = () => {
    // Navigate to the details page (Requirement for navigation)
    navigate(`/ipo/${ipo.id}`);
  };

  return (
    <div className="ipo-list-item" onClick={handleRowClick}>
      
      {/* COLUMN 1: Company / Issue date (Requirement: Date) */}
      <div className="col company-info">
        <div className="company-logo-name">
          <img src={ipo.logo} alt={`${ipo.company} logo`} className="logo" />
          <div className="company-name">{ipo.company}</div>
        </div>
        <div className="issue-date-text">{ipo.issueDate}</div>
      </div>

      {/* COLUMN 2: Issue size */}
      <div className="col issue-size">{ipo.issueSize}</div>

      {/* COLUMN 3: Price range */}
      <div className="col price-range">{ipo.priceRange}</div>

      {/* COLUMN 4: Min Invest/qty (Requirement: Number of lots) */}
      <div className="col min-invest">
        <div className="invest-value">{ipo.minInvest}</div>
        <div className="lots-value">{ipo.lots} Shared/R Lots</div>
      </div>
      
    </div>
  );
};

export default IPOListItem;