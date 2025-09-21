import express from "express";
import queueRoutes from "./api/queueController.js";

const app = express();
app.use(express.json());

// Register API routes
app.use("/queue", queueRoutes);

export default app;
