import { describe, it, expect } from "vitest";
import { parseTime, parseTtml, cleanTitle, parseLrc, pickLyrics } from "../../lib/extras";

describe("Now Playing Extras Utility Suite", () => {
  describe("parseTime", () => {
    it("converts hh:mm:ss, mm:ss, and seconds into numeric seconds", () => {
      expect(parseTime("01:23.45")).toBeCloseTo(83.45);
      expect(parseTime("00:01:23.45")).toBeCloseTo(83.45);
      expect(parseTime("42.5")).toBe(42.5);
      expect(parseTime("")).toBe(0);
    });
  });

  describe("cleanTitle", () => {
    it("strips movie and featured artist metadata tags", () => {
      expect(cleanTitle('Hukum (From "Jailer") [feat. Anirudh]')).toBe("Hukum");
      expect(cleanTitle("Starboy (feat. Daft Punk) - Single")).toBe("Starboy");
      expect(cleanTitle("Simple Title")).toBe("Simple Title");
    });
  });

  describe("parseLrc", () => {
    it("parses synced LRC timestamps into sorted line array", () => {
      const lrc = "[00:10.00] First line\n[00:05.00] Intro line\n[00:20.50] Chorus";
      const lines = parseLrc(lrc);

      expect(lines).toHaveLength(3);
      expect(lines[0].text).toBe("Intro line");
      expect(lines[0].t).toBe(5);
      expect(lines[1].text).toBe("First line");
      expect(lines[2].text).toBe("Chorus");
    });
  });

  describe("pickLyrics", () => {
    it("favors rows with matching track duration and synced lyrics", () => {
      const rows = [
        { trackName: "Song", artistName: "Artist", duration: 180, instrumental: false, plainLyrics: "lyrics", syncedLyrics: null },
        { trackName: "Song", artistName: "Artist", duration: 200, instrumental: false, plainLyrics: null, syncedLyrics: "[00:01.00] sync" }
      ];

      const match = pickLyrics(rows, 202); // within 4s of 200
      expect(match).not.toBeNull();
      expect(match?.duration).toBe(200);
      expect(match?.syncedLyrics).toContain("sync");
    });
  });
});
