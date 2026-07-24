const express = require("express");

const router = express.Router();

const authController = require("../controllers/auth.controller");

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Authenticate with the legacy Urja portal
 *     description: Logs into the legacy portal using configured credentials and establishes a session for subsequent API requests.
 *     tags:
 *       - Authentication
 *     responses:
 *       200:
 *         description: Authentication successful
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Authenticated successfully
 *       500:
 *         description: Authentication failed
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Login failed
 */

router.post("/login", authController.login);

module.exports = router;