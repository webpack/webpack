function c() {
	console.log("c");
	return callable
		? function () {
				console.log("called");
				return 7;
			}
		: 9;
}
function d() {
	console.log("d");
}
