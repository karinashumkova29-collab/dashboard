import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

import { ArrowUp, ArrowDown } from 'lucide-react';

const BottomSection = ({ transactions, customers }) => {

const totalCustomers = customers.reduce((sum, c) => sum + c.count, 0);
const todayStr = new Date().toDateString();

const newToday = customers.reduce((sum, c) => {
  return new Date(c.date).toDateString() === todayStr
    ? sum + c.count
    : sum;
}, 0);

const customerData = [
  {
    month: new Date().toLocaleDateString('en-US', { month: 'short' }),
    total: totalCustomers,
    new: newToday
  }
];



  const totalNew = customers.reduce((sum, c) => sum + c.count, 0);
const maxValue = Math.max(totalCustomers, newToday);
const TICK_COUNT = 5;

const DEFAULT_MAX = 4;
const rawMax = Math.max(totalCustomers, newToday);

const yAxisMax =
  rawMax === 0
    ? DEFAULT_MAX
    : Math.ceil(rawMax / (TICK_COUNT - 1)) * (TICK_COUNT - 1);

const step = yAxisMax / (TICK_COUNT - 1);

const yTicks = Array.from(
  { length: TICK_COUNT },
  (_, i) => Math.round(i * step)
);


  return (
    <div className="bottom-section">

      <div className="chart-card">
        <h3>Customer Growth</h3>
        <p>Year to date performance</p>
        <div className="growth-info">+{totalNew} new this year</div>

        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={customerData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />

<XAxis
  dataKey="month"
  axisLine={{ stroke: "#818181", strokeWidth: 2 }}
  tickLine={{ strokeWidth: 1 }}
/>
            <YAxis 
  domain={[0, yAxisMax]}
  ticks={yTicks}
  allowDecimals={false}
/>
            <Tooltip 
            formatter={(value, name) => {
            if (name === 'total') return [value, 'total'];
            if (name === 'new') return [value, 'new'];
           return value;
            }}
          />
            <Line
            type="linear"
              dataKey="total"
              stroke="#94a3b8"
              strokeWidth={2}
              dot={{ r: 3, fill: "#94a3b8"}}
            />
           <Line
  type="linear"
  dataKey="new"
  stroke="#6366f1"
  strokeWidth={1}
  dot={{ r: 5, fill: "#6366f1" }}
  activeDot={{ r: 6 }}
/>
          </LineChart>
        </ResponsiveContainer>
        <div className="legend">
  <div className="legend-item">
    <div className="dot new customers"></div>
    New Customers
  </div>
  <div className="legend-item">
    <div className="dot cumulative"></div>
    Cumulative
  </div>
</div>
</div>

      <div className="transactions-card">
        <h3>Recent Transactions</h3>
        <p>Latest financial activity</p>

        <div className="transactions-list">
          {transactions.slice(-8).reverse().map((t, i) => (
            <div key={t.id || i} className="transaction-item">
              <div className="transaction-icon">
                {t.type === 'income'
                  ? <ArrowUp size={16} color="#27ae60" />
                  : <ArrowDown size={16} color="#e74c3c" />}
              </div>

              <div className="transaction-details">
                <div className="transaction-name">{t.name}</div>
                <div className="transaction-meta">
                  {t.category} ·{' '}
                  {new Date(t.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
              </div>

              <div className={`transaction-amount ${t.type}`}>
                {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default BottomSection;

