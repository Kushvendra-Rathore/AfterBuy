import express from "express";
import { getDbStatus } from "./config/db.js";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    data: {
      app: "AfterBuy",
      status: "ok",
      db: getDbStatus(),
      timestamp: new Date().toISOString(),
    },
  });
});

app.use("/api", (req, res) => {
  res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.originalUrl} not found`,
      fields: null,
    },
  });
});

export default app;
