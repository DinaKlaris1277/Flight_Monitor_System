import { Plus } from "lucide-react";
import type { ViewMode } from "../types";

type HeaderControlsProps = {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  onAddClick: () => void;
};

// כפתורי החלפת תצוגה וכפתור הוספת נתונים
export function HeaderControls({ mode, onModeChange, onAddClick }: HeaderControlsProps) {
  return (
    <header className="header-controls">
      <div className="segmented-control">
        <button
          className={mode === "text" ? "active" : ""}
          type="button"
          onClick={() => onModeChange("text")}
        >
          TEXT
        </button>
        <button
          className={mode === "visual" ? "active" : ""}
          type="button"
          onClick={() => onModeChange("visual")}
        >
          VISUAL
        </button>
      </div>

      <button className="icon-button" type="button" onClick={onAddClick} aria-label="Add reading">
        <Plus size={20} />
      </button>
    </header>
  );
}
