// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header'; // Required general header/nav
import IPOListPage from './pages/IPOListPage';
import IPODetailsPage from './pages/IPODetailsPage';
import './App.css'; // Styles for the overall app container

const App = () => {
  return (
    // 1. Router wraps the entire application for navigation
    <Router>
      <div className="app-container">
        
        {/* Header is outside of Routes so it appears on all pages */}
        <Header title="IPO Tracker" /> 

        {/* 2. Routes define which component to show for a specific path */}
        <Routes>
          {/* Path: / (Home/IPO List page) */}
          <Route path="/" element={<IPOListPage />} />
          
          {/* Path: /ipo/:id (IPO Details page, where :id is the dynamic parameter) */}
          <Route path="/ipo/:id" element={<IPODetailsPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;