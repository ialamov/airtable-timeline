import React from "react";
export function Axis({ ticks }: { ticks: { label: string; px: number }[] }) {
  return (
    <div className="tl-axis">
      {ticks.map((t) => (
        <div key={t.label} className="tl-tick" style={{ left: t.px }}>
          <div className="tl-tick-line" />
          <div className="tl-tick-label">{t.label}</div>
        </div>
      ))}
    </div>
  );
}