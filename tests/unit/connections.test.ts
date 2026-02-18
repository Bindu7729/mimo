import { describe, it, expect } from "vitest";
import { listenAfter, listenBody } from "@/lib/scrobble";
import { fromSpotify, playlistId } from "@/lib/spotify";
import { makeBackup } from "@/lib/backup";

describe("External Music Services Integration (Spotify & ListenBrainz)", () => {
  describe("ListenBrainz Scrobbler", () => {
    it("determines scrobble threshold at half duration or max 4 minutes, minimum 30 seconds", () => {
      expect(listenAfter(200)).toBe(100); // 200s -> 100s (half)
      expect(listenAfter(600)).toBe(240); // 600s -> 240s (capped at 4 mins)
      expect(listenAfter(40)).toBe(30); // 40s -> 30s (floor)
    });

    it("formats structured ListenBrainz scrobble payload with timestamp and duration in ms", () => {
      const track = {
        id: "tr-1",
        title: "Hukum",
        artist: "Anirudh Ravichander",
        artistId: "",
        album: "Jailer",
        albumId: "",
        art: "",
        src: "",
        duration: 204.5,
        explicit: false,
      };

      const timestamp = Date.parse("2026-11-15T10:00:00Z");
      const payload = listenBody(track, timestamp);

      expect(payload.listen_type).toBe("single");
      expect(payload.payload[0].listened_at).toBe(1794736800);
      expect(payload.payload[0].track_metadata.track_name).toBe("Hukum");
      expect(payload.payload[0].track_metadata.additional_info.duration_ms).toBe(204500);
    });
  });

  describe("Spotify Link & Track Parser", () => {
    const validId = "37i9dQZF1DXcBWIGoYBM5M";

    it("extracts playlist IDs from full web URLs, query parameters, URIs, and raw strings", () => {
      expect(playlistId(`https://open.spotify.com/playlist/${validId}?si=abc123`)).toBe(validId);
      expect(playlistId(`spotify:playlist:${validId}`)).toBe(validId);
      expect(playlistId(validId)).toBe(validId);
    });

    it("rejects non-playlist Spotify URLs and invalid text", () => {
      expect(playlistId("https://open.spotify.com/album/1ATL5GLyefJaxhQzSPVrLX")).toBeNull();
      expect(playlistId("not-a-valid-link")).toBeNull();
    });

    it("converts Spotify API track object into Mimo track format", () => {
      const sp = fromSpotify({
        id: "spotify-track-123",
        name: "Arabic Kuthu",
        duration_ms: 180000,
        artists: [{ name: "Anirudh" }, { name: "Jonita Gandhi" }],
        album: {
          name: "Beast",
          images: [
            { url: "small.jpg", width: 64 },
            { url: "large.jpg", width: 640 },
          ],
          release_date: "2024-01-02",
        },
      });

      expect(sp?.id).toBe("sp:spotify-track-123");
      expect(sp?.artist).toBe("Anirudh, Jonita Gandhi");
      expect(sp?.duration).toBe(180);
      expect(sp?.art).toBe("large.jpg");
      expect(sp?.year).toBe("2024");
    });

    it("filters out podcasts, local files, and removed tracks", () => {
      expect(fromSpotify({ id: null, name: "local file" })).toBeNull();
      expect(fromSpotify({ id: "ep-1", name: "Tech Podcast", type: "episode" })).toBeNull();
    });
  });
});
