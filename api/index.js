const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Reuse existing server modules without altering main code
const connectDB = require("../server/config/db");
const authRouter = require("../server/routes/auth");

// Initialize Express app for serverless environment
const app = express();

// Configurable CORS (supports comma-separated list in CORS_ORIGIN)
const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const corsOptions = allowedOrigins.length
  ? {
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        return callback(null, allowedOrigins.includes(origin));
      },
      credentials: true,
    }
  : {
      origin: true,
      credentials: true,
    };

// Connect to database once per cold start
connectDB();

// Middleware
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json());

// Routes (mirror server/server.js)
app.use("/api/auth", authRouter);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Export Express app for Vercel Node runtime
module.exports = app;


