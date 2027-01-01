it("should load a chunk whose name reads the compilation hash", () =>
	import(/* webpackChunkName: "lazy" */ "./lazy").then(({ default: value }) => {
		expect(value).toBe("lazy");
	}));

it("should inline the compilation hash only where a name reads it", () => {
	const { hash, name } = __STATS__.children[__STATS_I__];
	const source = require("fs").readFileSync(__filename, "utf8");
	expect(source.includes(`.${hash}.js"`)).toBe(
		[
			"fn-hash",
			"fn-template",
			"fn-content-hash-full",
			"fn-lacks-other-hash",
			"fn-not-in-hashes",
			"fn-mixes-hashes",
			"fn-asks-many-hashes",
			"fn-lists-hashes",
			"group-template",
			"group-fn"
		].includes(name)
	);
});
