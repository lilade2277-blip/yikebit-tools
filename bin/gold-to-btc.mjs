#!/usr/bin/env node
import { btcToGoldGrams, goldGramsToBtc } from '../src/convert.mjs';

function parseOptions(args) {
  const values = Object.create(null);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') return { help: true };
    if (arg === '--json') {
      values.json = true;
      continue;
    }

    const match = /^--(grams|btc-amount|gold-oz|btc)(?:=(.*))?$/.exec(arg);
    if (!match) throw new Error(`Unexpected argument: ${arg}`);
    const [, key, inline] = match;
    if (key in values) throw new Error(`Specify --${key} only once`);
    const raw = inline ?? args[++i];
    if (!raw?.trim() || !Number.isFinite(Number(raw))) {
      throw new Error(`--${key} requires a finite number`);
    }
    values[key] = Number(raw);
  }
  return values;
}

function main() {
  const values = parseOptions(process.argv.slice(2));
  if (values.help) {
    console.log(`Usage: gold-to-btc (--grams N | --btc-amount N) --gold-oz USD --btc USD [--json]
  --grams N       Convert grams of gold to BTC
  --btc-amount N  Convert BTC to grams of gold
  --gold-oz USD   Gold price per troy ounce
  --btc USD       Price of one bitcoin
  --json          Print both amounts as JSON
  -h, --help      Show this help`);
    return;
  }

  const forward = values.grams !== undefined;
  if (forward === (values['btc-amount'] !== undefined)) {
    throw new Error('Specify exactly one of --grams or --btc-amount');
  }

  const goldPrice = values['gold-oz'];
  const btcPrice = values.btc;
  if (goldPrice === undefined) throw new Error('--gold-oz is required');
  if (btcPrice === undefined) throw new Error('--btc is required');
  const amount = values.grams ?? values['btc-amount'];
  const convert = forward ? goldGramsToBtc : btcToGoldGrams;
  const result = convert(amount, goldPrice, btcPrice);
  if (!Number.isFinite(result)) throw new Error('Result is outside the numeric range');

  const grams = forward ? amount : result;
  const btc = forward ? result : amount;
  if (values.json) {
    console.log(JSON.stringify({ grams, btc }));
  } else {
    console.log(forward ? `${grams} g gold = ${btc} BTC` : `${btc} BTC = ${grams} g gold`);
  }
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
