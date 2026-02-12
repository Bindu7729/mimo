import { describe, it, expect } from "vitest";
import { readTags } from "@/lib/local";

describe("Local Audio File ID3 Tag Parser", () => {
  const createId3File = (body: number[]) =>
    new File(
      [new Uint8Array([0x49, 0x44, 0x33, 3, 0, 0, 0, 0, 0, body.length, ...body])],
      "test.mp3",
      { type: "audio/mp3" },
    );

  const createFrame = (id: string, len: number[], data: number[]) => [
    ...[...id].map((c) => c.charCodeAt(0)),
    ...len,
    0,
    0,
    ...data,
  ];

  it("decodes valid TIT2 title tags correctly", async () => {
    // Normal TIT2 frame containing 'Hi!'
    const file = createId3File(createFrame("TIT2", [0, 0, 0, 4], [0, 72, 105, 33]));
    const tags = await readTags(file);

    expect(tags.title).toBe("Hi!");
  });

  it("recovers gracefully from corrupt frame sizes without hanging or crashing", async () => {
    // v2.3 frame size with the top bit set (negative length)
    const file = createId3File(createFrame("TIT2", [0x80, 0, 0, 4], [0, 65, 66, 67]));
    const tags = await readTags(file);

    expect(tags).toEqual({});
  });

  it("extracts album artwork APIC frames into Blob objects", async () => {
    // APIC frame with mock image bytes
    const file = createId3File(createFrame("APIC", [0, 0, 0, 4], [0, 105, 109, 103]));
    const tags = await readTags(file);

    expect(tags.cover).toBeInstanceOf(Blob);
  });
});
