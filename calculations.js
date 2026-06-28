function calculateBalance(transactions) {

  let totalIn = 0;
  let totalOut = 0;

  for (let transaction of transactions) {

    if (transaction.type === "in") {
      totalIn += transaction.amount;
    }

    else {
      totalOut += transaction.amount;
    }

  }

  return totalIn - totalOut;
}

module.exports = calculateBalance;