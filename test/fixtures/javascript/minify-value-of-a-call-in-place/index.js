// A call of a function written in place prints as what the function gives,
// after what it is passed runs, and as the calls it runs where nobody reads it.
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function returns(a, b) {
	var picked = (function () {
		if (a) return 1;
		return b;
	})();
	return picked + 1;
}
note(returns(1, 5));
note(returns(0, 5));
function either(a, b) {
	return a || (function () {
		if (b) return 1;
		return 2;
	})();
}
note(either(0, 1));
note(either(0, 0));
function passed(a) {
	return (function (first, second) {
		if (a) return 3;
		return 2;
	})(note("passed"), a);
}
note(passed(1));
// What reads a name of the function, or its `this`, stays in it.
function own(a) {
	return (function () {
		var local = note("local");
		return a ? local : note(local);
	})();
}
note(own(1));
note(
	(function () {
		return typeof this === "undefined" ? 1 : arguments.length + 2;
	})(1, 2)
);
note(typeof (function self(again) {
	return again ? self : 1;
})(1));
// Unread, it leaves the calls, in the order they run.
function runs(a) {
	if (a)
		(function (skipped) {
			note("one");
			return note("two");
		})(note("zero"));
	else note("none");
}
runs(1);
runs(0);
// Its `var`s stand in the body where they print shorter than as parameters.
function counts() {
	note("before");
	(function () {
		var count = 1;
		keep(function () {
			return count++;
		});
		return note("counted");
	})();
	note("after");
}
var kept = [];
function keep(callback) {
	kept.push(callback);
}
counts();
counts();
note([kept[0](), kept[0](), kept[1]()].join());
// Literals passed to an operation: only what may throw stays.
function attempt(run) {
	try {
		run();
		note("none");
	} catch (error) {
		note(error.name);
	}
}
attempt(function () {
	(function (a, b) {
		return a - b;
	})("x", 1);
});
attempt(function () {
	(function (a, b) {
		return b in a;
	})(1, "x");
});
// A class running nothing by now goes with its comma.
{
	class Unread {
		static {
			(() => {
				const unread = 0;
			})();
		}
	}
	note("after a class");
}
// Exits giving one value share it.
var target = {
	run: function (on) {
		if (!on) return this;
		note("on");
		var item = note("item");
		(function (value) {
			note(value);
			note(value);
		})(item);
		return this;
	}
};
note(target.run(0) === target && target.run(1) === target);
// The name a folded `typeof` read last goes, a comment keeping its `var`.
function folded(value) {
	var local = !value;
	let nothing = void local;
	note(typeof nothing);
	local;
}
folded(1);
folded(0);
function commented(value) {
	/*! kept */
	var local = !value;
	let nothing = void local;
	note(typeof nothing);
	local;
}
commented(1);
commented(0);
// A choice opening a statement takes `!`.
function opens() {
	(function () {
		note("called");
	})()
		? note("wrong")
		: note("right");
}
opens();
opens();
note(
	(function (value) {
		return value;
	})(target) === target
);
console.log(log.join("|"));
