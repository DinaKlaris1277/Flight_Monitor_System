import type { InstrumentInput, InstrumentReading } from "../types";

// טוען את נתוני המכוונים מהשרת
export async function getInstrumentReadings(): Promise<InstrumentReading[]> {
  const response = await fetch("/api/instruments");

  if (!response.ok) {
    throw new Error("Failed to load instrument readings");
  }

  return response.json();
}

// שולח רשומת מכוונים חדשה לשרת
export async function createInstrumentReading(input: InstrumentInput): Promise<InstrumentReading> {
  const response = await fetch("/api/instruments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(input)
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? "Failed to create instrument reading");
  }

  return response.json();
}
