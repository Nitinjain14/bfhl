const processInputArray = require("../utils/processData");
const userConfig = require("../config/userConfig");

exports.handleBFHL = (req, res) => {
  try {
    const { data } = req.body;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    const processed = processInputArray(data);

    res.json({
      is_success: true,
      user_id: `${userConfig.full_name}_${userConfig.dob}`,
      email: userConfig.email,
      roll_number: userConfig.roll_number,
      ...processed
    });
  } catch (err) {
    res.status(500).json({ is_success: false, message: "Server error" });
  }
};
