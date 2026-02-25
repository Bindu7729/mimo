import { describe, it, expect, beforeEach } from "vitest";
import { usePlayer, type Track } from "@/lib/store";

describe("Audio Player Store & Queue Management", () => {
  const t = (id: string): Track => ({
    id,
    title: `Song ${id}`,
    artist: "Artist Alpha",
    artistId: "artist-1",
    album: "Album Beta",
    albumId: "album-1",
    art: "",
    src: "stream-url",
    duration: 180,
    explicit: false,
  });

  const getQueueIds = () => usePlayer.getState().queue.map((x) => x.id).join("");

  beforeEach(() => {
    // Reset player state
    usePlayer.setState({
      queue: [],
      index: 0,
      playing: false,
      shuffle: false,
      repeat: "off",
      manual: 0,
      turn: 0,
      sleepAt: null,
      sleepAfterTrack: false,
    });
  });

  describe("Queue Insertion Order", () => {
    it("inserts Play Next tracks immediately after active track, and Add To Queue after user queue", () => {
      const p = usePlayer.getState;

      // Start with [a, b, c], currently on index 1 (b)
      p().playList([t("a"), t("b"), t("c")], 1);
      expect(p().queue[p().index].id).toBe("b");

      // Play Next: inserts right after b -> [a, b, x, c]
      p().playNext(t("x"));
      expect(getQueueIds()).toBe("abxc");

      // Add to Queue: inserts after user queued items but before remaining playlist (c)
      p().addToQueue(t("y"));
      expect(getQueueIds()).toBe("abxyc");
      p().addToQueue(t("z"));
      expect(getQueueIds()).toBe("abxyzc");

      // Play Next again: inserts immediately after b -> [a, b, w, x, y, z, c]
      p().playNext(t("w"));
      expect(getQueueIds()).toBe("abwxyzc");
      expect(p().manual).toBe(4);
    });

    it("maintains current playing track uninterrupted when reordering or removing other items", () => {
      const p = usePlayer.getState;
      p().playList([t("a"), t("b"), t("c")], 1); // Playing b
      const turn = p().turn;

      // Move track c (index 2) to front (index 0) -> [c, a, b]
      p().move(2, 0);
      expect(p().queue[p().index].id).toBe("b");
      expect(p().turn).toBe(turn); // Never interrupted
    });
  });

  describe("Playback Controls & Navigation", () => {
    it("stops playback when queue completes with repeat off", () => {
      const p = usePlayer.getState;
      p().playList([t("a"), t("b")], 1);
      expect(p().repeat).toBe("off");

      p().next(true); // Song b ended
      expect(p().playing).toBe(false);
    });

    it("cycles queue back to beginning when repeat mode is set to all", () => {
      const p = usePlayer.getState;
      p().playList([t("a"), t("b")], 1);
      p().cycleRepeat(); // off -> all

      p().next(true);
      expect(p().index).toBe(0);
      expect(p().queue[p().index].id).toBe("a");
    });

    it("shuffles upcoming queue while strictly preserving currently playing track", () => {
      const p = usePlayer.getState;
      p().playList([t("a"), t("b"), t("c"), t("d")], 0); // Playing a
      p().toggleShuffle();

      expect(p().shuffle).toBe(true);
      expect(p().queue[0].id).toBe("a"); // Active song remains at index 0
    });

    it("clears upcoming queue leaving active track", () => {
      const p = usePlayer.getState;
      p().playList([t("a"), t("b"), t("c")], 0);
      p().clearUpcoming();

      expect(p().queue).toHaveLength(1);
      expect(p().queue[0].id).toBe("a");
    });
  });

  describe("Sleep Timer Mechanics", () => {
    it("halts playback at the end of current track when set to 'track'", () => {
      const p = usePlayer.getState;
      p().playList([t("a"), t("b")], 0);
      p().setSleep("track");

      expect(p().sleepAfterTrack).toBe(true);

      p().next(true); // Track ends
      expect(p().playing).toBe(false);
      expect(p().index).toBe(0); // Did not advance
      expect(p().sleepAfterTrack).toBe(false); // Reset
    });

    it("schedules duration-based sleep timer timestamp", () => {
      const p = usePlayer.getState;
      p().setSleep(30);

      expect(p().sleepAt).toBeGreaterThan(Date.now() + 29 * 60_000);

      p().setSleep(null);
      expect(p().sleepAt).toBeNull();
    });
  });
});
