/**
 * Parses a human-readable duration string (e.g. "5 minutes", "30s", "2 hours") into milliseconds.
 */
export function parseDurationToMs(text: string): number {
  const match = text.trim().toLowerCase().match(/^(\d+)\s*(ms|millisecond|s|sec|second|m|min|minute|h|hour)s?$/);
  if (!match) return 0;

  const val = parseInt(match[1], 10);
  const unit = match[2];

  if (unit.startsWith('ms') || unit.startsWith('milli')) return val;
  if (unit.startsWith('s')) return val * 1000;
  if (unit.startsWith('m')) return val * 60 * 1000;
  if (unit.startsWith('h')) return val * 60 * 60 * 1000;

  return 0;
}

/**
 * Escapes special HTML characters for Telegram HTML parse_mode.
 */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
