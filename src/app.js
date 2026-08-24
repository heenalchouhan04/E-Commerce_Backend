const express = require("express");
const helmet = require("helmet");
const apiResponse = require("./utils/apiResponse");
//const cors = require("cors");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const MongoSanitize = require("express-mongo-sanitize");
const compression = require("compression");
const morgan = require("morgan");
const { default: rateLimit } = require("express-rate-limit");

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(MongoSanitize());
app.use(compression());
app.use(morgan("dev"));
app.use(rateLimit());

app.get(
    "/api/v1/health", (_req, res) =>
        res.status(200).json(
            apiResponse(200, {
        service: "e-commerce_backend",
        env: process.env.NODE_ENV,
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString(),
      },
      "API	is	running",
    ),
  ),
);

app.get(
  "/api/v1/boom",
  asyncHandler(async () => {
    throw apiError(418, "This error	was	thrown on purpose to test errorHandler");
  }),
);

module.exports = app;
