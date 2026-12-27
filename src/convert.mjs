export const TROY_OUNCE_GRAMS = 31.1034768;

function validate(value, name, price = false) {
  if (typeof value !== 'number') {
    throw new TypeError(`${name} must be a number`);
  }
  if (!Number.isFinite(value) || (price ? value <= 0 : value < 0)) {
    throw new RangeError(`${name} must be finite and ${price ? 'positive' : 'non-negative'}`);
  }
}

export function troyOzToGrams(troyOz) {
  validate(troyOz, 'troyOz');
  return troyOz * TROY_OUNCE_GRAMS;
}

export function gramsToTroyOz(grams) {
  validate(grams, 'grams');
  return grams / TROY_OUNCE_GRAMS;
}

function goldUsdPerGram(goldUsdPerTroyOz, btcUsd) {
  validate(goldUsdPerTroyOz, 'goldUsdPerTroyOz', true);
  validate(btcUsd, 'btcUsd', true);
  return goldUsdPerTroyOz / TROY_OUNCE_GRAMS;
}

export function goldGramsToBtc(grams, goldUsdPerTroyOz, btcUsd) {
  validate(grams, 'grams');
  return grams * goldUsdPerGram(goldUsdPerTroyOz, btcUsd) / btcUsd;
}

export function btcToGoldGrams(btc, goldUsdPerTroyOz, btcUsd) {
  validate(btc, 'btc');
  return btc * btcUsd / goldUsdPerGram(goldUsdPerTroyOz, btcUsd);
}
