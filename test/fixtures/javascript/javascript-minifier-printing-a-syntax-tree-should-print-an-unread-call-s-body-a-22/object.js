function values(p) {
	var a = {
			toString() {
				console.log("coerce");
				return p;
			}
		},
		b = p + 10;
	return [a, a, b, b].join();
}
console.log(values(1));
