import React from 'react'
import { calculateInvestmentResults } from '../util/investments';
import { formatCurrency } from '../util/currency';
import { isInputValid } from '../util/validation';
import GrowthChart from './GrowthChart';

const Output = ({ userInput, currency }) => {
    // Component logic will go here
    const resultData = calculateInvestmentResults(userInput);
    if (!isInputValid(userInput)) {
        return <section id="result">
            <p className="error">Please enter valid input values.</p>
        </section>
    }
    const maxIntrest = Math.max(...resultData.map(yearData => yearData.interest));
    return (
        isInputValid(userInput) && <section id="result">
            <table>
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment Value</th>
                        <th>Interest (Year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capital</th>
                    </tr>
                </thead>
                <tbody>
                    {resultData.map((yearData, index) => (
                        <tr key={yearData.year} className={yearData.interest === maxIntrest ? 'highlight' : ''}>
                            <td>{yearData.year}</td>
                            <td>{formatCurrency(yearData.investmentValue, currency)}</td>
                            <td>{formatCurrency(yearData.interest, currency)}</td>
                            <td>{formatCurrency(yearData.totalInterest, currency)}</td>
                            <td>{formatCurrency(yearData.investedCapital, currency)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p className="highlight-note">Highlighted: highest interest earned</p>

            <GrowthChart data={resultData} currency={currency} formatter={(value) => formatCurrency(value, currency)} />
        </section>
    );
};
export default Output
