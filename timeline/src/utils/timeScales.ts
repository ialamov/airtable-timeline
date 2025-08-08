import { parseISODateUTC, addDaysUTC } from "./date";
import type { TimelineItemRaw } from "../types";

export function createTimeScale(items: TimelineItemRaw[], width: string) {
  const leftPad = 24, rightPad = 24, minItemPx = 8;
  let min = parseISODateUTC(items[0].start);
  let max = parseISODateUTC(items[0].end);

  for (const it of items) {
    const s = parseISODateUTC(it.start);
    const e = parseISODateUTC(it.end);
    if (s < min) min = s;
    if (e > max) max = e;
  }

  min = addDaysUTC(min, -1);
  max = addDaysUTC(max, 1);

  const spanMs = max.getTime() - min.getTime();
  const innerW = width - leftPad - rightPad;

  const x = (d: Date) => leftPad + ((d.getTime() - min.getTime()) / spanMs) * innerW;
  const xISO = (iso: string) => x(parseISODateUTC(iso));

  type Tick = { value: Date; label: string; px: number };
  const ticks: Tick[] = [];
  for (let d = new Date(min); d <= max; d = addDaysUTC(d, 7)) {
    ticks.push({ value: d, label: d.toISOString().slice(0, 10), px: x(d) });
  }

  const band = (startISO: string, endISO: string) => {
    const left = xISO(startISO);
    const width = Math.max(xISO(endISO) - xISO(startISO), minItemPx);
    return { left, width };
  };

  return { xISO, band, ticks };
}