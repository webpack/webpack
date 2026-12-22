var trace = [];
function select(value) {
	switch ("Bar" + value / 4) {
		case 0: return missing;
	}
	return "after";
}
console.log(select({
	valueOf: function () {
		trace.push("convert");
		return 8;
	}
}), trace.join(","));
for (var value of [Symbol("value"), 1n]) {
	try {
		select(value);
	} catch (error) {
		console.log(error.name);
	}
}
function stringCase(value) {
	switch ("Bar" + value) {
		case "Bar2": return "match";
	}
	return "miss";
}
console.log(stringCase(2));
function testedCase(value) {
	switch ("Bar" + value) {
		case (trace.push("test"), 0): return missing;
	}
	return trace.join(",");
}
console.log(testedCase(3));
function defaultCase(value) {
	switch ("Bar" + value) {
		case 0: return missing;
		default: return "default";
	}
}
console.log(defaultCase(4));
function hoisted(value) {
	switch ("Bar" + value) {
		case 0: var held = missing; return held;
	}
	return typeof held;
}
console.log(hoisted(5));
function mutable(value) {
	var key = "Bar" + value;
	key = value;
	switch (key) {
		case 0: return "number";
	}
	return "other";
}
console.log(mutable(0));
function labeled(value) {
	stop: switch ("Bar" + value) {
		case 0: return missing;
	}
	return "label";
}
console.log(labeled(6));
function comment(value) {
	switch ("Bar" + value) {
		case 0: /*! keep unreachable */ return missing;
	}
	return "comment";
}
console.log(comment(7));
