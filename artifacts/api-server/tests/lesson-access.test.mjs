// Run with node --test tests/lesson-access.test.mjs from artifacts/api-server.
// Exercise the actual HTTP routes, token signing, validation and limits offline.
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { once } from "node:events";

const lesson = {
  title: "Saving",
  summary: "How to save money",
  category: "Basics",
  durationMin: 2,
  suggestedRewardCents: 100,
  body: ["Saving helps you plan ahead.", "Start with a small amount."],
  quiz: Array(3).fill({
    question: "What is saving?",
    options: ["Keep money", "Spend", "Borrow"],
    correctIndex: 0,
  }),
};
const mocks = {
  "@replit/revenuecat-sdk": `
    export const listEntitlements = async () => ({data:{items:[{id:'f',lookup_key:'family'}]}});
    export const listCustomerActiveEntitlements = async () => ({data:{items:[{entitlement_id:'f'}]}});
    export const listSubscriptions = async ({path:{customer_id:id}}) => ({data:{items:[{
      store:id==='ios'?'app_store':'play_store', environment:id==='test'?'sandbox':'production',
      store_subscription_identifier:'order-'+id, gives_access:id!=='expired',
      entitlements:{items:[{lookup_key:id==='unlimited'?'unlimited':id==='other'?'other':'family'}]}
    }]}});`,
  "../lib/revenuecat.js":
    "export async function getUncachableRevenueCatClient(){return {}}",
  "@workspace/integrations-openai-ai-server": `export const openai={chat:{completions:{create:async()=>({choices:[{message:{content:${JSON.stringify(JSON.stringify(lesson))}}}]})}}}`,
};
async function loadApp() {
  const result = await build({
    absWorkingDir: fileURLToPath(new URL("..", import.meta.url)),
    entryPoints: ["src/app.ts"],
    bundle: true,
    platform: "node",
    format: "cjs",
    write: false,
    packages: "external",
    define: Object.fromEntries(
      Object.entries({
        SESSION_SECRET: "fixture-only",
        LESSONS_API_KEY: "legacy-fixture",
        REVENUECAT_PROJECT_ID: "fixture",
        NODE_ENV: "production",
        LOG_LEVEL: "silent",
      }).map(([k, v]) => ["process.env." + k, JSON.stringify(v)]),
    ),
    plugins: [
      {
        name: "offline",
        setup(b) {
          b.onResolve({ filter: /.*/ }, ({ path }) => {
            if (Object.hasOwn(mocks, path)) return { path, namespace: "mock" };
            if (path === "@workspace/api-zod")
              return {
                path: fileURLToPath(
                  new URL("../../../lib/api-zod/src/index.ts", import.meta.url),
                ),
              };
          });
          b.onLoad({ filter: /.*/, namespace: "mock" }, ({ path }) => ({
            contents: mocks[path],
          }));
        },
      },
    ],
  });
  const mod = { exports: {} };
  new Function("module", "require", result.outputFiles[0].text)(
    mod,
    createRequire(import.meta.url),
  );
  return mod.exports.default;
}

test("iOS and Android lesson access", async (t) => {
  const server = (await loadApp()).listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const post = async (path, data, legacy = false) =>
    fetch(`http://127.0.0.1:${server.address().port}/api/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(legacy ? { Authorization: "Bearer legacy-fixture" } : {}),
      },
      body: JSON.stringify(data),
    });
  const session = (rcAppUserId, playOrderIds, legacy) =>
    post("auth/rc-session", { rcAppUserId, playOrderIds }, legacy);
  const generate = (sessionToken, legacy) =>
    post(
      "lessons/generate",
      { sessionToken, childName: "Sample", childAge: 12, level: 1 },
      legacy,
    );
  await t.test(
    "legacy iOS requests still require both key and signed session",
    async () => {
      assert.equal((await session("ios")).status, 401);
      const res = await session("ios", undefined, true);
      assert.equal(res.status, 200);
      const { sessionToken, tier } = await res.json();
      assert.equal(tier, "family");
      assert.equal((await generate(sessionToken)).status, 401);
      assert.deepEqual(
        await (await generate(sessionToken, true)).json(),
        lesson,
      );
    },
  );
  for (const id of ["family", "unlimited"])
    await t.test(
      `verified ${id} Play subscription needs no legacy key`,
      async () => {
        const res = await session(id, ["order-" + id]);
        assert.equal(res.status, 200);
        const { sessionToken, tier } = await res.json();
        assert.equal(tier, id);
        assert.deepEqual(await (await generate(sessionToken)).json(), lesson);
      },
    );
  await t.test(
    "unverified and inactive purchases cannot generate lessons",
    async () => {
      for (const id of ["ios", "test", "expired", "other"])
        assert.equal((await session(id, ["order-" + id])).status, 403);
      assert.equal((await session("family", ["order-unlimited"])).status, 403);
      assert.equal((await session("family", [])).status, 400);
      assert.equal((await generate("invalid")).status, 403);
    },
  );
});

for (const platform of ["android", "ios"]) {
  test(`${platform} resolves the correct auth module and forms the expected request`, async () => {
    const result = await build({
      stdin: {
        resolveDir: fileURLToPath(
          new URL("../../mobile/lib/", import.meta.url),
        ),
        contents: `
        import {configureLessonAuth} from './lessonAuth';
        import {useRcSession} from './rcSession';
        configureLessonAuth(); export const session=useRcSession().sessionToken;`,
      },
      resolveExtensions: [`.${platform}.ts`, ".ts"],
      bundle: true,
      write: false,
      platform: "node",
      format: "cjs",
      define: { "process.env.EXPO_PUBLIC_LESSONS_API_KEY": '"legacy-fixture"' },
      plugins: [
        {
          name: "offline-client",
          setup(b) {
            b.onResolve(
              { filter: /^(@|react-native|\.\/revenuecat)/ },
              ({ path }) => ({ path, external: true }),
            );
          },
        },
      ],
    });
    const js = result.outputFiles[0].text;
    assert.equal(js.includes("legacy-fixture"), platform === "ios");
    let key;
    const info = {
      originalAppUserId: "customer",
      subscriptionsByProductIdentifier: {
        valid: {
          store: "PLAY_STORE",
          storeTransactionId: "current",
          isActive: true,
          isSandbox: false,
        },
        expired: {
          store: "PLAY_STORE",
          storeTransactionId: "expired",
          isActive: false,
        },
        test: {
          store: "PLAY_STORE",
          storeTransactionId: "sandbox",
          isActive: true,
          isSandbox: true,
        },
      },
    };
    const dependencies = {
      "react-native": { Platform: { OS: platform } },
      "react-native-purchases": { getCustomerInfo: async () => info },
      "@tanstack/react-query": {
        useQuery: ({ queryFn }) => ({ data: queryFn() }),
      },
      "./revenuecat": {
        useRevenueCatAppUserId: () => info.originalAppUserId,
        useSubscription: () => ({ tier: "family", isSubscribed: true }),
      },
      "@workspace/api-client-react": {
        setAuthTokenGetter: (fn) => {
          key = fn?.();
        },
        createRcSession: (body) => body,
      },
    };
    const mod = { exports: {} };
    new Function("module", "require", js)(mod, (name) => dependencies[name]);
    assert.equal(key, platform === "ios" ? "legacy-fixture" : undefined);
    assert.deepEqual(
      await mod.exports.session,
      platform === "ios"
        ? { rcAppUserId: "customer" }
        : { rcAppUserId: "customer", playOrderIds: ["current"] },
    );
  });
}
