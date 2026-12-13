const fs = require("node:fs");
const path = require("node:path");

const outputPath = __STATS__.children[__STATS_I__].outputPath;
const source = fs.readFileSync(
	path.join(outputPath, `bundle${__STATS_I__}.js`),
	"utf-8"
);

// A pattern, so the phrase never appears verbatim in this file, which is itself
// embedded into the bundle being inspected; a minimizer renames and re-quotes.
const ext = (name) =>
	new RegExp(`exports\\s*=\\s*require\\(["'\`]${name}["'\`]\\)`);
const prefixed = (name) => `${"node"}:${name}`;

it("should resolve the node built-ins at runtime regardless of the prefix", () => {
	expect(typeof fs.readFileSync).toBe("function");
	expect(typeof path.join).toBe("function");
});

if (__STATS_I__ === 0) {
	it("should strip the `node:` prefix when the target lacks support", () => {
		expect(source).toMatch(ext("fs"));
		expect(source).toMatch(ext("path"));
		expect(source).not.toMatch(ext(prefixed("fs")));
		expect(source).not.toMatch(ext(prefixed("path")));
	});
} else {
	it("should keep the `node:` prefix verbatim when the target supports it", () => {
		expect(source).toMatch(ext(prefixed("fs")));
		expect(source).toMatch(ext(prefixed("path")));
	});
}
