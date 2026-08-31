import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import { getPool } from "./db/pool.js";

const app = express();
const port = Number(process.env.PORT) || 4000;


const appOrigin = process.env.APP_URL || "http://localhost:3000";


app.use(cors({
  origin: appOrigin,
  credentials: true,
}));

app.use(express.json());


app.get("/health", async (_req, res) => {
  try {
    await getPool().query("SELECT 1");
    res.json({ status: "ok", success: true, service: "agentic-calendar-backend", database: "up" });
  } catch (error) {
    res.status(500).json({ status: "error", success: false, service: "agentic-calendar-backend", database: "down" });
  }
});

app.listen(port, () => {
  console.log(`Agentic Calendar App is Running on Port ${port}`);
});
