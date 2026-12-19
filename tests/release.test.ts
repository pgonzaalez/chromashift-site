import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { classifyHttpFailure, parseRelease, selectInstallers } from "../src/lib/release.ts";

const exe = {
  name: "ChromaShift_0.1.0_x64-setup.exe",
  size: 2517542,
  browser_download_url: "https://github.com/pgonzaalez/chromashift/releases/download/v0.1.0/ChromaShift_0.1.0_x64-setup.exe",
  digest: "sha256:31035544ce5f7490cd6706a006f9002cb729218704cbdec5fd7cffe78f1c3da5",
};

const msi = {
  name: "ChromaShift_0.1.0_x64_en-US.msi",
  size: 3477504,
  browser_download_url: "https://github.com/pgonzaalez/chromashift/releases/download/v0.1.0/ChromaShift_0.1.0_x64_en-US.msi",
};

describe("release assets", () => {
  it("prefers the NSIS setup exe and keeps the msi", () => {
    const selected = selectInstallers([
      { name: "latest.json", size: 100, browser_download_url: "https://github.com/pgonzaalez/chromashift/releases/download/v0.1.0/latest.json" },
      { name: "ChromaShift_0.1.0_x64-setup.exe.sig", size: 10, browser_download_url: "https://github.com/pgonzaalez/chromashift/releases/download/v0.1.0/setup.exe.sig" },
      {
        name: "ChromaShift.exe",
        size: 10,
        browser_download_url: "javascript:alert(1)",
      },
      {
        name: "Other_setup.exe",
        size: 10,
        browser_download_url: "https://github.com/evil/chromashift/releases/download/v0.1.0/Other_setup.exe",
      },
      msi,
      exe,
    ]);
    assert.equal(selected.exe?.name, exe.name);
    assert.equal(selected.exe?.digest, "31035544ce5f7490cd6706a006f9002cb729218704cbdec5fd7cffe78f1c3da5");
    assert.equal(selected.msi?.name, msi.name);
  });

  it("parses a latest-release payload", () => {
    const release = parseRelease({
      tag_name: "v0.2.0",
      published_at: "2026-12-19T00:57:05Z",
      assets: [msi, exe],
    });
    assert.equal(release?.version, "v0.2.0");
    assert.equal(release?.exe.name, exe.name);
    assert.equal(release?.msi?.size, msi.size);
  });

  it("rejects a release without a safe exe", () => {
    assert.equal(parseRelease({ tag_name: "v0.1.0", assets: [msi] }), null);
    assert.equal(parseRelease({ tag_name: "not-a-version", assets: [exe] }), null);
  });

  it("classifies rate limits separately from other failures", () => {
    assert.equal(classifyHttpFailure(403, "0", ""), "rate-limit");
    assert.equal(classifyHttpFailure(429, "20", ""), "rate-limit");
    assert.equal(classifyHttpFailure(403, "10", "API rate limit exceeded"), "rate-limit");
    assert.equal(classifyHttpFailure(404, "59", "Not Found"), "unreachable");
  });
});
