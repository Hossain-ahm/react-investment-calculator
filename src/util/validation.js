const isValid = (value) => {
  return !isNaN(value) && value > 0;
}
export const isInputValid = (userInput) => {
  return isValid(userInput.initialInvestment) &&
         isValid(userInput.annualInvestment) &&
         isValid(userInput.expectedReturn) &&
         isValid(userInput.duration) && Number.isInteger(userInput.duration);
};
export default isValid;