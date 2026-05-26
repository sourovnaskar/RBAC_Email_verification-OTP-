const express = require("express");
const adminController = require("../controller/adminController");
const checkRole = require("../middleware/checkRole");
const authCheck = require("../middleware/authCheck");

const router = express.Router();

router.get("/all-user", authCheck, checkRole("admin"), adminController.allUser);
module.exports = router;
