export const CHANNEL_IDS = ["epicbharatsaga", "ebs-season-long"] as const;
export type ChannelId = (typeof CHANNEL_IDS)[number];
export const CHANNEL: ChannelId = "epicbharatsaga";
export const WEEKLY: ChannelId = "ebs-season-long";
export const START_DATE = "2026-11-10";
const DAY_MS = 86_400_000;
const addDays = (date: string, k: number) => new Date(Date.parse(`${date}T00:00:00Z`) + k * DAY_MS).toISOString().slice(0, 10);
const SEASON_DATES = ["2026-11-15", "2026-11-29", "2026-12-13", "2026-12-20", "2027-01-03"];
export const SCHEDULE: Record<ChannelId, { startDate: string; slots: readonly string[]; dates?: readonly string[] }> = {
  [CHANNEL]: { startDate: START_DATE, slots: ["19:00"] },
  [WEEKLY]: { startDate: SEASON_DATES[0]!, slots: ["11:30"], dates: SEASON_DATES },
};

export function channelId(value: string): ChannelId {
  if (value === CHANNEL || value === WEEKLY) return value;
  throw new Error(`unknown channel: ${value}`);
}

export function todayIST(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function startDateOf(channel: ChannelId): string {
  const key = `START_${channel.toUpperCase().replace(/-/g, "_")}`;
  if (process.env[key]) return process.env[key];
  try {
    const value: unknown = JSON.parse(process.env.REPO_VARS || "{}")?.[key];
    if (typeof value === "string" && value) return value;
  } catch { /* ignore invalid repo variables */ }
  return SCHEDULE[channel].startDate;
}

export function isPostDay(channel: ChannelId, date: string): boolean {
  return SCHEDULE[channel].dates?.includes(date) ?? true;
}

export function dayNumber(channel: ChannelId, date: string): number {
  const list = SCHEDULE[channel].dates;
  if (list) {
    const i = list.indexOf(date);
    if (i < 0) throw new Error(`${channel}: ${date} is not a posting day`);
    return i + 1;
  }
  const startDate = startDateOf(channel);
  const d = Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${startDate}T00:00:00Z`)) / DAY_MS) + 1;
  if (d < 1) throw new Error(`${channel}: ${date} is before startDate ${startDate}`);
  return d;
}

export function postNumber(channel: ChannelId, date: string, slot: number): number {
  const slots = SCHEDULE[channel].slots.length;
  if (slot < 0 || slot >= slots) throw new Error(`${channel}: slot ${slot} out of range 0..${slots - 1}`);
  return (dayNumber(channel, date) - 1) * slots + slot + 1;
}

export function dateOfPost(channel: ChannelId, n: number): string {
  const day = Math.floor((n - 1) / SCHEDULE[channel].slots.length) + 1;
  const list = SCHEDULE[channel].dates;
  if (list) {
    if (day > list.length) throw new Error(`${channel}: post ${n} out of range`);
    return list[day - 1]!;
  }
  return addDays(startDateOf(channel), day - 1);
}

export function slotTimeISO(date: string, hhmm: string): string {
  return new Date(`${date}T${hhmm}:00+05:30`).toISOString();
}

export interface Slot { channel: ChannelId; n: number; date: string; slot: number; publishAt: string }

export function slotsOn(date: string, channels: readonly ChannelId[] = CHANNEL_IDS): Slot[] {
  return channels.flatMap((channel) => {
    if (date < startDateOf(channel) || !isPostDay(channel, date)) return [];
    return SCHEDULE[channel].slots.map((hhmm, slot) => ({
      channel, date, slot, n: postNumber(channel, date, slot), publishAt: slotTimeISO(date, hhmm),
    }));
  });
}

export function dueSlots(from: number, hours = 1, channels: readonly ChannelId[] = CHANNEL_IDS): Slot[] {
  return [-1, 0, 1].flatMap((k) => slotsOn(todayIST(new Date(from + k * DAY_MS)), channels))
    .filter(({ publishAt }) => {
      const time = Date.parse(publishAt);
      return time >= from && time < from + hours * 3_600_000;
    });
}
