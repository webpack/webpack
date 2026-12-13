if (console.log("outer") === undefined) {
	console.log("before");
	if (!function () {
		console.log("test");
	}()) console.log("after");
}
