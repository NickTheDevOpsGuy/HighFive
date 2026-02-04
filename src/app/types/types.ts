// types.ts

export const VIEW_FILTER_OPTIONS = [
  "All",
  "Today",
  "This Week",
  "Older",
] as const;
export type ViewFilter = (typeof VIEW_FILTER_OPTIONS)[number];

export type Win = {
  id: string;
  text: string;
  at: Date;
  tags?: string[];
};

export type WinDTO = {
  id: string;
  text: string;
  at: string;
  tags?: string[];
};
