import { useEffect, useState } from "react";
import { api } from "../api";

function formatCurrency(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

const emptyForm = {
  category: "",
  description: "",
  amount: "",
  date: todayISO()
};

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadExpenses();
  }, []);

  function loadExpenses() {
    api
      .getExpenses()
      .then(setExpenses)
      .catch((err) => setError(err.message));
  }

  function updateField(field, value) {
    setForm({ ...form, [field]: value });
  }

  function startEdit(expense) {
    setEditingId(expense.id);
    setForm({
      category: expense.category,
      description: expense.description,
      amount: expense.amount,
      date: expense.date
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.category.trim() || !form.description.trim()) {
      setError("Category and description are required");
      return;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      setError("Enter a valid amount");
      return;
    }

    const payload = {
      category: form.category.trim(),
      description: form.description.trim(),
      amount: Number(form.amount),
      date: form.date
    };

    try {
      if (editingId) {
        await api.updateExpense(editingId, payload);
      } else {
        await api.addExpense(payload);
      }

      cancelEdit();
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(expenseId) {
    try {
      await api.deleteExpense(expenseId);
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  }

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="page">
      <h2 className="page-title">Expenses</h2>

      {error && <p className="error-text">{error}</p>}

      <div className="stat-grid stat-grid-compact">
        <div className="stat-card">
          <span className="stat-label">Total Expenses</span>
          <span className="stat-value">{formatCurrency(total)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Entries</span>
          <span className="stat-value">{expenses.length}</span>
        </div>
      </div>

      <form className="stacked-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            placeholder="Category"
            value={form.category}
            onChange={(event) => updateField("category", event.target.value)}
          />
          <input
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={(event) =>
              updateField("description", event.target.value)
            }
          />
        </div>
        <div className="form-row">
          <input
            type="number"
            min="1"
            placeholder="Amount"
            value={form.amount}
            onChange={(event) => updateField("amount", event.target.value)}
          />
          <input
            type="date"
            value={form.date}
            onChange={(event) => updateField("date", event.target.value)}
          />
          <button type="submit">
            {editingId ? "Save Changes" : "Add Expense"}
          </button>
          {editingId && (
            <button type="button" className="secondary" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {expenses.length === 0 ? (
        <p className="empty-text">No expenses recorded.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {[...expenses]
              .sort((a, b) => (a.date < b.date ? 1 : -1))
              .map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.date}</td>
                  <td>{expense.category}</td>
                  <td>{expense.description}</td>
                  <td>{formatCurrency(expense.amount)}</td>
                  <td className="row-actions">
                    <button
                      className="icon-button"
                      onClick={() => startEdit(expense)}
                      aria-label="Edit expense"
                    >
                      ✎
                    </button>
                    <button
                      className="icon-button"
                      onClick={() => handleDelete(expense.id)}
                      aria-label="Delete expense"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Expenses;
