import { describe, it, expect } from "vitest";
import { makeBackup, readBackup } from "@/lib/backup";

describe("Library Backup & Restore Security Suite", () => {
  const t = (id: string) => ({
    id,
    title: `Song ${id}`,
    artist: "Artist Alpha",
    artistId: "artist-1",
    album: "Album Beta",
    albumId: "album-2",
    art: "",
    src: "",
    duration: 200,
    explicit: false,
  });

  const sampleLibrary = {
    name: "Bindu",
    liked: [t("1")],
    songs: [t("1"), t("2")],
    albums: [
      {
        id: "9",
        title: "Album",
        artist: "Artist Alpha",
        artistId: "artist-1",
        art: "",
        year: "2024",
        genre: "Indie",
        count: 10,
        explicit: false,
        copyright: "",
      },
    ],
    playlists: [
      { id: "p1", name: "Favorites Mix", created: 1, tracks: [t("2")], desc: "Late night coding" },
    ],
    history: [t("2")],
    listening: { "2026-11": { seconds: 600, artists: { "Artist Alpha": 600 } } },
    settings: {
      theme: "dark" as const,
      country: "in",
      accent: "#2f6f6a",
      explicit: true,
      reduceMotion: false,
      autoplay: true,
      dataSaver: true,
      ytKey: "AIzaSECRET_DO_NOT_LEAK",
      listenBrainzToken: "",
      spotifyId: "",
      spotifySecret: "",
      crossfade: 0,
      themeSystem: false,
      reduceBlur: false,
      syncedLyrics: true,
      blurLyrics: true,
      swipePlayNext: false,
      noRepeatAutoplay: false,
      hideStatusBar: false,
      queueHistory: true,
      loudness: false,
      homeFeatured: true,
      homeMadeForYou: true,
      homeMoods: true,
      homeRecent: true,
      homeCharts: true,
      homeGenres: true,
      sidebarWidth: 240,
      sidebarCollapsed: false,
    },
  };

  it("exports library while strictly excluding sensitive API keys", () => {
    const backupObj = makeBackup(sampleLibrary);
    const jsonStr = JSON.stringify(backupObj);

    expect(jsonStr).not.toContain("AIzaSECRET_DO_NOT_LEAK");
    expect(backupObj.settings).not.toHaveProperty("ytKey");
    expect(backupObj.settings).not.toHaveProperty("spotifySecret");
  });

  it("performs lossless round-trip restore of user library and playlists", () => {
    const file = JSON.stringify(makeBackup(sampleLibrary));
    const restored = readBackup(file);

    expect(restored.songs).toHaveLength(2);
    expect(restored.playlists[0].desc).toBe("Late night coding");
    expect(restored.settings.theme).toBe("dark");
    expect(restored.listening["2026-11"].seconds).toBe(600);
  });

  it("throws descriptive error when input is not valid JSON or lacks Mimo signature", () => {
    expect(() => readBackup("malformed string")).toThrow(/isn't a Mimo backup/);
    expect(() => readBackup('{"random": 123}')).toThrow(/isn't a Mimo backup/);
    expect(() => readBackup('{"app": "other_app", "liked": []}')).toThrow(
      /isn't a Mimo backup/,
    );
  });

  it("sanitizes corrupted entries, drops XSS payloads, and ignores smuggled API keys", () => {
    const maliciousPayload = JSON.stringify({
      liked: [t("1"), { id: 5 }, null],
      playlists: [
        {
          id: "p",
          name: "Safe Playlist",
          created: 1,
          tracks: [t("3"), "invalid_track_object"],
          cover: "javascript:alert(1)",
        },
        { name: "missing_id_playlist" },
      ],
      settings: {
        theme: "dark",
        ytKey: "AIzaSMUGGLED_KEY",
        maliciousInjection: true,
        explicit: "yes",
      },
      unauthorizedRootKey: 1,
    });

    const sanitized = readBackup(maliciousPayload);

    expect(sanitized.liked).toHaveLength(1);
    expect(sanitized.playlists).toHaveLength(1);
    expect(sanitized.playlists[0].tracks).toHaveLength(1);
    expect(sanitized.playlists[0].cover).toBeUndefined(); // Drops non-data:image XSS
    expect(sanitized.settings).toEqual({ theme: "dark" });
    expect(sanitized.settings).not.toHaveProperty("ytKey");
  });
});
