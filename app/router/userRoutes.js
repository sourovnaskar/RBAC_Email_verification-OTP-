const express = require("express");
const userController = require("../controller/userController");
const authCheck = require("../middleware/authCheck");

const router = express.Router();

router.get("/dashboard",authCheck, userController.dashboardview);
module.exports = router;
