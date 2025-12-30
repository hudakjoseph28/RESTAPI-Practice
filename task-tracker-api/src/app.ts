import express from "express";
import taskRoutes from "./routes/tasks";

const app = express();

// Allows server to read JSON from requests
app.use(express.json());

// Attach /tasks routes
app.use("/tasks", taskRoutes);

export default app;
