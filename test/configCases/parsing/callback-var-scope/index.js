import { a } from "./a.js";

it("should let a var in a require.ensure callback shadow an import", (done) => {
	require.ensure([], function () {
		if (true) {
			var a = "LOCAL";
		}
		expect(a).toBe("LOCAL");
		done();
	});
	expect(a).toBe("IMPORTED");
});

it("should let a var in an AMD require callback shadow an import", (done) => {
	require(["./b.js"], function () {
		var a = "LOCAL";
		expect(a).toBe("LOCAL");
		done();
	});
	expect(a).toBe("IMPORTED");
});
