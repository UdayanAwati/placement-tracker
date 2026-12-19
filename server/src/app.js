import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// TODO: mount applicationRoutes at /api/applications
// TODO: register errorHandler as the last middleware

export default app;
