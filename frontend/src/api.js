const BASE_URL = "http://localhost:3000";

async function request(path, options) {
  const response = await fetch(`${BASE_URL}${path}`, options);

  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

function postJson(path, body) {
  return request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}

function putJson(path, body) {
  return request(path, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}

function del(path) {
  return request(path, { method: "DELETE" });
}

export const api = {
  getCustomers: () => request("/customers"),
  addCustomer: (name) => postJson("/customers", { name }),
  updateCustomer: (id, name) => putJson(`/customers/${id}`, { name }),
  deleteCustomer: (id) => del(`/customers/${id}`),
  getCustomerStatement: (id) => request(`/customers/${id}/statement`),

  getTransactions: () => request("/transactions"),
  addTransaction: (transaction) => postJson("/transactions", transaction),
  deleteTransaction: (id) => del(`/transactions/${id}`),

  getExpenses: () => request("/expenses"),
  addExpense: (expense) => postJson("/expenses", expense),
  updateExpense: (id, expense) => putJson(`/expenses/${id}`, expense),
  deleteExpense: (id) => del(`/expenses/${id}`)
};
