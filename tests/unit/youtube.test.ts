import { describe, it, expect } from "vitest";
import {
  choose,
  cleanKey,
  explain,
  isoSeconds,
  lengthClose,
  lengthOff,
  looksLikeKey,
  pickBest,
  titleMatch,
} from "@/lib/youtube";

describe("YouTube Audio Matching & API Key Diagnostics", () => {
  describe("isoSeconds duration converter", () => {
    it("parses standard ISO 8601 duration strings into integer seconds", () => {
      expect(isoSeconds("PT4M24S")).toBe(264);
      expect(isoSeconds("PT1H2M3S")).toBe(3723);
      expect(isoSeconds("PT45S")).toBe(45);
    });
  });

  describe("pickBest & choose audio selection heuristic", () => {
    const albumDuration = 264; // 4:24

    it("prefers official Topic uploads that match exact album duration", () => {
      const candidates = [
        { id: "film", title: "Song Full Video", channel: "Sun TV", seconds: 301 },
        { id: "teaser", title: "Song Promo Teaser", channel: "Studio", seconds: 40 },
        { id: "topic", title: "Song Title", channel: "Anirudh Ravichander - Topic", seconds: 264 },
        { id: "lyric", title: "Song Official Lyric Video", channel: "Sony Music", seconds: 266 },
      ];

      const best = pickBest(candidates, albumDuration);
      expect(best?.id).toBe("topic");
    });

    it("selects lyric video matching album duration when Topic upload is unavailable", () => {
      const candidates = [
        { id: "film", title: "Song Full Video", channel: "Label", seconds: 320 },
        { id: "lyric", title: "Song Lyric Video", channel: "Label", seconds: 265 },
      ];

      const best = pickBest(candidates, albumDuration);
      expect(best?.id).toBe("lyric");
    });

    it("prioritizes album audio over film video edits even when both match title", () => {
      const song = { title: "Gaali Vaaluga (From \"Agnyaathavaasi\")", duration: 207 };
      const candidates = [
        { id: "film", title: "Gaali Vaaluga Video Song | Agnyaathavaasi", channel: "Label", seconds: 261 },
        { id: "audio", title: "Gaali Vaaluga", channel: "Anirudh Ravichander - Topic", seconds: 208 },
      ];

      const chosen = choose(song, candidates);
      expect(chosen?.id).toBe("audio");
    });

    it("rejects medleys, jukeboxes, and mashups that significantly exceed duration", () => {
      const song = { title: "Gaali Vaaluga", duration: 207 };
      const candidates = [
        { id: "juke", title: "Agnyaathavaasi All Songs Jukebox", channel: "Label", seconds: 1900 },
        { id: "mashup", title: "Gaali Kodhi Mashup", channel: "Fan", seconds: 207 },
      ];

      expect(choose(song, candidates)).toBeNull();
    });
  });

  describe("titleMatch & duration comparison", () => {
    it("matches titles while stripping movie affixes and parenthetical descriptors", () => {
      expect(
        titleMatch('Gaali Vaaluga (From "Agnyaathavaasi")', "Gaali Vaaluga Video Song | Agnyaathavaasi"),
      ).toBe(1);
      expect(
        titleMatch("Don'u Don'u Don'u (The Don's Romance)", "Don'u Don'u Don'u Lyric Video"),
      ).toBe(1);
      expect(titleMatch("Gaali Vaaluga", "Completely Unrelated Track")).toBeLessThan(0.6);
    });

    it("evaluates whether candidate lengths are within acceptable delta tolerances", () => {
      expect(lengthClose(209, 207)).toBe(true);
      expect(lengthClose(261, 207)).toBe(false);
      expect(lengthOff(261, 207)).toBe(true);
      expect(lengthOff(210, 207)).toBe(false);
    });
  });

  describe("cleanKey & explain API error diagnostics", () => {
    const validKey = "AIza" + "B".repeat(35);

    it("cleans trailing whitespace, quotes, and zero-width spaces from pasted keys", () => {
      expect(cleanKey(` ${validKey}\n`)).toBe(validKey);
      expect(cleanKey(`"${validKey}"`)).toBe(validKey);
      expect(
        cleanKey(String.fromCharCode(0x200b) + validKey + String.fromCharCode(0xfeff)),
      ).toBe(validKey);
      expect(cleanKey(`API key: ${validKey}`)).toBe(validKey);
      expect(looksLikeKey(validKey)).toBe(true);
      expect(looksLikeKey(validKey.slice(0, 20))).toBe(false);
    });

    it("provides human-actionable error explanations for Google Cloud error responses", () => {
      const referrerError = explain(
        {
          message: "Requests from referer https://mimo-music.vercel.app/ are blocked.",
          details: [{ reason: "API_KEY_HTTP_REFERRER_BLOCKED" }],
        },
        403,
      );
      expect(referrerError).toMatch(/Website restrictions/);

      const quotaError = explain({ errors: [{ reason: "quotaExceeded" }] }, 403);
      expect(quotaError).toMatch(/quota/);
    });
  });
});
