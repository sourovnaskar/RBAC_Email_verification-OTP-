const User = require("../models/userModel");

class UserController {
  async dashboardview(req, res) {
    try {
      return res.status(200).json({
        success: true,
        message: `Welcome to Dashboard `,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}
module.exports = new UserController();
