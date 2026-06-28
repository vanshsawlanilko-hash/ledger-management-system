const { readData, writeData } =
  require("../utils/fileHandler");

async function getExpenses() {

  const data = await readData();

  return data.expenses;

}

async function addExpense(expenseData) {

  const data = await readData();

  if (expenseData.amount <= 0) {

    throw new Error("Amount must be positive");

  }

  if (!expenseData.amount || expenseData.amount <= 0) {

    throw new Error("Category is required");

  }

  if (!expenseData.description) {

    throw new Error("Description is required");

  }

  if (!expenseData.date) {

    throw new Error("Date is required");

  }

  const newExpense = {

    id: data.expenses.length + 1,

    category: expenseData.category,

    description: expenseData.description,

    amount: expenseData.amount,

    date: expenseData.date

  };

  data.expenses.push(newExpense);

  await writeData(data);

  return newExpense;

}

module.exports = {
  getExpenses,
  addExpense
};