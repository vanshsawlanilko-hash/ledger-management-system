const {
  getCustomerTransactions,
  searchTransactionsByType,
  deleteTransaction
} = require("./services/transactionService");

console.log(
  getCustomerTransactions(1)
);

console.log(
  searchTransactionsByType("sale")
);

deleteTransaction(2);

console.log("Transaction Deleted");