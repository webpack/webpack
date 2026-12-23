function prefix() {
	console.log("prefix");
	if (abrupt) throw new Error("prefix");
}
function test() {
	console.log("test");
	return branch;
}
function body() {
	console.log("body");
}
function fallback() {
	console.log("fallback");
}
