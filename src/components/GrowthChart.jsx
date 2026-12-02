import {
	CartesianGrid,
	Legend,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';
import { compactFormatCurrency } from '../util/currency';
import {formatCurrency} from '../util/currency';


function GrowthChart({ data, currency, view }) {
	const periodLabel = view === 'monthly' ? 'Month' : 'Year';
	const monthlyTicks = view === 'monthly'
		? data.filter(({ period }) => period % 12 === 0).map(({ period }) => period)
		: undefined;
	return (
		<ResponsiveContainer width="100%" height={300}>
			<LineChart data={data} margin={{ right: 20, bottom: 20 }}>
				<CartesianGrid strokeDasharray="3 3" />
				<XAxis dataKey="period" ticks={monthlyTicks} label={{ value: periodLabel, position: 'insideBottom', offset: -5 }} />
				<YAxis width={80} tickFormatter={(value) => compactFormatCurrency(value, currency)} />
				<Tooltip formatter={(value) => formatCurrency(value, currency)} />
				<Legend wrapperStyle={{ paddingTop: 16 }} />
				<Line
					type="monotone"
					dataKey="investmentValue"
					name="Investment Value"
					stroke="#2563eb"
					dot={false}
				/>
				<Line
					type="monotone"
					dataKey="investedCapital"
					name="Invested Capital"
					stroke="#16a34a"
                    strokeDasharray="5 5"
					dot={false}
				/>
			</LineChart>
		</ResponsiveContainer>
	);
}

export default GrowthChart;
