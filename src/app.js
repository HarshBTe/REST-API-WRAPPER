const express = require("express");

const authRoutes = require("./routes/auth.routes");
const meterRoutes = require("./routes/meter.routes");

const errorHandler = require("./middleware/errorHandler");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("../swagger/swagger");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Flock Energy API is running 🚀",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth/login",
      meters: "/api/meters",
      docs: "/api/docs"
    }
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/meters", meterRoutes);
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use(errorHandler);

module.exports = app;


