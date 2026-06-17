type AltitudeGaugeProps = {
  value: number;
};

// מד גובה — סרגל עם סמן שנע לפי הערך (0 למטה, 3000 למעלה)
export function AltitudeGauge({ value }: AltitudeGaugeProps) {
  const clamped = Math.min(Math.max(value, 0), 3000); // ודא שהערך בטווח התקין
  const markerTop = 100 - (clamped / 3000) * 100;    // המרת אחוז למיקום בסרגל (מהראש)

  return (
    <div className="altitude-gauge" aria-label={`Altitude ${value}`}>
      <div className="altitude-scale">
        <span>3000</span>
        <span>2000</span>
        <span>1000</span>
        <span>0</span>
      </div>
      <div className="altitude-track">
        <div className="altitude-marker" style={{ top: `${markerTop}%` }} />
      </div>
    </div>
  );
}
