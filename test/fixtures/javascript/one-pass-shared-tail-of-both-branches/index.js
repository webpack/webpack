var target = {};
function typeOf(value) {
	if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
		target.helper = typeOf = function (value) {
			return typeof value;
		};
		target.helper.default = target.helper;
		target.helper.__esModule = true;
	} else {
		target.helper = typeOf = function (value) {
			return value === null ? "null" : typeof value;
		};
		target.helper.default = target.helper;
		target.helper.__esModule = true;
	}
	return typeOf(value);
}
function pick(flag, log) {
	if (flag) {
		log.push("a");
		return log.length;
	} else {
		log.push("b");
		return log.length;
	}
}
function declared(flag) {
	if (flag) {
		var value = flag + 1;
		return value;
	} else {
		var value = 0;
		return value;
	}
}
function scoped(flag, log) {
	if (flag) {
		let item = "x";
		log.push(item);
	} else {
		let item = "y";
		log.push(item);
	}
}
var log = [];
scoped(true, log);
scoped(false, log);
console.log(declared(1), declared(0));
console.log(typeOf(1), target.helper.__esModule, pick(1, log), pick(0, log), log);
