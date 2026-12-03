import React from "react";
import { calculateInvestmentResults } from "../util/investments";
import { formatCurrency } from "../util/currency";
import { isInputValid } from "../util/validation";

const outcomes = [
	{ label: "Final value", key: "investmentValue" },
	{ label: "Total interest", key: "totalInterest" },
	{ label: "Total invested", key: "investedCapital" },
];

export default function ScenarioComparison({ saved, current, currency, onClear }) {
	if (saved === null) return null;

	if (!isInputValid(saved) || !isInputValid(current)) {
		return (
			<section id="comparison">
				<p>Fix the inputs above to compare with your saved scenario.</p>
			</section>
		);
	}

	const savedFinal = calculateInvestmentResults(saved).at(-1);
	const currentFinal = calculateInvestmentResults(current).at(-1);

	return (
		<section id="comparison">
			<h2>Scenario comparison</h2>
			<p>Both scenarios use the selected currency. Amounts aren't converted.</p>
			<div className="table-scroll">
				<table>
					<thead>
						<tr>
							<th scope="col">Input</th>
							<th scope="col">Saved scenario (A)</th>
							<th scope="col">Current scenario (B)</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Initial investment</th>
							<td>{formatCurrency(saved.initialInvestment, currency)}</td>
							<td>{formatCurrency(current.initialInvestment, currency)}</td>
						</tr>
						<tr>
							<th scope="row">Annual investment</th>
							<td>{formatCurrency(saved.annualInvestment, currency)}</td>
							<td>{formatCurrency(current.annualInvestment, currency)}</td>
						</tr>
						<tr>
							<th scope="row">Expected return</th>
							<td>{saved.expectedReturn}%</td>
							<td>{current.expectedReturn}%</td>
						</tr>
						<tr>
							<th scope="row">Duration</th>
							<td>{saved.duration} years</td>
							<td>{current.duration} years</td>
						</tr>
					</tbody>
				</table>
			</div>
			<div className="table-scroll outcomes-scroll">
				<table>
					<thead>
						<tr>
							<th scope="col">Outcome</th>
							<th scope="col">Saved scenario (A)</th>
							<th scope="col">Current scenario (B)</th>
							<th scope="col">Difference (B - A)</th>
						</tr>
					</thead>
					<tbody>
						{outcomes.map((row) => {
							const difference = currentFinal[row.key] - savedFinal[row.key];
							const differenceClass = difference === 0
								? "neutral"
								: difference > 0 ? "positive" : "negative";
							return (
								<tr key={row.key}>
									<th scope="row">{row.label}</th>
									<td>{formatCurrency(savedFinal[row.key], currency)}</td>
									<td>{formatCurrency(currentFinal[row.key], currency)}</td>
									<td className={differenceClass}>
										{formatCurrency(difference, currency, { signDisplay: "exceptZero" })}
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
			<button className="clear-comparison" type="button" onClick={onClear}>Clear comparison</button>
		</section>
	);
}
