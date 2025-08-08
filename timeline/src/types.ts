type TimelineItemRaw = {
  id: string | number;
  name: string;
  start: string; // "YYYY-MM-DD"
  end: string;   // "YYYY-MM-DD"
};

type TimelineItemPositioned = TimelineItemRaw & {
  lane: number;
  left: number;
  width: number;
};

export type { TimelineItemRaw, TimelineItemPositioned };