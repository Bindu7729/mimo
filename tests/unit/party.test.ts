import { describe, it, expect } from "vitest";
import {
  cleanCode,
  expectedPos,
  makeCode,
  needsSeek,
  pickOffset,
  sample,
  type HostState,
} from "@/lib/party";

describe("Party Mode & Realtime Audio Sync", () => {
  const createState = (pos: number, playing: boolean, at: number): HostState => ({
    track: null,
    videoId: null,
    pos,
    playing,
    at,
    upNext: [],
  });

  describe("expectedPos synchronization calculation", () => {
    it("advances playback position linearly with time when playing", () => {
      // 10s position + 3s elapsed (at 1000, now 4000) = 13s
      expect(expectedPos(createState(10, true, 1000), 4000, 0)).toBe(13);
    });

    it("freezes position when host playback is paused", () => {
      expect(expectedPos(createState(10, false, 1000), 4000, 0)).toBe(10);
    });

    it("factors in positive clock offset between host and client", () => {
      // 10s + 3s + 2s clock offset = 15s
      expect(expectedPos(createState(10, true, 1000), 4000, 2000)).toBe(15);
    });

    it("prevents backwards time jump if packet arrives from future due to clock jitter", () => {
      expect(expectedPos(createState(10, true, 5000), 4000, 0)).toBe(10);
    });
  });

  describe("needsSeek drift detection", () => {
    it("tolerates minor latency jitter without triggering disruptive seek", () => {
      expect(needsSeek(20.4, 20)).toBe(false);
      expect(needsSeek(19.7, 20)).toBe(false);
    });

    it("triggers seek when audio drift exceeds tolerance threshold", () => {
      expect(needsSeek(18.5, 20)).toBe(true);
      expect(needsSeek(22.0, 20)).toBe(true);
    });
  });

  describe("clock offset estimation (NTP filter)", () => {
    it("computes round trip time (RTT) and one-way clock offset correctly", () => {
      const result = sample(1000, 10_050, 1100);
      expect(result).toEqual({ rtt: 100, offset: 9000 });
    });

    it("selects lowest RTT measurement to minimize network queueing jitter", () => {
      const samples = [
        { rtt: 400, offset: 9300 },
        { rtt: 90, offset: 9010 },
        { rtt: 250, offset: 8800 },
      ];
      expect(pickOffset(samples)).toBe(9010);
    });

    it("returns 0 offset when sample list is empty", () => {
      expect(pickOffset([])).toBe(0);
    });
  });

  describe("room code generator and sanitizer", () => {
    it("generates 6-character unambiguous uppercase codes", () => {
      const code = makeCode();
      expect(code).toHaveLength(6);
      expect(code).toMatch(/^[A-HJKMNP-Z2-9]{6}$/);
    });

    it("normalizes and sanitizes user-entered room codes", () => {
      expect(cleanCode(" ab-c 12x9 ")).toBe("ABC12X");
      expect(cleanCode("xy-78-90")).toBe("XY7890");
    });
  });
});
