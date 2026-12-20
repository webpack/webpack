const events = [];
function operand(label, value, fail) {
	events.push(label);
	if (fail) throw label + " evaluation";
	return value;
}
function converted(label, value, fail) {
	return {
		get [Symbol.toPrimitive]() {
			events.push(label + " get primitive");
			return function(hint) {
				events.push(label + " " + hint);
				if (fail) throw label + " conversion";
				return value;
			};
		}
	};
}
function ordinary(label) {
	return {
		valueOf() {
			events.push(label + " valueOf");
			return {};
		},
		toString() {
			events.push(label + " toString");
			return "2";
		}
	};
}
function discardLE(left, right, failLeft, failRight) {
	operand("left", left, failLeft) <= operand("right", right, failRight);
}
function discardGE(left, right, failLeft, failRight) {
	operand("left", left, failLeft) >= operand("right", right, failRight);
}
function run(label, compare, left, right, failLeft, failRight) {
	events.length = 0;
	let result = "normal";
	try {
		compare(left, right, failLeft, failRight);
	} catch (error) {
		result = typeof error === "string" ? error : error.name;
	}
	console.log(label, events.join("|"), result);
}
for (const compare of [discardLE, discardGE]) {
	run("ordered", compare, converted("L", 1), converted("R", 2));
	run("left eval throws", compare, converted("L", 1), converted("R", 2), true);
	run("right eval throws", compare, converted("L", 1), converted("R", 2), false, true);
	run("left convert throws", compare, converted("L", 1, true), converted("R", 2));
	run("right convert throws", compare, converted("L", 1), converted("R", 2, true));
	run("left symbol", compare, converted("L", Symbol("L")), converted("R", 2));
	run("right symbol", compare, converted("L", 1), converted("R", Symbol("R")));
	run("two symbols", compare, converted("L", Symbol("L")), converted("R", Symbol("R")));
	run("bigint number", compare, converted("L", 1n), converted("R", 2));
	run("bigint bad string", compare, converted("L", 1n), converted("R", "invalid"));
	run("bad string bigint", compare, converted("L", "invalid"), converted("R", 1n));
	run("ordinary", compare, ordinary("L"), ordinary("R"));
}
function used(a, b) {
	return [a <= b, a >= b, a < b, a > b];
}
console.log("used", used(2, 2).join(","));
