// both contexts cover the same files of the same directory with the same regexp
const context = require.context("./d", true, /^\.\/.*\.js$/);
const toUrl = (name) => new URL("./d/" + name + ".js", import.meta.url);

it("should keep a new URL() context apart from a require.context over the same files", () => {
	expect(context("./a.js")).toBe("a");
	expect(toUrl("a").href).toMatch(/^file:\/\/.*\/[0-9a-f]+\.js$/);
});
