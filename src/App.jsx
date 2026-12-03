import React, { useState } from 'react';
import Header from './components/Header';
import UserInput from './components/UserInput';
import ScenarioComparison from './components/ScenarioComparison';
import Output from './components/Output';

const INITIAL_INPUT = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10
};

function App() {


  const [userInput, setUserInput] = useState(INITIAL_INPUT);

  const [currency, setCurrency] = useState('USD');

  const [savedScenario, setSavedScenario] = useState(null);

  const handleSaveScenario = () => {
    setSavedScenario({ ...userInput });
  };

  const handleClearScenario = () => {
    setSavedScenario(null);
  };

  const handleChange = (inputIdentifier, newValue) => {
    const value = +newValue;
    if (value < 0) {
      return;
    }

    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: value
    }));
  };

  const handleReset = () => {
    setUserInput(INITIAL_INPUT);
  };
  return (
    <div>
      <Header subtitle="Plan your savings growth year by year" />
      <UserInput
        userInput={userInput}
        currency={currency}
        onInputChange={handleChange}
        onReset={handleReset}
        onCurrencyChange={setCurrency}
        onSaveScenario={handleSaveScenario}
        hasSavedScenario={savedScenario !== null}
      />
      <ScenarioComparison
        saved={savedScenario}
        current={userInput}
        currency={currency}
        onClear={handleClearScenario}
      />
      <Output userInput={userInput} currency={currency} />
    </div>
  );
}

export default App;