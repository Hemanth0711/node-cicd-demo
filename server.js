
require("dotenv").config();

const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Node CI/CD Demo";

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Node.js CI/CD Demo!",
    application: APP_NAME,
    environment: process.env.NODE_ENV || "development",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    timestamp: new Date().toISOString(),
  });
});

// Important: Listen on 0.0.0.0 so the app
// can receive traffic from outside its container.
app.listen(PORT, "0.0.0.0", () => {
  console.log(`${APP_NAME} running on port ${PORT}`);
});
