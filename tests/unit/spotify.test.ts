import { describe, it, expect } from "vitest";
import { playlistId, fromSpotify } from "../../lib/spotify";

describe("Spotify Parser Utility Suite", () => {
  describe("playlistId", () => {
    it("extracts 22-character playlist ID from web URLs and URIs", () => {
      expect(playlistId("https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M")).toBe("37i9dQZF1DXcBWIGoYBM5M");
      expect(playlistId("spotify:playlist:37i9dQZF1DXcBWIGoYBM5M")).toBe("37i9dQZF1DXcBWIGoYBM5M");
      expect(playlistId("37i9dQZF1DXcBWIGoYBM5M")).toBe("37i9dQZF1DXcBWIGoYBM5M");
      expect(playlistId("https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT")).toBeNull();
    });
  });

  describe("fromSpotify", () => {
    it("transforms Spotify track object into Mimo track format", () => {
      const sp = {
        id: "abc123xyz",
        name: "Blinding Lights",
        duration_ms: 200000,
        explicit: true,
        type: "track",
        artists: [{ name: "The Weeknd" }],
        album: {
          name: "After Hours",
          release_date: "2020-03-20",
          images: [{ url: "https://example.com/art.jpg", width: 640 }]
        }
      };

      const track = fromSpotify(sp);
      expect(track).not.toBeNull();
      expect(track?.id).toBe("sp:abc123xyz");
      expect(track?.title).toBe("Blinding Lights");
      expect(track?.artist).toBe("The Weeknd");
      expect(track?.duration).toBe(200);
      expect(track?.explicit).toBe(true);
      expect(track?.year).toBe("2020");
    });

    it("rejects non-track entities such as podcast episodes", () => {
      const podcast = { id: "pod1", name: "Tech Talk", type: "episode" };
      expect(fromSpotify(podcast as any)).toBeNull();
    });
  });
});
