import { describe, it, expect } from "vitest";
import { mixAlbums, mixForYou, pickArtists, pickGenres } from "@/lib/forYou";
import type { Track } from "@/lib/store";
import type { Album } from "@/lib/api";

describe("For You Recommendation Engine", () => {
  const DAY = 86_400_000;
  const NOW = Date.parse("2026-11-15T12:00:00Z");
  const ago = (d: number) => new Date(NOW - d * DAY).toISOString();

  const t = (
    id: string,
    artist: string,
    released?: string,
    genre = "Indie",
    artistId = artist,
  ): Track => ({
    id,
    title: `Song ${id}`,
    artist,
    artistId,
    album: "",
    albumId: "",
    art: "",
    src: "x",
    duration: 200,
    explicit: false,
    genre,
    released,
  });

  const al = (id: string, released?: string): Album => ({
    id,
    title: id,
    artist: "Artist Alpha",
    artistId: "1",
    art: "",
    year: "2026",
    genre: "Indie",
    count: 1,
    explicit: false,
    copyright: "",
    released,
  });

  describe("pickArtists & pickGenres", () => {
    it("ranks artists by recent plays first, then all-time, then liked tracks", () => {
      const meta = {
        a: t("a", "Artist A", undefined, "Indie", "id-111"),
        b: t("b", "Artist B", undefined, "Rock", "id-222"),
        c: t("c", "Artist C", undefined, "Electronic", "id-333"),
      };
      const today = 1000;
      const lib = {
        playLog: [
          ["c", today - 100],
          ["c", today - 99],
          ["a", today - 2],
          ["a", today - 1],
          ["b", today - 1],
        ] as [string, number][],
        playMeta: meta,
        liked: [t("l", "Liked Artist", undefined, "Pop", "id-444")],
        songs: [],
      };

      const ids = pickArtists(lib, today, 6);
      expect(ids.slice(0, 4)).toEqual(["id-111", "id-222", "id-333", "id-444"]);
      expect(ids).toHaveLength(6);
    });

    it("extracts unique top genres from user play history", () => {
      const meta = {
        a: t("a", "Artist A", undefined, "Indie"),
        b: t("b", "Artist B", undefined, "Rock"),
        c: t("c", "Artist C", undefined, "Indie"),
      };
      const lib = {
        playLog: [["a", 1], ["b", 2], ["c", 3]] as [string, number][],
        playMeta: meta,
        liked: [],
        songs: [],
      };

      const genres = pickGenres(lib);
      expect(genres).toContain("Indie");
      expect(genres).toContain("Rock");
    });

    it("falls back to default featured artists when user history is empty", () => {
      const emptyLib = { playLog: [], playMeta: {}, liked: [], songs: [] };
      const artists = pickArtists(emptyLib, 1000);
      expect(artists.length).toBeGreaterThan(0);
    });
  });

  describe("mixForYou & mixAlbums", () => {
    it("round-robins new releases across artists while discarding songs older than 60 days", () => {
      const recent = [
        [t("a1", "A", ago(3)), t("a2", "A", ago(1)), t("aOld", "A", ago(4000)), t("a3", "A", ago(10))],
        [t("b1", "B", ago(2)), t("b2", "B", ago(90))],
      ];
      const hits = [[t("h1", "A"), t("a2", "A", ago(1))], [t("h2", "B")]];
      const chart = [t("c1", "C"), t("c2", "C")];

      const { newForYou, trending } = mixForYou(recent, hits, chart, NOW, 8);

      expect(newForYou.map((x) => x.id)).toEqual(["a2", "b1", "a1", "a3"]);
      expect(trending.map((x) => x.id)).toEqual(["h1", "h2", "c1", "c2"]);
      expect(trending.some((x) => x.id === "a2")).toBe(false); // No overlap with newForYou
    });

    it("mixes new albums from last 6 months without duplicate entries", () => {
      const artistAlbums = [
        [al("old-album", ago(400)), al("new-album", ago(5))],
        [al("mid-album", ago(60))],
      ];
      const chartAlbums = [al("chart-1"), al("new-album")];

      const mixed = mixAlbums(artistAlbums, chartAlbums, NOW);
      expect(mixed.map((a) => a.id)).toEqual(["new-album", "mid-album", "chart-1"]);
    });

    it("handles empty feed inputs cleanly without throwing", () => {
      const res = mixForYou([], [], [], NOW);
      expect(res.newForYou).toEqual([]);
      expect(res.trending).toEqual([]);
    });
  });
});
