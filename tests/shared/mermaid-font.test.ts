import { GlobalRegistrator } from "@happy-dom/global-registrator";

GlobalRegistrator.register();

import { afterAll, afterEach, describe, expect, it } from "bun:test";
import { resolveCssVariable } from "../../shared/scripts/mermaid";

afterEach(() => {
  document.documentElement.removeAttribute("style");
});

afterAll(async () => {
  await GlobalRegistrator.unregister();
});

describe("resolveCssVariable", () => {
  it("resolves a lone custom property against the root element", () => {
    document.documentElement.style.setProperty("--font-mono", '"JetBrains Mono", monospace');
    expect(resolveCssVariable("var(--font-mono)")).toBe('"JetBrains Mono", monospace');
  });

  it("keeps the original value when the property is not defined", () => {
    expect(resolveCssVariable("var(--font-missing)")).toBe("var(--font-missing)");
  });

  it("returns any other value untouched", () => {
    expect(resolveCssVariable('"Inter Variable", sans-serif')).toBe('"Inter Variable", sans-serif');
    expect(resolveCssVariable("var(--a, serif)")).toBe("var(--a, serif)");
  });
});
