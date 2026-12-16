const fs = require("node:fs");
const {
  findDeprecatedShadowWarnings,
} = require("./check-release-shadow-warnings.cjs");

const logPath = process.argv[2];
if (!logPath) {
  console.error("Usage: node check-runtime-shadow-warnings.cjs <logcat-file>");
  process.exit(2);
}

if (!fs.existsSync(logPath)) {
  console.error(`Runtime log file not found: ${logPath}`);
  process.exit(2);
}

const logContents = fs.readFileSync(logPath, "utf8");
if (logContents.trim().length === 0) {
  console.error(`Runtime log file is empty: ${logPath}`);
  process.exit(2);
}

const warnings = findDeprecatedShadowWarnings([
  {
    name: "Android release runtime log",
    contents: logContents,
  },
]);

if (warnings.length > 0) {
  console.error(
    `Deprecated React Native shadow warnings found during runtime:\n${warnings
      .map((warning) => `  - ${warning}`)
      .join("\n")}`,
  );
  process.exit(1);
}

console.log(
  "No deprecated React Native shadow warnings in the Android release runtime log.",
);
