var events = [];
var mode = 0;
function first() {
	events.push("first");
	if (mode === 1) return Symbol();
	return { toString() { events.push("convert first"); return "LEFT"; } };
}
function last() {
	events.push("last");
	if (mode === 2) throw new Error("last");
	return { toString() { events.push("convert last"); return "RIGHT"; } };
}
function observe() { events.push("observe"); }
for (mode = 0; mode < 3; mode++) {
	for (const fn of [joinedEmpty, joinedComma, joinedNull, joinedVoid]) {
		events.length = 0;
		try { console.log(fn(first, last, observe)); }
		catch (error) { console.log(error.name, error.message); }
		console.log(events.join(","));
	}
}
console.log(joinedSpread([5, 6]));
mode = 0;
console.log(joinedPair(first));
console.log(joinedStrings(first));
