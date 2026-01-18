import { Calendar, Download, Loader } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const Header = ({ filter, dateRange, onFilterChange, onDateRangeChange, onExport, isLoading }) => {
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1>Dashboard</h1>
        <p>Monitor your business performance</p>
      </div>
      <div className="header-right">
        <div className="filters">
          <button
            className={`filter-btn ${filter === '7days' ? 'active' : ''}`}
            onClick={() => onFilterChange('7days')}
            disabled={isLoading}
          >
            Last 7 days
          </button>
          <button
            className={`filter-btn ${filter === '30days' ? 'active' : ''}`}
            onClick={() => onFilterChange('30days')}
            disabled={isLoading}
          >
            Last 30 days
          </button>
          <button
            className={`filter-btn ${filter === 'month' ? 'active' : ''}`}
            onClick={() => onFilterChange('month')}
            disabled={isLoading}
          >
            This month
          </button>
          <div className="date-range">
            <Calendar size={16} />
            <DatePicker
              selected={dateRange.start}
              onChange={(dates) => onDateRangeChange(dates[0], dates[1])}
              startDate={dateRange.start}
              endDate={dateRange.end}
              selectsRange
              dateFormat="MMM d, yyyy"
              customInput={<span>{formatDate(dateRange.start)} – {formatDate(dateRange.end)}</span>}
              disabled={isLoading}
            />
          </div>
        </div>
        <button className="export-btn" onClick={onExport} disabled={isLoading}>
          {isLoading ? <Loader size={16} className="spin" /> : <Download size={16} />}
          {isLoading ? 'Exporting...' : 'Export'}
        </button>
      </div>
    </header>
  );
};

export default Header;