const fs = require("fs");

let external;
let partial;
try {
	external = require("external");
} catch (_err) {
	// the external doesn't exist, only the emitted code matters
}
try {
	partial = require("partial");
} catch (_err) {
	// a record without `amd` and `root` must still build
}

it("should escape placeholder values inside string literals", () => {
	expect(external).toBeUndefined();
	expect(partial).toBeUndefined();
	const source = fs.readFileSync(__filename, "utf8");
	// a minimizer picks the quotes that need no escape, so match the value
	const literal = (value) =>
		`(?:"${value.replace(/"/g, '\\\\"')}"|'${value}'|\`${value}\`)`;
	expect(source).toMatch(
		new RegExp(`require\\(\\s*${literal('external-a"b')}\\s*\\)`)
	);
	expect(source).toMatch(
		new RegExp(`require\\(\\s*${literal('partial-a"b')}\\s*\\)`)
	);
	expect(source).toMatch(
		new RegExp(
			`(?:\\.Library|\\[["'\`]Library["'\`]\\])\\[\\s*${literal('a"b')}\\s*\\]\\s*=\\s*[\\w$]+\\(`
		)
	);
	if (process.env.WEBPACK_TEST_MINIMIZE) return;
	expect(source).toContain('require("external-a\\"b")');
	expect(source).toContain('require("partial-a\\"b")');
	expect(source).toContain('root["Library"]["a\\"b"] = factory(');
});
