import React from 'react';
import logo from '../assets/investment-calculator-logo.png';

function Header({ title = "Investment Calculator" }) {
  return (
    <header id="header">
      <img src={logo} alt="Investment Calculator Logo" />
      <h1>{title}</h1>
    </header>
  );
};

export default Header;