const log = console.log;
const twice = (value) => value * 2;
function adds(value) { let sum = 1; sum += value; return sum; }
function addsCall(value) { let sum = twice(value); sum += twice(value); return sum; }
function folds() { let value = 1; value **= 2; return value; }
function unsets() { let value = 1; value **= undefined; return value; }
function text() { let value = "a"; value += undefined; return value; }
function voids() { let value = 1; value -= void log("ran"); return value; }
function shadowed(undefined) { let value = 1; value += undefined; return value; }
function early() { value += 1; let value = 1; return value; }
function earlyUnset() { value += 1; let value; return value; }
function unset() { let value; value += 1; return value; }
function hoisted() { value += 1; var value = 2; return value; }
function cases(kind) { switch (kind) { case 1: let value = 1; case 2: value += 2; return value; } }
function looped(count) { let sum = 1; for (; count--;) sum += count; return sum += 2; }
function captured(value) { let sum = 1; const read = () => sum; sum += value; return read(); }
function constant() { const value = 1; return value += 1; }
function multiplied() { var four = 4; var value = twice(3); var result = (four - 1) * value; log(result, result); }
function multipliedLate() { var value = twice(3); var result = (late - 1) * value; log(result, result); var late = 4; }
function multipliedObject() { var held = { valueOf() { log("converted"); return 4; } }; var value = twice(3); var result = (held - 1) * value; log(result, result); }
function multipliedTwice() { var four = 4; var value = twice(3); four = 5; var result = (four - 1) * value; log(result, result); }
function multipliedParameter(four = 4) { var value = twice(3); var result = (four - 1) * value; log(result, result); }
function multipliedNested() { if (twice(1)) { var four = 4; } var value = twice(3); var result = (four - 1) * value; log(result, result); }
function unsetVar() { var value; value += 1; return value; }
function unsetLater() { value += 1; var value; return value; }
for (const run of [adds, addsCall, folds, unsets, text, voids, shadowed, early, earlyUnset, unset, hoisted, cases, looped, captured, constant, multiplied, multipliedLate, multipliedObject, multipliedTwice, multipliedParameter, multipliedNested, unsetVar, unsetLater]) {
	for (const value of [1, 2]) {
		try { log(run.name, run(value)); } catch (error) { log(run.name, error.name); }
	}
}
