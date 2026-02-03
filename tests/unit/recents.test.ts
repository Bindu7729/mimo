import { describe, it, expect } from "vitest";
import { pushRecent, recentKey, type Recent } from "@/lib/library";

describe("Recent Searches & Artist History", () => {
  const queryRecent = (q: string): Recent => ({ kind: "query", q });

  it("adds search queries and deduplicates case-insensitively while promoting to top", () => {
    let list: Recent[] = [];
    list = pushRecent(list, queryRecent("anirudh"));
    list = pushRecent(list, { kind: "artist", id: "art-1", name: "Anirudh Ravichander" });
    list = pushRecent(list, queryRecent("ANIRUDH")); // Case-insensitive duplicate -> promotes to front

    const keys = list.map(recentKey);
    expect(keys).toEqual(["q:anirudh", "ar:art-1"]);
    expect(list).toHaveLength(2);
  });

  it("strictly enforces maximum 20 recent items limit", () => {
    let list: Recent[] = [];
    for (let i = 0; i < 30; i++) {
      list = pushRecent(list, queryRecent(`search-${i}`));
    }

    expect(list).toHaveLength(20);
    // Most recent is at the top
    expect(recentKey(list[0])).toBe("q:search-29");
  });

  it("correctly generates serialization keys for different recent item types", () => {
    expect(recentKey({ kind: "query", q: "acoustic guitar" })).toBe("q:acoustic guitar");
    expect(recentKey({ kind: "artist", id: "101", name: "Taylor" })).toBe("ar:101");
  });
});
