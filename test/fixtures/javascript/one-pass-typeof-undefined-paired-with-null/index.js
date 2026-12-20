function missing(value) {
	return typeof value === "undefined" || value === null;
}
function present(value) {
	return null !== value && "undefined" != typeof value;
}
function guarded(value) {
	if (typeof value !== "undefined" && value !== null) return value.length;
	return -1;
}
function undeclared() {
	return typeof notDeclaredAnywhere === "undefined" || notDeclaredAnywhere === null;
}
var values = [undefined, null, 0, "", "set"];
console.log(values.map(missing), values.map(present), values.map(guarded), undeclared());
