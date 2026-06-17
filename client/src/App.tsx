import { useEffect, useState } from "react";
import { AddDataDialog } from "./components/AddDataDialog";
import { HeaderControls } from "./components/HeaderControls";
import { TextDashboard } from "./components/TextDashboard";
import { VisualDashboard } from "./components/VisualDashboard";
import { createInstrumentReading, getInstrumentReadings } from "./api/instrumentsApi";
import type { InstrumentInput, InstrumentReading, ViewMode } from "./types";

// קומפוננטה ראשית — שולטת במצב האפליקציה ומחליטה מה להציג
function App() {
  const [mode, setMode] = useState<ViewMode>("visual");
  const [readings, setReadings] = useState<InstrumentReading[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [error, setError] = useState("");

  const latestReading = readings[0] ?? null;

  // טוען את הנתונים מהשרת כשהאפליקציה נפתחת
  useEffect(() => {
    getInstrumentReadings()
      .then(setReadings)
      .catch(() => setError("Failed to load data"));
  }, []);

  // שומר את הנתון החדש ועובר לתצוגה הויזואלית
  async function handleCreateReading(input: InstrumentInput) {
    const newReading = await createInstrumentReading(input);
    setReadings((prev) => [newReading, ...prev]);
    setError("");
    setMode("visual");
  }

  return (
    <main className="app-shell">
      <div className="top-bar">
        <h1>Flight Monitor System</h1>
        <HeaderControls
          mode={mode}
          onModeChange={setMode}
          onAddClick={() => setIsDialogOpen(true)}
        />
      </div>

      {error && <p className="status-message">{error}</p>}

      {latestReading ? (
        mode === "visual" ? (
          <VisualDashboard reading={latestReading} />
        ) : (
          <TextDashboard reading={latestReading} />
        )
      ) : (
        <div className="empty-state">
          <p>No data yet — press + to add</p>
        </div>
      )}

      <AddDataDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleCreateReading}
      />
    </main>
  );
}

export default App;
