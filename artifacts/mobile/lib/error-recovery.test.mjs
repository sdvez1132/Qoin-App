import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createRestartHandler } from "./error-recovery.ts";

describe("app error recovery", () => {
  it("resets the error boundary when restarting fails", async () => {
    const restartError = new Error("restart unavailable");
    let resetCount = 0;
    let reportedError;
    const handleRestart = createRestartHandler(
      async () => {
        throw restartError;
      },
      () => {
        resetCount += 1;
      },
      (_message, error) => {
        reportedError = error;
      },
    );

    await handleRestart();

    assert.equal(resetCount, 1);
    assert.equal(reportedError, restartError);
  });

  it("allows another retry after a restart failure", async () => {
    let restartCount = 0;
    let resetCount = 0;
    const handleRestart = createRestartHandler(
      async () => {
        restartCount += 1;
        throw new Error("restart unavailable");
      },
      () => {
        resetCount += 1;
      },
      () => {},
    );

    await handleRestart();
    await handleRestart();

    assert.equal(restartCount, 2);
    assert.equal(resetCount, 2);
  });

  it("does not reset the error boundary when restarting succeeds", async () => {
    let resetCount = 0;
    const handleRestart = createRestartHandler(
      async () => {},
      () => {
        resetCount += 1;
      },
      () => {},
    );

    await handleRestart();

    assert.equal(resetCount, 0);
  });
});
