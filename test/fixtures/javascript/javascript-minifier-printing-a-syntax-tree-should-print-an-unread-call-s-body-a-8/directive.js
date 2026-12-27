function scalar(a) {
	if (a) return "yes";
	return "no";
}
("use strict");
console.log(scalar(1), scalar(0));
function loose() {
	function removed(a) {
		if (a) return 1;
		return 2;
	}
	("use strict");
	return [removed(0), this === void 0];
}
console.log(loose().join("|"));
