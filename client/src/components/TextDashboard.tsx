import type { InstrumentReading } from "../types";

type TextDashboardProps = {
  reading: InstrumentReading;
};

// תצוגת טקסט — מציגה את ערכי הקריאה האחרונה כמספרים
export function TextDashboard({ reading }: TextDashboardProps) {
  return (
    <section className="text-dashboard">
      <div className="value-pill">
        <span>Altitude</span>
        <strong>{reading.altitude} <small>ft</small></strong>
      </div>
      <div className="value-pill">
        <span>HSI</span>
        <strong>{reading.his}<small>°</small></strong>
      </div>
      <div className="value-pill">
        <span>ADI</span>
        <strong>{reading.adi}<small>°</small></strong>
      </div>
    </section>
  );
}
