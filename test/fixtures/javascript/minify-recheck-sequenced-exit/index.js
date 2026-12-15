var log = [];
(function () {
	var seen = {};
	function allowed(rules, name) {
		if (rules.fallback !== undefined) return rules.fallback;
		warnOnce(name);
		return false;
	}
	function warnOnce(name) {
		if (seen[name] !== true) {
			seen[name] = true;
			log.push("warn " + name);
		}
	}
	// Its `else if` with no last `else` makes the printer count the program's
	// `if`s while it finds the form of the `if` in `allowed`.
	function walk(items) {
		var out = "";
		for (var i = 0; i < items.length; i++) {
			if (items[i] < 0) {
				out += "-";
				continue;
			}
			if (items[i] === 0) {
				out += "0";
			} else if (items[i] > 5) {
				out += "+";
			}
		}
		return out;
	}
	log.push(allowed({ fallback: true }, "a"), allowed({}, "b"), allowed({}, "b"));
	log.push(walk([-1, 0, 3, 9]));
})();
console.log(log.join());
