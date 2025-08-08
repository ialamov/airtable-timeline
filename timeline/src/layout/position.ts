import type { TimelineItemPositioned, TimelineItemRaw } from "../types";

export function positionByLane(items: TimelineItemRaw[], band: (s: string, e: string) => { left: number; width: number }) {
  const positioned: TimelineItemPositioned[] = items.map((it) => {
    const { left, width } = band(it.start, it.end);
    return { ...it, left, width, lane: 0 };
  });

  const laneCount = 1 + positioned.reduce((m, it) => Math.max(m, it.lane), 0);
  return { positioned, laneCount };
} 