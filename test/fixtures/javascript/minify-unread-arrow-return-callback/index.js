((unused, callback) => {
	return callback();
})(0, () => console.log("effect"));

((unused, callback) => {
	return callback();
})(0, () => {
	console.log("before error");
	throw new Error("stop");
});
