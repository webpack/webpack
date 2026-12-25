// A function called in place prints as an arrow taking its `var`s and running
// expressions, so a call in it whose function declares a local stays a call.
const log = [];
const push = (value) => log.push(value);
var literal = (function () {
	var api = {};
	(function () {
		var size = 2;
		api.size = size;
	})();
	return api;
})();
const read = (() => {
	const api = { inner: { name: "read" } };
	(() => {
		var inner = api.inner;
		push(inner.name);
	})();
	return api;
})();
var looped = (function () {
	var api = { keys: ["a", "b"] };
	(function () {
		var keys = api.keys;
		for (var i = 0; i < keys.length; i++) push(keys[i]);
	})();
	return api;
})();
var negated = (function () {
	var api = {};
	!(function () {
		var made = push("negated");
		api.first = made;
		api.second = made;
	})();
	return api;
})();
var left = (function () {
	var api = {};
	(function () {
		if (log.length > 100) return;
		var made = push("left");
		api.twice = made + made;
	})();
	push("between");
	return api;
})();
// A `var` declared twice names no parameter twice.
var twice = (function () {
	var api = 0;
	var api = { size: log.length };
	push("twice");
	return api;
})();
var again = (function () {
	var api = { first: log.length },
		api = [api];
	push("again");
	return api;
})();
// One whose value nothing reads runs all the same, whatever it returns.
!(function () {
	var app = { name: "literal" };
	push(app.name);
	return !0;
})();
void (function () {
	var app = { name: "number" };
	push(app.name);
	return 1;
})();
+(function () {
	var app = ["name"];
	push(app[0]);
	return app;
})();
(function () {
	var app = "statement";
	push(app);
	return app;
})();
!(() => {
	const app = { name: "arrow" };
	push(app.name);
	return { app };
})();
(function () {
	var app = "first";
	push(app);
	return app;
})(),
	(function () {
		var app = "second";
		push(app);
		return "value";
	})();
var last =
	((function () {
		var app = "comma";
		push(app);
		return {};
	})(),
	(function () {
		var app = { name: "last" };
		push(app.name);
		return app;
	})());
// A call reads nothing of a `return` that goes with its reads.
function ended() {
	var held = push("held");
	function end() {
		push("end");
		return void held;
	}
	return end();
}
push(typeof ended());
push(
	JSON.stringify([literal, read, looped, negated, left, twice, again, last])
);
console.log(log.join());
