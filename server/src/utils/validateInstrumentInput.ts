type InstrumentInput = {
  altitude: number;
  his: number;
  adi: number;
};

type ValidationResult =
  | { ok: true; value: InstrumentInput }
  | { ok: false; message: string };

const ranges = {
  altitude: { min: 0, max: 3000, label: "Altitude" },
  his: { min: 0, max: 360, label: "HSI" },
  adi: { min: -100, max: 100, label: "ADI" },
};

// בודק שכל ערך קיים ונמצא בטווח המותר
export function validateInstrumentInput(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") {
    return { ok: false, message: "Missing values" };
  }

  const src = body as Record<string, unknown>;
  const value = {
    altitude: Number(src.altitude),
    his: Number(src.his),
    adi: Number(src.adi),
  };

  for (const [key, range] of Object.entries(ranges)) {
    const num = value[key as keyof InstrumentInput];

    if (!Number.isFinite(num)) {
      return { ok: false, message: `${range.label} must be a number` };
    }

    if (num < range.min || num > range.max) {
      return { ok: false, message: `${range.label} must be between ${range.min} and ${range.max}` };
    }
  }

  return { ok: true, value };
}
