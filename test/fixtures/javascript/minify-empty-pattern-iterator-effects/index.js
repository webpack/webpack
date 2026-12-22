function unpack(source) {
	var [] = source;
	({} = {});
}
unpack({
	[Symbol.iterator]() {
		console.log("open");
		return [][Symbol.iterator]();
	}
});
