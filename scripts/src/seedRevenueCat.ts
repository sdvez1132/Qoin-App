import { getUncachableRevenueCatClient } from "./revenueCatClient";

import {
  listProjects,
  createProject,
  listApps,
  createApp,
  listAppPublicApiKeys,
  listProducts,
  createProduct,
  listEntitlements,
  createEntitlement,
  attachProductsToEntitlement,
  listOfferings,
  createOffering,
  updateOffering,
  listPackages,
  createPackages,
  attachProductsToPackage,
  type App,
  type Product,
  type Project,
  type Entitlement,
  type Offering,
  type Package,
  type CreateProductData,
} from "@replit/revenuecat-sdk";

const PROJECT_NAME = "Qoin Wealth";

const APP_STORE_APP_NAME = "Qoin Wealth iOS";
const APP_STORE_BUNDLE_ID = "com.qoinwealth.app.ios";
const PLAY_STORE_APP_NAME = "Qoin Wealth Android";
const PLAY_STORE_PACKAGE_NAME = "com.qoinwealth.app.android";

const OFFERING_IDENTIFIER = "default";
const OFFERING_DISPLAY_NAME = "Default Offering";

const PRODUCT_DURATION = "P1M";

const TIERS = [
  {
    key: "family",
    productIdentifier: "qoin_wealth_family_monthly",
    playStoreProductIdentifier: "qoin_wealth_family_monthly:monthly",
    productDisplayName: "Qoin Wealth Family Monthly",
    productUserFacingTitle: "Qoin Wealth Family",
    entitlementIdentifier: "family",
    entitlementDisplayName: "Qoin Wealth Family",
    packageIdentifier: "$rc_monthly_family",
    packageDisplayName: "Family Monthly",
    prices: [
      { amount_micros: 4990000, currency: "USD" },
      { amount_micros: 4590000, currency: "EUR" },
      { amount_micros: 3990000, currency: "GBP" },
    ],
  },
  {
    key: "unlimited",
    productIdentifier: "qoin_wealth_unlimited_monthly",
    playStoreProductIdentifier: "qoin_wealth_unlimited_monthly:monthly",
    productDisplayName: "Qoin Wealth Unlimited Monthly",
    productUserFacingTitle: "Qoin Wealth Unlimited",
    entitlementIdentifier: "unlimited",
    entitlementDisplayName: "Qoin Wealth Unlimited",
    packageIdentifier: "$rc_monthly_unlimited",
    packageDisplayName: "Unlimited Monthly",
    prices: [
      { amount_micros: 9990000, currency: "USD" },
      { amount_micros: 8990000, currency: "EUR" },
      { amount_micros: 7990000, currency: "GBP" },
    ],
  },
] as const;

type TestStorePricesResponse = {
  object: string;
  prices: { amount_micros: number; currency: string }[];
};

