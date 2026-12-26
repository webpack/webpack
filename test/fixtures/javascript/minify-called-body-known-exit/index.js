// A call standing as its body runs nothing past an exit whose test is known.
const log = [];
const push = (value) => log.push(value);
function first() {
	(function () {
		push("a");
		if (2) return;
		return push("never");
	})();
	push("b");
}
function template() {
	(() => {
		if (`x${0}`) {
			return;
		}
		return push("never");
	})();
	push("c");
}
function unset() {
	!(function () {
		var value;
		if (!value) {
			return;
		}
		return push("never");
	})();
	push("d");
}
function untaken() {
	(() => {
		if (0) return;
		return push("e");
	})();
}
first();
template();
unset();
untaken();
console.log(log.join());
