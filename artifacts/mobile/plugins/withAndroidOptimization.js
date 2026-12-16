const { withAppBuildGradle, withProjectBuildGradle } = require('expo/config-plugins');

// SDK 57 defaults to AGP 8.12.0 (unreliable R8 stats) and a rules file
// containing -dontoptimize. Change only those defaults, retaining app rules.
function updateGradle(file, pattern, replacement) {
  if (file.language !== 'groovy' || !pattern.test(file.contents)) {
    throw new Error(`Unexpected Android template. Review ${replacement} before building.`);
  }
  file.contents = file.contents.replace(pattern, replacement);
}

module.exports = function withAndroidOptimization(config) {
  config = withProjectBuildGradle(config, (mod) => {
    updateGradle(
      mod.modResults,
      /classpath\(['"]com\.android\.tools\.build:gradle(?::8\.12\.[0-3])?['"]\)/,
      "classpath('com.android.tools.build:gradle:8.12.3')",
    );
    return mod;
  });
  return withAppBuildGradle(config, (mod) => {
    updateGradle(
      mod.modResults,
      /getDefaultProguardFile\(['"]proguard-android(?:-optimize)?\.txt['"]\)/,
      'getDefaultProguardFile("proguard-android-optimize.txt")',
    );
    return mod;
  });
};
