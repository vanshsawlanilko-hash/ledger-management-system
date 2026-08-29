const express = require("express");
const cors = require("cors");

const loggerMiddleware =
  require("./middleware/loggerMiddleware");

const customerRoutes =
  require("./routes/customerRoutes");

const transactionRoutes =
  require("./routes/transactionsRoutes");

  const expenseRoutes =
  require("./routes/expenseRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use(loggerMiddleware);

app.get("/", (req, res) => {

  res.send("Ledger Backend Running");

});

app.use("/customers", customerRoutes);

app.use("/transactions", transactionRoutes);

app.use("/expenses", expenseRoutes);

app.use((req, res) => {

  res.status(404).json({
    error: "Not found"
  });

});

app.use((error, req, res, next) => {

  console.error(error);

  res.status(500).json({
    error: error.message
  });

});

app.listen(3000, () => {

  console.log("Server running on port 3000");

});