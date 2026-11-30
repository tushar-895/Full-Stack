const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware must run before API routes.
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({ message: "Mobile Store API is running" });
});
app.get("/about", (_req, res) => {
  res.status(200).json({ message: "A beginner-friendly mobile shopping API" });
});
app.get("/api", (_req, res) => {
  res.status(200).json({ users: "/api/users", mobiles: "/api/mobiles", orders: "/api/orders" });
});

app.use("/api/users", require("./routers/userRoutes"));
app.use("/api/mobiles", require("./routers/mobileRoutes"));
app.use("/api/orders", require("./routers/orderRoutes"));

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ message: "Request body must be valid JSON" });
  }
  console.error(error);
  return res.status(500).json({ message: "Server error" });
});

// Do not accept API requests until MongoDB is ready.
mongoose
  .connect("mongodb://127.0.0.1:27017/mobilehub")
  .then(() => {
    console.log("Connected to MongoDB");
    const server = app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use. Stop the other server or set PORT to an available port.`);
      } else {
        console.error("Server failed to start:", error.message);
      }
      process.exit(1);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
