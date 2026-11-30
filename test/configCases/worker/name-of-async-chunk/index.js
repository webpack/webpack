it("should keep an import() apart from a worker named like it, created after it", async () => {
	const { default: value } = await import(
		/* webpackChunkName: "import-first" */ "./lazy-a"
	);
	expect(value).toBe("lazy a");
	expect(global.workerScriptRan).toBe(undefined);
});

if (global.neverSet) {
	new Worker(new URL("./worker-a.js", import.meta.url), {
		name: "import-first"
	});
	new Worker(new URL("./worker-b.js", import.meta.url), {
		name: "worker-first"
	});
}

it("should keep an import() apart from a worker named like it, created before it", async () => {
	const { default: value } = await import(
		/* webpackChunkName: "worker-first" */ "./lazy-b"
	);
	expect(value).toBe("lazy b");
	const { default: other } = await import(
		/* webpackChunkName: "worker-first" */ "./lazy-c"
	);
	expect(other).toBe("lazy c");
	expect(global.workerScriptRan).toBe(undefined);
});
