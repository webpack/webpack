// A function called in place with no receiver reads its own `this`, `arguments`,
// `new.target` and name, also through a name that holds what it returns.
const log = [];
const note = (value) => log.push(JSON.stringify(value));
function outer(first, second) {
	var none, one, spelled;
	note(
		(function () {
			var root = typeof this === "object" ? this : {};
			return { root };
		})().root === this
	);
	note(
		(function () {
			var root = this || {};
			return { root };
		})().root === this
	);
	note(
		(function () {
			var held = this && this.held;
			return { held };
		})()
	);
	note(
		(function () {
			var held = this && this.held;
			return { held };
		})(5)
	);
	note(
		(function () {
			none = arguments.length;
			return none;
		})()
	);
	note(
		(function () {
			one = arguments.length;
			return one;
		})(5)
	);
	note(
		(function own() {
			spelled = typeof own;
			return spelled;
		})()
	);
	// An argument passed reads the `this` around the call.
	note(
		(function (self) {
			self.seen = 1;
			return self;
		})(this).seen
	);
	// An arrow reads the `this` and `arguments` around it.
	note(
		(() => {
			var held = this.held;
			return [held, arguments.length];
		})()
	);
	return [first, second, none, one, spelled];
}
note(outer.call({ held: 9 }, 1, 2));
function Built() {
	note(
		(function () {
			var target = new.target;
			return [target === undefined];
		})()
	);
}
new Built();
console.log(log.join());
