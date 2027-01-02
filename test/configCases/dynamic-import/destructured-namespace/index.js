const narrowed = ["used", "usedExports"];

it("should keep only the members read off an awaited namespace", async () => {
	const { awaited, renamed: alias } = await import("./barrel.js");
	expect(awaited.used).toBe("used");
	expect(awaited.usedExports).toEqual(narrowed);
	expect(alias.used).toBe("used");
	expect(alias.usedExports).toEqual(narrowed);
});

it("should keep only the members read off a nested namespace", async () => {
	const {
		group: {
			nested,
			list: [first]
		}
	} = await import("./outer.js");
	expect(nested.used).toBe("used");
	expect(nested.usedExports).toEqual(narrowed);
	expect(first.value).toBe(1);
});

it("should keep only the members read off a `then` parameter", async () => {
	await import("./barrel.js").then(({ thenArrow }) => {
		expect(thenArrow.used).toBe("used");
		expect(thenArrow.usedExports).toEqual(narrowed);
	});
	await import("./barrel.js").then(function ({ thenFunction }) {
		expect(thenFunction.used).toBe("used");
		expect(thenFunction.usedExports).toEqual(narrowed);
	});
});

it("should keep only the members destructured from a namespace", async () => {
	const { redestructured } = await import("./barrel.js");
	const { used, usedExports } = redestructured;
	expect(used).toBe("used");
	expect(usedExports).toEqual(narrowed);
});

it("should keep the receiver of member calls and tagged templates", async () => {
	const { called, tagged } = await import("./barrel.js");
	expect(called.method()).toBe("unused");
	expect(tagged.method`value`).toBe("unused");
	const module = await import("./barrel.js");
	expect(module.memberTagged.method`value`).toBe("unused");
});

it("should not reference a receiver for direct calls", async () => {
	const { direct } = await import("./barrel.js");
	expect(direct()).toBe("direct");
	const { provided, missing, usedExports } = await import("./cjs.js");
	expect(provided()).toBe("provided");
	expect(() => missing()).toThrow(TypeError);
	expect(usedExports).toEqual(["missing", "provided", "usedExports"]);
});

it("should share a context between direct calls and reads", async () => {
	const page = String("home");
	const { default: read } = await import(`./pages/${page}.js`);
	const { default: called } = await import(`./pages/${page}.js`);
	expect(called()).toBe("home");
	expect(called()).toBe(await import(`./pages/${page}.js`).then(({ default: init }) => init()));
	const value = read;
	expect(value()).toBe("home");
	expect(
		Object.keys(__webpack_modules__).filter((id) => id.startsWith("./pages lazy"))
	).toHaveLength(1);
});

it("should keep every export of a namespace used as a value", async () => {
	const { passed, computed, inOperator, spread, assigned } = await import(
		"./barrel.js"
	);
	const key = String("unused");
	expect(passed.usedExports).toBe(true);
	expect(Object.keys(passed)).toContain("unused");
	expect(computed.used).toBe("used");
	expect(computed[key]).toBe("unused");
	expect(inOperator.used).toBe("used");
	expect(key in inOperator).toBe(true);
	expect(spread.used).toBe("used");
	expect({ ...spread }.unused).toBe("unused");
	let other;
	other = assigned;
	expect(assigned.used).toBe("used");
	expect(other.unused).toBe("unused");
});

it("should keep every export of an exported namespace", async () => {
	const all = await import("./exported.js");
	expect(all.reads).toEqual(["used", "used"]);
	expect(Object.keys(all.exported)).toContain("unused");
	expect(Object.keys(all.early)).toContain("unused");
});

it("should keep every export of an exported namespace variable", async () => {
	const all = await import("./exported.js");
	expect(all.namespace.unused).toBe("unused");
	expect(all.alias.unused).toBe("unused");
	expect(all.localReads).toEqual(["used", "used", narrowed]);
});

it("should keep every export of an exported namespace assigned again", async () => {
	const all = await import("./exported.js");
	expect(all.reassignedReads).toEqual(["used", "used"]);
	expect(all.reassigned.unused).toBe("unused");
	expect(all.exportedReassigned.unused).toBe("unused");
});

it("should keep every export of a namespace direct `eval` can read", async () => {
	expect(await (await import("./evaluated.js")).default).toEqual([
		"used",
		"unused"
	]);
});

it("should keep every export of a defaulted or unread namespace", async () => {
	const { defaulted = {}, unread } = await import("./barrel.js");
	expect(defaulted.used).toBe("used");
	expect(defaulted.usedExports).toBe(true);
	const module = await import("./barrel.js");
	expect(module.unread.usedExports).toBe(true);
});

it("should keep the members read before a variable is declared again", async () => {
	var { redeclaredFirst: namespace } = await import("./barrel.js");
	expect(namespace.unused).toBe("unused");
	var { redeclaredSecond: namespace } = await import("./barrel.js");
	expect(namespace.used).toBe("used");
});

it("should keep renaming variables named as webpack's own", async () => {
	const { compatibility: __webpack_require__ } = await import("./barrel.js");
	expect(__webpack_require__.used).toBe("used");
	await import("./barrel.js").then(({ compatibilityThen: __webpack_exports__ }) => {
		expect(__webpack_exports__.used).toBe("used");
	});
});

it("should keep the members read before the declaration", async () => {
	const readUnused = () => readEarly.unused;
	const { readEarly } = await import("./barrel.js");
	expect(readEarly.used).toBe("used");
	expect(readUnused()).toBe("unused");
});

it("should keep every export a callback can read through `arguments`", async () => {
	await import("./arguments.js").then(function ({ throughArguments }) {
		expect(throughArguments.used).toBe("used");
		expect(arguments[0].throughArguments.unused).toBe("unused");
	});
	await import("./lib.js?throughArrow").then(function ({ used }) {
		const readUnused = () => arguments[0].unused;
		expect(used).toBe("used");
		expect(readUnused()).toBe("unused");
	});
	await import("./lib.js?identifier").then(function (namespace) {
		const [first] = arguments;
		expect(namespace.used).toBe("used");
		expect(first.unused).toBe("unused");
	});
	await import("./lib.js?flat").then(function ({ used }) {
		expect(used).toBe("used");
		expect(arguments[0].method()).toBe("unused");
	});
});

it("should keep narrowing beside a callback that reads `arguments`", async () => {
	await import("./lib.js?outer").then(async (outer) => {
		await import("./lib.js?inner").then(function (inner) {
			expect(arguments[0]).toBe(inner);
		});
		expect(outer.used).toBe("used");
		expect(outer.usedExports).toEqual(narrowed);
	});
	await import("./lib.js?nestedFunction").then(function (namespace) {
		function first() {
			return arguments[0];
		}
		expect(first(namespace.used)).toBe("used");
		expect(namespace.usedExports).toEqual(narrowed);
	});
	await import("./lib.js?after").then(function (after) {
		expect(after.used).toBe("used");
		expect(after.usedExports).toEqual(narrowed);
	});
});
