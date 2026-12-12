/// <reference types="vitest/jsdom" />

import { afterEach } from "vitest";

if (typeof jsdom !== "undefined") {
  // Node's native getter can take precedence over jsdom's per-origin storage.
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    get: () => jsdom.window.localStorage,
  });

  const { cleanup } = await import("@testing-library/react/pure");
  await import("@testing-library/jest-dom/vitest");

  afterEach(cleanup);
}
