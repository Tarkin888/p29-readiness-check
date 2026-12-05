/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../index.css', import.meta.url), 'utf8');

const LEVELS = ['initial', 'developing', 'defined', 'managed', 'optimised'] as const;

const readToken = (name: string): [number, number, number] => {
  const match = css.match(new RegExp(`--maturity-${name}:\\s*([\\d.]+)\\s+([\\d.]+)%\\s+([\\d.]+)%`));
  assert.ok(match, `missing --maturity-${name} token`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
};

const readTintAlpha = (name: string): number => {
  const match = css.match(
    new RegExp(`\\.bg-maturity-${name}-tint\\s*\\{[^}]*hsl\\(var\\(--maturity-${name}\\)\\s*/\\s*([\\d.]+)\\)`),
  );
  assert.ok(match, `missing .bg-maturity-${name}-tint rule`);
  return Number(match[1]);
};

const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
  const sat = s / 100;
  const light = l / 100;
  const chroma = (1 - Math.abs(2 * light - 1)) * sat;
  const huePrime = h / 60;
  const x = chroma * (1 - Math.abs((huePrime % 2) - 1));
  const m = light - chroma / 2;
  let rgb: [number, number, number];
  if (huePrime < 1) rgb = [chroma, x, 0];
  else if (huePrime < 2) rgb = [x, chroma, 0];
  else if (huePrime < 3) rgb = [0, chroma, x];
  else if (huePrime < 4) rgb = [0, x, chroma];
  else if (huePrime < 5) rgb = [x, 0, chroma];
  else rgb = [chroma, 0, x];
  return [rgb[0] + m, rgb[1] + m, rgb[2] + m];
};

const luminance = (rgb: [number, number, number]): number => {
  const [r, g, b] = rgb.map(value =>
    value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: [number, number, number], b: [number, number, number]): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const overWhite = (rgb: [number, number, number], alpha: number): [number, number, number] =>
  rgb.map(channel => alpha * channel + (1 - alpha)) as [number, number, number];

test('every maturity pill text colour reaches 4.5:1 on its tint', () => {
  for (const level of LEVELS) {
    const tint = overWhite(hslToRgb(...readToken(level)), readTintAlpha(level));
    const text = hslToRgb(...readToken(`${level}-text`));
    assert.ok(
      contrast(text, tint) >= 4.5,
      `${level} pill text contrast is ${contrast(text, tint).toFixed(2)}:1, below 4.5:1`,
    );
  }
});

test('the two green and amber pill tints stay at 14 percent', () => {
  for (const level of ['developing', 'managed'] as const) {
    assert.equal(readTintAlpha(level), 0.14, `${level} pill tint should be 14 percent`);
  }
});
