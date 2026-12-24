var held = "outer";
(function (kind, value) {
	switch (kind) {
		case 1:
			held = value;
			break;
		case 2:
			var held = kind;
	}
})(1, "inner");
(function (kind, value) {
	switch (kind) {
		case 1:
			held = value;
			break;
		default:
			var held = kind;
	}
})(1, "default");
(function (kind, value) {
	if (kind) {
		held = value;
	} else {
		var held = kind;
	}
})(1, "branch");
console.log(held);
