const assert = require("node:assert/strict");
const test = require("node:test");
const { findDeprecatedShadowWarnings } = require("./check-release-shadow-warnings.cjs");

test("release checks allow ordinary shadow props without warning text", () => {
  const warnings = findDeprecatedShadowWarnings([
    {
      name: "ios bundle",
      contents: 'shadowColor:"#000",shadowRadius:4; boxShadow:"0 2px 4px #000"',
    },
  ]);

  assert.deepEqual(warnings, []);
});

test("release checks detect deprecated shadow warnings in bundles and build output", () => {
  const warnings = findDeprecatedShadowWarnings([
    {
      name: "ios bundle",
      contents: 'console.warn("shadowColor is deprecated; use boxShadow instead")',
    },
    {
      name: "Metro output",
      contents: "Warning: shadow props are deprecated. Use boxShadow.",
    },
  ]);

  assert.equal(warnings.length, 2);
  assert.match(warnings[0], /^ios bundle:/);
  assert.match(warnings[1], /^Metro output:/);
});
