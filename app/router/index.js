const express = require("express");

const router = express.Router();

const authRoutes = require("./authRoutes");
router.use("/api/auth", authRoutes);

const userRoutes = require("./userRoutes");
router.use("/api/user", userRoutes);

const adminRoutes = require("./adminRoutes");
router.use("/api/admin", adminRoutes);

module.exports = router;
