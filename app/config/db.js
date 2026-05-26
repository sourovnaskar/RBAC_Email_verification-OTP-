const mongoose = require("mongoose");
require("dotenv").config;

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Database Connected Succsessfully");
  } catch (error) {
    console.log("Database not Connected ");
  }
};

module.exports = connectDB;
