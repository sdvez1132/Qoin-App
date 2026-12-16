import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ignoredDirectories = new Set([
  ".expo",
  "dist",
  "node_modules",
  "scripts",
  "static-build",
]);
const sourceExtensions = new Set([".js", ".jsx", ".mjs", ".ts", ".tsx"]);
const deprecatedShadowProps = [
  "shadowColor",
  "shadowOffset",
  "shadowOpacity",
  "shadowRadius",
];
const violations = [];

async function scanDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        await scanDirectory(path.join(directory, entry.name));
      }
      continue;
    }

    if (!entry.isFile() || !sourceExtensions.has(path.extname(entry.name))) {
      continue;
    }

    const filePath = path.join(directory, entry.name);
    const contents = await readFile(filePath, "utf8");
    const lines = contents.split(/\r?\n/);

    lines.forEach((line, index) => {
      for (const prop of deprecatedShadowProps) {
        if (new RegExp(`\\b${prop}\\b`).test(line)) {
          const relativePath = path.relative(projectRoot, filePath);
          violations.push(`${relativePath}:${index + 1}: deprecated ${prop}`);
        }
      }
    });
  }
}

await scanDirectory(projectRoot);

if (violations.length > 0) {
  console.error("Deprecated React Native shadow props found:");
  console.error(violations.map((violation) => `  ${violation}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log("No deprecated React Native shadow props found.");
}
