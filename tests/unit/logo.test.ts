import { describe, it, expect } from "vitest";
import { FRAME, TRIANGLE, WAVE } from "../../lib/logo";

describe("Mimo Brand Geometry Vectors", () => {
  it("defines standard frame dimensions within 512x512 canvas", () => {
    expect(FRAME.w).toBeLessThanOrEqual(512);
    expect(FRAME.h).toBeLessThanOrEqual(512);
    expect(FRAME.rx).toBe(100);
  });

  it("exports valid non-empty SVG path data for play button triangle and wave cut", () => {
    expect(TRIANGLE.startsWith("M112.2")).toBe(true);
    expect(TRIANGLE.endsWith("Z")).toBe(true);
    expect(WAVE.startsWith("M112.2")).toBe(true);
    expect(WAVE.endsWith("Z")).toBe(true);
  });
});
