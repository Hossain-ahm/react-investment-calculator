import React from 'react'
import { useState } from 'react';
import { calculateInvestmentResults, calculateMonthlyResults } from '../util/investments';
import { formatCurrency } from '../util/currency';
import { isInputValid } from '../util/validation';
import { generatepdf } from '../util/generatereport';
import GrowthChart from './GrowthChart';

const Output = ({ userInput, currency }) => {
    const [view, setView] = useState('yearly')
    if (!isInputValid(userInput)) {
        return <section id="result">
            <p className="error">Please enter valid input values.</p>
        </section>
    }
    const resultData = view === 'monthly'
        ? calculateMonthlyResults(userInput)
        : calculateInvestmentResults(userInput);
    const maxInterest = Math.max(...resultData.map(yearData => yearData.interest));

    const finalYear = resultData[resultData.length - 1];
    return (

        <section id="result">
            <div className="view-toggle">
                <button
                    type="button"
                    className={view === 'yearly' ? 'active' : ''}
                    onClick={() => setView('yearly')}
                    aria-pressed={view === 'yearly'}
                >
                    Yearly
                </button>
                <button
                    type="button"
                    className={view === 'monthly' ? 'active' : ''}
                    onClick={() => setView('monthly')}
                    aria-pressed={view === 'monthly'}
                >
                    Monthly
                </button>
            </div>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>{view === 'monthly' ? 'Month' : 'Year'}</th>
                            <th>Investment Value</th>
                            <th>Interest ({view === 'monthly' ? 'Month' : 'Year'})</th>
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
            </div>
            <p className="highlight-note">Highlighted: highest interest earned</p>

            <GrowthChart data={resultData} currency={currency} view={view} />
            <button onClick={() => generatepdf({ ...userInput, results: resultData, currency, view })}>
                Generate PDF Report
            </button>
        </section>
    );
};
export default Output
