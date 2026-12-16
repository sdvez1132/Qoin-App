import { getUncachableRevenueCatClient } from "./revenueCatClient";
import {
  listApps,
  listAppPublicApiKeys,
  listEntitlements,
  listOfferings,
  listPackages,
} from "@replit/revenuecat-sdk";

const PROJECT_ID = process.argv[2] ?? "proja8009fa4";

async function inspect() {
  const client = await getUncachableRevenueCatClient();

  console.log(`\n=== Project: ${PROJECT_ID} ===\n`);

  const { data: apps, error: appsError } = await listApps({
    client,
    path: { project_id: PROJECT_ID },
    query: { limit: 20 },
  });

  if (appsError) {
    console.log("Error fetching apps:", JSON.stringify(appsError));
    process.exit(1);
  }

  console.log(`Apps (${apps.items.length}):`);
  for (const app of apps.items) {
    console.log(`  ${app.type.padEnd(12)} | ${app.id} | ${app.name}`);
    const { data: keys } = await listAppPublicApiKeys({
      client,
      path: { project_id: PROJECT_ID, app_id: app.id },
    });
    const key = keys?.items?.[0]?.key ?? "— no key —";
    console.log(`               PUBLIC API KEY: ${key}`);
  }

  const { data: ents } = await listEntitlements({
    client,
    path: { project_id: PROJECT_ID },
    query: { limit: 20 },
  });
  console.log(
    `\nEntitlements: ${ents?.items?.map((e) => e.lookup_key).join(", ") || "none"}`,
  );

  const { data: offs } = await listOfferings({
    client,
    path: { project_id: PROJECT_ID },
    query: { limit: 20 },
  });
  const current = offs?.items?.find((o) => o.is_current);
  console.log(
    `Current offering: ${current?.lookup_key ?? "none"} (${current?.id ?? ""})`,
  );

  if (current) {
    const { data: pkgs } = await listPackages({
      client,
      path: { project_id: PROJECT_ID, offering_id: current.id },
      query: { limit: 20 },
    });
    console.log(
      `Packages: ${pkgs?.items?.map((p) => p.lookup_key).join(", ") || "none"}`,
    );
  }
}

inspect().catch(console.error);
