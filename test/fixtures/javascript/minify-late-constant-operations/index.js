// What the edits after printing leave all constant folds, as a second pass
// would; a `bigint` added to a number keeps throwing.
var log = [];
function unset() {
	var none;
	log.push(none === void 0, typeof !none);
}
function passed(a, b) {
	return a + b;
}
function tested() {
	var none;
	if (!none) return "taken";
}
function operations() {
	try { for (var a = 5; false; ); log.push(a - 2); } catch (error) {}
	try { for (var b = 5; false; ); log.push(b * 3); } catch (error) {}
	try { for (var c = 5; false; ); log.push(c & 1); } catch (error) {}
	try { for (var d = 5; false; ); log.push(d ^ 1); } catch (error) {}
	try { for (var e = 5; false; ); log.push(e !== 5); } catch (error) {}
	try { for (var f = 5; false; ); log.push(f < 9, 1); } catch (error) {}
	try { for (var g = 5; false; ); log.push(g > 9); } catch (error) {}
	try { for (var h = 5; false; ); log.push(h <= 9); } catch (error) {}
	try { for (var i = 5; false; ); log.push(i >= 9); } catch (error) {}
	try { for (var j = 7; false; ); log.push(j - 9); } catch (error) {}
	try { for (var k = 1n; false; ); log.push(String(k - 2n)); } catch (error) {}
	try { for (var l = 0.5; false; ); log.push(l * 3); } catch (error) {}
	try { for (var m = 0; false; ); log.push(Object.is(m * -1, -0)); } catch (error) {}
	try { for (var n = 3; false; ); log.push(~n); } catch (error) {}
	try { for (var o = 2n; false; ); log.push(String(-o)); } catch (error) {}
	try { for (var p = null; false; ); log.push(typeof p); } catch (error) {}
	try { for (var q = 0.1; false; ); log.push(q + 0.2); } catch (error) {}
	try { for (var s = 1; false; ); log.push(s + 1n); } catch (error) { log.push(error.name); }
}
unset();
log.push(String(passed(2n, 3n)), (1n | 0n) === 1, tested());
operations();
console.log(log.join());
function zero() {
	return 0;
}
function falsy() {
	return !!0;
}
function both(value) {
	return value - zero() - 0;
}
console.log(falsy() && log.push("never"), both(7), falsy() || "or");
