const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const scriptPath = path.join(__dirname, "check-runtime-shadow-warnings.cjs");

function runCheck(logContents) {
  const directory = fs.mkdtempSync(
    path.join(os.tmpdir(), "qoin-runtime-shadow-check-"),
  );
  const logPath = path.join(directory, "logcat.txt");
  fs.writeFileSync(logPath, logContents);

  try {
    return spawnSync(process.execPath, [scriptPath, logPath], {
      encoding: "utf8",
    });
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
}

test("runtime log check passes when no deprecated shadow warning was emitted", () => {
  const result = runCheck(
    "12-09 12:00:00.000 I ReactNativeJS: App started with boxShadow styles",
  );

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /No deprecated React Native shadow warnings/);
});

test("runtime log check fails on a deprecated React Native shadow warning", () => {
  const result = runCheck(
    "12-09 12:00:00.000 W ReactNativeJS: Warning: shadowColor is deprecated; use boxShadow instead",
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Android release runtime log/);
  assert.match(result.stderr, /shadowColor is deprecated/);
});

test("runtime log check fails when log capture is empty", () => {
  const result = runCheck("");

  assert.equal(result.status, 2);
  assert.match(result.stderr, /Runtime log file is empty/);
});
