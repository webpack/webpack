function hoisted() {
	var t = (h(), 4);
	return t + 1;
	function h() {
		console.log("in", t);
	}
}
hoisted();

it("should preserve minified program behavior", () => {
	expect(console.read()).toEqual(["in", undefined]);
});
