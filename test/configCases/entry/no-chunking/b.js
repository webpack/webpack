import fs from "fs";

it("should include all async imports in the main chunk", async () => {
	expect((await import("./async")).default).toEqual(42);
	expect((await (await import("./async")).nested()).default).toEqual(43);
	const source = fs.readFileSync(__filename, "utf-8");
	// joined in a call, so the needle is no literal of this file
	const needle = (...parts) => parts.join("");
	expect(source).toContain(needle("ASYNC_", "CHUNK_MARKER"));
	expect(source).toContain(needle("NESTED_", "CHUNK_MARKER"));
	// a minimizer drops the comments; `process` is no global on the web target
	if (!__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		expect(source).toContain("This is the async chunk");
		expect(source).toContain("This is the nested async chunk");
	}
});
