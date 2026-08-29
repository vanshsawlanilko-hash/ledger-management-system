const { readData, updateData, nextId } =
  require("../utils/fileHandler");
const { isValidDate } = require("../utils/validate");

function validateExpense(expenseData) {

  if (!expenseData.amount || expenseData.amount <= 0) {

    throw new Error("Amount must be positive");

  }

  if (!expenseData.category) {

    throw new Error("Category is required");

  }

  if (!expenseData.description) {

    throw new Error("Description is required");

  }

  if (!isValidDate(expenseData.date)) {

    throw new Error("A valid date (YYYY-MM-DD) is required");

  }

}

async function getExpenses() {

  const data = await readData();

  return data.expenses;

}

async function addExpense(expenseData) {

  validateExpense(expenseData);

  return updateData((data) => {

    const newExpense = {

      id: nextId(data.expenses),

      category: expenseData.category,

      description: expenseData.description,

      amount: expenseData.amount,

      date: expenseData.date

    };

    data.expenses.push(newExpense);

    return newExpense;

  });

}

async function updateExpense(expenseId, expenseData) {

  validateExpense(expenseData);

  return updateData((data) => {

    const expense = data.expenses.find(
      (expense) => expense.id === expenseId
    );

    if (!expense) {
      throw new Error("Expense does not exist");
    }

    expense.category = expenseData.category;
    expense.description = expenseData.description;
    expense.amount = expenseData.amount;
    expense.date = expenseData.date;

    return expense;

  });

}

async function deleteExpense(expenseId) {

  return updateData((data) => {

    const exists = data.expenses.some(
      (expense) => expense.id === expenseId
    );

    if (!exists) {
      throw new Error("Expense does not exist");
    }

    data.expenses = data.expenses.filter(
      (expense) => expense.id !== expenseId
    );

  });

}

module.exports = {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense
};
