// A body standing in its call's place ends at an exit whose test is known only
// by what it runs, and an emptied call in it prints nothing.
const log = [];
const push = (value) => log.push(value);
function either(value) {
	(() => {
		if (value || !0) return;
		push("never");
	})();
	push("either");
}
function valued(value) {
	(() => {
		if (value || !0) return push("valued");
		push("never");
	})();
}
function nested() {
	(() => {
		(function (first, second) {
			if (2) return;
			push("never");
		})(1);
	})();
	push("nested");
}
either(0);
either(1);
valued(0);
valued(1);
nested();
console.log(log.join());
