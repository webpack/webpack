it("should run wasm in a classic worker", async () => {
	const worker = new Worker(new URL("./worker.js", import.meta.url), {
		type: "classic",
		name: "classic-worker"
	});
	worker.postMessage(20);
	const result = await new Promise((resolve) => {
		worker.onmessage = (event) => {
			resolve(event.data);
		};
	});
	expect(result).toBe(42);
	await worker.terminate();
});

it("should keep the analyzable wasm url outside the classic worker", async () => {
	const { getNumber } = await import("./wasm.wat");
	expect(getNumber()).toBe(42);
	const read = (file) =>
		fs.readFileSync(path.join(__STATS__.outputPath, file), "utf8");
	const wasmChunk = fs
		.readdirSync(__STATS__.outputPath)
		.find((file) => !file.endsWith(".LICENSE.txt") && file.startsWith("wasm_wat"));
	expect(read(wasmChunk)).toMatch(
		/[\w$]+\.v\([\w$]+,\s*new URL\(["']\.\/[^"']+\.wasm["'],\s*import\.meta\.url\)\)/
	);
	const worker = read("classic-worker.js");
	expect(worker).not.toContain("import.meta");
	expect(worker).not.toMatch(/^(\/\*{6}\/)?\s*\S+ = await /m);
});
