import { describe, it, expect } from "vitest";
import { vividColor } from "@/lib/artColor";

describe("Album Art Vivid Color Extractor", () => {
  const px = (...cols: [number, number, number][]) =>
    new Uint8ClampedArray(cols.flatMap(([r, g, b]) => [r, g, b, 255]));

  it("extracts dominant vivid color when vibrant subject is surrounded by dark background", () => {
    // Red album cover accent surrounded by dark background
    const redOnBlack = vividColor(
      px(...Array(30).fill([5, 5, 5]), ...Array(6).fill([200, 30, 40])),
    );
    expect(redOnBlack).not.toBeNull();
    expect(redOnBlack![0]).toBeGreaterThan(150);
    expect(redOnBlack![1]).toBeLessThan(80);
  });

  it("computes balanced average when image pixels are uniform greyscale", () => {
    const greyAverage = vividColor(px([100, 100, 100], [120, 120, 120]));
    expect(greyAverage).toEqual([110, 110, 110]);
  });

  it("returns null for completely transparent or empty image data", () => {
    const transparent = new Uint8ClampedArray([0, 0, 0, 0]);
    expect(vividColor(transparent)).toBeNull();

    const empty = new Uint8ClampedArray([]);
    expect(vividColor(empty)).toBeNull();
  });

  it("handles high saturation blue accent palettes cleanly", () => {
    const blueOnWhite = vividColor(
      px(...Array(20).fill([250, 250, 250]), ...Array(5).fill([30, 80, 240])),
    );
    expect(blueOnWhite).not.toBeNull();
    expect(blueOnWhite![2]).toBeGreaterThan(120);
  });
});
