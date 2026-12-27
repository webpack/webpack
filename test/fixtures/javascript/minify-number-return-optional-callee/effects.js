var events = [];
function note(value) {
	events.push(value);
	return value;
}
var object = {
	get absent() {
		events.push("get-absent");
		return null;
	},
	get method() {
		events.push("get-method");
		return function () {
			events.push("call-method");
			return undefined;
		};
	}
};
console.log(object.absent?.(note("skipped")) === null);
console.log(object.method?.(note("argument")) === null);
console.log(void note("void-left") == null, null === void note("void-right"));
try {
	console.log(void missingForVoid === null);
} catch (error) {
	console.log("missing", error.name);
}
try {
	console.log(null === void (1n + 1));
} catch (error) {
	console.log("mixed", error.name);
}
try {
	throw new RangeError("authored void/null failure");
} catch (error) {
	console.log(error.name, error.message);
}
console.log(events.join("|"));
