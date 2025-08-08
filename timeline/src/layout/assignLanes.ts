import type { TimelineItemPositioned, TimelineItemRaw } from "../types";

export function assignLanes(items: TimelineItemRaw[]): TimelineItemPositioned[] {
  const sortedItems = [...items].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
  );
  
  const laneEndTimes: Date[] = [];
  const result: TimelineItemPositioned[] = [];

  for (const item of sortedItems) {
    const start = new Date(item.start);
    const end = new Date(item.end);
    
    let laneIndex = 0;
    while (laneIndex < laneEndTimes.length && laneEndTimes[laneIndex] > start) {
      laneIndex++;
    }
    
    if (laneIndex >= laneEndTimes.length) {
      laneEndTimes.push(end);
    } else {
      laneEndTimes[laneIndex] = end;
    }
    
    result.push({ ...item, lane: laneIndex } as TimelineItemPositioned);
  }

  return result;
}

