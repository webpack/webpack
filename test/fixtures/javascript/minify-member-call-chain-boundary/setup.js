function expect(value) {
	return {
		toBe: function (expected) {
			console.log(value, expected);
		}
	};
}
