var effects = [];
var numbers = { "-Infinity": 2, true: 3, "-1": 4, undefined: 5, number: 6 };
console.log("primitive", numbers[-Infinity], numbers[!0], numbers[~0], numbers[void 0], numbers[typeof 1]);
function shadow(Infinity, NaN) {
	var values = { "-2": "finite", "-3": "shadow" };
	return values[-Infinity] + ":" + values[-NaN];
}
console.log("shadow", shadow(2, 3));
var key = {
	[Symbol.toPrimitive](hint) {
		effects.push(hint);
		return 2;
	}
};
var values = { "-2": "converted", undefined: "void", true: "deleted" };
console.log("coercion", values[-key], effects.join(","));
console.log("void", values[void effects.push("void")], effects.join(","));
var record = { value: 1 };
console.log("delete", values[delete record.value], Object.keys(record).length);
try {
	var bad = { "1": "BigInt" };
	console.log(bad[+1n]);
} catch (error) {
	console.log("BigInt", error.name);
}
try {
	var custom = {
		valueOf() {
			effects.push("throw");
			throw new Error("exact unary conversion message");
		}
	};
	console.log(values[-custom]);
} catch (error) {
	console.log("custom", error.name, error.message, effects.join(","));
}
try {
	(function () {
		var local = { "-Infinity": "unreachable" };
		return local[-Infinity];
		let Infinity;
	})();
} catch (error) {
	console.log("TDZ", error.name);
}
