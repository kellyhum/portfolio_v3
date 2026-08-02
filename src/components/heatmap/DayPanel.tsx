import type { DayEntry } from "../../data/ctf-activity";

interface Props {
  selected: DayEntry | null;
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function DayPanel({ selected }: Props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>

      <span style={{
        fontSize: "10px",
        color: "var(--color-muted, #7c7c78)",
        textTransform: "uppercase",
        letterSpacing: "0.08em",
      }}>
        {selected !== null ? formatDate(selected.date) : "select a day"}
      </span>

      {selected === null && (
        <span style={{ fontSize: "12px", color: "rgba(124, 124, 120, 0.4)" }}>
          click any highlighted day
        </span>
      )}

      {selected !== null && selected.events.length === 0 && (
        <span style={{ fontSize: "12px", color: "rgba(124, 124, 120, 0.4)" }}>
          no activity logged
        </span>
      )}

      {selected !== null && selected.events.length > 0 && (
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
          {selected.events.map((event, i) => (
            <li key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <span style={{ color: "rgba(249, 115, 22, 0.8)", flexShrink: 0 }}>›</span>
              <span style={{ fontSize: "12px", color: "var(--color-muted, #7c7c78)", lineHeight: 1.5 }}>
                {event}
              </span>
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}
