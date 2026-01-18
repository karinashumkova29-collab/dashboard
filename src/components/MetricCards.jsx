import { DollarSign, TrendingUp, Users } from 'lucide-react';

const MetricCards = ({ revenue, expenses, profit, customers }) => {
  return (
    <div className="metric-cards">
      <div className="metric-card">
        <h3>TOTAL REVENUE</h3>
        <div className="value">${revenue.toLocaleString()}</div>
        <DollarSign size={24} className="icon" />
      </div>
      <div className="metric-card">
        <h3>TOTAL EXPENSES</h3>
        <div className="value">${expenses.toLocaleString()}</div>
        <TrendingUp size={24} className="icon" />
      </div>
      <div className="metric-card">
        <h3>NET PROFIT</h3>
        <div className="value">${profit.toLocaleString()}</div>
        <div className="subtext">Loss vs last period</div>
        <TrendingUp size={24} className="icon" />
      </div>
      <div className="metric-card">
        <h3>ACTIVE CUSTOMERS</h3>
        <div className="value">{customers}</div>
        <div className="subtext">{customers} total customers</div>
        <Users size={24} className="icon" />
      </div>
    </div>
  );
};

export default MetricCards;