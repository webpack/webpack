(function () {
	// Only its variable holds the object, so each property may be a variable.
	const helpers = {
		half: function (number) {
			return number / 2;
		},
		twice(number) {
			return helpers.half(number) * 4;
		},
		unread: function () {
			return "unread";
		},
		limit: 10
	};
	log("helpers", helpers.twice(value(3)), helpers.half(helpers.limit));

	// A value calling something may read the object before it is set.
	const calling = {
		first: () => calling.second,
		second: value(2)
	};
	log("calling", calling.first(), calling.second);

	var state = { count: value(1), step: value(2) };
	var step = state.step;
	log("state", state.count + step, (() => step * state.step)());

	const makers = [];
	for (let i = 0; i < 2; i++) {
		const made = { index: i, next: value(i + 1) };
		makers.push(() => made.index + made.next);
	}
	log("loop", makers.map((make) => make()).join());

	const name = "taken";
	const pair_first = value("other");
	const pair = { first: value(name), second: value(2) };
	log("names", pair.first, pair.second, pair_first);

	// Each of these could tell the object from its properties, so it stays.
	const receiver = {
		size: value(3),
		read() {
			return this.size;
		}
	};
	log("receiver", receiver.read(), receiver.size);

	const named = { first: () => 1, second: value(2) };
	log("named", value(named.first).name, named.second);

	const missing = { first: value(1), second: value(2) };
	log("missing", missing.first, typeof missing.toString, missing.third);

	const written = { first: value(1), second: value(2) };
	written.first = value(3);
	[written.second] = [value(4)];
	log("written", written.first, written.second);

	const deleted = { first: value(1), second: value(2) };
	log("deleted", delete deleted.first, deleted.first, deleted.second);

	log("early", attempt(readEarly));
	var early = { first: value(1), second: value(2) };
	function readEarly() {
		return early.first + early.second;
	}
	log("early", attempt(readEarly));

	log(
		"itself",
		attempt(() => {
			const itself = { first: 1, second: (() => itself.first)() };
			return itself.second + itself.first;
		})
	);

	const inherited = { __proto__: { third: value(3) }, first: value(1) };
	log("inherited", inherited.third, inherited.first);

	const accessor = {
		get first() {
			return value("got");
		},
		second: value(2)
	};
	log("accessor", accessor.first, accessor.second);

	// `arguments` tells a method, which can't construct, from a function.
	const calleeOf = (list) => list.callee;
	const quoted = {
		first() {
			return "prototype" in arguments["callee"];
		}
	};
	const keyed = {
		first() {
			return "prototype" in arguments[value("callee")];
		}
	};
	const passed = {
		first() {
			return "prototype" in calleeOf(arguments);
		}
	};
	const nested = {
		first() {
			return (() => "prototype" in arguments.callee)();
		}
	};
	const counted = {
		first() {
			return arguments.length;
		}
	};
	log("counted", counted.first(1, 2));
	log("arguments", quoted.first(), keyed.first(), passed.first(), nested.first());
})();
