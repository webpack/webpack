var events = [];
function box(value, name, throws) {
	return {
		get value() {
			events.push(name);
			if (throws) throw new Error(name);
			return value;
		}
	};
}
var poison = {
	valueOf() { throw new Error("valueOf"); },
	toString() { throw new Error("toString"); }
};
for (const value of [undefined, null, false, 0, NaN, -0, "", "x", poison, Symbol(), 0n, 1n]) {
	for (const other of [false, true, poison]) {
		events.length = 0;
		console.log(and(box(value, "left"), box(other, "right")), events.join(","));
		events.length = 0;
		console.log(or(box(value, "left"), box(other, "right")), events.join(","));
	}
}
for (const fn of [and, or]) {
	for (const value of [false, true]) {
		events.length = 0;
		try {
			console.log(fn(box(value, "left"), box(0, "right", true)));
		} catch (error) {
			console.log(error.message);
		}
		console.log(events.join(","));
	}
}
