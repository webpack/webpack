const fs = require("fs");

it("should escape line separators in module ids and context maps", () => {
	expect(require("./a.js?\u2028\u2029")).toBe(1);
	const ctx = require.context("./dir", false, /\.js$/);
	expect(ctx.keys()).toEqual(["./x\u2028y"]);
	expect(ctx("./x\u2028y")).toBe(2);
	const source = fs.readFileSync(__filename, "utf8");
	expect(/[\u2028\u2029]/.test(source)).toBe(false);
});
