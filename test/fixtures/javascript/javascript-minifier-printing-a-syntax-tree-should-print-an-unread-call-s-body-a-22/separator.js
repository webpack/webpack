function values(p) {
	var a = p + 0,
		b = p + 10;
	return [a, a, b, b].join({
		toString() {
			console.log("separator");
			return "|";
		}
	});
}
console.log(values(1));
