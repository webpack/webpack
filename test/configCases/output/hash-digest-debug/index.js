it("builds with a configured digest that the debug hash ignores", () => {
	expect(__webpack_hash__).toMatch(/^407765627061636b/);
});

it("loads the chunk from the emitted debug hash filename", async () => {
	expect((await import("./lazy.js")).default).toBe(7);
});

it("encodes the debug hash in the digest requested by each template", () => {
	const prefix = Buffer.from("@webpack-debug-digest@").toString("base64").slice(0, 24);
	const [, chunkHash, contentHash] = __STATS__.children.map(({ assets }) =>
		assets.map(({ name }) => name)
	);
	expect(chunkHash).toContain(`debug1.${prefix}.js`);
	expect(chunkHash).toContain(`chunk.lazy_js.${prefix}.${prefix}.js`);
	expect(contentHash).toContain(`debug2.${prefix}.js`);
	expect(contentHash).toContain(`content.lazy_js.${prefix}.js`);
});
