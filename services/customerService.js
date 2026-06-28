const {
  readData,
  writeData
} = require("../utils/fileHandler");

async function addCustomer(name) {

  const data = await readData();

  const newCustomer = {
    id: data.customers.length + 1,
    name
  };

  data.customers.push(newCustomer);

  await writeData(data);

  return newCustomer;

}

async function getAllCustomers() {

  const data = await readData();

  return data.customers;

}

async function getCustomerById(customerId)
{
const customer = data.customers.find(
  (customer) => customer.id === customerId
);

if (!customer) {
  throw new Error("Customer does not exist");
}
else 
  return customer;
}

module.exports = {
  addCustomer,
  getAllCustomers,
  getCustomerById
};