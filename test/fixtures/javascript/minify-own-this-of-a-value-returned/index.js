// A value a function called in place stores and returns still reads that
// function's own `this`, `arguments` and name.
const log = [];
const note = (value) => log.push(String(value));
var kept;
function outer(first, second) {
	note(
		(function () {
			kept = arguments.length;
			return kept;
		})()
	);
	note(
		(function () {
			kept = [arguments[0]];
			return kept;
		})(7).length + kept[0]
	);
	note(
		(function () {
			var plain = this === undefined || this === globalThis;
			return [plain];
		})()[0]
	);
	note(
		(function own() {
			kept = typeof own;
			return kept;
		})()
	);
	note(
		(function (self) {
			self.held = 1;
			return self;
		})(this).held
	);
	note(
		(() => {
			kept = arguments.length;
			return kept;
		})()
	);
	return first + second;
}
note(outer.call({}, 1, 2));
console.log(log.join());
