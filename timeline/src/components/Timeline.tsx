import React from "react";
import { prepareTimelineData } from "../layout/prepareTimeline";
import { Axis } from "./Axis";
import { Lane } from "./Lane";
import type { TimelineItemRaw } from "../types";

export function Timeline({ items, width }: { items: TimelineItemRaw[]; width: string }) {
  const { positioned, scale } = prepareTimelineData(items, width);
  const laneCount = Math.max(...positioned.map((it) => it.lane)) + 1;

  return (
    <div className="tl-root" style={{ width }}>
      <Axis ticks={scale.ticks} />
      {Array.from({ length: laneCount }).map((_, lane) => (
        <Lane key={lane}>
          {positioned.filter((it) => it.lane === lane).map((it) => (
            <div
              key={it.id}
              className="tl-item"
              style={{ left: it.left, width: it.width }}
            >
              {it.name}
            </div>
          ))}
        </Lane>
      ))}
    </div>
  );
}