import { Schema, model } from "mongoose";

// מבנה הנתונים שנשמרים ב-MongoDB — כל שדה עם הטווח המותר שלו
export interface InstrumentReadingDocument {
  altitude: number;
  his: number;
  adi: number;
  createdAt: Date;
  updatedAt: Date;
}

const instrumentReadingSchema = new Schema<InstrumentReadingDocument>(
  {
    altitude: {
      type: Number,
      required: true,
      min: 0,
      max: 3000
    },
    his: {
      type: Number,
      required: true,
      min: 0,
      max: 360
    },
    adi: {
      type: Number,
      required: true,
      min: -100,
      max: 100
    }
  },
  {
    timestamps: true
  }
);

export const InstrumentReading = model<InstrumentReadingDocument>(
  "Reading",
  instrumentReadingSchema
);
