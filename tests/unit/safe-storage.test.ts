import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { appBooted, guardedStorage } from "@/lib/safeStorage";

describe("Guarded Storage & Boot Protection", () => {
  let localStorageMock: Record<string, string>;

  beforeEach(() => {
    localStorageMock = {};
    const mockStorage = {
      getItem: (key: string) => localStorageMock[key] ?? null,
      setItem: (key: string, val: string) => {
        localStorageMock[key] = val;
      },
      removeItem: (key: string) => {
        delete localStorageMock[key];
      },
    };

    vi.stubGlobal("localStorage", mockStorage);
    vi.stubGlobal("window", {
      localStorage: mockStorage,
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("blocks writing to localStorage until store is marked ready", () => {
    let isReady = false;
    const storage = guardedStorage(() => isReady)!;

    // Store is NOT ready -> setItem should be blocked to prevent overwriting user data
    storage.setItem("mimo-settings", JSON.stringify({ theme: "default" }));
    expect(storage.getItem("mimo-settings")).toBeNull();

    // Store becomes ready
    isReady = true;
    storage.setItem("mimo-settings", JSON.stringify({ theme: "custom-dark" }));
    expect(storage.getItem("mimo-settings")).toBe(JSON.stringify({ theme: "custom-dark" }));
  });

  it("removes items and reads stored items normally", () => {
    const storage = guardedStorage(() => true)!;
    storage.setItem("test-key", "value-123");
    expect(storage.getItem("test-key")).toBe("value-123");

    storage.removeItem("test-key");
    expect(storage.getItem("test-key")).toBeNull();
  });

  it("evaluates window __mimoBooted flag correctly in appBooted", () => {
    expect(appBooted()).toBe(false);

    (window as any).__mimoBooted = true;
    expect(appBooted()).toBe(true);
  });
});
