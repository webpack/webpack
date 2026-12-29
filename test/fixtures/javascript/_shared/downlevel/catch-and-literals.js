const log = []; const attempt = (run) => { try { return run(); } catch { return "caught"; } finally { log.push("f"); } };
console.log(attempt(() => { throw 1; }), attempt(() => 2), 0b101, 0o17, 1_000, "\u{61}", 0xff_ff); let i = 3; do { try { if (i === 2) continue; log.push(i); } catch {} } while (--i); console.log(log.join());
const typed = (x) => typeof x === "symbol" ? "symbol" : typeof x; console.log(typed(Symbol()), typed(null));
