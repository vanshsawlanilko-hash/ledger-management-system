const express = require("express");

const router = express.Router();

const {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense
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

router.put("/:expenseId", async (req, res) => {

  try {

    const expenseId =
      Number(req.params.expenseId);

    const expense =
      await updateExpense(expenseId, req.body);

    res.json(expense);

  }

  catch (error) {

    const status =
      error.message === "Expense does not exist" ? 404 : 400;

    res.status(status).json({
      error: error.message
    });

  }

});

router.delete("/:expenseId", async (req, res) => {

  try {

    const expenseId =
      Number(req.params.expenseId);

    await deleteExpense(expenseId);

    res.status(204).send();

  }

  catch (error) {

    const status =
      error.message === "Expense does not exist" ? 404 : 400;

    res.status(status).json({
      error: error.message
    });

  }

});

module.exports = router;