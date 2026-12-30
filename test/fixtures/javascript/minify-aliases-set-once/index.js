(function () {
	// Each alias reads as the variable it is set to, once nothing sets either again.
	const source = { size: value(2), step: value(3) };
	var declared = source;
	log("declared", declared.size + declared.step, (() => declared.size)());

	var late;
	value(0);
	late = source;
	var read = function () {
		return late.size * late.step;
	};
	log("late", read(), late.step);

	var target, chained;
	value(0);
	target = { size: value(4) };
	value(0);
	chained = target;
	log("chained", chained.size, target.size, (() => chained.size + target.size)());

	// Each of these reads something else before or after, so the alias stays.
	var early;
	function readEarly() {
		return early && early.size;
	}
	log("early", readEarly());
	early = source;
	log("early", readEarly(), early.step);

	let written = { size: value(5) };
	var before = written;
	if (value(true)) written = { size: value(6) };
	log("written", before.size, written.size, (() => before.size + written.size)());

	var twice = { size: value(7) };
	log("twice", twice.size);
	twice = source;
	log("twice", twice.size, (() => twice.step)());

	var looped;
	for (var i = 0; i < 2; i++) {
		log("looped", looped && looped.size);
		looped = source;
	}

	log(
		"shadowed",
		(function (source) {
			return source + declared.size;
		})(value(8))
	);

	(function (first) {
		var kept = first;
		arguments[0] = value(9);
		log("arguments", kept, first);
	})(value(1));
})();
(function (source) {
	// Set above its `let`, the alias throws.
	try {
		(function () {
			dead = source;
			let dead;
			log("dead", dead);
		})();
	} catch (error) {
		log("dead", error.name);
	}
	let live;
	live = source;
	log("live", live, live);
})(value(7));
(function () {
	// Mangled alone, a `var` read before its declarator is `undefined` too.
	log("unset", attempt(() => above), below);
	const source = value(8);
	var above = source;
	var below = source;
	var after = source;
	log("set", after);
})();
