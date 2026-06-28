const express = require("express");

const router = express.Router();

const {
  getAllCustomers,
  addCustomer,
  getCustomerById,
  getCustomerBalance,
  getCustomerStatement
} = require("../services/customerService");

router.get("/", async (req, res) => {

  try {

    const customers =
      await getAllCustomers();

    res.json(customers);

  }

  catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});

router.post("/", async (req, res) => {

  try {

    const newCustomer =
      await addCustomer(req.body.name);

    res.status(201).json(newCustomer);

  }

  catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

});

router.get("/:customerId/balance", async (req, res) => {

  try {

    const customerId =
      Number(req.params.customerId);

    await getCustomerById(customerId);

    const balance =
      await getCustomerBalance(customerId);

    res.json(balance);

  }

  catch (error) {

    res.status(404).json({
      error: error.message
    });

  }

});

router.get("/:customerId/statement", async (req, res) => {

  try {

    const customerId =
      Number(req.params.customerId);

    await getCustomerById(customerId);

    const statement =
      await getCustomerStatement(customerId);

    res.json(statement);

  }

  catch (error) {

    res.status(404).json({
      error: error.message
    });

  }

});

module.exports = router;