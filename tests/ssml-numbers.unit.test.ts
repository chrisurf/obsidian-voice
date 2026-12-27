import { numbersForSayAs } from "../src/processors/pipeline/numbers";

describe("Unit Tests - SSML number formatting", () => {
  test.each(["2%–3%", "4.5%", "50 %", "3‰", "100％", "1,000.5\u00a0%"])(
    "keeps the number and unit together in %s",
    (input) => {
      expect([...numbersForSayAs(input)]).toEqual([]);
    },
  );

  test("preserves the offsets of ordinary numbers around a percentage", () => {
    const text = "2024 年增长 4.5%，共 1,250 人";
    const matches = [...numbersForSayAs(text)];
    expect(matches.map((m) => [m[0], m.index])).toEqual([
      ["2024", 0],
      ["1,250", text.indexOf("1,250")],
    ]);
  });
});
