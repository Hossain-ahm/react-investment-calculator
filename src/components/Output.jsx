import React, { useState, useMemo, useEffect } from 'react';
import { calculateInvestmentResults, calculateMonthlyResults } from '../util/investments';
import { formatCurrency } from '../util/currency';
import { isInputValid } from '../util/validation';
import { generatepdf } from '../util/generatereport';
import GrowthChart from './GrowthChart';

const Output = ({ userInput, currency }) => {
    const [view, setView] = useState('yearly')
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        setIsLoading(true);
        const timeoutId = setTimeout(() => {
            setIsLoading(false);
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [userInput, view]);

    const resultData = useMemo(() => {
        if (!isInputValid(userInput)) {
            return [];
        }
        return view === 'monthly'
            ? calculateMonthlyResults(userInput)
            : calculateInvestmentResults(userInput);
    }, [userInput, view]);

    if (!isInputValid(userInput)) {
        return <section id="result">
            <p className="error">Please enter valid input values.</p>
        </section>
    }

    const maxInterest = Math.max(...resultData.map(row => row.interest));

    const finalYear = resultData[resultData.length - 1];
    return (

        <section id="result" className={isLoading ? 'loading' : ''}>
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
                <p
                    className={`calculating${isLoading ? ' visible' : ''}`}
                    role="status"
                >
                    Calculating…
                </p>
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
                        {resultData.map((row) => (
                            <tr key={row.period} className={row.interest === maxInterest ? 'highlight' : ''}>
                                <td>{row.period}</td>
                                <td>{formatCurrency(row.investmentValue, currency)}</td>
                                <td>{formatCurrency(row.interest, currency)}</td>
                                <td>{formatCurrency(row.totalInterest, currency)}</td>
                                <td>{formatCurrency(row.investedCapital, currency)}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <th scope="row">Total</th>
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
            <button type="button" onClick={() => generatepdf({ ...userInput, results: resultData, currency, view })}>
                Generate PDF Report
            </button>
        </section>
    );
};
export default Output
