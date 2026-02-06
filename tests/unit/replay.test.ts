import { describe, it, expect } from "vitest";
import { replay, type PlayLog } from "@/lib/replay";
import type { Track } from "@/lib/store";

describe("Replay & Listening Recap Analytics", () => {
  const t = (id: string, artist: string): Track => ({
    id,
    title: `Song ${id}`,
    artist,
    artistId: `artist-${artist}`,
    album: "Album",
    albumId: "album-id",
    art: "",
    src: "",
    duration: 200,
    explicit: false,
  });

  const meta = {
    a: t("a", "Anirudh & Guest Artist"),
    b: t("b", "Anirudh"),
    c: t("c", "Sai Abhyankkar"),
  };

  const sampleLog: PlayLog = [
    ["a", 10, 120],
    ["b", 10],
    ["c", 12, 60],
    ["a", 19, 180],
    ["c", 20],
    ["a", 20, 60],
    ["deleted_song", 20, 999], // Track missing in meta -> should be skipped
  ];

  it("calculates total plays, ranked songs, and total listening minutes across all time", () => {
    const recap = replay(sampleLog, meta, 0);

    // 6 valid plays (excluding missing track)
    expect(recap.plays).toBe(6);
    expect(recap.songs.map((s) => [s.track.id, s.n, s.minutes])).toEqual([
      ["a", 3, 6],
      ["c", 2, 1],
      ["b", 1, 0],
    ]);

    // Grouping by primary artist: Anirudh has 4 total plays and 6 minutes
    expect(recap.artists).toEqual([
      { name: "Anirudh", n: 4, minutes: 6 },
      { name: "Sai Abhyankkar", n: 2, minutes: 1 },
    ]);
    expect(recap.minutes).toBe(7);
  });

  it("filters plays by timeframe window parameter", () => {
    // Only plays recorded at timestamp >= 19
    const windowRecap = replay(sampleLog, meta, 19);

    expect(windowRecap.plays).toBe(3);
    expect(windowRecap.songs.map((s) => [s.track.id, s.n])).toEqual([
      ["a", 2],
      ["c", 1],
    ]);
  });

  it("breaks play count ties in favor of the more recently played song", () => {
    const tiedLog: PlayLog = [
      ["b", 1],
      ["c", 2], // Track c played more recently
    ];
    const recap = replay(tiedLog, meta, 0);

    expect(recap.songs.map((s) => s.track.id)).toEqual(["c", "b"]);
  });

  it("handles empty play logs without error", () => {
    const empty = replay([], meta, 0);
    expect(empty.plays).toBe(0);
    expect(empty.songs).toEqual([]);
    expect(empty.artists).toEqual([]);
    expect(empty.minutes).toBe(0);
  });
});
