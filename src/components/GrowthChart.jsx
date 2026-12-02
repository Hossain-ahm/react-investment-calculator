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


function GrowthChart({ data,currency }) {
	return (
		<ResponsiveContainer width="100%" height={300}>
			<LineChart data={data} margin={{ right: 20, bottom: 20 }}>
				<CartesianGrid strokeDasharray="3 3" />
				<XAxis dataKey="period" label={{ value: 'Year', position: 'insideBottom', offset: -5 }} />
				<YAxis width={80} tickFormatter={(value) => compactFormatCurrency(value, currency)} />
				<Tooltip formatter={(value) => formatCurrency(value, currency)} />
				<Legend />
				<Line
					type="monotone"
					dataKey="investmentValue"
					name="Investment Value"
					stroke="#2563eb"
				/>
				<Line
					type="monotone"
					dataKey="investedCapital"
					name="Invested Capital"
					stroke="#16a34a"
                    strokeDasharray="5 5"
				/>
			</LineChart>
		</ResponsiveContainer>
	);
}

export default GrowthChart;