async function seedRevenueCat() {
  const client = await getUncachableRevenueCatClient();

  // ── Project ────────────────────────────────────────────────────────────────
  let project: Project;

  // Allow targeting a specific project by ID via env var or CLI arg
  const targetProjectId = process.env.TARGET_PROJECT_ID ?? process.argv[2];

  if (targetProjectId) {
    // Use the specified project ID directly — look it up from the list
    const { data: existingProjects, error: listProjectsError } =
      await listProjects({ client, query: { limit: 20 } });
    if (listProjectsError) throw new Error("Failed to list projects");
    const found = existingProjects.items?.find((p) => p.id === targetProjectId);
    if (!found) throw new Error(`Project "${targetProjectId}" not found — check the ID`);
    console.log(`Using project "${found.name}":`, found.id);
    project = found;
  } else {
    // Fall back to name-based lookup / creation
    const { data: existingProjects, error: listProjectsError } =
      await listProjects({ client, query: { limit: 20 } });
    if (listProjectsError) throw new Error("Failed to list projects");

    const existingProject = existingProjects.items?.find(
      (p) => p.name === PROJECT_NAME,
    );
    if (existingProject) {
      console.log("Project already exists:", existingProject.id);
      project = existingProject;
    } else {
      const { data: newProject, error } = await createProject({
        client,
        body: { name: PROJECT_NAME },
      });
      if (error) throw new Error("Failed to create project");
      console.log("Created project:", newProject.id);
      project = newProject;
    }
  }

  // ── Apps ───────────────────────────────────────────────────────────────────
  const { data: apps, error: listAppsError } = await listApps({
    client,
    path: { project_id: project.id },
    query: { limit: 20 },
  });
  if (listAppsError || !apps || apps.items.length === 0) {
    throw new Error("No apps found");
  }

  let testApp: App | undefined = apps.items.find((a) => a.type === "test_store");
  let appStoreApp: App | undefined = apps.items.find((a) => a.type === "app_store");
  let playStoreApp: App | undefined = apps.items.find((a) => a.type === "play_store");

  if (!testApp) throw new Error("No test store app found");
  console.log("Test store app found:", testApp.id);

  if (!appStoreApp) {
    const { data: newApp, error } = await createApp({
      client,
      path: { project_id: project.id },
      body: {
        name: APP_STORE_APP_NAME,
        type: "app_store",
        app_store: { bundle_id: APP_STORE_BUNDLE_ID },
      },
    });
    if (error) throw new Error("Failed to create App Store app");
    appStoreApp = newApp;
    console.log("Created App Store app:", appStoreApp.id);
  } else {
    console.log("App Store app found:", appStoreApp.id);
  }

  if (!playStoreApp) {
    const { data: newApp, error } = await createApp({
      client,
      path: { project_id: project.id },
      body: {
        name: PLAY_STORE_APP_NAME,
        type: "play_store",
        play_store: { package_name: PLAY_STORE_PACKAGE_NAME },
      },
    });
    if (error) throw new Error("Failed to create Play Store app");
    playStoreApp = newApp;
    console.log("Created Play Store app:", playStoreApp.id);
  } else {
    console.log("Play Store app found:", playStoreApp.id);
  }

  // ── Products ───────────────────────────────────────────────────────────────
  const { data: existingProducts, error: listProductsError } = await listProducts({
    client,
    path: { project_id: project.id },
    query: { limit: 100 },
  });
  if (listProductsError) throw new Error("Failed to list products");

  const ensureProduct = async (
    targetApp: App,
    label: string,
    storeIdentifier: string,
    displayName: string,
    userFacingTitle: string,
    isTestStore: boolean,
  ): Promise<Product> => {
    const existing = existingProducts.items?.find(
      (p) => p.store_identifier === storeIdentifier && p.app_id === targetApp.id,
    );
    if (existing) {
      console.log(`${label} product already exists:`, existing.id);
      return existing;
    }
    const body: CreateProductData["body"] = {
      store_identifier: storeIdentifier,
      app_id: targetApp.id,
      type: "subscription",
      display_name: displayName,
    };
    if (isTestStore) {
      body.subscription = { duration: PRODUCT_DURATION };
      body.title = userFacingTitle;
    }
    const { data: created, error } = await createProduct({
      client,
      path: { project_id: project.id },
      body,
    });
    if (error) throw new Error(`Failed to create ${label} product`);
    console.log(`Created ${label} product:`, created.id);
    return created;
  };

  const addTestStorePrices = async (
    productId: string,
    prices: readonly { amount_micros: number; currency: string }[],
  ) => {
    const { error } = await client.post<TestStorePricesResponse>({
      url: "/projects/{project_id}/products/{product_id}/test_store_prices",
      path: { project_id: project.id, product_id: productId },
      body: { prices },
    });
    if (error) {
      if (
        typeof error === "object" &&
        "type" in error &&
        (error as any)["type"] === "resource_already_exists"
      ) {
        console.log("Test store prices already exist for", productId);
      } else {
        throw new Error(`Failed to add test store prices for ${productId}`);
      }
    } else {
      console.log("Added test store prices for", productId);
    }
  };

  // ── Entitlements ───────────────────────────────────────────────────────────
  const { data: existingEntitlements, error: listEntitlementsError } =
    await listEntitlements({
      client,
      path: { project_id: project.id },
      query: { limit: 20 },
    });
  if (listEntitlementsError) throw new Error("Failed to list entitlements");

  const ensureEntitlement = async (
    lookupKey: string,
    displayName: string,
  ): Promise<Entitlement> => {
    const existing = existingEntitlements.items?.find(
      (e) => e.lookup_key === lookupKey,
    );
    if (existing) {
      console.log(`Entitlement "${lookupKey}" already exists:`, existing.id);
      return existing;
    }
    const { data: created, error } = await createEntitlement({
      client,
      path: { project_id: project.id },
      body: { lookup_key: lookupKey, display_name: displayName },
    });
    if (error) throw new Error(`Failed to create entitlement "${lookupKey}"`);
    console.log(`Created entitlement "${lookupKey}":`, created.id);
    return created;
  };

  const attachToEntitlement = async (
    entitlement: Entitlement,
    productIds: string[],
  ) => {
    const { error } = await attachProductsToEntitlement({
      client,
      path: { project_id: project.id, entitlement_id: entitlement.id },
      body: { product_ids: productIds },
    });
    if (error) {
      if ((error as any).type === "unprocessable_entity_error") {
        console.log("Products already attached to entitlement:", entitlement.lookup_key);
      } else {
        throw new Error(`Failed to attach products to entitlement "${entitlement.lookup_key}"`);
      }
    } else {
      console.log("Attached products to entitlement:", entitlement.lookup_key);
    }
  };

  // ── Offering ───────────────────────────────────────────────────────────────
  const { data: existingOfferings, error: listOfferingsError } = await listOfferings({
    client,
    path: { project_id: project.id },
    query: { limit: 20 },
  });
  if (listOfferingsError) throw new Error("Failed to list offerings");

  let offering: Offering | undefined = existingOfferings.items?.find(
    (o) => o.lookup_key === OFFERING_IDENTIFIER,
  );
  if (offering) {
    console.log("Offering already exists:", offering.id);
  } else {
    const { data: newOffering, error } = await createOffering({
      client,
      path: { project_id: project.id },
      body: { lookup_key: OFFERING_IDENTIFIER, display_name: OFFERING_DISPLAY_NAME },
    });
    if (error) throw new Error("Failed to create offering");
    console.log("Created offering:", newOffering.id);
    offering = newOffering;
  }

  if (!offering.is_current) {
    const { error } = await updateOffering({
      client,
      path: { project_id: project.id, offering_id: offering.id },
      body: { is_current: true },
    });
    if (error) throw new Error("Failed to set offering as current");
    console.log("Set offering as current");
  }

  const { data: existingPackages, error: listPackagesError } = await listPackages({
    client,
    path: { project_id: project.id, offering_id: offering.id },
    query: { limit: 20 },
  });
  if (listPackagesError) throw new Error("Failed to list packages");

  const ensurePackage = async (
    packageIdentifier: string,
    packageDisplayName: string,
  ): Promise<Package> => {
    const existing = existingPackages.items?.find(
      (p) => p.lookup_key === packageIdentifier,
    );
    if (existing) {
      console.log(`Package "${packageIdentifier}" already exists:`, existing.id);
      return existing;
    }
    const { data: created, error } = await createPackages({
      client,
      path: { project_id: project.id, offering_id: offering!.id },
      body: { lookup_key: packageIdentifier, display_name: packageDisplayName },
    });
    if (error) throw new Error(`Failed to create package "${packageIdentifier}"`);
    console.log(`Created package "${packageIdentifier}":`, created.id);
    return created;
  };

  const attachToPackage = async (
    pkg: Package,
    testProductId: string,
    appStoreProductId: string,
    playStoreProductId: string,
  ) => {
    const { error } = await attachProductsToPackage({
      client,
      path: { project_id: project.id, package_id: pkg.id },
      body: {
        products: [
          { product_id: testProductId, eligibility_criteria: "all" },
          { product_id: appStoreProductId, eligibility_criteria: "all" },
          { product_id: playStoreProductId, eligibility_criteria: "all" },
        ],
      },
    });
    if (error) {
      if (
        (error as any).type === "unprocessable_entity_error" &&
        (error as any).message?.includes("Cannot attach product")
      ) {
        console.log(`Package "${pkg.lookup_key}" already has products attached`);
      } else {
        throw new Error(`Failed to attach products to package "${pkg.lookup_key}"`);
      }
    } else {
      console.log(`Attached products to package "${pkg.lookup_key}"`);
    }
  };

  // ── Provision each tier ────────────────────────────────────────────────────
  for (const tier of TIERS) {
    console.log(`\n── Provisioning tier: ${tier.key} ──`);

    const testProduct = await ensureProduct(
      testApp,
      `${tier.key} Test Store`,
      tier.productIdentifier,
      tier.productDisplayName,
      tier.productUserFacingTitle,
      true,
    );
    const appStoreProduct = await ensureProduct(
      appStoreApp,
      `${tier.key} App Store`,
      tier.productIdentifier,
      tier.productDisplayName,
      tier.productUserFacingTitle,
      false,
    );
    const playStoreProduct = await ensureProduct(
      playStoreApp,
      `${tier.key} Play Store`,
      tier.playStoreProductIdentifier,
      tier.productDisplayName,
      tier.productUserFacingTitle,
      false,
    );

    await addTestStorePrices(testProduct.id, tier.prices);

    const entitlement = await ensureEntitlement(
      tier.entitlementIdentifier,
      tier.entitlementDisplayName,
    );
    await attachToEntitlement(entitlement, [
      testProduct.id,
      appStoreProduct.id,
      playStoreProduct.id,
    ]);

    const pkg = await ensurePackage(tier.packageIdentifier, tier.packageDisplayName);
    await attachToPackage(pkg, testProduct.id, appStoreProduct.id, playStoreProduct.id);
  }

  // ── Print API keys ─────────────────────────────────────────────────────────
  const { data: testKeys } = await listAppPublicApiKeys({
    client,
    path: { project_id: project.id, app_id: testApp.id },
  });
  const { data: iosKeys } = await listAppPublicApiKeys({
    client,
    path: { project_id: project.id, app_id: appStoreApp.id },
  });
  const { data: androidKeys } = await listAppPublicApiKeys({
    client,
    path: { project_id: project.id, app_id: playStoreApp.id },
  });

  console.log("\n====================");
  console.log("RevenueCat setup complete!");
  console.log("REVENUECAT_PROJECT_ID=" + project.id);
  console.log("REVENUECAT_TEST_STORE_APP_ID=" + testApp.id);
  console.log("REVENUECAT_APPLE_APP_STORE_APP_ID=" + appStoreApp.id);
  console.log("REVENUECAT_GOOGLE_PLAY_STORE_APP_ID=" + playStoreApp.id);
  console.log(
    "EXPO_PUBLIC_REVENUECAT_TEST_API_KEY=" +
      (testKeys?.items.map((k) => k.key).join(", ") ?? "N/A"),
  );
  console.log(
    "EXPO_PUBLIC_REVENUECAT_IOS_API_KEY=" +
      (iosKeys?.items.map((k) => k.key).join(", ") ?? "N/A"),
  );
  console.log(
    "EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY=" +
      (androidKeys?.items.map((k) => k.key).join(", ") ?? "N/A"),
  );
  console.log("====================\n");
}

seedRevenueCat().catch(console.error);
