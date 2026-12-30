console.log((function (value) {
	const read = () => value;
	try {
		throw 2;
	} catch (value) {
		return [read(), value, value];
	}
})(1));
