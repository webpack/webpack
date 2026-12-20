console.log(delete (function () {
	console.log("side effect");
	return 7;
})());
