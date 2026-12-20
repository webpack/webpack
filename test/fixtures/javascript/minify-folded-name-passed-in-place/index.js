var log = [];
var input = {
	get key() {
		log.push("key");
		return function () {
			return this === undefined || this === globalThis ? "unbound" : "bound";
		};
	}
};
function defaulted(source) {
	var value = source.key;
	return {
		mapped: (function (given) {
			return given || "default";
		})(value)
	};
}
function called(source) {
	var value = source.key;
	return (function (given) {
		return given();
	})(value);
}
function after(source) {
	var value = source.key;
	return (function (given) {
		return log.push("body") + typeof given;
	})(value);
}
console.log(typeof defaulted(input).mapped, called(input), after(input), log.join());
