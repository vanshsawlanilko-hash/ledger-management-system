const express = require("express");

const router = express.Router();

const {
  getTransactions,
  addTransaction
} = require("../services/transactionService");

router.get("/", async (req, res) => {

  try {

    const transactions =
      await getTransactions();

    res.json(transactions);

  }

  catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});

router.post("/", async (req, res) => {

  try {

    const newTransaction =
      await addTransaction(req.body);

    res.status(201).json(newTransaction);

  }

  catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

});

module.exports = router;