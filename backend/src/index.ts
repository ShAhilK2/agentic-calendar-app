import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

const app = express();
const port = Number(process.env.PORT) || 4000;


const appOrigin = process.env.APP_URL || "http://localhost:3000";


app.use(cors({
  origin: appOrigin,
  credentials: true,
}));

app.use(express.json());


app.get("/health", (_req, res) => {
  try {
    res.json({ status: "ok", service: "agentic-calendar-backend" });
  } catch (error) {
    res.status(500).json({ status: false, message: "Internal server error" });
  }
});

app.listen(port, () => {
  console.log(`Agentic Calendar App is Running on Port ${port}`);
});
