const portalService = require("../services/portal.service");

exports.login = async (req, res, next) => {
  try {
    await portalService.login();

    res.json({
      success: true,
      message: "Authenticated successfully",
    });
  } catch (err) {
    next(err);
  }
};