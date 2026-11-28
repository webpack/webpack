it("should run a classic worker, which can call importScripts", async () => {
	const worker = new Worker(new URL("./worker.js", import.meta.url), {
		type: "classic",
		name: "classic-worker"
	});
	worker.postMessage("ok");
	const result = await new Promise((resolve) => {
		worker.onmessage = (event) => {
			resolve(event.data);
		};
	});
	expect(result).toBe("data: OK, lazy, classic");
	await worker.terminate();
});

it("should keep the classic type and emit the worker as a script", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	expect(bundle).toMatch(/type: "classic"/);
	const worker = fs.readFileSync(
		path.join(__STATS__.outputPath, "classic-worker.js"),
		"utf8"
	);
	expect(worker).not.toMatch(/^\s*(import|export)\s/m);
	expect(worker).not.toContain("import.meta");
	expect(
		fs.readdirSync(__STATS__.outputPath).filter((file) => file.includes("lazy"))
	).toEqual([]);
});
