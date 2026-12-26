const log = [];
const step = 2;
// Dead code setting a local nothing else sets.
const dead = (value) => {
	var local;
	if (0) {
		try {
			local = value;
			1;
		} catch (error) {}
		var other = 1;
	}
	return typeof local;
};
// A local passed for a parameter its function sets.
function passed(value) {
	var local;
	(function (parameter) {
		return (parameter = value);
	})(local);
	(function (parameter) {
		parameter++;
	})(local);
	return typeof local;
}
// What a `return` past a `throw` sets.
function thrown() {
	try {
		(() => {
			var local;
			throw "thrown";
			return (local -= step);
		})();
	} catch (error) {
		log.push(error);
	}
}
// A parameter passed nothing, and one passed a constant.
const reduced = () => [
	((parameter) => {
		if (0) [parameter] = step;
		return typeof parameter;
	})(),
	((parameter) => {
		if (0) for (parameter of step);
		return parameter;
	})(5)
];
thrown();
console.log(dead(1), passed(1), reduced().join(), log.join());
