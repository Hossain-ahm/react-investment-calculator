import React from 'react';
import logo from '../assets/investment-calculator-logo.png';

function Header({ title = "Investment Calculator", subtitle }) {
  return (
    <header id="header">
      <img src={logo} alt="Investment Calculator Logo" />
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
};

export default Header;