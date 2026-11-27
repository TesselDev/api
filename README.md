# Tessel API

Public HTTP API for Tessel: pools, 24h figures, prices and price history on Robinhood Chain (4663).

```
https://tessel.family/api
```

Every route here is a `GET`, answers JSON and takes no key. A failed chain read answers `503` with an `error` field; the
API does not fill gaps with old or invented numbers.

## Quick start

```bash
curl https://tessel.family/api/pools
curl https://tessel.family/api/stats
```

```bash
node examples/pools.mjs            # every pool with its price and current fee
node examples/history.mjs <pool>   # recent prices of one pool
```

The examples use Node 20 or newer and nothing else.

## Routes

| Route | Returns |
| --- | --- |
| `/api/pools` | `pools[]`: kind (`bin` or `range`), address, tokens, price, `feePct`, and bins or range data; `at` is the read time in ms |
| `/api/stats` | Per pool and total: `tvlUsd`, `volume24hUsd`, `fees24hUsd`; per pool also `lpFees24hUsd`, `aprPct`, `swaps24h` |
| `/api/prices` | USD price per listed token with its `source` and `updatedAt` |
| `/api/pools/:address/history?days=7` | `points[]` of `{ t, price }`; `days` from 1 to 30 |

## License

[MIT](LICENSE)
