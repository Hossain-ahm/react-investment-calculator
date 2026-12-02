import React from 'react'
import { calculateInvestmentResults } from '../util/investments';
import { formatCurrency } from '../util/currency';
import { isInputValid } from '../util/validation';
import GrowthChart from './GrowthChart';

const Output = ({ userInput, currency }) => {
    if (!isInputValid(userInput)) {
        return <section id="result">
            <p className="error">Please enter valid input values.</p>
        </section>
    }
    const resultData = calculateInvestmentResults(userInput);
    const maxInterest = Math.max(...resultData.map(yearData => yearData.interest));

    const finalYear = resultData[resultData.length - 1];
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
                    {resultData.map((yearData) => (
                        <tr key={yearData.period} className={yearData.interest === maxInterest ? 'highlight' : ''}>
                            <td>{yearData.period}</td>
                            <td>{formatCurrency(yearData.investmentValue, currency)}</td>
                            <td>{formatCurrency(yearData.interest, currency)}</td>
                            <td>{formatCurrency(yearData.totalInterest, currency)}</td>
                            <td>{formatCurrency(yearData.investedCapital, currency)}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <th>Total</th>
                        <td>{formatCurrency(finalYear.investmentValue, currency)}</td>
                        <td></td>
                        <td>{formatCurrency(finalYear.totalInterest, currency)}</td>
                        <td>{formatCurrency(finalYear.investedCapital, currency)}</td>
                    </tr>
                </tfoot>
            </table>
            <p className="highlight-note">Highlighted: highest interest earned</p>

            <GrowthChart data={resultData} currency={currency} />
        </section>
    );
};
export default Output
