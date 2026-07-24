const express = require("express");

const router = express.Router();

const meterController = require("../controllers/meter.controller");


/**
 * @swagger
 * /api/meters:
 *   get:
 *     summary: Get all meters
 *     description: Returns paginated list of meters from Urja Portal
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Meter list retrieved successfully
 */


router.get("/", meterController.getMeters);

/**
 * @swagger
 * /api/meters/{meterId}/geo:
 *   get:
 *     summary: Get meter location
 *     parameters:
 *       - in: path
 *         name: meterId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Geo location
 */
router.get("/:meterId/geo", meterController.getMeterGeo);


/**
 * @swagger
 * /api/meters/{id}/consumption:
 *   get:
 *     summary: Get meter consumption history
 *     description: Returns historical energy consumption data for a meter.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Consumption history retrieved successfully
 */

router.get(
  "/:id/consumption",
  meterController.getMeterConsumption
);


module.exports = router;