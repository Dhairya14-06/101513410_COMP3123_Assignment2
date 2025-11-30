import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import connectDB from "./config/db.js";
import userRoutes from "./routes/user.routes.js";
import employeeRoutes from "./routes/employee.routes.js";
import employeeRoutes from "./src/routes/employee.routes.js";

dotenv.config();

const app = express();

// Basic middleware – NO auth here
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Simple test route (for debugging)
app.get("/ping", (req, res) => {
  res.status(200).send("pong");
});

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/emp", employeeRoutes);

const PORT = process.env.PORT || 8081;

connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
