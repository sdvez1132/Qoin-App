import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  buildInviteToken,
  buildInviteUrlForPlatform,
  parseInviteParam,
  parseInviteToken,
} from "./invite-core.ts";

const payload = {
  name: "Élodie 東京 👨‍👩‍👧",
  color: "#b64aef+紫",
};

describe("family invite tokens", () => {
  it("round-trips Unicode names and colors", () => {
    assert.deepEqual(parseInviteToken(buildInviteToken(payload)), payload);
  });

  it("preserves the token in web invite URLs", () => {
    const inviteUrl = buildInviteUrlForPlatform(
      payload,
      "web",
      "https://qoin.example",
    );
    const url = new URL(inviteUrl);
    const token = url.searchParams.get("invite");

    assert.equal(url.pathname, "/join");
    assert.ok(token);
    assert.ok(token.includes("+"));
    assert.match(url.search, /%2B/);
    assert.deepEqual(parseInviteToken(token), payload);
  });

  it("continues to parse older web links that converted plus signs to spaces", () => {
    const token = buildInviteToken(payload);
    assert.ok(token.includes("+"));
    const legacyUrl = new URL(`https://qoin.example/join?invite=${token}`);

    assert.deepEqual(
      parseInviteParam(legacyUrl.searchParams.get("invite")),
      payload,
    );
  });

  it("passes the token as a native link query parameter", () => {
    let captured;
    const inviteUrl = buildInviteUrlForPlatform(
      payload,
      "native",
      undefined,
      (path, options) => {
        captured = { path, options };
        const url = new URL("qoinwealth://");
        url.pathname = path;
        url.searchParams.set("invite", options.queryParams.invite);
        return url.toString();
      },
    );

    assert.equal(captured?.path, "/join");
    assert.ok(captured?.options.queryParams.invite);
    assert.deepEqual(
      parseInviteToken(new URL(inviteUrl).searchParams.get("invite")),
      payload,
    );
  });

  it("rejects malformed tokens and non-string join parameters safely", () => {
    for (const token of ["", "not-a-token", "%%%invalid%%%", "e30="]) {
      assert.equal(parseInviteToken(token), null);
      assert.equal(parseInviteParam(token), null);
    }
    assert.equal(parseInviteParam(undefined), null);
    assert.equal(parseInviteParam(["valid-token"]), null);
  });
});
