type AdiIndicatorProps = {
  value: number;
};

// מחוון זווית אופק — ערך 0 = ירוק מלא, ערך 100 = כחול מלא
export function AdiIndicator({ value }: AdiIndicatorProps) {
  // ערכים שליליים ואפס מציגים ירוק מלא, ערכים חיוביים מוסיפים כחול
  const skyHeight = value <= 0 ? 0 : value;

  return (
    <div className="round-instrument adi-indicator" aria-label={`ADI ${value}`}>
      {/* קרקע ירוקה — רקע שמכסה את כל העיגול */}
      <div className="adi-ground" />
      {/* שמיים כחולות — גובהן גדל לפי הערך */}
      <div className="adi-sky" style={{ height: `${skyHeight}%` }} />
      {/* קו אופק — יושב בין שמיים לקרקע */}
      <div className="horizon-line" style={{ top: `${skyHeight}%` }} />
    </div>
  );
}
