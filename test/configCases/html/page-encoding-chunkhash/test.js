const fs = require("fs");
const path = require("path");

/**
 * @param {string} dir the output directory
 * @returns {string} the stylesheet it holds
 */
const stylesheetIn = (dir) => {
	const name = fs.readdirSync(dir).find((file) => /\.css$/.test(file));
	return fs.readFileSync(path.join(dir, name), "utf8");
};

it("should name a stylesheet anew once a UTF-16 page marks it", () => {
	const root = __dirname.endsWith("utf16")
		? path.dirname(__dirname)
		: __dirname;
	const utf8 = fs.readdirSync(root).find((file) => /\.css$/.test(file));
	const utf16 = fs
		.readdirSync(path.join(root, "utf16"))
		.find((file) => /\.css$/.test(file));
	expect(stylesheetIn(root)).not.toContain("@charset");
	expect(stylesheetIn(path.join(root, "utf16"))).toMatch(/^@charset "UTF-8";/);
	expect(utf16).not.toBe(utf8);
});
