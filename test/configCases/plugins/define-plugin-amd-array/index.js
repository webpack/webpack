it("should load an AMD require array given by a defined identifier", done => {
	require(DEPS, function (a, b) {
		expect(a).toBe("a");
		expect(b).toBe("b");
		done();
	});
});

it("should load an AMD define array given by a defined identifier", () => {
	expect(require("./module")).toBe("ab");
});

it("should keep an AMD array with an expression item valid", () => {
	const load = () => require(MIXED);
	expect(typeof load).toBe("function");
});

it("should resolve a local module from a conditional or defined define array", () => {
	expect(require("./local")).toEqual(["local", "local"]);
});

it("should keep a conditional require array with an expression item", done => {
	const flag = Math.random() > 2;
	require(true ? ["./a", flag ? "./a" : "./b"] : [], function (a, b) {
		expect(a + b).toBe("ab");
		done();
	});
});

it("should evaluate the condition of a conditional define array", () => {
	expect(require("./side-effect")).toBe("a1");
});

it("should give the module's exports to a defined require array", () => {
	const namespace = require("./exports");
	return namespace.result.then(([exports, req]) => {
		expect(exports).toBe(namespace);
		expect(req).toBe("function");
	});
});

it("should load a defined define array whose item offsets fall in its name", () => {
	expect(require("./padded")).toBe("ab");
});

it("should load a defined define array whose item offsets equal its name", () => {
	expect(require("./exact")).toBe("a");
});
