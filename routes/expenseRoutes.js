const express = require("express");

const router = express.Router();

const {
  getExpenses,
  addExpense
} = require("../services/expenseService");

router.get("/", async (req, res) => {

  try {

    const expenses =
      await getExpenses();

    res.json(expenses);

  }

  catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});

router.post("/", async (req, res) => {

  try {

    const newExpense =
      await addExpense(req.body);

    res.status(201).json(newExpense);

  }

  catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

});

module.exports = router;