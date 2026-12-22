exports.Point = Point;
exports.run = run;
exports.free = free;
exports.unused = "unused";
exports.usedExports = __webpack_exports_info__.usedExports;
function Point() {
	this.x = 1;
}
function run() {
	return typeof this;
}
function free() {
	return "free";
}
