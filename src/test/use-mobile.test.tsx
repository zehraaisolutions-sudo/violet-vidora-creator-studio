import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useIsMobile } from "@/hooks/use-mobile";

describe("useIsMobile", () => {
  afterEach(() => vi.restoreAllMocks());

  it("updates when the media query changes and removes its listener", () => {
    let change: (() => void) | undefined;
    const removeEventListener = vi.fn();
    vi.spyOn(window, "matchMedia").mockImplementation(() => ({
      matches: false,
      media: "(max-width: 767px)",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn((_event, listener) => {
        if (typeof listener === "function") change = () => listener(new Event("change"));
      }),
      removeEventListener,
      dispatchEvent: vi.fn(() => true),
    }));
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(1024);
    const { result, unmount } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(760);
    act(() => change?.());
    expect(result.current).toBe(true);
    unmount();
    expect(removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });
});