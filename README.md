# YikeBit (一克比特) — Gold to Bitcoin Converter & Free Crypto Calculators

YikeBit is a free website for converting grams of gold to bitcoin (BTC) and back. It also offers crypto calculators. No sign-up is required.

This repository provides a command-line tool and JavaScript functions for offline conversions using prices you supply.

## Live links

- [Main site / 1 gram gold to Bitcoin converter](https://yikebit.com)
- [English tools hub (Gold to Bitcoin Calculator)](https://yikebit.com/en/tools)
- [Gold unit & token converter](https://yikebit.com/tools/gold)
- [Bitcoin DCA calculator](https://yikebit.com/tools/dca)
- [USDT / USD / CNY converter](https://yikebit.com/tools/usdt)
- [Futures PnL & liquidation calculator](https://yikebit.com/tools/futures)
- [Bitcoin Time Machine](https://yikebit.com/tools/bitcoin-time-machine)
- [Gold vs Bitcoin comparison](https://yikebit.com/tools/gold-vs-bitcoin)

## Conversion formula

- 1 gram gold in BTC = (XAU/USD per troy oz ÷ 31.1034768) ÷ (BTC/USD)
- grams of gold per 1 BTC = (BTC/USD) ÷ (XAU/USD per troy oz ÷ 31.1034768)
- 1 troy ounce = 31.1034768 grams

With gold at 2,650 USD per troy ounce and bitcoin at 95,000 USD per BTC, 1 gram of gold is worth (2,650 ÷ 31.1034768) ÷ 95,000 ≈ 0.00089684 BTC.

## Use the toolkit

Run these commands from the repository root with Node.js 18 or later. No installation is needed.

```sh
# Gold to BTC
node bin/gold-to-btc.mjs --grams 1 --gold-oz 2650 --btc 95000

# BTC to gold
node bin/gold-to-btc.mjs --btc-amount 0.01 --gold-oz 2650 --btc 95000

# Run the tests
npm test
```

Add `--json` to either conversion to get both `grams` and `btc`. Use `--help` for all options.

The JavaScript API accepts finite numbers only. Amounts may be zero or positive. Both USD prices must be positive.

```js
import { goldGramsToBtc, btcToGoldGrams } from './src/convert.mjs';

const btc = goldGramsToBtc(1, 2650, 95000);
const grams = btcToGoldGrams(btc, 2650, 95000);
console.log({ btc, grams });
```

For informational and educational purposes only. This is not investment advice.

## 中文说明

一克比特是一个免费、无需注册的网站，支持黄金克数与比特币（BTC）双向换算，并提供多种加密货币计算器。本仓库提供命令行工具和 JavaScript 函数，可用自行输入的美元价格离线换算。

- [首页 / 1 克黄金换算比特币](https://yikebit.com)
- [英文工具页（黄金与比特币换算器）](https://yikebit.com/en/tools)
- [黄金单位与代币换算器](https://yikebit.com/tools/gold)
- [比特币定投计算器](https://yikebit.com/tools/dca)
- [USDT / 美元 / 人民币换算器](https://yikebit.com/tools/usdt)
- [合约盈亏与强平价格计算器](https://yikebit.com/tools/futures)
- [比特币时光机](https://yikebit.com/tools/bitcoin-time-machine)
- [黄金与比特币对比](https://yikebit.com/tools/gold-vs-bitcoin)

### 换算公式

- 1 克黄金对应的 BTC 数量 =（每金衡盎司黄金的美元价格 ÷ 31.1034768）÷ 每枚比特币的美元价格
- 1 BTC 对应的黄金克数 = 每枚比特币的美元价格 ÷（每金衡盎司黄金的美元价格 ÷ 31.1034768）
- 1 金衡盎司 = 31.1034768 克

使用 Node.js 18 或更高版本，在仓库根目录运行上方示例即可，无需安装依赖。用 `--grams` 输入黄金克数，或用 `--btc-amount` 输入比特币数量。

仅供参考和学习，不构成投资建议。

## License / 许可证

[MIT](LICENSE)
