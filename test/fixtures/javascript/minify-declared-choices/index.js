const log = console.log;
function late(value) { if (value) var chosen = 1; else chosen = 2; return log(chosen, chosen); }
function first(value) { if (value) chosen = 1; else var chosen = 2; return log(chosen, chosen); }
function both(value) { if (value) { var chosen = 1; } else { var chosen = 2; } return log(chosen, chosen); }
function written(value) { let chosen; if (value) chosen = 1; else chosen = 2; return log(chosen, chosen); }
function another(value) { let kept = 0; if (value) kept = 1; else var chosen = 2; return log(kept, chosen, kept); }
function several(value) { if (value) var chosen = 1, other = 3; else chosen = 2; return log(chosen, other, chosen); }
function guarded(value, other) { if (value) { log("outer"); if (other === value) return "both"; } }
function guardedElse(value, other) { if (value) { log("outer"); if (other === value) return "both"; else return "one"; } return "none"; }
for (const value of [0, 1]) {
	late(value); first(value); both(value); written(value); another(value); several(value);
	log(guarded(value, 1), guarded(1, value), guardedElse(value, 1), guardedElse(1, value));
}
