import { useEffect, useState } from "react";
import { api } from "../api";

function formatCurrency(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [newCustomerName, setNewCustomerName] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [statement, setStatement] = useState(null);
  const [error, setError] = useState(null);

  const [transactionType, setTransactionType] = useState("sale");
  const [transactionAmount, setTransactionAmount] = useState("");
  const [transactionDate, setTransactionDate] = useState(todayISO());

  function loadCustomers() {
    api
      .getCustomers()
      .then(setCustomers)
      .catch((err) => setError(err.message));
  }

  function loadStatement(customerId) {
    api
      .getCustomerStatement(customerId)
      .then(setStatement)
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  async function handleAddCustomer(event) {
    event.preventDefault();

    if (!newCustomerName.trim()) {
      return;
    }

    try {
      const customer = await api.addCustomer(newCustomerName.trim());
      setCustomers([...customers, customer]);
      setNewCustomerName("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteCustomer(customer) {
    if (!confirm(`Delete customer "${customer.name}"?`)) {
      return;
    }

    try {
      await api.deleteCustomer(customer.id);
      setCustomers(customers.filter((c) => c.id !== customer.id));

      if (selectedCustomer && selectedCustomer.id === customer.id) {
        setSelectedCustomer(null);
        setStatement(null);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  function handleSelectCustomer(customer) {
    setSelectedCustomer(customer);
    setError(null);
    loadStatement(customer.id);
  }

  async function handleAddTransaction(event) {
    event.preventDefault();

    if (!transactionAmount || Number(transactionAmount) <= 0) {
      setError("Enter a valid amount");
      return;
    }

    try {
      await api.addTransaction({
        customerId: selectedCustomer.id,
        type: transactionType,
        amount: Number(transactionAmount),
        date: transactionDate
      });

      setTransactionAmount("");
      loadStatement(selectedCustomer.id);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteTransaction(transactionId) {
    try {
      await api.deleteTransaction(transactionId);
      loadStatement(selectedCustomer.id);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page">
      <h2 className="page-title">Customers</h2>

      {error && <p className="error-text">{error}</p>}

      <form className="inline-form" onSubmit={handleAddCustomer}>
        <input
          type="text"
          placeholder="Customer name"
          value={newCustomerName}
          onChange={(event) => setNewCustomerName(event.target.value)}
        />
        <button type="submit">Add Customer</button>
      </form>

      <div className="split-layout">
        <div className="list-panel">
          {customers.length === 0 ? (
            <p className="empty-text">No customers yet.</p>
          ) : (
            <ul className="entity-list">
              {customers.map((customer) => (
                <li
                  key={customer.id}
                  className={
                    selectedCustomer && selectedCustomer.id === customer.id
                      ? "entity-item selected"
                      : "entity-item"
                  }
                  onClick={() => handleSelectCustomer(customer)}
                >
                  <div>
                    <p className="entity-name">{customer.name}</p>
                    <p className="entity-sub">Customer #{customer.id}</p>
                  </div>
                  <button
                    className="icon-button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleDeleteCustomer(customer);
                    }}
                    aria-label={`Delete ${customer.name}`}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="detail-panel">
          {!selectedCustomer && (
            <p className="empty-text">
              Select a customer to view their statement.
            </p>
          )}

          {selectedCustomer && statement && (
            <>
              <h3 className="section-title">{selectedCustomer.name}</h3>

              <div className="stat-grid stat-grid-compact">
                <div className="stat-card">
                  <span className="stat-label">Total Sales</span>
                  <span className="stat-value">
                    {formatCurrency(statement.balance.totalSales)}
                  </span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Total Payments</span>
                  <span className="stat-value">
                    {formatCurrency(statement.balance.totalPayments)}
                  </span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Due</span>
                  <span className="stat-value stat-warning">
                    {formatCurrency(statement.balance.due)}
                  </span>
                </div>
              </div>

              <form className="inline-form" onSubmit={handleAddTransaction}>
                <select
                  value={transactionType}
                  onChange={(event) => setTransactionType(event.target.value)}
                >
                  <option value="sale">Sale</option>
                  <option value="payment">Payment</option>
                </select>
                <input
                  type="number"
                  min="1"
                  placeholder="Amount"
                  value={transactionAmount}
                  onChange={(event) =>
                    setTransactionAmount(event.target.value)
                  }
                />
                <input
                  type="date"
                  value={transactionDate}
                  onChange={(event) => setTransactionDate(event.target.value)}
                />
                <button type="submit">Add</button>
              </form>

              <h3 className="section-title">Transactions</h3>

              {statement.transactions.length === 0 ? (
                <p className="empty-text">No transactions recorded.</p>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...statement.transactions]
                      .sort((a, b) => (a.date < b.date ? 1 : -1))
                      .map((transaction) => (
                        <tr key={transaction.id}>
                          <td>{transaction.date}</td>
                          <td>
                            <span
                              className={`badge badge-${transaction.type}`}
                            >
                              {transaction.type}
                            </span>
                          </td>
                          <td>{formatCurrency(transaction.amount)}</td>
                          <td>
                            <button
                              className="icon-button"
                              onClick={() =>
                                handleDeleteTransaction(transaction.id)
                              }
                              aria-label="Delete transaction"
                            >
                              ×
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Customers;
