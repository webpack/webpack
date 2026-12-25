// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`).

it("should keep the runtime form where a binary is shared with a reader", () => {
	const read = (name) =>
		fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");

	// The one loader that reads the public path still reads it: the binary is
	// also read with `readFile`, which addresses it against the chunk instead.
	expect(read("fetching.mjs")).toMatch(/__webpack_require__\.p \+/);
	expect(read("fetching.mjs")).not.toMatch(/cdn\.mixed\.example\.com\/[\w-]+\.wasm/);
	expect(read("noding.mjs")).toMatch(/new URL\(/);
});
