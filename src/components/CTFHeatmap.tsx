import { useState, useEffect } from "react";
import type { DayEntry } from "../data/ctf-activity";
import CalendarGrid from "./heatmap/CalendarGrid";
import DayPanel from "./heatmap/DayPanel";

interface Props {
  data: DayEntry[];
}

export default function CTFHeatmap({ data }: Props) {
  const [selectedDay, setSelectedDay] = useState<DayEntry | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function checkWidth() {
      setIsMobile(window.innerWidth < 640);
    }
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  return (
    <div style={{
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: "2rem",
      fontFamily: "var(--font-mono, monospace)",
      color: "var(--color-foreground, #eeeeec)",
    }}>
      <CalendarGrid
        data={data}
        selectedDate={selectedDay !== null ? selectedDay.date : null}
        onSelectDay={setSelectedDay}
        isMobile={isMobile}
      />
      <div style={{
        flex: 1,
        borderLeft: isMobile ? "none" : "1px solid rgba(124, 124, 120, 0.2)",
        borderTop: isMobile ? "1px solid rgba(124, 124, 120, 0.2)" : "none",
        paddingLeft: isMobile ? "0" : "1.5rem",
        paddingTop: isMobile ? "1.5rem" : "0",
      }}>
        <DayPanel selected={selectedDay} />
      </div>
    </div>
  );
}
