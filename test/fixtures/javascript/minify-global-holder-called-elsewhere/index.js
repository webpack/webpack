{
	const f = function () {};
	function G() {
		return f;
	}
	var first = G();
	console.log(first === this.G());
}
