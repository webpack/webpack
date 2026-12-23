class Array {}
class Error {}
class Object {}
class Promise {}
class Set {}
class Symbol {}

it("should load a chunk when the entry declares its own builtins", () => {
	expect(
		[Array, Error, Object, Promise, Set, Symbol].map((c) => c.name)
	).toEqual(["Array", "Error", "Object", "Promise", "Set", "Symbol"]);

	return import("./lazy").then((ns) => {
		expect(ns.default).toBe("leaf lazy");
	});
});
