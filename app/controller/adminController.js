const User = require("../models/userModel");

class AdminController {
  async allUser(req, res) {
    try {
      const data = await User.find({ role: "user" });
      return res.status(200).json({
        success: true,
        message: "User's data fetched",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new AdminController();
