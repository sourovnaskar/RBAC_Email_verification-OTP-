const express = require("express");
require('dotenv').config()
const app = express();

const connectDB = require("./app/config/db");
connectDB();

app.use(express.json());

const routes = require("./app/router");
app.use(routes);

const port = 8000;
app.listen(port, () => {
  console.log(`Server Running on ${port}`);
});
