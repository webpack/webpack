// A local of a function called in place goes to the function around it only
// where no call reads what another set, and never from a parameter's default.
const log = [];
function fresh(run) {
	let value =
		run &&
		(function () {
			var unset;
			unset = unset === undefined ? "fresh" : "stale";
			log.push(unset);
			return unset;
		})();
	log.push(value);
	for (let i = 0; i < 2; i++) {
		value = (function () {
			var unset;
			unset = unset === undefined ? "fresh" : "stale";
			log.push(unset);
			return unset;
		})();
	}
	return value;
}
log.push(fresh(1), fresh(0));
function defaulted(
	first,
	second = (function (given) {
		var local = given + 1;
		log.push(local);
		return local;
	})(first)
) {
	var local = 5;
	return second + local;
}
log.push(defaulted(1), defaulted(2));
// One returning nothing but what was dropped still gives `undefined`.
(function () {
	((outer) => {
		function logs(given) {
			function nothing() {
				log.push(given);
				return undefined;
			}
			log.push(String(nothing()));
		}
		logs(0);
	})(0);
})();
// A parameter passed what a `typeof` folds to keeps that value.
(function () {
	function named(kind) {
		if (kind)
			(function (inner) {
				log.push(inner);
			})(kind);
	}
	named(typeof 1);
})();
// An argument past a default nothing reads still runs.
const extra = {
	value: (function (first, second = 1) {
		return first;
	})(0, 1, log.push("extra"))
};
log.push(extra.value);
// A function logging last, after a `return` that never runs, gives nothing.
function logsLast() {
	if (0) return 0;
	log.push("last");
}
const given = [];
given.push(
	(() => {
		log.push("before");
		return logsLast();
	})()
);
log.push(String(given[0]));
// A write goes into the read before which it ran, not into a later one.
for (let i = 0; i < 2; i++) {
	given.push(
		(function () {
			var size = given.length,
				made = { one: 1, text: [1, 2] + size };
			made.one = size || null;
			log.push(made.one, made.text);
			return 3;
		})()
	);
}
// A write folded into the next leaves the list it stood in.
function twice(count, kind) {
	var kind = typeof kind;
	var kind = kind;
	return !(count++, kind);
}
log.push(twice(1, 2));
// What a `switch` in the picked branch runs stays before what follows it.
given.push(
	(() => {
		if (0);
		else {
			switch (2) {
				case 2:
					log.push("first");
					log.push("second");
			}
		}
		log.push("third");
	})()
);
// A name declared again is no read of it.
(function () {
	try {
		var again;
		try {
			log.push((() => 0)(again));
			log.push(
				(function (run) {
					return run();
				})(() => log.length)
			);
			var again;
		} catch (error) {
			log.push(error.name);
		}
	} catch (error) {
		log.push(error.name);
	}
})();
// A default reading a later parameter throws, whatever that is passed.
try {
	(function (value = late, late) {
		log.push("no error");
	})(undefined, 3);
} catch (error) {
	log.push(error.name);
}
// A name set to itself is still declared where it is read.
(function () {
	for (let i = 0; i < 2; i++) {
		var itself = itself;
		log.push(String(itself));
	}
})();
// What an unread call passes past a parameter declared again still runs.
var unread = (function (kept, given) {
	log;
	var kept = given;
	return kept;
})(0, 0, log.push("past"));
// An update passed for a read that goes still runs.
(function () {
	var count = log.length;
	(function (kind) {
		var type = typeof kind;
		type;
		log.push(1);
	})(count++);
	log.push(count);
})();
// A helper returning an unset local leaves no read of it behind.
function unsetLocal() {
	var local;
	if (local) return (local = local);
	return 0;
}
log.push(unsetLocal() && 0);
unsetLocal;
// What a call passes runs once, where a local copies it or nothing reads it.
(function (value) {
	(function (unused) {
		log.push("body");
	})(
		(function () {
			log.push(value);
		})()
	);
})("once");
log.push(
	typeof ((copied) => {
		var local = copied;
		var local = local;
		return log;
	})(log.push("copied"))
);
// An update passed runs before what the function reads after it.
(function () {
	var count = log.length;
	(function (before) {
		var pair = [before, 1],
			after = count;
		log.push(pair);
		log.push(after);
	})(count++);
})();
console.log(log.join());
