// Asking how this `if` prints asks the same of every other in the program.
globalThis.guard = function (x) {
	if (x) console.log("guard");
};
globalThis.choose = function (g, b) {
	"use asm";
	if (b)
		if (!g) globalThis.first = b;
		else {
			globalThis.first = g;
			globalThis.second = b;
		}
	return globalThis.first;
};
globalThis.guard(1);
console.log(
	globalThis.choose(0, 2),
	globalThis.second,
	globalThis.choose(7, 3),
	globalThis.second
);
