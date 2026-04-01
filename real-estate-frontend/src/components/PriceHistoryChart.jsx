import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { formatPrice } from '../utils/helpers';
import './PriceHistoryChart.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{`Year: ${label}`}</p>
        <p className="price">{formatPrice(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function PriceHistoryChart({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="price-chart-container">
      <div className="price-chart-header">
        <h3>Price History</h3>
        <p>Estimated market value trends over the last 5 years.</p>
      </div>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <AreaChart
            data={data}
            margin={{ top: 10, right: 30, left: 10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5b5cef" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#5b5cef" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.2)" />
            <XAxis dataKey="year" stroke="#94a3b8" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
            <YAxis 
              tickFormatter={(val) => `₹${(val/100000).toFixed(0)}L`} 
              stroke="#94a3b8" 
              tick={{ fill: '#64748b' }} 
              axisLine={false} 
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="price" stroke="#5b5cef" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
