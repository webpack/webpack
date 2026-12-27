(function (read) {
	console.log(read());
})(function () {
	return (console.log("step"), /*! kept */ 3);
});
console.log("after");
