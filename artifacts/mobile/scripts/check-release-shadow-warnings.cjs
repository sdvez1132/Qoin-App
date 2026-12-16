const deprecatedShadowWarning =
  /(?:deprecated|obsolete)[^.\n]{0,120}\b(?:shadow(?:color|offset|opacity|radius)|box[\s_-]?shadow|shadow[\s_-]+(?:props?|properties|styles?))\b|\b(?:shadow(?:color|offset|opacity|radius)|box[\s_-]?shadow|shadow[\s_-]+(?:props?|properties|styles?))\b[^.\n]{0,120}(?:deprecated|obsolete)/gi;

function findDeprecatedShadowWarnings(sources) {
  const warnings = [];

  for (const { name, contents } of sources) {
    deprecatedShadowWarning.lastIndex = 0;
    for (const match of contents.matchAll(deprecatedShadowWarning)) {
      warnings.push(`${name}: ${match[0]}`);
    }
  }

  return warnings;
}

module.exports = { findDeprecatedShadowWarnings };
