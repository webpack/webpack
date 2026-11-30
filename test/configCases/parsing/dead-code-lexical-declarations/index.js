var x = "outer";
var C = "outer";

it("should keep let, const and class declarations after a return in scope", () => {
	let readX;
	let readY;
	let readC;
	/**
	 * @returns {void}
	 */
	function f() {
		readX = () => x;
		readY = () => y;
		readC = () => C;
		return;
		// eslint-disable-next-line no-unreachable
		let x = "inner";
		const { y } = { y: "inner" };
		class C {}
	}
	f();
	expect(readX).toThrow(ReferenceError);
	expect(readY).toThrow(ReferenceError);
	expect(readC).toThrow(ReferenceError);
	expect(x).toBe("outer");
	expect(C).toBe("outer");
});
