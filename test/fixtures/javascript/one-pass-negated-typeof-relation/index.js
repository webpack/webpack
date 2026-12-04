function missing() {
	return !(typeof notDeclaredAnywhere < "u");
}
function present() {
	return !(typeof notDeclaredAnywhere > "u");
}
function spelled() {
	return !(typeof notDeclaredAnywhere !== "undefined");
}
function tested(log) {
	if (!(typeof console < "u")) log.push("no console");
	return log;
}
function added() {
	return 1 + !(typeof notDeclaredAnywhere < "u");
}
console.log(missing(), present(), spelled(), tested([]), added());
