import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ipoData } from '../data/ipos';
import Button from '../components/Button'; // Assuming Button component is available
import './IPODetailsPage.css';

// Inline SVG for the Download Icon (for design matching)
const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
);

// Inline SVG for the Checkmark (Timeline step completion)
const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#28a745" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const IPODetailsPage = () => {
  const { id } = useParams();
  const [ipo, setIpo] = useState(null);

  useEffect(() => {
    // Find the specific IPO data based on the URL parameter
    const selectedIpo = ipoData.find(item => item.id === parseInt(id));
    setIpo(selectedIpo);
  }, [id]);

  const handleDownload = () => {
    // In a real app, this would initiate a file download
    console.log(`Downloading prospectus for ${ipo.company}`);
  };
  
  const handleApply = () => {
    alert(`Applying for IPO: ${ipo.company}`);
  };

  if (!ipo) {
    return <div className="details-container">IPO Details Not Found!</div>;
  }
  
  const DetailItem = ({ label, value }) => (
    <div className="detail-item">
        <div className="detail-value">{value}</div>
        <div className="detail-label">{label}</div>
    </div>
  );
  
  const timelineMaxIndex = ipo.timeline.length - 1;

  return (
    <div className="details-container">
      
      {/* 1. Home Navigation (Matching image design) */}
      <div className="home-nav-placeholder">
        <Link to="/">Home</Link> &gt; Market Watch
      </div>
      
      {/* 2. Company Header and Actions */}
      <div className="company-header-card">
        <div className="company-info-group">
            <button className="back-button" onClick={() => window.history.back()}>
                {/* Simple left arrow */}
                &#x2039;
            </button>
            <img src={ipo.logo} alt={`${ipo.company} logo`} className="logo-details" />
            <div className="name-and-subtitle">
                <h2>{ipo.company}</h2>
                <p>{ipo.company} Private Limited</p>
            </div>
        </div>
        <div className="action-buttons">
            <Button onClick={handleDownload} variant="secondary-icon">
                <DownloadIcon />
            </Button>
            <Button onClick={handleApply} variant="apply-now">
                Apply now
            </Button>
        </div>
      </div>
      
      {/* 3. IPO Details Card */}
      <div className="details-card-section">
        <h3>IPO Details</h3>
        <div className="details-grid">
            <DetailItem label="Issue size" value={ipo.issueSize} />
            <DetailItem label="Price range" value={ipo.priceRange} />
            <DetailItem label="Minimum amount" value={ipo.minInvest} />
            <DetailItem label="Lot size" value={`${ipo.lots} shares/lots`} />
            
            {/* Second row of details */}
            <DetailItem label="Issue dates" value={ipo.issueDates} />
            <DetailItem label="Listed on" value={ipo.listedOn} />
            <DetailItem label="Listed price" value={ipo.listedPrice} />
            <DetailItem label="Listing gains" value={<span className="gains-value">{ipo.listingGains}</span>} />
        </div>
      </div>
      
      {/* 4. IPO Timeline */}
      <div className="timeline-section">
        <h3>IPO timeline</h3>
        <div className="timeline-steps">
            {ipo.timeline.map((item, index) => (
                <React.Fragment key={index}>
                    <div className={`timeline-step ${item.done ? 'done' : ''}`}>
                        <div className="timeline-icon">
                            {item.done ? <CheckIcon /> : <span>&bull;</span>}
                        </div>
                        <div className="timeline-step-text">
                            <p className="step-label">{item.step}</p>
                            <p className="step-date">{item.date}</p>
                        </div>
                    </div>
                    {/* Add connecting line unless it's the last element */}
                    {index < timelineMaxIndex && (
                        <div className={`timeline-line ${item.done ? 'done' : ''}`}></div>
                    )}
                </React.Fragment>
            ))}
        </div>
      </div>
      
      {/* 5. About Company Section */}
      <div className="about-section">
        <h3>About the company</h3>
        <div className="about-content">
            <p>{ipo.about}</p>
        </div>
      </div>
      
    </div>
  );
};

export default IPODetailsPage;