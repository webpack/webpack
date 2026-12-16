if (false) {
	var first = console.log("unreachable");
} else {
	console.log(first);
}

if (true) {
	console.log(second);
} else {
	var second = console.log("unreachable");
}

if (globalThis.takeBranch) {
	var active = console.log("conditional");
} else {
	console.log(active);
}
console.log(active);
