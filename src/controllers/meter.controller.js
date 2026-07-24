const portalService = require("../services/portal.service");

exports.getMeters = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const q = req.query.q || "";

    const data = await portalService.getMeters(page, q);

    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
};

exports.getMeterGeo = async (req, res, next) => {
  try {
    const data = await portalService.getMeterGeo(req.params.meterId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    next(err);
  }
};

exports.getMeterConsumption = async (req, res, next) => {
  try {
    const data = await portalService.getMeterConsumption(req.params.id);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    next(err);
  }
};