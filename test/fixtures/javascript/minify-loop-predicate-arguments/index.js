function visit(available) {
	arguments[0] = function () { console.log("override"); return false; };
	for (const key of ["key"]) {
		if (available(key)) throw new Error("unexpected predicate");
	}
	function available(key) {
		return key && key !== "";
	}
}
visit(null);
