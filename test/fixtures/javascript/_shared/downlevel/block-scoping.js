const calls = [];
for (let i = 0, n = 3; i < n; i++) { if (i === 1) continue; let j = i * 2; calls.push(() => [i, j++, j].join()); }
{ let calls = "inner"; { const calls = "deep"; console.log(calls); } console.log(calls); }
const find = () => { for (let i = 0; i < 5; i++) { const read = () => i; if (read() === 3) return read; } };
switch (1) { case 1: { let x = "case"; console.log(x); } default: let x = "default"; console.log(x); }
let loop = 0; while (loop < 3) { let fresh; const k = loop++; if (k) fresh = k; calls.push(() => String(fresh)); }
console.log(calls.map((call) => call()).join("|"), find()());
try { throw 1; } catch (e) { let f = e; { let e = 2; console.log(e, f); } }
