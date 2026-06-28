const {
  readData,
  writeData
} = require("../utils/fileHandler");

async function addTransaction(transactionData) {

  const data = await readData();

  const validTypes = [
    "sale",
    "payment",
    "expense"
  ];

  if (!validTypes.includes(transactionData.type)) {
    throw new Error("Invalid transaction type");
  }

  if (transactionData.amount <= 0) {
    throw new Error("Amount must be positive");
  }

  const customerExists = data.customers.find(
    (customer) =>
      customer.id === transactionData.customerId
  );

  if (!customerExists) {
    throw new Error("Customer does not exist");
  }

  const newTransaction = {
    id: data.transactions.length + 1,
    customerId: transactionData.customerId,
    type: transactionData.type,
    amount: transactionData.amount,
    date: transactionData.date
  };

  data.transactions.push(newTransaction);

  await writeData(data);

  return newTransaction;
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

  const data = await readData();

  data.transactions = data.transactions.filter(
    (transaction) =>
      transaction.id !== transactionId
  );

  await writeData(data);
}
async function getCustomerBalance(customerId) {

  const data = await readData();

  const customerAccount =
    data.transactions.filter(
      (transaction) =>
        transaction.customerId === customerId
    );

  const totalSales = customerAccount
    .filter(
      (transaction) =>
        transaction.type === "sale"
    )
    .reduce(
      (sum, transaction) =>
        sum + transaction.amount,
      0
    );

  const totalPayments = customerAccount
    .filter(
      (transaction) =>
        transaction.type === "payment"
    )
    .reduce(
      (sum, transaction) =>
        sum + transaction.amount,
      0
    );

  const due =
    totalSales - totalPayments;

  return {
    totalSales,
    totalPayments,
    due
  };

}

async function getCustomerStatement(customerId) {

  const data = await readData();
  const customer = await getCustomerById(customerId);
  if (!customer) {
  throw new Error("Customer does not exist");
} else
{

  const transaction = await getCustomerTransactions(customerId)
  const balance = await getCustomerBalance(customerId)
  return {
    transaction,
    balance,
  };
}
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