var log = [];
function returned(target) {
	var value = target.x;
	return value !== null && value !== undefined;
}
function tested(target) {
	var value = target.x;
	if (value !== null && value !== undefined) log.push("set");
}
function guarded(target) {
	var value = target.read();
	if (value === null || value === void 0) return;
	log.push("guarded");
}
function declared(target) {
	var value = target.x,
		known = value !== null && typeof value !== "undefined";
	log.push(known);
}
var targets = [
	{ x: 0, read: function () { return null; } },
	{ x: null, read: function () { return 1; } },
	{ read: function () {} }
];
for (var i = 0; i < targets.length; i++) {
	log.push(returned(targets[i]));
	tested(targets[i]);
	guarded(targets[i]);
	declared(targets[i]);
}
console.log(log.join());
