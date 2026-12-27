import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  troyOzToGrams, gramsToTroyOz, goldGramsToBtc, btcToGoldGrams,
} from '../src/convert.mjs';

const perGram = (2650 / 31.1034768) / 95000;

test('troy ounces and grams use the exact troy ounce weight', () => {
  assert.equal(troyOzToGrams(1), 31.1034768);
  assert.equal(gramsToTroyOz(62.2069536), 2);
});

test('convert gold and BTC at supplied USD prices', () => {
  assert.equal(goldGramsToBtc(1, 2650, 95000), perGram);
  assert.ok(Math.abs(btcToGoldGrams(0.01, 2650, 95000) - 950 * 31.1034768 / 2650) < 1e-12);
});

test('zero amounts convert to zero', () => {
  assert.equal(goldGramsToBtc(0, 2650, 95000), 0);
  assert.equal(btcToGoldGrams(0, 2650, 95000), 0);
});

test('gold amounts survive a round trip', () => {
  for (const grams of [0.001, 1, 31.1034768, 1000]) {
    const btc = goldGramsToBtc(grams, 2300, 80000);
    assert.ok(Math.abs(btcToGoldGrams(btc, 2300, 80000) - grams) < grams * 1e-12);
  }
});

test('validate every amount and price', () => {
  for (const convert of [troyOzToGrams, gramsToTroyOz, goldGramsToBtc, btcToGoldGrams]) {
    for (let index = 0; index < convert.length; index++) {
      const args = [1, 2650, 95000];
      for (const value of ['1', null, undefined, false]) {
        args[index] = value;
        assert.throws(() => convert(...args), TypeError);
      }
      for (const value of [-1, NaN, Infinity, -Infinity, ...(index ? [0] : [])]) {
        args[index] = value;
        assert.throws(() => convert(...args), RangeError);
      }
    }
  }
});

const script = fileURLToPath(new URL('../bin/gold-to-btc.mjs', import.meta.url));
const prices = ['--gold-oz', '2650', '--btc', '95000'];

function cli(...args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
}

test('CLI prints the documented example with units', () => {
  const run = cli('--grams', '1', ...prices);
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout.trim(), `1 g gold = ${perGram} BTC`);
});

test('CLI returns numeric JSON in both directions', () => {
  for (const args of [['--grams', '1'], ['--btc-amount', String(perGram)]]) {
    const run = cli(...args, ...prices, '--json');
    assert.equal(run.status, 0, run.stderr);
    const { grams, btc } = JSON.parse(run.stdout);
    assert.equal(btc, perGram);
    assert.ok(Math.abs(grams - 1) < 1e-12);
  }
});

test('CLI rejects missing, conflicting and invalid options', () => {
  for (const args of [
    prices, ['--grams', '1', '--btc-amount', '1', ...prices],
    ['--grams', '1', '--btc', '95000'], ['--grams', '1', '--gold-oz', '2650'],
    ['--grams', 'abc', ...prices], ['--grams', '', ...prices],
    ['--btc-amount=-1', ...prices], ['--grams', '1', '--gold-oz', '0', '--btc', '1'],
    ['--grams', '1', ...prices, '--unknown'],
    ['--grams', '1', '--grams', '2', ...prices],
  ]) {
    const run = cli(...args);
    assert.equal(run.status, 1, args.join(' '));
    assert.match(run.stderr, /^Error: .+/);
    assert.equal(run.stdout, '');
  }
});

test('CLI help works without prices or amounts', () => {
  for (const flag of ['--help', '-h']) {
    const run = cli(flag);
    assert.equal(run.status, 0);
    assert.match(run.stdout, /Usage:.*--grams.*--btc-amount/);
  }
});
