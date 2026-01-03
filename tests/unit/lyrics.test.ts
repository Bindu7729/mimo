import { describe, it, expect } from "vitest";
import { parseTime, parseTtml, pickLyrics, type LrcRow } from "@/lib/extras";

describe("Lyrics Service & TTML Subtitle Parser", () => {
  const row = (duration: number, synced: boolean, plain = true): LrcRow => ({
    trackName: "Sample Track",
    artistName: "Sample Artist",
    duration,
    instrumental: false,
    plainLyrics: plain ? "Sample lyrics text" : null,
    syncedLyrics: synced ? "[00:01.00]Sample synced lyrics" : null,
  });

  describe("pickLyrics fallback resolution", () => {
    it("selects synced lyrics matching closest duration", () => {
      const match = pickLyrics([row(300, true), row(201, true)], 200);
      expect(match?.duration).toBe(201);
    });

    it("prioritizes synced lyrics over plain text under loose matching", () => {
      const match = pickLyrics([row(300, false), row(250, true)], 200);
      expect(match?.duration).toBe(250);
    });

    it("returns null under strict mode when song duration differs significantly", () => {
      const match = pickLyrics([row(300, true)], 200, true);
      expect(match).toBeNull();
    });

    it("accepts same-length plain lyrics under strict mode", () => {
      const match = pickLyrics([row(202, false)], 200, true);
      expect(match?.duration).toBe(202);
    });

    it("returns null for empty lyric candidates array", () => {
      expect(pickLyrics([], 200)).toBeNull();
    });
  });

  describe("parseTime timestamp converter", () => {
    it("parses hours, minutes, seconds and milliseconds", () => {
      expect(parseTime("00:01:23.45")).toBe(83.45);
    });

    it("parses minutes, seconds and milliseconds", () => {
      expect(parseTime("01:23.45")).toBe(83.45);
    });

    it("parses standalone seconds and milliseconds", () => {
      expect(parseTime("23.45")).toBe(23.45);
    });

    it("handles zero timestamps cleanly", () => {
      expect(parseTime("00:00:00.000")).toBe(0);
    });
  });

  describe("parseTtml subtitle processor", () => {
    const sampleTtml = `
<tt>
  <body>
    <div>
      <p begin="00:00:23.951" end="00:00:28.435">
        <span begin="00:00:23.951" end="00:00:25.132">Kasukku </span>
        <span begin="00:00:25.132" end="00:00:26.064">kodi </span>
        <span begin="00:00:26.064" end="00:00:26.584">kooda </span>
        <span begin="00:00:26.584" end="00:00:28.435">nikkum</span>
      </p>
      <p begin="00:00:28.435" end="00:00:32.496">
        <span begin="00:00:28.435" end="00:00:29.866">Thalaivan </span>
        <span begin="00:00:29.866" end="00:00:32.496">hukum</span>
      </p>
    </div>
  </body>
</tt>
`;

    it("extracts structured lyric paragraphs with begin timestamps", () => {
      const parsed = parseTtml(sampleTtml);
      expect(parsed).toHaveLength(2);
      expect(parsed[0].t).toBe(23.951);
      expect(parsed[0].text).toBe("Kasukku kodi kooda nikkum");
    });

    it("extracts granular word-level spans with individual timings", () => {
      const parsed = parseTtml(sampleTtml);
      expect(parsed[0].spans).toHaveLength(4);
      expect(parsed[0].spans?.[0].text).toBe("Kasukku ");
      expect(parsed[0].spans?.[0].t).toBe(23.951);
      expect(parsed[0].spans?.[0].end).toBe(25.132);
      expect(parsed[1].spans?.[0].text).toBe("Thalaivan ");
      expect(parsed[1].spans?.[0].t).toBe(28.435);
    });

    it("returns empty array for invalid or empty TTML input", () => {
      expect(parseTtml("")).toEqual([]);
      expect(parseTtml("<tt></tt>")).toEqual([]);
    });
  });
});
