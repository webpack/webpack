it("should require through the CommonJS handlers' path overloads", () => {
	expect(pathRequire("./a")).toBe("a");
	const flag = Math.random() < 2;
	expect(pathRequire(flag ? "./a" : "./b")).toBe("a");
	expect(typeof pathRequire.resolve("./b")).not.toBe("undefined");
	expect(typeof pathRequire.cache).toBe("object");
	expect(typeof pathRequire).toBe("function");
});

it("should require through the AMD handlers' path overloads", (done) => {
	pathAmdRequire(["./a"], (a) => {
		expect(a).toBe("a");
		done();
	});
});

it("should walk function arguments through the AMD handler's path overload", () => {
	const called = typeof pathFunction === "function";
	if (called) {
		pathFunction(
			function (a) {
				return a;
			},
			(b) => b
		);
	}
	expect(called).toBe(false);
});

it("should define through the AMD define handler's path overload", () => {
	expect(require("./c")).toBe("ac");
});

it("should give a dynamic import's node and its deprecated object in the tag data", async () => {
	const namespace = await import("./a");
	expect(namespace.default).toBe("a");
	expect(IMPORT_SETTINGS_PROBE).toBe("true:ImportExpression");
});
