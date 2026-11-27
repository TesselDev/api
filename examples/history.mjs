const pool = process.argv[2];
if (!pool) throw new Error("usage: node examples/history.mjs <pool address>");
const res = await fetch(`https://tessel.family/api/pools/${pool}/history?days=7`);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const { points } = await res.json();
for (const p of points) console.log(new Date(p.t * 1000).toISOString(), p.price);
