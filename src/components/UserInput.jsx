import React, { useState } from 'react';

const UserInput = () => {
  const [userInput, setUserInput] = useState({
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10
});
const handleChange = (inputIdentifier, newValue) => {
setUserInput((prevUserInput) => ({
  ...prevUserInput,
  [inputIdentifier]: +newValue
}));
};

  return(
    <section id="user-input">
      <div className="input-group">
        <p>{userInput.duration}</p>
      </div>
    </section>
  ) 
}

export default UserInput