const log = [];
async function* source(n) { try { for (let i = 0; i < n; i++) { const sent = yield await Promise.resolve(i); if (sent) log.push(sent); } } finally { log.push("closed" + n); } }
async function* outer() { yield* source(2); yield "last"; }
(async () => { const found = []; for await (const x of outer()) found.push(x); for await (const x of source(5)) { if (x === 1) continue; if (x > 2) break; found.push(x); } for await (const x of [Promise.resolve("p"), "q"]) found.push(x); const it = source(3); await it.next(); await it.next("sent"); await it.return(); try { for await (const x of source(1)) throw new Error("t" + x); } catch (error) { found.push(error.message); } console.log(found.join(), log.join()); })();
