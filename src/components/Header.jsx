// src/components/Header.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Don't forget to create the CSS file

const Header = ({ title = "IPO Tracker App" }) => {
  return (
    <header className="app-header">
      <div className="logo-container">
        {/* Simple logo text or icon */}
        <Link to="/" className="app-logo">
          {title}
        </Link>
      </div>
      
      {/* Example Navigation Links (can be expanded) */}
      <nav className="main-nav">
        <Link to="/" className="nav-link">
          IPO List
        </Link>
        <a href="#about" className="nav-link">
          About
        </a>
      </nav>
    </header>
  );
};

export default Header;