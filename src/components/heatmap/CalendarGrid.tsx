import type { DayEntry } from "../../data/ctf-activity";

interface Props {
  data: DayEntry[];
  selectedDate: string | null;
  onSelectDay: (day: DayEntry) => void;
  isMobile: boolean;
}

const INTENSITY_COLORS: Record<number, string> = {
  0: "rgba(124, 124, 120, 0.12)",
  1: "rgba(249, 115, 22, 0.25)",
  2: "rgba(249, 115, 22, 0.45)",
  3: "rgba(249, 115, 22, 0.70)",
  4: "rgba(249, 115, 22, 0.95)",
};

const DAY_HEADERS = ["M", "T", "W", "T", "F", "S", "S"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

function calculateIntensity(eventCount: number, maxEvents: number): 0 | 1 | 2 | 3 | 4 {
  if (eventCount === 0 || maxEvents === 0) return 0;
  const ratio = eventCount / maxEvents;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function getTodayStr() {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

interface MonthGridProps {
  year: number;
  month: number;
  dataMap: Map<string, DayEntry>;
  maxEvents: number;
  selectedDate: string | null;
  onSelectDay: (day: DayEntry) => void;
  todayStr: string;
}

function MonthGrid({ year, month, dataMap, maxEvents, selectedDate, onSelectDay, todayStr }: MonthGridProps) {
  const monthName = new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <span style={{ fontSize: "11px", color: "var(--color-muted, #7c7c78)" }}>
        {monthName}
      </span>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 28px)", gap: "3px" }}>
        {DAY_HEADERS.map((label, i) => (
          <div
            key={i}
            style={{
              width: "28px",
              textAlign: "center",
              fontSize: "9px",
              color: "var(--color-muted, #7c7c78)",
              paddingBottom: "2px",
            }}
          >
            {label}
          </div>
        ))}

        {weeks.map((week, wi) =>
          week.map((day, di) => {
            if (day === null) {
              return <div key={`${wi}-${di}`} style={{ width: "28px", height: "28px" }} />;
            }

            const monthNum = String(month + 1).padStart(2, "0");
            const dayNum = String(day).padStart(2, "0");
            const dateStr = `${year}-${monthNum}-${dayNum}`;
            const entry = dataMap.get(dateStr) ?? null;
            const intensity = entry !== null ? calculateIntensity(entry.events.length, maxEvents) : 0;
            const isSelected = dateStr === selectedDate;
            const isToday = dateStr === todayStr;
            const hasActivity = intensity > 0;

            return (
              <div
                key={`${wi}-${di}`}
                onClick={() => {
                  console.log("clicked", dateStr, entry);
                  if (entry !== null) {
                    onSelectDay(entry);
                  }
                }}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "4px",
                  background: INTENSITY_COLORS[intensity],
                  border: isSelected
                    ? "1px solid rgba(249, 115, 22, 0.8)"
                    : isToday
                    ? "1px solid rgba(124, 124, 120, 0.4)"
                    : "1px solid transparent",
                  cursor: hasActivity ? "pointer" : "default",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontFamily: "var(--font-mono, monospace)",
                  color: intensity > 2
                    ? "var(--color-foreground, #eeeeec)"
                    : "var(--color-muted, #7c7c78)",
                }}
              >
                {day}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function CalendarGrid({ data, selectedDate, onSelectDay, isMobile }: Props) {
  const todayStr = getTodayStr();
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  const dataMap = new Map<string, DayEntry>();
  for (const entry of data) {
    dataMap.set(entry.date, entry);
  }

  let maxEvents = 0;
  for (const entry of data) {
    if (entry.events.length > maxEvents) {
      maxEvents = entry.events.length;
    }
  }

  const month1 = currentMonth === 0 ? 11 : currentMonth - 1;
  const year1 = currentMonth === 0 ? currentYear - 1 : currentYear;
  const month2 = currentMonth;
  const year2 = currentYear;

  return (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          {!isMobile && (
            <MonthGrid
              year={year1}
              month={month1}
              dataMap={dataMap}
              maxEvents={maxEvents}
              selectedDate={selectedDate}
              onSelectDay={onSelectDay}
              todayStr={todayStr}
            />
          )}
          <MonthGrid
            year={year2}
            month={month2}
            dataMap={dataMap}
            maxEvents={maxEvents}
            selectedDate={selectedDate}
            onSelectDay={onSelectDay}
            todayStr={todayStr}
          />
        </div>
      );
}
