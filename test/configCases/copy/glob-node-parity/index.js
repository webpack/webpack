/**
 * @param {number} index index of the pattern
 * @returns {string[]} files the pattern copied, relative to the context
 */
const copiedBy = (index) =>
	__STATS__.assets
		.filter((asset) => asset.name.startsWith(`p${index}/`))
		.map((asset) => asset.info.sourceFilename.split("\\").join("/"))
		.sort();

const itWithNode = NODE_GLOB ? it : it.skip;

itWithNode("should copy what fs.globSync matches for a '..'", () => {
	const mismatches = [];
	PATTERNS.forEach((pattern, index) => {
		if (DIVERGENCES[pattern]) return;
		const copied = copiedBy(index);
		if (JSON.stringify(copied) !== JSON.stringify(NODE_GLOB[index])) {
			mismatches.push({ pattern, copied, node: NODE_GLOB[index] });
		}
	});
	expect(mismatches).toEqual([]);
});

it("should copy every file a '**/..' reaches where fs.globSync drops some", () => {
	PATTERNS.forEach((pattern, index) => {
		if (DIVERGENCES[pattern]) {
			expect({ pattern, copied: copiedBy(index) }).toEqual({
				pattern,
				copied: DIVERGENCES[pattern]
			});
		}
	});
});
