var h = function () {
	console.log("original");
};
function g() {
	h = function (value) {
		console.log("replacement " + value.y);
	};
	return 1;
}
