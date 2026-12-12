/// <reference types="vitest/jsdom" />

import { afterEach } from "vitest";

if (typeof jsdom !== "undefined") {
  const { cleanup } = await import("@testing-library/react/pure");
  await import("@testing-library/jest-dom/vitest");

  afterEach(cleanup);
}
