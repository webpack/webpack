console.log(join(first, second, function () {
	trace.push("last call");
	return "three";
}));
console.log(JSON.stringify(trace));
