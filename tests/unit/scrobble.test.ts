import { describe, it, expect } from "vitest";
import { listenAfter, listenBody } from "../../lib/scrobble";
import type { Track } from "../../lib/store";

describe("ListenBrainz Scrobbling Utility Suite", () => {
  describe("listenAfter", () => {
    it("computes scrobble threshold at 50% or maximum 240 seconds", () => {
      expect(listenAfter(120)).toBe(60); // 50% of 120s
      expect(listenAfter(600)).toBe(240); // capped at 240s
      expect(listenAfter(20)).toBe(30); // minimum 30s
    });
  });

  describe("listenBody", () => {
    it("formats payload correctly according to ListenBrainz single listen spec", () => {
      const track: Track = {
        id: "tr1",
        title: "Levitating",
        artist: "Dua Lipa",
        album: "Future Nostalgia",
        duration: 203,
        artistId: "",
        albumId: "",
        art: "",
        src: ""
      };

      const now = 1700000000000;
      const body = listenBody(track, now);

      expect(body.listen_type).toBe("single");
      expect(body.payload[0].listened_at).toBe(1700000000);
      expect(body.payload[0].track_metadata.track_name).toBe("Levitating");
      expect(body.payload[0].track_metadata.artist_name).toBe("Dua Lipa");
      expect(body.payload[0].track_metadata.release_name).toBe("Future Nostalgia");
      expect(body.payload[0].track_metadata.additional_info.duration_ms).toBe(203000);
    });
  });
});
