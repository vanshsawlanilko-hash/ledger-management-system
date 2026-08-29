const {
  readData,
  updateData,
  nextId
} = require("../utils/fileHandler");

async function addCustomer(name) {

  if (!name) {
    throw new Error("Name is required");
  }

  return updateData((data) => {

    const newCustomer = {
      id: nextId(data.customers),
      name
    };

    data.customers.push(newCustomer);

    return newCustomer;

  });

}

async function getAllCustomers() {

  const data = await readData();

  return data.customers;

}

async function getCustomerById(customerId) {

  const data = await readData();

  const customer = data.customers.find(
    (customer) => customer.id === customerId
  );

  if (!customer) {
    throw new Error("Customer does not exist");
  }

  return customer;
}

async function updateCustomer(customerId, name) {

  if (!name) {
    throw new Error("Name is required");
  }

  return updateData((data) => {

    const customer = data.customers.find(
      (customer) => customer.id === customerId
    );

    if (!customer) {
      throw new Error("Customer does not exist");
    }

    customer.name = name;

    return customer;

  });

}

async function deleteCustomer(customerId) {

  return updateData((data) => {

    const customer = data.customers.find(
      (customer) => customer.id === customerId
    );

    if (!customer) {
      throw new Error("Customer does not exist");
    }

    const hasTransactions = data.transactions.some(
      (transaction) => transaction.customerId === customerId
    );

    if (hasTransactions) {
      throw new Error(
        "Cannot delete a customer with existing transactions"
      );
    }

    data.customers = data.customers.filter(
      (customer) => customer.id !== customerId
    );

  });

}

module.exports = {
  addCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer
};