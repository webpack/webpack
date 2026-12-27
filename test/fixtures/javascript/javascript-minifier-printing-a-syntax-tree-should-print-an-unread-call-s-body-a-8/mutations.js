function scalar(a) {
	if (a) return 1;
	return 2;
}
var save = console.log;
Object.defineProperty(console, "log", {
	configurable: true,
	get: function () {
		scalar = function () {
			return 9;
		};
		return save;
	}
});
console.log(scalar(0));
delete console.log;
console.log = save;
function pinned(a) {
	if (a) return "on";
	return "off";
}
console.log(eval("pinned(0)"), pinned(1));
