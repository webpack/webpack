import fs from "fs";

it("should not install the full hash for a worker chunk name nothing loads", async () => {
	const { value } = await import(/* webpackChunkName: "async" */ "./async");
	expect(value).toBe("async");

	const bundle = fs.readFileSync(__filename, "utf8");
	expect(bundle).toContain(`${"__webpack_require__"}.u = `);
	expect(bundle).not.toContain(`${"__webpack_require__"}.h = `);
});
