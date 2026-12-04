const a = require("./a");
let b;
let c;
if (process.env.TEST_CASE !== "create") {
	b = require("./b");
}
if (
	process.env.TEST_CASE === "read-two" ||
	process.env.TEST_CASE === "merge-two" ||
	process.env.TEST_CASE === "update-two"
) {
	c = require("./c");
}

const expectModuleIdInSource = (source, id) => {
	expect(source).toMatch(new RegExp("/\\*\\*\\*/ " + id + "\\n"));
};

it(
	"should handle modules missing from synced ids in " + process.env.TEST_CASE,
	() => {
		expect(a).toBe("a");
		if (process.env.TEST_CASE === "create") return;

		expect(b).toBe("b");
		const hasTwo =
			process.env.TEST_CASE === "read-two" ||
			process.env.TEST_CASE === "merge-two" ||
			process.env.TEST_CASE === "update-two";
		if (hasTwo) {
			expect(c).toBe("c");
		}

		const fs = __non_webpack_require__("fs");
		const path = __non_webpack_require__("path");
		const source = fs.readFileSync(
			path.join(__dirname, "bundle" + __STATS_I__ + ".js"),
			"utf-8"
		);
		expect(source).not.toMatch(/\/\*\*\*\/ undefined\n/);

		const ids = JSON.parse(
			fs.readFileSync(path.join(__dirname, process.env.IDS_FILE), "utf-8")
		);
		expect(typeof ids["./a.js"]).toBe("number");
		expectModuleIdInSource(source, ids["./a.js"]);

		if (process.env.TEST_CASE.startsWith("read-")) {
			expect(ids).not.toHaveProperty("./b.js");
			expect(ids).not.toHaveProperty("./c.js");
		} else {
			expect(typeof ids["./b.js"]).toBe("number");
			expectModuleIdInSource(source, ids["./b.js"]);
			if (hasTwo) {
				expect(typeof ids["./c.js"]).toBe("number");
				expectModuleIdInSource(source, ids["./c.js"]);
			}
		}
	}
);
