import { CHANNEL, channelId, dateOfPost, dayNumber, dueSlots, postNumber, slotsOn, WEEKLY } from "../src/schedule";

test("the final season date has independent Short and long post numbers", () => {
  const date = dateOfPost(WEEKLY, 5);
  expect(slotsOn(date).map(({ channel, n, publishAt }) => [channel, n, publishAt.slice(11)])).toEqual([
    [CHANNEL, dayNumber(CHANNEL, date), "13:30:00.000Z"],
    [WEEKLY, 5, "06:00:00.000Z"],
  ]);
  expect(dueSlots(Date.parse(`${date}T06:00:00Z`))).toEqual(slotsOn(date, [WEEKLY]));
});

test("longs are absent outside the five explicit dates", () => {
  expect(slotsOn("2026-11-16", [WEEKLY])).toEqual([]);
  expect(slotsOn("2026-11-09")).toEqual([]);
  expect(() => dayNumber(WEEKLY, "2026-11-16")).toThrow("is not a posting day");
  expect(() => dateOfPost(WEEKLY, 6)).toThrow("post 6 out of range");
  expect(() => postNumber(CHANNEL, "2026-11-15", 1)).toThrow("slot 1 out of range");
  expect(() => channelId("other")).toThrow("unknown channel");
});
