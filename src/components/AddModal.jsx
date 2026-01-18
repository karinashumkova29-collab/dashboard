import { useState } from 'react';
import Modal from 'react-modal';

Modal.setAppElement('#root');

const AddModal = ({ type, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    amount: '',
    type: 'income'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...formData, amount: parseFloat(formData.amount) });
  };

  return (
    <Modal
      isOpen={true}
      onRequestClose={onClose}
      className="modal"
      overlayClassName="overlay"
    >
      <h2>Add {type === 'transaction' ? 'Transaction' : 'Customer'}</h2>
      <form onSubmit={handleSubmit}>
        {type === 'transaction' ? (
          <>
            <input
              type="text"
              name="name"
              placeholder="Transaction Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <select name="category" value={formData.category} onChange={handleChange} required>
              <option value="">Select Category</option>
              <option value="Services">Services</option>
              <option value="Sales">Sales</option>
              <option value="Salaries">Salaries</option>
              <option value="Marketing">Marketing</option>
              <option value="Utilities">Utilities</option>
            </select>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </>
        ) : (
          <>
            <input
              type="text"
              name="name"
              placeholder="Customer Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email || ''}
              onChange={handleChange}
            />
          </>
        )}
        <button type="submit">Add</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </Modal>
  );
};

export default AddModal;