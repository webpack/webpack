import { cdnUrl, legacyUrl } from "./asset";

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
	// minified, comments and spaces go but the url stays a string literal
	if (__MINIFIED__) {
		expect(bundle).toMatch(/type:\s*["'`]classic["'`]/);
		expect(bundle).toMatch(
			/new URL\(["']\.\/legacy\.js["'],\s*import\.meta\.url\)/
		);
	} else {
		expect(bundle).toMatch(/type: "classic"/);
		// the code the main bundle shares with the worker keeps the analyzable form there
		expect(bundle).toMatch(
			/new URL\(\/\* asset import \*\/ "\.\/legacy\.js", import\.meta\.url\)/
		);
	}
	expect(legacyUrl).toMatch(/\/legacy\.js$/);
	expect(cdnUrl).toBe("https://cdn.example/assets/cdn.txt");
	const worker = fs.readFileSync(
		path.join(__STATS__.outputPath, "classic-worker.js"),
		"utf8"
	);
	expect(worker).not.toMatch(/^(\/\*{6}\/)?\s*(import|export)\s/m);
	expect(worker).not.toContain("import.meta");
	// a generator `publicPath` reaches the worker's runtime form too
	expect(worker).toMatch(/["'`]https:\/\/cdn\.example\/assets\/cdn\.txt["'`]/);
	expect(
		fs.readdirSync(__STATS__.outputPath).filter((file) => file.includes("lazy"))
	).toEqual([]);
});
