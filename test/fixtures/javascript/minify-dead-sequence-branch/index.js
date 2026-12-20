function check() {
	var calls = 0;
	if ((++calls, false)) {
		if (calls) var unused = console.log("unreachable");
	}
	return [calls, unused];
}
function live() {
	var calls = 0;
	if ((++calls, true)) {
		if (calls) var used = "live";
	}
	return used;
}
console.log(check(), live());
