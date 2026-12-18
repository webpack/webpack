"use strict";
var log = [];
function hoisted(e) {
	return (
		(function (event) {
			var target = event.target;
			return (target && target !== "_self") || event.meta;
		})(e) || log.push("none")
	);
}
function intoFirstVar(e) {
	var seen = e.seen,
		ready =
			!seen ||
			(function () {
				var test = { count: e.count };
				test.count++;
				return test.count > 1;
			})();
	return ready;
}
function shadowsGlobal(e) {
	return (
		(function (v) {
			var name = v.name;
			return name + name;
		})(e) + typeof name
	);
}
function captured(e) {
	return (function (v) {
		var kept = v.kept;
		return function () {
			return kept;
		};
	})(e)();
}
function inLoop(e) {
	var total = 0;
	for (var i = 0; i < 3; i++) {
		total += (function (v) {
			var sum = v + i;
			return sum * sum;
		})(e);
	}
	return total;
}
function readsOwnValue() {
	var out = [];
	for (var i = 0; i < 2; i++) {
		out.push(
			(function () {
				var seen = [seen, i];
				return seen.join("/");
			})(),
			(function () {
				var kind = [typeof kind, i];
				return kind.join("/");
			})()
		);
	}
	return out.join();
}
function readsOwnName(e) {
	return (function named() {
		var kind = typeof named;
		kind += "!";
		return kind + e;
	})();
}
log.push(
	hoisted({ target: "_blank" }),
	hoisted({ target: "_self", meta: 0 }),
	intoFirstVar({ seen: 1, count: 1 }),
	intoFirstVar({ seen: 0 }),
	shadowsGlobal({ name: "x" }),
	captured({ kept: 3 }),
	inLoop(1),
	readsOwnValue(),
	readsOwnName(1)
);
console.log(log.join());
