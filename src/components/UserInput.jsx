import React, { useState } from 'react';


const INITIAL_INPUT = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10
};

const UserInput = () => {

  const [userInput, setUserInput] = useState(INITIAL_INPUT);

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
          <label htmlFor="initialInvestment">Initial Investment ($)</label>
          <input
            type="number"
            id="initialInvestment"
            value={userInput.initialInvestment}
            onChange={(e) => handleChange('initialInvestment', e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="annualInvestment">Annual Investment ($)</label>
          <input
            type="number"
            id="annualInvestment"
            value={userInput.annualInvestment}
            onChange={(e) => handleChange('annualInvestment', e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="expectedReturn">Expected Return (%)</label>
          <input
            type="number"
            id="expectedReturn"
            value={userInput.expectedReturn}
            onChange={(e) => handleChange('expectedReturn', e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="duration">Duration (years)</label>
          <input
            type="number"
            id="duration"
            value={userInput.duration}
            onChange={(e) => handleChange('duration', e.target.value)}
          />
        </div>

        <button className="center" type="button" onClick={handleReset}>Reset</button>
      </form>
    </section>
  )
}

export default UserInput