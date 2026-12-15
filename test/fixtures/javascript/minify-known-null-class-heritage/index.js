function foldedNull() {
	class NullDiscarded extends (null && missing()) {}
	class NestedDiscarded extends ((null && missing()) && missing()) {}
	console.log("null");
}
foldedNull();

const steps = [];
try {
	class UndefinedRetained extends (void 0 && missing()) {}
} catch (error) {
	steps.push("undefined:" + error.name);
}
try {
	class FalseRetained extends (false && missing()) {}
} catch (error) {
	steps.push("false:" + error.name);
}
try {
	class ZeroRetained extends (0 && missing()) {}
} catch (error) {
	steps.push("zero:" + error.name);
}

function key(label, name) {
	return {
		[Symbol.toPrimitive]() {
			steps.push(label);
			return name;
		}
	};
}
try {
	class StaticRetained extends (null && missing()) {
		static [key("static", "prototype")]() {}
	}
} catch (error) {
	steps.push(error.name);
}
class InstanceRetained extends (null && missing()) {
	[key("instance", "method")]() {}
}
console.log(steps.join(","));

const mixed = [];
(false && missing()) || mixed.push("or");
(true || missing()) && mixed.push("and");
(1n && mixed.push("bigint")) && mixed.push("tail");
console.log(mixed.join(","));
