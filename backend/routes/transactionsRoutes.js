const express = require("express");

const router = express.Router();

const {
  getTransactions,
  addTransaction,
  deleteTransaction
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

router.delete("/:transactionId", async (req, res) => {

  try {

    const transactionId =
      Number(req.params.transactionId);

    await deleteTransaction(transactionId);

    res.status(204).send();

  }

  catch (error) {

    const status =
      error.message === "Transaction does not exist" ? 404 : 400;

    res.status(status).json({
      error: error.message
    });

  }

});

module.exports = router;