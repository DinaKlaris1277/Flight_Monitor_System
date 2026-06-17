// טיפוסים משותפים בין ה-client ל-server
// ViewMode — מצב התצוגה (ויזואלי או טקסט)
export type ViewMode = "visual" | "text";

// InstrumentReading — נתון שהגיע מהשרת (כולל _id ותאריך)
export type InstrumentReading = {
  _id: string;
  altitude: number;
  his: number;
  adi: number;
  createdAt: string;
};

// InstrumentInput — נתונים שהמשתמש מזין בטופס
export type InstrumentInput = {
  altitude: number;
  his: number;
  adi: number;
};
