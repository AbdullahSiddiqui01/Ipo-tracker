// src/components/Button.jsx

import React from 'react';
import './Button.css'; // Don't forget to create the CSS file

const Button = ({ children, onClick, type = 'button', variant = 'primary' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`custom-button ${variant}`}
    >
      {children}
    </button>
  );
};

export default Button;