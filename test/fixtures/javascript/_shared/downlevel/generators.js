const log = [];
function* inner(n) { try { const got = yield n; log.push("got" + got); yield* [n + 1, n + 2]; return "done"; } catch (e) { log.push("caught" + e); yield "recovered"; } finally { log.push("finally"); } }
function* outer() { const result = yield* inner(1); if (result === "done") yield result; for (let i = 0; i < 3; i++) { if (i === 1) continue; yield i; } switch (yield "ask") { case "a": return "A"; default: yield* arguments; } }
const run = (send) => { const it = outer(7, 8), out = []; let step = it.next(); while (!step.done) { out.push(step.value); step = it.next(send); } return out.concat(step.value).join(); };
console.log(run("a"), run("b")); const it = inner(5); it.next(); console.log(it.throw("x").value, JSON.stringify(it.return("r")), it.next().done);
const object = { *each() { yield this.v; }, v: 3 }; console.log([...object.each()].join(), log.join());
