function written() {
	var value = void 0;
	function write() {
		value = 1;
	}
	write();
	return value === void 0;
}
console.log(written());
