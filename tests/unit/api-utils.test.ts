import { describe, it, expect } from "vitest";
import { art, FEATURED, GENRES } from "@/lib/api";

describe("Music API Constants & Artwork URL Resizer", () => {
  describe("art function", () => {
    it("rewrites standard 100x100 iTunes thumbnail URLs to 600x600 high-res", () => {
      const lowRes = "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/100x100bb.jpg";
      expect(art(lowRes)).toBe(
        "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/600x600bb.jpg",
      );
    });

    it("supports custom target resolution sizes", () => {
      const url = "https://is2-ssl.mzstatic.com/image/thumb/Cover/100x100bb.jpg";
      expect(art(url, 1200)).toBe(
        "https://is2-ssl.mzstatic.com/image/thumb/Cover/1200x1200bb.jpg",
      );
      expect(art(url, 300)).toBe(
        "https://is2-ssl.mzstatic.com/image/thumb/Cover/300x300bb.jpg",
      );
    });

    it("gracefully returns input when URL does not contain resolution pattern", () => {
      expect(art("https://example.com/album.png")).toBe("https://example.com/album.png");
      expect(art("")).toBe("");
    });
  });

  describe("Catalog Constants (FEATURED & GENRES)", () => {
    it("provides curated list of featured artists with id and name attributes", () => {
      expect(FEATURED.length).toBeGreaterThan(0);
      for (const artist of FEATURED) {
        expect(artist).toHaveProperty("id");
        expect(artist).toHaveProperty("name");
        expect(artist.id.length).toBeGreaterThan(0);
        expect(artist.name.length).toBeGreaterThan(0);
      }
    });

    it("contains comprehensive genre directory with valid numeric genre IDs", () => {
      expect(GENRES.length).toBeGreaterThan(0);
      for (const genre of GENRES) {
        expect(genre).toHaveProperty("id");
        expect(genre).toHaveProperty("name");
        expect(typeof genre.id).toBe("number");
        expect(typeof genre.name).toBe("string");
      }
    });
  });
});
