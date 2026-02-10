import { describe, it, expect, beforeEach } from "vitest";
import { useLibrary } from "@/lib/library";
import type { Track } from "@/lib/store";

describe("Library vs Liked Songs Isolation Suite", () => {
  const t = (id: string): Track => ({
    id,
    title: `Track ${id}`,
    artist: "Artist A",
    artistId: "artist-1",
    album: "Album",
    albumId: "album-1",
    art: "",
    src: "stream-url",
    duration: 200,
    explicit: false,
  });

  beforeEach(() => {
    // Reset Zustand store state
    useLibrary.setState({
      liked: [],
      songs: [],
      albums: [],
      playlists: [],
      history: [],
    });
  });

  it("stores loved tracks in Liked Songs without duplicating into Library Songs", () => {
    const lib = useLibrary.getState();
    lib.toggleLike(t("track-a"));

    const state = useLibrary.getState();
    expect(state.liked.map((x) => x.id)).toEqual(["track-a"]);
    expect(state.songs).toHaveLength(0); // Strict isolation
  });

  it("adds tracks to Library Songs only via explicit toggleSong action", () => {
    const lib = useLibrary.getState();
    lib.toggleSong(t("track-b"));

    const state = useLibrary.getState();
    expect(state.songs.map((x) => x.id)).toEqual(["track-b"]);
    expect(state.liked).toHaveLength(0);
  });

  it("toggles like off idempotently without modifying Library Songs", () => {
    const lib = useLibrary.getState();
    lib.toggleSong(t("track-b"));
    lib.toggleLike(t("track-a"));

    expect(useLibrary.getState().liked).toHaveLength(1);

    // Un-like track-a
    lib.toggleLike(t("track-a"));

    const state = useLibrary.getState();
    expect(state.liked).toHaveLength(0);
    expect(state.songs.map((x) => x.id)).toEqual(["track-b"]); // Untouched
  });
});
