function read(source, show) {
	var value = source.shift();
	if (false) {
		console.log("never");
	}
	return show(value);
}
read([1, 2], console.log);
