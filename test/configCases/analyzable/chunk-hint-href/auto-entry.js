// `fs`, `path` and `fileURLToPath` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

it("should hint at every child and load them", async () => {
	const a = await import(
		/* webpackChunkName: "a", webpackPrefetch: true */ "./a.js"
	);
	// Reachable but hinted at by nothing, so no url is written out for it.
	const plain = await import(
		/* webpackChunkName: "plain" */ "./plain.js"
	);

	expect(a.default).toBe("a");
	expect(plain.default).toBe("plain");

	// The neutral runtime guards the DOM, so the hints only land where there is one.
	if (typeof document !== "undefined") {
		const links = document.head._children.filter((el) => el._type === "link");

		expect(links.map((link) => link.rel).sort()).toEqual([
			"modulepreload",
			"prefetch",
			"prefetch"
		]);
		// A baked href is absolute, so this is the emitted file itself rather than a
		// name that only resolves against wherever the document happened to sit.
		for (const link of links) {
			expect(link.href).toMatch(/^file:\/\//);
			expect(fs.existsSync(fileURLToPath(link.href))).toBe(true);
		}
	}
});

// A pattern, not a needle: the minimizer may requote, and folds a needle into a
// literal that would match itself.
const bakedUrl = (file) =>
	new RegExp(`new URL\\(["'\`]\\./${file.replace(/\./g, "\\.")}["'\`]`, "g");

it("should write the hint urls out and drop what built them", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.children[__INDEX__].outputPath, `${__NAME__}.mjs`),
		"utf8"
	);

	expect(bundle).toMatch(bakedUrl(`${__NAME__}-a.mjs`));
	expect(bundle).toMatch(bakedUrl(`${__NAME__}-b.mjs`));
	// Both children hint at it, and it is written out once.
	expect(bundle.match(bakedUrl(`${__NAME__}-shared.mjs`))).toHaveLength(1);
	// Nothing hints at it, so it is not in the map.
	expect(bundle).not.toMatch(bakedUrl(`${__NAME__}-plain.mjs`));
	// The minimizer renames the map and the runtime, so only unminified names them.
	if (process.env.WEBPACK_TEST_MINIMIZE) return;
	expect(bundle).toContain("link.href = chunkUrls[chunkId]();");
	// Nothing reads the id-keyed lookup or the public path any more, so neither ships.
	expect(bundle).not.toContain(`${"__webpack_require__"}.u = `);
	expect(bundle).not.toContain(`${"__webpack_require__"}.p = `);
});

it("should write a url out for every id a trigger can hand a handler", () => {
	// The maps read below are found by the names the minimizer renames.
	if (process.env.WEBPACK_TEST_MINIMIZE) return;
	// Built from pieces so this file's own source, inlined into the bundle, is not
	// what the patterns find.
	const source = fs
		.readFileSync(
			path.join(__STATS__.children[__INDEX__].outputPath, `${__NAME__}.mjs`),
			"utf8"
		)
		.replace(/\/\*+\/ ?/g, "");
	const find = (pattern) => new RegExp(pattern, "g");
	const dispatched = new Set();

	for (const match of source.matchAll(
		find(`${"chunkToChildren"}Map = (\\{[\\s\\S]*?\\n\\t\\});`)
	)) {
		for (const ids of Object.values(JSON.parse(match[1]))) {
			for (const id of ids) dispatched.add(id);
		}
	}
	// The startup hint names its chunk directly rather than through a map.
	for (const match of source.matchAll(
		find(`${"__webpack_require__"}\\.[EG]\\("([^"]+)"\\)`)
	)) {
		dispatched.add(match[1]);
	}

	const block = source.match(find(`var ${"chunk"}Urls = \\{([\\s\\S]*?)\\n\\t\\};`));
	const baked = new Set(
		[...block[0].matchAll(find('"([^"]+)": \\(\\) =>'))].map((m) => m[1])
	);

	expect(dispatched.size).toBeGreaterThan(0);
	// A handler reached with an id no url was written for would silently skip the hint,
	// so the two sets have to agree exactly.
	expect([...dispatched].sort()).toEqual([...baked].sort());
});
