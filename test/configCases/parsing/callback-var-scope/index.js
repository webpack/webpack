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

it("should keep a function in a block of a strict require.ensure callback in that block", (done) => {
	require("./sloppy.js")((value) => {
		expect(value).toBe("ONLY");
		done();
	});
});

it("should keep an AMD require parameter that a var redeclares", (done) => {
	require(["require"], function (require) {
		// eslint-disable-next-line no-redeclare
		var require;
		expect(require("./only.js")).toBe("ONLY");
		done();
	});
});

it("should keep a function declaration that replaces an AMD require parameter", (done) => {
	require(["require"], function (require) {
		function require(request) {
			return `local ${request}`;
		}
		expect(require("./not-a-module")).toBe("local ./not-a-module");
		done();
	});
});
