(function (read) {
	console.log(read());
})(function () {
	return (console.log("step"), 3);
});
