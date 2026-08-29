const express = require("express");

const router = express.Router();

const {
  getAllCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer
} = require("../services/customerService");

const {
  getCustomerBalance,
  getCustomerStatement
} = require("../services/transactionService");
router.get("/", async (req, res) => {

  try {

    const customers =
      await getAllCustomers();

    res.json(customers);

  }

  catch (error) {
    console.error(error);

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

router.put("/:customerId", async (req, res) => {

  try {

    const customerId =
      Number(req.params.customerId);

    const customer =
      await updateCustomer(customerId, req.body.name);

    res.json(customer);

  }

  catch (error) {

    const status =
      error.message === "Customer does not exist" ? 404 : 400;

    res.status(status).json({
      error: error.message
    });

  }

});

router.delete("/:customerId", async (req, res) => {

  try {

    const customerId =
      Number(req.params.customerId);

    await deleteCustomer(customerId);

    res.status(204).send();

  }

  catch (error) {

    const status =
      error.message === "Customer does not exist" ? 404 : 400;

    res.status(status).json({
      error: error.message
    });

  }

});

router.get("/:customerId/balance", async (req, res) => {

  try {

    const customerId =
      Number(req.params.customerId);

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