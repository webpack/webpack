function same(value) {
	switch (value) {
		case 1:
			return value;
		default:
			console.log("default");
	}
	return value;
}
function different(value) {
	switch (value) {
		case 1:
			return 2;
		default:
			console.log("default");
	}
	return value;
}
function changes(value) {
	switch (value) {
		case 1:
			return value;
		default:
			value = 4;
	}
	return value;
}
console.log(same(1), same(3), different(1), different(3), changes(1), changes(3));
