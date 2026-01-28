import { describe, it, expect } from "vitest";
import { baseTitle, director, mixRadio } from "@/lib/radio";
import type { Track } from "@/lib/store";

describe("Radio Autoplay & Music Director Discovery", () => {
  const t = (id: string, title = id, artist = "Artist Alpha"): Track => ({
    id,
    title,
    artist,
    artistId: artist,
    album: "Soundtrack Album",
    albumId: "album-soundtrack",
    art: "",
    src: "stream-url",
    duration: 200,
    explicit: false,
  });

  const deterministicIdentity = <T>(arr: T[]) => arr;

  it("extracts lead music director from composite artist credits", () => {
    expect(director("Sai Abhyankkar, Ritesh G Rao & Kasarla Shyam")).toBe("Sai Abhyankkar");
    expect(director("A.R. Rahman")).toBe("A.R. Rahman");
    expect(director("Anirudh Ravichander feat. Jonita Gandhi")).toBe("Anirudh Ravichander");
  });

  it("normalizes and cleans song titles to base representation", () => {
    expect(baseTitle('Veera Veera (From "OM Chapter 1")')).toBe("veera veera");
    expect(baseTitle("Hukum (Thalaivar Alappara) - Instrumental")).toBe("hukum");
  });

  it("mixes radio queue with album context first, then director catalog, skipping played songs", () => {
    const seed = t("seed-track", 'Veera Veera (From "OM")');
    const albumTracks = ["al1", "al2", "al3"].map((id) => t(id));
    const directorTracks = [
      t("d0", "Veera Veera (Remix)"), // Same title as seed -> should be skipped
      ...["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "al1"].map((id) => t(id)),
    ];
    const chartTracks = ["c1", "c2", "c3"].map((id) => t(id, id, "Artist Beta"));

    const playedSet = new Set(["d1"]); // d1 was already played
    const result = mixRadio(
      seed,
      albumTracks,
      directorTracks,
      chartTracks,
      playedSet,
      10,
      deterministicIdentity,
    );
    const ids = result.map((x) => x.id);

    expect(ids).toHaveLength(10);
    // Same album/soundtrack tracks appear first
    expect(ids.slice(0, 2)).toEqual(["al1", "al2"]);
    // Already played d1 must not appear
    expect(ids.includes("d1")).toBe(false);
    // Alternate version of seed song must not appear
    expect(ids.includes("d0")).toBe(false);
    // No duplicate entries (al1 was in both album and director lists)
    expect(new Set(ids).size).toBe(ids.length);
    // Charts only fill remaining gap
    expect(ids.filter((id) => id.startsWith("c"))).toEqual(["c1"]);
  });

  it("handles empty candidate lists safely without throwing", () => {
    const seed = t("seed-only");
    const emptyResult = mixRadio(seed, [], [], [], new Set(), 10, deterministicIdentity);
    expect(emptyResult).toEqual([]);
  });
});
