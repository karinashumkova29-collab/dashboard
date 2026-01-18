import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

const ChartsSection = ({ transactions, dateRange, categoryToggle, onToggleChange }) => {
  // Generate revenue vs expenses data based on transactions
  const generateChartData = () => {
    const data = [];
    const start = new Date(dateRange.start);
    const end = new Date(dateRange.end);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // inclusive

    for (let i = 0; i < diffDays; i++) {
      const date = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      const dayTransactions = transactions.filter(t => t.date === dateStr);
      const revenue = dayTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
      const expenses = dayTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        revenue,
        expenses
      });
    }
    return data;
  };

  const chartData = generateChartData();

  const total = categoryToggle === 'revenue'
    ? transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
    : transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="charts-section">
      <div className="chart-card">
        <h3>Revenue and Expenses Statement</h3>
        <p>Track your cash flow over time</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip
  itemSorter={(item) =>
    item.dataKey === 'revenue' ? -1 : 1
  }
/>
            <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} dot={false} />
           
          </LineChart>
        </ResponsiveContainer>
        <div className="legend">
          <div className="legend-item">
            <div className="dot revenue"></div>
            Revenue
          </div>
          <div className="legend-item">
            <div className="dot expenses"></div>
            Expenses
          </div>
        </div>
      </div>
      <div className="chart-card">
        <h3>Category Breakdown</h3>
        <p>Where your money flows</p>
        <div className="toggle-buttons">
          <button
            className={`toggle ${categoryToggle === 'revenue' ? 'active' : ''}`}
            onClick={() => onToggleChange('revenue')}
          >
            Revenue
          </button>
          <button
            className={`toggle ${categoryToggle === 'expenses' ? 'active' : ''}`}
            onClick={() => onToggleChange('expenses')}
          >
            Expenses
          </button>
        </div>
        <div className="center-text">
          <div className="large-value">${total.toLocaleString()}</div>
          <div className="label">Total</div>
        </div>
        {total === 0 && (
  <div className="no-data">No data for this period</div>
)}
      </div>
    </div>
  );
};

export default ChartsSection;