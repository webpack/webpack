it("should load a script remote in a preserved classic worker", async () => {
	const worker = new Worker(new URL("./worker.js", import.meta.url), {
		type: "classic"
	});
	worker.postMessage("ok");
	const result = await new Promise(resolve => {
		worker.onmessage = event => {
			resolve(event.data);
		};
	});
	expect(result).toBe("data: OK");
	await worker.terminate();
});

it("should load scripts through importScripts in the preserved classic worker", () => {
	const { outputPath, chunks } = __STATS__.children[__STATS_I__];
	const read = chunk =>
		chunk.files
			.filter(file => file.endsWith(".js"))
			.map(file => fs.readFileSync(path.join(outputPath, file), "utf-8"))
			.join("\n");
	const workerChunk = chunks.find(chunk => chunk.names.length === 0 && chunk.entry);
	const code = read(workerChunk);
	expect(code).toContain("importScripts(url)");
	expect(code).not.toContain("document.createElement");
});
