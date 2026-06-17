import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import { instrumentRouter } from "./routes/instrumentRoutes";

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 4000);
const mongoUri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/flight-instruments";

app.use(cors());
app.use(express.json());
app.use("/api/instruments", instrumentRouter);

// מתחבר ל-MongoDB ומפעיל את השרת
async function startServer() {
  await mongoose.connect(mongoUri);
  app.listen(port, () => console.log(`Server running on port ${port}`));
}

startServer().catch((err) => {
  console.error("Server failed to start", err);
  process.exit(1);
});
