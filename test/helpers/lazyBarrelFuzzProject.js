"use strict";

// Generates seeded projects shaped like an ES module package with
// `"sideEffects": false`: an index barrel re-exporting leaf modules, leaves
// importing helpers, and app files requesting names through re-export chains.

const { createRandom } = require("./jsFuzzProgram");

/** @typedef {{ files: Record<string, string>, sources: string[] }} LazyBarrelProject */

/**
 * Generates the files of a project, keyed by path relative to its root.
 * Every export is a function returning its name, so the bundle's output shows which binding each import reached.
 * @param {number} seed the seed
 * @returns {LazyBarrelProject} the files and the paths of the JavaScript sources
 */
const generateProject = (seed) => {
	const random = createRandom(seed);
	/**
	 * @param {number} count number of choices
	 * @returns {number} a choice from 0 to count - 1
	 */
	const integer = (count) => Math.floor(random() * count);
	/**
	 * @param {number} probability probability of true
	 * @returns {boolean} the outcome
	 */
	const chance = (probability) => random() < probability;
	/**
	 * @template T
	 * @param {T[]} items items to pick from
	 * @returns {T} one of them
	 */
	const pick = (items) => items[integer(items.length)];

	const leafCount = 2 + integer(4);
	const helperCount = 1 + integer(3);
	const hasSubBarrel = chance(0.3);
	// m0 is the index, m1 an optional sub-barrel; imports only point to higher
	// numbers, so the module graph has no cycle
	const leafStart = hasSubBarrel ? 2 : 1;
	const helperStart = leafStart + leafCount;
	const moduleCount = helperStart + helperCount;
	/** @type {string[]} */
	const sources = Array.from({ length: moduleCount });
	/** @type {Set<string>[]} */
	const exportsOf = Array.from({ length: moduleCount });
	let nameCount = 0;

	/**
	 * Writes a leaf or helper: local exports, imports used by them, re-exports of imported bindings and a default export.
	 * @param {number} index module index
	 * @param {boolean} isHelper whether it may import only other helpers
	 */
	const writeModule = (index, isHelper) => {
		/** @type {string[]} */
		const lines = [];
		/** @type {Set<string>} */
		const names = new Set();
		/** @type {number[]} */
		const targets = [];
		for (let target = index + 1; target < moduleCount; target++) {
			if (!isHelper || target >= helperStart) targets.push(target);
		}
		/** @type {string[]} */
		const imported = [];
		if (targets.length > 0 && chance(isHelper ? 0.4 : 0.7)) {
			for (let i = 1 + integer(2); i > 0; i--) {
				const target = pick(targets);
				const name = pick([...exportsOf[target]]);
				if (imported.includes(name)) continue;
				imported.push(name);
				lines.push(`import { ${name} } from "./m${target}.js";`);
				if (chance(0.5)) {
					lines.push(`export { ${name} };`);
					names.add(name);
				}
			}
		}
		if (targets.length > 0 && chance(0.3)) {
			const target = pick(targets);
			const name = pick([...exportsOf[target]]);
			if (!imported.includes(name) && !names.has(name)) {
				lines.push(`export { ${name} } from "./m${target}.js";`);
				names.add(name);
			}
		}
		/** @type {string[]} */
		const locals = [];
		for (let i = 1 + integer(2); i > 0; i--) {
			const name = `${isHelper ? "h" : "f"}${nameCount++}`;
			locals.push(name);
			const calls =
				imported.length > 0 && chance(0.7)
					? ` + ":" + ${imported.map((used) => `${used}()`).join(" + ")}`
					: "";
			lines.push(`export const ${name} = () => "${name}"${calls};`);
			names.add(name);
		}
		if (chance(0.3)) lines.push(`export default ${locals[0]};`);
		sources[index] = `${lines.join("\n")}\n`;
		exportsOf[index] = names;
	};

	/**
	 * Writes a barrel of `export *`, named re-exports and `export * as`.
	 * @param {number} index module index
	 * @param {number[]} targets re-exported modules
	 */
	const writeBarrel = (index, targets) => {
		/** @type {string[]} */
		const lines = [];
		/** @type {Set<string>} */
		const names = new Set();
		for (const target of targets) {
			const kind = random();
			if (kind < 0.7) {
				lines.push(`export * from "./m${target}.js";`);
				for (const name of exportsOf[target]) names.add(name);
			} else if (kind < 0.9) {
				const picked = [...exportsOf[target]].filter(
					(name) => !names.has(name) && chance(0.6)
				);
				if (picked.length === 0) continue;
				lines.push(`export { ${picked.join(", ")} } from "./m${target}.js";`);
				for (const name of picked) names.add(name);
			} else {
				const name = `ns${nameCount++}`;
				lines.push(`export * as ${name} from "./m${target}.js";`);
				names.add(name);
			}
		}
		sources[index] = `${lines.join("\n")}\n`;
		exportsOf[index] = names;
	};

	for (let index = moduleCount - 1; index >= leafStart; index--) {
		writeModule(index, index >= helperStart);
	}
	/** @type {number[]} */
	const leaves = [];
	for (let index = leafStart; index < helperStart; index++) leaves.push(index);
	if (hasSubBarrel) {
		const inSubBarrel = leaves.filter(() => chance(0.5));
		writeBarrel(1, inSubBarrel);
		writeBarrel(0, [
			1,
			...leaves.filter((leaf) => !inSubBarrel.includes(leaf))
		]);
	} else {
		writeBarrel(0, leaves);
	}

	/** @type {Record<string, string>} */
	const files = { "pkg/package.json": '{ "sideEffects": false }\n' };
	for (let index = 0; index < moduleCount; index++) {
		files[`pkg/m${index}.js`] = sources[index];
	}
	// requests reach the barrel at depths, and so at times, that differ
	const entry = ["const log = (value) => globalThis.__output.push(value);"];
	for (let user = 0, users = 2 + integer(3); user < users; user++) {
		const target = chance(0.8) ? 0 : pick(leaves);
		const available = [...exportsOf[target]];
		if (available.length === 0) continue;
		const chosen = [
			...new Set([pick(available), ...(chance(0.5) ? [pick(available)] : [])])
		];
		const depth = integer(4);
		files[`user${user}_0.js`] = [
			`import { ${chosen.map((name) => `${name} as v_${name}`).join(", ")} } from "./pkg/m${target}.js";`,
			'const show = (value) => typeof value === "function" ? value() : JSON.stringify(Object.keys(value).sort());',
			`export const run${user} = () => [${chosen.map((name) => `show(v_${name})`).join(", ")}].join("|");`,
			""
		].join("\n");
		for (let level = 1; level <= depth; level++) {
			files[`user${user}_${level}.js`] =
				`export { run${user} } from "./user${user}_${level - 1}.js";\n`;
		}
		entry.push(
			`import { run${user} } from "./user${user}_${depth}.js";`,
			`log(run${user}());`
		);
	}
	files["index.js"] = `${entry.join("\n")}\n`;
	return {
		files,
		sources: Object.keys(files).filter((file) => file.endsWith(".js"))
	};
};

module.exports = { generateProject };
