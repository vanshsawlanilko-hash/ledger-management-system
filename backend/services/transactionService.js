const {
  readData,
  updateData,
  nextId
} = require("../utils/fileHandler");
const {
  getCustomerById
} = require("./customerService");
const { isValidDate } = require("../utils/validate");

async function addTransaction(transactionData) {

  const validTypes = [
    "sale",
    "payment"
  ];

  if (!validTypes.includes(transactionData.type)) {
    throw new Error("Invalid transaction type");
  }

  if (!transactionData.amount || transactionData.amount <= 0) {
    throw new Error("Amount must be positive");
  }

  if (!isValidDate(transactionData.date)) {
    throw new Error("A valid date (YYYY-MM-DD) is required");
  }

  const customerId = Number(transactionData.customerId);

  await getCustomerById(customerId);

  return updateData((data) => {

    const newTransaction = {
      id: nextId(data.transactions),
      customerId,
      type: transactionData.type,
      amount: transactionData.amount,
      date: transactionData.date
    };

    data.transactions.push(newTransaction);

    return newTransaction;

  });

}

async function getTransactions() {

  const data = await readData();

  return data.transactions;
}

async function getCustomerTransactions(customerId) {

  const data = await readData();

  return data.transactions.filter(
    (transaction) =>
      transaction.customerId === customerId
  );
}

async function searchTransactionsByType(type) {

  const data = await readData();

  return data.transactions.filter(
    (transaction) =>
      transaction.type === type
  );
}

async function deleteTransaction(transactionId) {

  return updateData((data) => {

    const exists = data.transactions.some(
      (transaction) => transaction.id === transactionId
    );

    if (!exists) {
      throw new Error("Transaction does not exist");
    }

    data.transactions = data.transactions.filter(
      (transaction) =>
        transaction.id !== transactionId
    );

  });
}

function calculateBalance(transactions) {

  const totalSales = transactions
    .filter((transaction) => transaction.type === "sale")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalPayments = transactions
    .filter((transaction) => transaction.type === "payment")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return {
    totalSales,
    totalPayments,
    due: totalSales - totalPayments
  };
}

async function getCustomerBalance(customerId) {

  await getCustomerById(customerId);

  const data = await readData();

  const customerTransactions = data.transactions.filter(
    (transaction) => transaction.customerId === customerId
  );

  return calculateBalance(customerTransactions);
}

async function getCustomerStatement(customerId) {

  await getCustomerById(customerId);

  const data = await readData();

  const transactions = data.transactions.filter(
    (transaction) => transaction.customerId === customerId
  );

  const balance = calculateBalance(transactions);

  return {
    transactions,
    balance
  };
}

module.exports = {
  addTransaction,
  getTransactions,
  getCustomerTransactions,
  searchTransactionsByType,
  deleteTransaction,
  getCustomerBalance,
  getCustomerStatement
};
