import { FormEvent, useState } from "react";
import type { InstrumentInput } from "../types";

type AddDataDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (input: InstrumentInput) => Promise<void>;
};

const initialForm = { altitude: "", his: "", adi: "" };

// טופס להזנת ערכי המכוונים ושליחתם לשרת
export function AddDataDialog({ isOpen, onClose, onSubmit }: AddDataDialogProps) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const input = {
      altitude: Number(form.altitude),
      his: Number(form.his),
      adi: Number(form.adi),
    };

    // בדיקה שהערכים בטווחים המותרים לפני שליחה
    if (input.altitude < 0 || input.altitude > 3000)
      return setError("Altitude must be between 0 and 3000");
    if (input.his < 0 || input.his > 360)
      return setError("HSI must be between 0 and 360");
    if (input.adi < -100 || input.adi > 100)
      return setError("ADI must be between -100 and 100");

    try {
      setIsSubmitting(true);
      await onSubmit(input);
      setForm(initialForm); // נקה את הטופס לאחר שמירה מוצלחת
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="dialog-backdrop" role="presentation">
      <form className="data-dialog" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="altitude">Altitude</label>
          <input
            id="altitude"
            type="number"
            required
            placeholder="0 – 3000 ft"
            value={form.altitude}
            onChange={(e) => setForm({ ...form, altitude: e.target.value })}
          />
        </div>

        <div className="form-row">
          <label htmlFor="his">HSI</label>
          <input
            id="his"
            type="number"
            required
            placeholder="0 – 360°"
            value={form.his}
            onChange={(e) => setForm({ ...form, his: e.target.value })}
          />
        </div>

        <div className="form-row">
          <label htmlFor="adi">ADI</label>
          <input
            id="adi"
            type="number"
            required
            placeholder="-100 – 100°"
            value={form.adi}
            onChange={(e) => setForm({ ...form, adi: e.target.value })}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="dialog-actions">
          <button type="submit" disabled={isSubmitting}>
            SEND
          </button>
        </div>
      </form>
    </div>
  );
}
