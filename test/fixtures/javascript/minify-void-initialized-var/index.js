function log(value) {
	console.log(value);
	return value;
}
function voided() {
	var empty = (log("first"), void log("second"));
	empty && empty[0];
	if (empty) log("never");
}
function zero() {
	var count = (log("zero"), 0);
	return count ? "set" : "unset";
}
function written(flag) {
	var value = void 0;
	if (flag) value = "written";
	value && log(value);
}
function redeclared() {
	var twice = void 0;
	var twice = log("again");
	twice && log("read");
}
function truthy() {
	var set = (log("truthy"), 1);
	set && log("kept");
}
voided();
console.log(zero());
written(true);
redeclared();
truthy();
