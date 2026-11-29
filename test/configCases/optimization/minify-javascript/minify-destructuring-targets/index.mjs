export function assign(array) {
	let value = { valueOf: () => array.length };
	[value] = array;
}

it("loads the minified module and preserves the destructuring target", () => {
	expect(() => assign([1])).not.toThrow();
});
