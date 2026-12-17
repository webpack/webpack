it("preserves the last value of a sequence returned by a moved function", () => {
	let total = 1;
	(function (read) {
		total += read();
	})(function () {
		return (total = 2), 1;
	});
	expect(total).toBe(2);
});
