import React, { useState } from 'react';

const INITIAL_INPUT = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10
};

const CURRENCY_OPTIONS = { 'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥', 'AUD': 'A$', 'CAD': 'C$', 'CHF': 'CHF', 'CNY': '¥', 'SEK': 'kr', 'NZD': 'NZ$' };

const isValid = (value) => {
  return !isNaN(value) && value > 0;
}

const UserInput = () => {

  const [userInput, setUserInput] = useState(INITIAL_INPUT);

  const [currency, setCurrency] = useState('USD');

  const handleChange = (inputIdentifier, newValue) => {
    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: +newValue
    }));
  };

  const handleReset = () => {
    setUserInput(INITIAL_INPUT);
  };

  return (
    <section id="user-input">
      <form>
        <div className="input-group">
          <label htmlFor="currency">Currency</label>
          <select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {Object.keys(CURRENCY_OPTIONS).map((key) => (
              <option key={key} value={key}>
                {CURRENCY_OPTIONS[key]} ({key})
              </option>
            ))}
          </select>
        </div>
        <div className="input-group">
          <label htmlFor="initialInvestment">Initial Investment ({CURRENCY_OPTIONS[currency]})</label>
          <input
            type="number"
            id="initialInvestment"
            value={userInput.initialInvestment}
            onChange={(e) => handleChange('initialInvestment', e.target.value)}
          />
          {!isValid(userInput.initialInvestment) && <p className="error">Initial Investment must be greater than zero.</p>}
        </div>
        <div className="input-group">
          <label htmlFor="annualInvestment">Annual Investment ({CURRENCY_OPTIONS[currency]})</label>
          <input
            type="number"
            id="annualInvestment"
            value={userInput.annualInvestment}
            onChange={(e) => handleChange('annualInvestment', e.target.value)}
          />
          {!isValid(userInput.annualInvestment) && <p className="error">Annual Investment must be greater than zero.</p>}
        </div>
        <div className="input-group">
          <label htmlFor="expectedReturn">Expected Return (%)</label>
          <input
            type="number"
            id="expectedReturn"
            value={userInput.expectedReturn}
            onChange={(e) => handleChange('expectedReturn', e.target.value)}
          />
          {!isValid(userInput.expectedReturn) && <p className="error">Expected Return must be greater than zero.</p>}
        </div>
        <div className="input-group">
          <label htmlFor="duration">Duration (years)</label>
          <input
            type="number"
            id="duration"
            value={userInput.duration}
            onChange={(e) => handleChange('duration', e.target.value)}
          />
          {(!isValid(userInput.duration) || !Number.isInteger(userInput.duration)) && <p className="error">Duration must be a whole number of at least 1 year.</p>}
        </div>
        <button className="center" type="button" onClick={handleReset}>Reset</button>
      </form>
    </section>
  )
}

export default UserInput