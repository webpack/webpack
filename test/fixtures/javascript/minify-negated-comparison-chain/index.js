function check(a, b, c, d, e, f) {
	if (!((a == b || c == d) && e == f)) throw "miss";
	return "match";
}
function relational(a, b, c, d, e, f) {
	if (!((a < b || c < d) && e < f)) throw "miss";
	return "match";
}
for (var values of [
	[1, 1, 2, 3, 4, 4],
	[1, 2, 3, 3, 4, 5],
	[NaN, 0, 2, 3, 4, 4],
	[{ valueOf() { console.log("convert"); return 1; } }, 1, 2, 3, 4, 4]
]) {
	try { console.log(check(...values)); } catch (error) { console.log(error); }
	try { console.log(relational(...values)); } catch (error) { console.log(error); }
}
