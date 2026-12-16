const DARK_TEXT = "#02060F";
const LIGHT_TEXT = "#FFFFFF";

function parseHexColor(color: string): [number, number, number] | null {
  const normalized = color.trim().replace(/^#/, "");
  if (!/^(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(normalized)) return null;

  const hex =
    normalized.length === 3
      ? normalized
          .split("")
          .map((channel) => channel + channel)
          .join("")
      : normalized;

  return [
    Number.parseInt(hex.slice(0, 2), 16),
    Number.parseInt(hex.slice(2, 4), 16),
    Number.parseInt(hex.slice(4, 6), 16),
  ];
}

function relativeLuminance(color: string): number | null {
  const channels = parseHexColor(color);
  if (!channels) return null;

  const linearChannel = (channel: number) => {
    const value = channel / 255;
    return value <= 0.04045
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4;
  };

  return (
    0.2126 * linearChannel(channels[0]) +
    0.7152 * linearChannel(channels[1]) +
    0.0722 * linearChannel(channels[2])
  );
}

function contrastRatio(first: number, second: number): number {
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getReadableTextColor(backgroundColor: string): string {
  const backgroundLuminance = relativeLuminance(backgroundColor);
  if (backgroundLuminance === null) return LIGHT_TEXT;

  const lightLuminance = relativeLuminance(LIGHT_TEXT)!;
  const darkLuminance = relativeLuminance(DARK_TEXT)!;

  return contrastRatio(backgroundLuminance, darkLuminance) >=
    contrastRatio(backgroundLuminance, lightLuminance)
    ? DARK_TEXT
    : LIGHT_TEXT;
}
