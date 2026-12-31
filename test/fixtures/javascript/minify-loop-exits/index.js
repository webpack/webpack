const log = console.log;
const seen = [];
const note = (value) => (seen.push(value), value);
function flush(name) { log(name, seen.join()); seen.length = 0; }
function breaks(limit) { for (var i = 0; i < 9; i++) { note(i); if (i === limit) break; } return i; }
function breaksForever(limit) { let i = 0; for (;;) { note(i); if (i++ === limit) break; } return i; }
function breaksOr(limit) { let i = 0; while (i < 2 || limit) { note(i); if (i++ === limit) break; } return i; }
function continues(limit) { for (var i = 0; i < limit; i++) { if (i & 1) { note("odd"); continue; } note(i); } }
function continuesAfter(limit) { for (var i = 0; i < limit; i++) { note("in"); if (i & 1) { note("odd"); continue; } note(i); } }
function leaves(limit) { outer: for (var i = 0; i < limit; i++) { do { note(i); if (i === 0) continue outer; break outer; } while (false); note("unreachable"); } }
function skips(limit) { outer: for (var i = 0; i < limit; i++) { do { if (i === 1) continue outer; note(i); } while (false); note("after"); } }
function skipsOrStops(limit) { outer: for (var i = 0; i < limit; i++) { do { if (i === 1) continue outer; if (i === 3) break; note(i); } while (false); note("after"); } }
function keepsLabel(limit) { outer: for (var i = 0; i < limit; i++) { for (;;) { do { if (i === 1) continue outer; note(i); } while (false); break; } note("after"); } }
function keepsSwitch(limit) { outer: for (var i = 0; i < limit; i++) { do { switch (i) { case 1: continue outer; default: note(i); } } while (false); note("after"); } }
function keepsBlock(value) { block: { do { if (value) break block; note("body"); } while (false); note("after"); } note("end"); }
function never() { do { break; var local = "unset"; } while (false); return local; }
function neverBare() { do break; while (note("never")); note("end"); }
function runsOnce() { do { note("once"); } while (void 0); do note("again"); while (0); }
function onlyLeaves(value) { do break; while (value); note("left"); outer: do break outer; while (value); note("both"); }
function branches(kind) { switch (kind) { case 1: note("one"); return "first"; case 2: note("two"); } return "rest"; }
flush([breaks(3), breaks(20)]);
flush([breaksForever(2), breaksOr(1), breaksOr(0)]);
continues(4); flush("continues");
continuesAfter(3); flush("continuesAfter");
leaves(4); flush("leaves");
skips(3); flush("skips");
skipsOrStops(5); flush("skipsOrStops");
keepsLabel(3); flush("keepsLabel");
keepsSwitch(3); flush("keepsSwitch");
keepsBlock(0); keepsBlock(1); flush("keepsBlock");
neverBare(); runsOnce(); onlyLeaves(1); flush([never()]);
flush([branches(1), branches(2), branches(3)]);
