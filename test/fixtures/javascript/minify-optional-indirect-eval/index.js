var scope = "global";
function read() {
	var scope = "local";
	return [(0, eval)?.("scope"), (0, eval)("scope"), eval("scope")];
}
console.log(read().join());
