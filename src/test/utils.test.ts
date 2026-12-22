import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseDurationToMs, escapeHtml } from '../utils';
import { parseScheduleToCron } from '../scheduler';

describe('parseDurationToMs', () => {
  it('parses milliseconds, seconds, minutes, and hours', () => {
    assert.equal(parseDurationToMs('500ms'), 500);
    assert.equal(parseDurationToMs('30 seconds'), 30_000);
    assert.equal(parseDurationToMs('5 minutes'), 300_000);
    assert.equal(parseDurationToMs('2 hours'), 7_200_000);
  });

  it('returns 0 for invalid durations', () => {
    assert.equal(parseDurationToMs('invalid'), 0);
    assert.equal(parseDurationToMs(''), 0);
  });
});

describe('escapeHtml', () => {
  it('escapes &, <, and > for Telegram HTML mode', () => {
    assert.equal(escapeHtml('a & b <script> > 0'), 'a &amp; b &lt;script&gt; &gt; 0');
  });
});

describe('parseScheduleToCron', () => {
  it('passes through standard 5-part cron expressions', () => {
    assert.equal(parseScheduleToCron('*/5 * * * *'), '*/5 * * * *');
  });

  it('parses supported English phrases', () => {
    assert.equal(parseScheduleToCron('every minute'), '* * * * *');
    assert.equal(parseScheduleToCron('every hour'), '0 * * * *');
    assert.equal(parseScheduleToCron('every 15 minutes'), '*/15 * * * *');
    assert.equal(parseScheduleToCron('every 2 hours'), '0 */2 * * *');
    assert.equal(parseScheduleToCron('every day at 02:30'), '30 2 * * *');
  });

  it('throws on unsupported schedule strings', () => {
    assert.throws(() => parseScheduleToCron('every Tuesday'), /Cannot parse schedule/);
  });
});
