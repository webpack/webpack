function build() {
	function noop() {}
	noop();
	return noop;
}
console.log(typeof build());
