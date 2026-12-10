import fs from "fs";
import path from "path";

it("should instantiate wasm from chunks at both depths", async () => {
	const [flat, deep] = await Promise.all([
		import(/* webpackChunkName: "flat" */ "./flat"),
		import(/* webpackChunkName: "deep" */ "./deep")
	]);

	expect(flat.run()).toBe(42);
	expect(deep.run()).toBe(84);
});

it("should hand the baked url straight to the loader", () => {
	// The call site already resolved against `import.meta.url`, so the node backend
	// must not wrap it a second time.
	const runtime = fs.readFileSync(
		path.join(__STATS__.children[0].outputPath, "bundle0.mjs"),
		"utf8"
	);

	if (__MINIFIED__) {
		// The minifier may rename the destructured `readFile` binding.
		const alias = /readFile:([\w$]+)/.exec(runtime);
		const name = (alias ? alias[1] : "readFile").replace(/\$/g, "\\$");
		expect(runtime).toMatch(new RegExp(`[^\\w$.]${name}\\([\\w$]+,`));
		expect(runtime).not.toMatch(new RegExp(`[^\\w$.]${name}\\(new URL\\(`));
	} else {
		expect(runtime).toContain(`readFile(${"wasmModuleUrl"},`);
		expect(runtime).not.toContain(`readFile(new URL(${"wasmModuleUrl"}`);
	}
});

it("should reference the wasm binary in the expected form", () => {
	const source = fs.readFileSync(
		path.join(__STATS__.children[0].outputPath, __WASM_CHUNK__),
		"utf8"
	);

	expect(source).toMatch(__WASM_REF__);
});
