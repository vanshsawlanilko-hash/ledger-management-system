import { useEffect, useState } from "react";
import { api } from "../api";

function formatCurrency(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      api.getCustomers(),
      api.getTransactions(),
      api.getExpenses()
    ])
      .then(([customersData, transactionsData, expensesData]) => {
        setCustomers(customersData);
        setTransactions(transactionsData);
        setExpenses(expensesData);
      })
      .catch((err) => setError(err.message));
  }, []);

  const totalSales = transactions
    .filter((transaction) => transaction.type === "sale")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalPayments = transactions
    .filter((transaction) => transaction.type === "payment")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const totalDue = totalSales - totalPayments;
  const netCash = totalPayments - totalExpenses;

  const recentTransactions = [...transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 5);

  return (
    <div className="page">
      <h2 className="page-title">Dashboard</h2>

      {error && <p className="error-text">{error}</p>}

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Customers</span>
          <span className="stat-value">{customers.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Sales</span>
          <span className="stat-value">{formatCurrency(totalSales)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Payments</span>
          <span className="stat-value">{formatCurrency(totalPayments)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Outstanding Due</span>
          <span className="stat-value stat-warning">
            {formatCurrency(totalDue)}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Expenses</span>
          <span className="stat-value">{formatCurrency(totalExpenses)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Net Cash</span>
          <span
            className={
              netCash >= 0 ? "stat-value stat-good" : "stat-value stat-warning"
            }
          >
            {formatCurrency(netCash)}
          </span>
        </div>
      </div>

      <h3 className="section-title">Recent Transactions</h3>

      {recentTransactions.length === 0 ? (
        <p className="empty-text">No transactions yet.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Customer</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentTransactions.map((transaction) => {
              const customer = customers.find(
                (c) => c.id === transaction.customerId
              );

              return (
                <tr key={transaction.id}>
                  <td>{transaction.date}</td>
                  <td>{customer ? customer.name : "—"}</td>
                  <td>
                    <span className={`badge badge-${transaction.type}`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td>{formatCurrency(transaction.amount)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Dashboard;
