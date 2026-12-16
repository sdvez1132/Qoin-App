const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { join, dirname } = require('node:path');
const { expo } = require('../app.json');
const plugin = require('../plugins/withAndroidOptimization');
const archive = join(dirname(require.resolve('expo/package.json')), 'template.tgz');

async function transform(name, contents) {
  const mod = plugin({}).mods.android[name];
  const result = await mod({
    modResults: { language: 'groovy', contents },
    modRequest: { platform: 'android', modName: name },
  });
  return result.modResults.contents;
}

test('Android release profile enables shrinking and optimized R8 rules', async () => {
  assert.ok(expo.plugins.includes('./plugins/withAndroidOptimization'));
  const [, props] = expo.plugins.find(p => p[0] === 'expo-build-properties');
  assert.equal(props.android.enableMinifyInReleaseBuilds, true);
  assert.equal(props.android.enableShrinkResourcesInReleaseBuilds, true);
  for (const [mod, path, expected] of [
    ['projectBuildGradle', 'build.gradle', 'com.android.tools.build:gradle:8.12.3'],
    ['appBuildGradle', 'app/build.gradle', 'getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro"'],
  ]) {
    const template = execFileSync('tar', ['-xOf', archive, `package/android/${path}`], { encoding: 'utf8' });
    const updated = await transform(mod, template);
    assert.ok(updated.includes(expected));
    assert.equal(await transform(mod, updated), updated);
    await assert.rejects(transform(mod, ''), /Unexpected Android template/);
  }
});
