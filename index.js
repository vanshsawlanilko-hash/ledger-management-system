const {
  getCustomerTransactions,
  searchTransactionsByType
} = require("./services/transactionService");

async function main() {

  console.log(
    await getCustomerTransactions(1)
  );

  console.log(
    await searchTransactionsByType("sale")
  );

}

main();
