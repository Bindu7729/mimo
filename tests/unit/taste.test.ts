import { describe, it, expect } from "vitest";
import { learn, rankPicks, type Taste } from "@/lib/taste";
import type { Track } from "@/lib/store";

describe("Dynamic User Taste Learning Engine", () => {
  const t = (id: string, artist: string): Track => ({
    id,
    title: `Track ${id}`,
    artist,
    artistId: `artist-${artist}`,
    album: "Album",
    albumId: "album-id",
    art: "",
    src: "",
    duration: 200,
    explicit: false,
  });

  const a1 = t("a1", "Anirudh");
  const a2 = t("a2", "Anirudh & Arivu");
  const b1 = t("b1", "Badshah");
  const b2 = t("b2", "Badshah");
  const c1 = t("c1", "Chinmayi");

  it("updates taste profile with completion and skip counters per song and primary artist", () => {
    let taste: Taste = { songs: {}, artists: {} };
    taste = learn(taste, b1, "skip");
    taste = learn(taste, b1, "skip");
    taste = learn(taste, a1, "done");
    taste = learn(taste, a1, "done");

    expect(taste.artists["Anirudh"]).toEqual({ skip: 0, done: 2 });
    expect(taste.songs["b1"]).toEqual({ skip: 2, done: 0 });
  });

  it("ranks candidates by elevating preferred artists and sinking frequently skipped artists", () => {
    let taste: Taste = { songs: {}, artists: {} };
    taste = learn(taste, b1, "skip");
    taste = learn(taste, b1, "skip");
    taste = learn(taste, a1, "done");
    taste = learn(taste, a1, "done");

    const ranked = rankPicks([b2, c1, b1, a2], taste);

    // Frequently skipped song b1 is dropped completely
    expect(ranked.some((x) => x.id === "b1")).toBe(false);
    // Anirudh tracks rise, unknown Chinmayi stays in middle, skipped Badshah sinks
    expect(ranked.map((x) => x.id)).toEqual(["a2", "c1", "b2"]);
  });

  it("preserves original candidate order when taste history is empty", () => {
    const rawList = [c1, b2];
    const ranked = rankPicks(rawList, { songs: {}, artists: {} });
    expect(ranked.map((x) => x.id)).toEqual(["c1", "b2"]);
  });

  it("enforces memory bounds by capping stored songs to 600 newest entries", () => {
    let bigTaste: Taste = { songs: {}, artists: {} };
    for (let i = 0; i < 700; i++) {
      bigTaste = learn(bigTaste, t(`s${i}`, `Artist ${i}`), "done");
    }

    const songKeys = Object.keys(bigTaste.songs);
    expect(songKeys.length).toBeLessThanOrEqual(600);
    expect(bigTaste.songs["s699"]).toBeDefined();
    expect(bigTaste.songs["s0"]).toBeUndefined(); // Oldest pruned
  });
});
