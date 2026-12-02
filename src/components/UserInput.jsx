import React from 'react';

const CURRENCY_OPTIONS = { 'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥', 'AUD': 'A$', 'CAD': 'C$', 'CHF': 'CHF', 'CNY': '¥', 'SEK': 'kr', 'NZD': 'NZ$' };

const isValid = (value) => {
  return !isNaN(value) && value > 0;
}

const UserInput = ({ userInput, currency, onInputChange, onReset, onCurrencyChange }) => {

  return (
    <section id="user-input">
      <form>
        <div className="input-group">
          <label htmlFor="currency">Currency</label>
          <select
            id="currency"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value)}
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
            onChange={(e) => onInputChange('initialInvestment', e.target.value)}
          />
          {!isValid(userInput.initialInvestment) && <p className="error">Initial Investment must be greater than zero.</p>}
        </div>
        <div className="input-group">
          <label htmlFor="annualInvestment">Annual Investment ({CURRENCY_OPTIONS[currency]})</label>
          <input
            type="number"
            id="annualInvestment"
            value={userInput.annualInvestment}
            onChange={(e) => onInputChange('annualInvestment', e.target.value)}
          />
          {!isValid(userInput.annualInvestment) && <p className="error">Annual Investment must be greater than zero.</p>}
        </div>
        <div className="input-group">
          <label htmlFor="expectedReturn">Expected Return (%)</label>
          <input
            type="number"
            id="expectedReturn"
            value={userInput.expectedReturn}
            onChange={(e) => onInputChange('expectedReturn', e.target.value)}
          />
          {!isValid(userInput.expectedReturn) && <p className="error">Expected Return must be greater than zero.</p>}
        </div>
        <div className="input-group">
          <label htmlFor="duration">Duration (years)</label>
          <input
            type="number"
            id="duration"
            value={userInput.duration}
            onChange={(e) => onInputChange('duration', e.target.value)}
          />
          {(!isValid(userInput.duration) || !Number.isInteger(userInput.duration)) && <p className="error">Duration must be a whole number of at least 1 year.</p>}
        </div>
        <button className="center" type="button" onClick={onReset}>Reset</button>
      </form>
    </section>
  )
}

export default UserInput