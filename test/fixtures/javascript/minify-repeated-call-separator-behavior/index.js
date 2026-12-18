let tick = 0;
globalThis.x = function () {
	console.log("x");
	return tick++ & 1;
};
globalThis.y = function () {
	console.log("y");
	return tick++ & 1;
};
console.log((x() && true) || y());
console.log((y() && true) || x());
console.log("end");
function pick() {
	return globalThis.tick;
}
console.log(pick() || false);
console.log(pick() || false);
delete globalThis.x;
delete globalThis.y;
