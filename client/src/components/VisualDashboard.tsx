import type { InstrumentReading } from "../types";
import { AdiIndicator } from "./instruments/AdiIndicator";
import { AltitudeGauge } from "./instruments/AltitudeGauge";
import { CompassGauge } from "./instruments/CompassGauge";

type VisualDashboardProps = {
  reading: InstrumentReading;
};

// תצוגה ויזואלית — מרנדרת את שלושת מחווני הטיסה
export function VisualDashboard({ reading }: VisualDashboardProps) {
  return (
    <section className="visual-dashboard">
      <div className="instrument-card">
        <div className="card-heading">
          <span>ALT</span>
          <span>{reading.altitude} ft</span>
        </div>
        <AltitudeGauge value={reading.altitude} />
      </div>

      <div className="instrument-card">
        <div className="card-heading">
          <span>HSI</span>
          <span>{reading.his}°</span>
        </div>
        <CompassGauge value={reading.his} />
      </div>

      <div className="instrument-card">
        <div className="card-heading">
          <span>ADI</span>
          <span>{reading.adi}°</span>
        </div>
        <AdiIndicator value={reading.adi} />
      </div>
    </section>
  );
}
