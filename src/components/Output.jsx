import React from 'react'
import { calculateInvestmentResults } from '../util/investments';
import { formatCurrency } from '../util/currency';

const Output = ({ userInput, currency }) => {
    // Component logic will go here
    const resultData = calculateInvestmentResults(userInput);
    return (
        <section id="result">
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
                        <tr key={yearData.year}>
                            <td>{yearData.year}</td>
                            <td>{formatCurrency(yearData.investmentValue, currency)}</td>
                            <td>{formatCurrency(yearData.interest, currency)}</td>
                            <td>{formatCurrency(yearData.totalInterest, currency)}</td>
                            <td>{formatCurrency(yearData.investedCapital, currency)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
};
export default Output
