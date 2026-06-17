import { Router } from "express";
import { InstrumentReading } from "../models/InstrumentReading";
import { validateInstrumentInput } from "../utils/validateInstrumentInput";

export const instrumentRouter = Router();

// GET — מחזיר את כל הנתונים מהחדש לישן
instrumentRouter.get("/", async (_req, res, next) => {
  try {
    const readings = await InstrumentReading.find().sort({ createdAt: -1 });
    res.json(readings);
  } catch (err) {
    next(err);
  }
});

// POST — מאמת את הנתונים ושומר רשומה חדשה
instrumentRouter.post("/", async (req, res, next) => {
  try {
    const validation = validateInstrumentInput(req.body);

    if (!validation.ok) {
      res.status(400).json({ message: validation.message });
      return;
    }

    const reading = await InstrumentReading.create(validation.value);
    res.status(201).json(reading);
  } catch (err) {
    next(err);
  }
});
