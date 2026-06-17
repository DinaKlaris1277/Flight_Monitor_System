type CompassGaugeProps = {
  value: number;
};

// מצפן — חץ שמסתובב לפי זווית HSI
export function CompassGauge({ value }: CompassGaugeProps) {
  const angle = ((value % 360) + 360) % 360; // מבטיח שהזווית תמיד חיובית (0–360)

  return (
    <div className="round-instrument compass-gauge" aria-label={`HSI ${value}`}>
      <span className="cardinal cardinal-top">0</span>
      <span className="cardinal cardinal-right">90</span>
      <span className="cardinal cardinal-bottom">180</span>
      <span className="cardinal cardinal-left">270</span>
      <div className="compass-needle" style={{ transform: `rotate(${angle}deg)` }} />
    </div>
  );
}
