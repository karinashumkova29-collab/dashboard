import { useState } from 'react';
import Header from './Header';
import ActionButtons from './ActionButtons';
import MetricCards from './MetricCards';
import ChartsSection from './ChartsSection';
import BottomSection from './BottomSection';
import AddModal from './AddModal';

const Dashboard = () => {
  const [filter, setFilter] = useState('7days');
  const [dateRange, setDateRange] = useState(() => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 7);
    return { start, end };
  });

  const [categoryToggle, setCategoryToggle] = useState('revenue');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [transactions, setTransactions] = useState([
    { id: 1, name: 'Consulting services', category: 'Services', date: '2025-01-20', amount: 3200, type: 'income' },
    { id: 2, name: 'Product sales – Q1', category: 'Sales', date: '2025-01-15', amount: 5420, type: 'income' },
    { id: 3, name: 'Staff payroll', category: 'Salaries', date: '2025-01-12', amount: 5500, type: 'expense' },
    { id: 4, name: 'Product launch sales', category: 'Sales', date: '2025-01-10', amount: 12500, type: 'income' },
    { id: 5, name: 'Facebook ads campaign', category: 'Marketing', date: '2025-01-09', amount: 2200, type: 'expense' },
    { id: 6, name: 'Consulting services', category: 'Services', date: '2025-01-08', amount: 8200, type: 'income' },
    { id: 7, name: 'Electricity bill', category: 'Utilities', date: '2025-01-05', amount: 450, type: 'expense' },
    { id: 8, name: 'Electricity and internet', category: 'Utilities', date: '2025-01-05', amount: 450, type: 'expense' },
  ]);

const handleFilterChange = async (newFilter) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate loading
    setFilter(newFilter);
    const today = new Date();
    let start, end = today;
    if (newFilter === '7days') {
      start = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    } else if (newFilter === '30days') {
      start = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    } else if (newFilter === 'month') {
      start = new Date(today.getFullYear(), today.getMonth(), 1);
    }
    setDateRange({ start, end });
    setIsLoading(false);
  };

  const handleDateRangeChange = (start, end) => {
    setDateRange({ start, end });
    setFilter('custom');
  };

  const handleExport = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate export
    const csv = transactions.map(t => `${t.name},${t.category},${t.date},${t.type === 'income' ? t.amount : -t.amount}`).join('\n');
    const blob = new Blob([`Name,Category,Date,Amount\n${csv}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    setIsLoading(false);
  };

  const [customers, setCustomers] = useState([
    { date: '2026-01-01', count: 0 }
  ]);

  const handleAddTransaction = () => {
    setModalType('transaction');
    setShowModal(true);
  };

  const handleAddCustomer = () => {
    setModalType('customer');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalType(null);
  };

  const handleAddItem = (item) => {
    if (modalType === 'transaction') {
      setTransactions(prev => [...prev, { ...item, id: prev.length + 1 }]);
    }

    if (modalType === 'customer') {
      setCustomers(prev => [
        ...prev,
        {
          date: item.date || new Date().toISOString().split('T')[0],
          count: Number(item.count) || 1
        }
      ]);
    }

    handleCloseModal();
  };

  const filteredTransactions = transactions.filter(t => {
    const tDate = new Date(t.date);
    return tDate >= dateRange.start && tDate <= dateRange.end;
  });

  const totalRevenue = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalRevenue - totalExpenses;
  const activeCustomers = customers.reduce((sum, c) => sum + c.count, 0);

  return (
    <div className="dashboard">
      <Header
        filter={filter}
        dateRange={dateRange}
        onFilterChange={handleFilterChange}
        onDateRangeChange={setDateRange}
        onExport={handleExport}
        isLoading={isLoading}
      />

      <ActionButtons
        onAddTransaction={handleAddTransaction}
        onAddCustomer={handleAddCustomer}
      />

      <MetricCards
        revenue={totalRevenue}
        expenses={totalExpenses}
        profit={netProfit}
        customers={activeCustomers}
      />

      <ChartsSection
        transactions={filteredTransactions}
        dateRange={dateRange}
        categoryToggle={categoryToggle}
        onToggleChange={setCategoryToggle}
      />

      <BottomSection
        transactions={filteredTransactions}
        customers={customers}
      />

      {showModal && (
        <AddModal
          type={modalType}
          onClose={handleCloseModal}
          onAdd={handleAddItem}
        />
      )}
    </div>
  );
};

export default Dashboard;
