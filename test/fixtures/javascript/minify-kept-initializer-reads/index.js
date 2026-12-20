function hoisted() {
	var t = (h(), 4);
	return t + 1;
	function h() {
		console.log("in", t);
	}
}
hoisted();
