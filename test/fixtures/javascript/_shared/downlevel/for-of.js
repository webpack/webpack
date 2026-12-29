const log = [];
const iterate = (fail) => ({ [Symbol.iterator]() { let i = 0; return { next: () => ({ value: i, done: i++ > 3 }), return() { log.push("return" + fail); return {}; } }; } });
const run = (kind) => { const found = [];
	outer: for (const value of iterate(kind)) { for (const other of "ab") { if (other === "b") continue outer; if (kind === "break" && value === 2) break outer; if (kind === "return" && value === 1) return found; if (kind === "throw" && value === 1) throw new Error("thrown"); found.push(value + other); } }
	return found; };
for (const kind of ["all", "break", "return", "throw"]) { try { console.log(kind, run(kind).join()); } catch (error) { console.log(error.message); } }
const calls = []; for (let i of [1, 2, 3]) { calls.push(() => i); i += 10; } console.log(calls.map((call) => call()).join(), log.join());
