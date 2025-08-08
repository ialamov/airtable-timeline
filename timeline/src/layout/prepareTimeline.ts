import { assignLanes } from "./assignLanes";
import { createTimeScale } from "../utils/timeScales";
import type { TimelineItemRaw, TimelineItemPositioned } from "../types";

export function prepareTimelineData(items: TimelineItemRaw[], width: string) {
  const scale = createTimeScale(items, width);
  const withLane = assignLanes(items);
  const positioned: TimelineItemPositioned[] = withLane.map((it) => {
    const { left, width } = scale.band(it.start, it.end);
    return { ...it, left, width };
  });
  return { positioned, scale };
}