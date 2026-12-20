const a = require("./a");

const expectModuleIdInSource = (source, id) => {
	expect(source).toMatch(new RegExp("/\\*\\*\\*/ " + id + "\\n"));
};

if (process.env.SYNC_MISSING) {
	it("should assign ids to modules missing from the synced file", () => {
		expect(a + require("./b") + require("./c")).toBe("abc");

		const fs = __non_webpack_require__("fs");
		const path = __non_webpack_require__("path");
		const ids = JSON.parse(
			fs.readFileSync(path.join(__dirname, "missing-module-ids.json"), "utf-8")
		);
		const source = fs.readFileSync(
			path.join(__dirname, "bundle" + __STATS_I__ + ".js"),
			"utf-8"
		);

		expect(typeof ids["./missing.js"]).toBe("number");
		expect(source).not.toMatch(/\/\*\*\*\/ undefined\n/);
		for (const name of ["./a.js", "./b.js", "./c.js"]) {
			expect(typeof ids[name]).toBe("number");
			expectModuleIdInSource(source, ids[name]);
		}
	});
} else {
	it("should create records without the missing modules", () => {
		expect(a).toBe("a");
	});
}
