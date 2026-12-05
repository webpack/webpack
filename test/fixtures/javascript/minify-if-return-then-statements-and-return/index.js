var log = [];
function once(callback) {
	var ran = false,
		memo;
	return function () {
		if (ran) return memo;
		ran = true;
		memo = callback();
		callback = null;
		return memo;
	};
}
function guarded(value) {
	if (!value) {
		return "none";
	}
	log.push(value);
	return value;
}
var answer = once(function () {
	log.push("ran");
	return 42;
});
console.log(answer(), answer(), guarded(0), guarded(1), log.join());
