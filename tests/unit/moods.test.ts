import { describe, it, expect } from "vitest";
import { mixMood } from "@/lib/moods";

describe("Moods & Focus Mix Engine", () => {
  const t = (id: string, title = id) => ({
    id,
    title,
    artist: "Artist Ambient",
    artistId: "artist-amb",
    album: "Calm",
    albumId: "album-calm",
    art: "",
    src: "",
    duration: 180,
    explicit: false,
  });

  it("round-robins across mood searches while dropping title clones", () => {
    const searchAlpha = [t("a1", "Rain"), t("a2", "Rain (1 Hour)"), t("a3", "Storm")];
    const searchBeta = [t("b1", "Piano Meditation"), t("b2", "Night Whispers")];

    const result = mixMood([searchAlpha, searchBeta]);
    const ids = result.map((x) => x.id);

    // "Rain (1 Hour)" is dropped because "Rain" is already included
    expect(ids).toEqual(["a1", "b1", "b2", "a3"]);
  });

  it("strictly enforces maximum item limit cap", () => {
    const listA = [t("a1", "Track 1"), t("a2", "Track 2"), t("a3", "Track 3")];
    const listB = [t("b1", "Track 4"), t("b2", "Track 5")];

    const capped = mixMood([listA, listB], 2);
    expect(capped).toHaveLength(2);
  });

  it("handles empty candidate arrays without errors", () => {
    expect(mixMood([[], []])).toEqual([]);
    expect(mixMood([])).toEqual([]);
  });
});
