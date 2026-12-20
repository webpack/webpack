it("should list a directory whose name holds a # without a sibling of the part before it", () => {
	const context = require.context("./only#2", false, /\.js$/);
	expect(context.keys()).toEqual(["./a.js"]);
	expect(context("./a.js")).toBe("only#2/a");
	const load = (name) => require("./only#2/" + name + ".js");
	expect(load("a")).toBe("only#2/a");
});

it("should list only a directory whose name holds a #, not the one named by the part before it", () => {
	const context = require.context("./proj#1", false, /\.js$/);
	expect(context.keys()).toEqual(["./a.js"]);
	expect(context("./a.js")).toBe("proj#1/a");
	const load = (name) => require("./proj#1/" + name + ".js");
	expect(load("a")).toBe("proj#1/a");
	expect(() => load("other")).toThrow("Cannot find module './other.js'");
});
