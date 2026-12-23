"use strict";

/** @type {import("../../../../").LoaderDefinition<{ kind: string }>} */
module.exports = function chainLoader() {
	const { kind } = this.getOptions();
	// Joining arrays nested deeper overflows the stack when it runs, too.
	const length = kind === "array" ? 150 : 5000;
	const lines = ["const value0 = 0;"];
	for (let i = 1; i <= length; i++) {
		const previous = `value${i - 1}`;
		const value =
			kind === "array"
				? `[${previous}]`
				: kind === "negated"
					? `-${previous}`
					: previous;
		lines.push(`const value${i} = ${value};`);
	}
	const last = `value${length}`;
	lines.push(`const text = \`\${${kind === "negated" ? `-${last}` : last}}\`;`);
	return lines.join("\n");
};
