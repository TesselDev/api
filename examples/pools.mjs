const res = await fetch("https://tessel.family/api/pools");
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const { pools } = await res.json();
for (const p of pools) {
  const pair = `${p.x?.symbol ?? p.token0?.symbol}/${p.y?.symbol ?? p.token1?.symbol}`;
  console.log(p.kind.padEnd(6), pair.padEnd(12), String(p.price).padEnd(22), `${p.feePct}%`, p.address);
}
