import { describe, it, expect } from "vitest";
import { hasIndic, romanize } from "@/lib/romanize";

describe("Indic Script Transliteration Engine", () => {
  it("passes English and Latin characters through untouched", () => {
    expect(romanize("Hukum, Thalaivar!")).toBe("Hukum, Thalaivar!");
    expect(romanize("Shape of You - Ed Sheeran")).toBe("Shape of You - Ed Sheeran");
    expect(romanize("12345 !@#$%^&*()")).toBe("12345 !@#$%^&*()");
  });

  it("detects Indic script characters with hasIndic predicate", () => {
    // English only
    expect(hasIndic("Oh baby")).toBe(false);
    expect(hasIndic("Pop rock jazz 2026")).toBe(false);

    // Hindi / Devanagari (दिल)
    expect(hasIndic("\u0926\u093f\u0932")).toBe(true);

    // Telugu (నిన్ను)
    expect(hasIndic("\u0c28\u0c3f\u0c28\u0c4d\u0c28\u0c41")).toBe(true);

    // Tamil (அம்மா)
    expect(hasIndic("\u0b85\u0bae\u0bcd\u0bae\u0bbe")).toBe(true);
  });

  it("correctly transliterates Telugu conjuncts with virama", () => {
    // నిన్ను (ninnu)
    expect(romanize("\u0c28\u0c3f\u0c28\u0c4d\u0c28\u0c41")).toBe("ninnu");

    // ప్రేమ (prema)
    expect(romanize("\u0c2a\u0c4d\u0c30\u0c47\u0c2e")).toBe("prema");
  });

  it("correctly transliterates Tamil words", () => {
    // அம்மா (ammaa)
    expect(romanize("\u0b85\u0bae\u0bcd\u0bae\u0bbe")).toBe("ammaa");
  });

  it("handles Hindi schwa deletion for word-final consonants", () => {
    // कमल -> kamal (drops final inherent 'a')
    expect(romanize("\u0915\u092e\u0932")).toBe("kamal");

    // दिल से -> dil se
    expect(romanize("\u0926\u093f\u0932 \u0938\u0947")).toBe("dil se");
  });

  it("retains inherent vowel in Kannada scripts", () => {
    // ಕನ್ನಡ -> kannada
    expect(romanize("\u0c95\u0ca8\u0ccd\u0ca8\u0ca1")).toBe("kannada");
  });

  it("transliterates Malayalam chillu consonants", () => {
    // ഞാൻ -> nyaan
    expect(romanize("\u0d1e\u0d3e\u0d7a")).toBe("nyaan");
  });
});
