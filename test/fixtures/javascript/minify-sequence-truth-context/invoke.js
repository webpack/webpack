var events = [];
var poison = {
	valueOf() { throw new Error("valueOf"); },
	toString() { throw new Error("toString"); }
};
function prefix() { events.push("prefix"); return 7; }
function yes() { events.push("yes"); }
for (const value of [undefined, null, false, 0, NaN, -0, "", "x", poison, Symbol(), 0n, 1n]) {
	events.length = 0;
	sequenceTruth(prefix, value, yes);
	console.log(events.join(","), sequenceValue(prefix, value), earlierValue(prefix, value));
}
try {
	sequenceTruth(function () { throw new Error("prefix"); }, poison, yes);
} catch (error) {
	console.log(error.message);
}
