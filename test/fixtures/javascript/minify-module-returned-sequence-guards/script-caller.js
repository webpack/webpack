function readCaller() {
	console.log(readCaller.caller === null);
}
(function (read) {
	console.log(read());
})(function () {
	return (readCaller(), 3);
});
