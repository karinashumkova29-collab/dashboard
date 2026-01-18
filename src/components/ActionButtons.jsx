const ActionButtons = ({ onAddTransaction, onAddCustomer }) => {
  return (
    <div className="action-buttons">
      <button className="btn primary" onClick={onAddTransaction}>+ Add Transaction</button>
      <button className="btn secondary" onClick={onAddCustomer}>+ Add Customer</button>
    </div>
  );
};

export default ActionButtons;