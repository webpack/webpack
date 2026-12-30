function read(probe) {
	var before = 1;
	while (probe.value && false) {
		var missing;
	}
	var after = 2;
	return [before, missing, after];
}
console.log(read({
	get value() {
		console.log("read");
		return true;
	}
}));
