import golden from "./golden/posts.json";
import { SEASON_LONG_DATES } from "../content/season-long";
import { meta, resolve } from "../src/channel";
import { channelId, dateOfPost, dayNumber, postNumber, SCHEDULE, slotTimeISO, WEEKLY } from "../src/schedule";
import versions from "../versions.json";

const result = (f: () => unknown) => {
  try { return { value: f() }; } catch (error) { return { error: (error as Error).message }; }
};

test("fixture source and season calendar stay pinned", () => {
  expect(golden.sha).toBe(versions["remotion-live"]);
  expect(SCHEDULE[WEEKLY].dates).toEqual(SEASON_LONG_DATES);
});

describe.each(golden.fixture)("$channel legacy parity", ({ channel, posts }) => {
  const id = channelId(channel);
  it.each<(typeof posts)[number]>(posts)("post $n", (expected) => {
    const n = expected.n;
    const date = () => dateOfPost(id, n);
    expect(result(date)).toEqual(expected.date);
    expect(result(() => dayNumber(id, date()))).toEqual(expected.dayNumber);
    expect(result(() => postNumber(id, date(), 0))).toEqual(expected.postNumber);
    expect(result(() => slotTimeISO(date(), SCHEDULE[id].slots[0]!))).toEqual(expected.slotTimeISO);
    expect(result(() => meta(id, n))).toEqual(expected.meta);
    expect(result(() => resolve(id, n).style ?? null)).toEqual(expected.look);
  });
});
