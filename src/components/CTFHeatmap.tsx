import { useState } from "react";
import type { DayEntry } from "../data/ctf-activity";
import CalendarGrid from "./heatmap/CalendarGrid";
import DayPanel from "./heatmap/DayPanel";

interface Props {
  data: DayEntry[];
}

export default function CTFHeatmap({ data }: Props) {
  const [selectedDay, setSelectedDay] = useState<DayEntry | null>(null);

  return (
    <div style={{
      display: "flex",
      gap: "2rem",
      fontFamily: "var(--font-mono, monospace)",
      color: "var(--color-foreground, #eeeeec)",
    }}>
      <CalendarGrid
        data={data}
        selectedDate={selectedDay !== null ? selectedDay.date : null}
        onSelectDay={setSelectedDay}
      />
      <div style={{
        borderLeft: "1px solid rgba(124, 124, 120, 0.2)",
        paddingLeft: "1.5rem",
      }}>
        <DayPanel selected={selectedDay} />
      </div>
    </div>
  );
}
