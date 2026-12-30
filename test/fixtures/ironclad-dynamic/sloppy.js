// What only code outside strict mode does.
exports.functionsOfIf = () => {
	const seen = [];
	(function () {
		seen.push(f());
		if (true)
			function f() {
				return "inner";
			}
		seen.push(f());
		if (false);
		else
			function f() {
				return "other";
			}
		seen.push(f());
		function f() {
			return "outer";
		}
	})();
	return seen;
};
exports.callers = () => {
	function callee(ask) {
		return ask ? callee.caller && callee.caller.name : callee.arguments.length;
	}
	function plain() {
		return callee(true);
	}
	function evaluated() {
		return eval("callee(true)");
	}
	function counted() {
		return callee(false, 1, 2);
	}
	const held = {
		valueOf: function own() {
			return own.caller === null ? 1 : 2;
		}
	};
	return [plain(), evaluated(), counted(), Number(held)];
};
exports.assignedLate = () => {
	const run = (0, eval)(
		"(function () { 'use strict'; lateName = (delete globalThis.lateName, 5); })"
	);
	globalThis.lateName = 1;
	try {
		run();
		return "assigned";
	} catch (err) {
		return err.name;
	} finally {
		delete globalThis.lateName;
	}
};
