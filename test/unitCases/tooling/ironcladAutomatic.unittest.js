"use strict";

/** @import { DeclaredType, FileTypes } from "../../../tooling/ironclad/dynamic/declared" */

const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-automatic");
const IRONCLAD = path.join(__dirname, "../../../tooling/ironclad");

/**
 * @param {string} name a fixture
 * @returns {Promise<Record<string, string>>} by the name of each of its functions, why it is dynamic, `strict` when it is not
 */
const chosen = async (name) => {
	const {
		splitAutomatic
	} = require("../../../tooling/ironclad/dynamic/automatic");
	const { programUnits } = require("../../../tooling/ironclad/dynamic/program");

	const { choices } = await splitAutomatic(
		await programUnits(path.join(FIXTURES, name))
	);
	return Object.fromEntries(
		[...choices.values()]
			.flat()
			.map(({ name, reason }) => [
				name,
				reason === null ? "strict" : reason.message
			])
	);
};

describeCompiled("ironclad's choice of a mode for each function", () => {
	it.each([
		"numbers.js",
		"objects.js",
		"order.js",
		"state.js",
		"static-methods.js",
		"texts.js",
		"types.js"
	])(
		"runs %s as Node.js does, with the collector at every chance too",
		async (name) => {
			const {
				compareDynamic
			} = require("../../../tooling/ironclad/dynamic/compare");

			for (const collectsEvery of [0, 1, 7]) {
				expect(
					await compareDynamic(
						path.join(FIXTURES, name),
						{ optimize: false, isSplit: true },
						{ collectsEvery }
					)
				).toEqual([]);
			}
		},
		240000
	);

	it("takes strict what a caller cannot tell, and says why the rest is not", async () => {
		const noTypes =
			"give each parameter and the result a type, `@param {number} name` and `@returns {string}`";

		await expect(chosen("types.js")).resolves.toEqual({
			product: "strict",
			turned: "strict",
			edges: "strict",
			hash: "strict",
			nextSpace: "strict",
			unitsBeforeSpace: "strict",
			wrong: "strict",
			sum: "it takes or gives `Array<f64>`: only numbers, strings and booleans go over",
			show: noTypes
		});
		await expect(chosen("state.js")).resolves.toEqual({
			counted: "it writes `count`, a variable of the module",
			deep: "it may call itself, and past the end of the stack a dynamic function throws a `RangeError`",
			aligned: "strict",
			bracketed: "strict",
			added: "strict",
			replaced: "`replaced` is given another value here",
			viaReplaced: "it calls `replaced`, which stays dynamic",
			counting: "its `arguments` are not known before it runs"
		});
		await expect(chosen("order.js")).resolves.toEqual({
			steps:
				"`STEP` is a variable of the module: pass it as an argument, or make it a `const` of a number, a string or a boolean at the top of the file"
		});
		await expect(chosen("static-methods.js")).resolves.toEqual({
			letters: "strict",
			spaces: "`spaces` does not go over"
		});
		const texts = await chosen("texts.js");
		expect(texts.given).toBe(
			"it has no loop and calls no built-in but what is computed in place: entering strict code costs as much as it does"
		);
		expect(texts.dashed).toBe("strict");
	}, 60000);

	it("splits a module, and leaves the types of a file that asks for a mode alone", async () => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		await expect(chosen("shapes.mjs")).resolves.toEqual({
			dashes: "strict",
			area: "strict",
			doubled: "strict"
		});
		await expect(chosen("marked.js")).resolves.toEqual({});
		const { exports } = instantiate(
			await compileDynamic(
				await programUnits(path.join(FIXTURES, "modules.js")),
				{ optimize: false, isSplit: true }
			)
		);
		await expect(
			/** @type {{ run: () => Promise<unknown[]> }} */ (exports).run()
		).resolves.toEqual([2, 6, "0222", "abab", ["area", "default", "doubled"]]);
	}, 240000);

	it("reads what JSDoc says a value is, and what follows from it", () => {
		const {
			ProgramTypes
		} = require("../../../tooling/ironclad/dynamic/declared");
		const { parseUnit } = require("../../../tooling/ironclad/dynamic/lower");

		const parsed = [
			`
/** @typedef {import("./other").Named} Named */
/** @import { Box, Kind as Sort } from "./other.js" */
/** @template T, [U=string] @typedef {{ first: T, second?: U, [name: string]: T }} Pair */
/** @callback Reader @param {string} text a text @returns {number} a number */
const { Box: Imported, make } = require("./other");
/** @type {Pair<number>} */
const pair = make(1);
/** @type {readonly (string | undefined)[]} */
const texts = [];
/** @type {[string, "a" | 'b']} */
const tuple = ["", "a"];
/** @type {Map<string, Uint8Array>} */
const views = new Map();
/** @type {Reader} */
const reader = (text) => text.length;
/** @type {{ read(name: string): RegExp, at: (i: number) => Named }} */
const methods = make(2);
/** @type {Partial<Box> & { size: number }} */
const both = make(3);
/** @type {ReturnType<typeof reader>} */
const returned = 1;
/** @type {InstanceType<typeof Imported>} */
const instance = make(4);
/** @type {T extends string ? 1 : 2} */
const conditional = 1;
/** @type {number | string} */
const either = 1;
/** @type {Named["label"]} */
const label = "";
/** @type {Sort} */
const sort = 1;
/** @type {keyof Named} */
const key = "label";
/** @param {unknown} value a value @returns {value is string} whether it is one */
const isText = (value) => typeof value === "string";
const values = {
	first: pair.first, second: pair.second, other: pair.other,
	text: texts[0], length: texts.length, joined: texts.join(), found: texts.indexOf("a"),
	mapped: texts.map((text) => text.length)[0], filtered: texts.filter(Boolean)[0],
	item: tuple[1], view: views.get("a"), had: views.has("a"), element: views.get("a")[0],
	count: views.size, read: reader("a"), matched: methods.read("a"), tested: methods.read("a").test("b"),
	named: methods.at(0).label, size: both.size, inner: both.content, returned, conditional, either,
	label, sort, key, isText: isText(1), boxed: new Imported("a").content, got: instance.text(),
	inherited: instance.kind, made: make(5), sum: 1 + 2, text2: "a" + 1, unknown: make(1) + 1,
	negated: !1, minus: -1, chosen: label ? 1 : 2, or: label || "x", floor: Math.floor(1), pi: Math.PI,
	parsed: Number("1"), code: String.fromCharCode(1), keys: Object.keys(pair)[0],
	json: JSON.stringify(1), regexp: /a/, bytes: new Uint8Array(1), set: new Set(), sliced: "abc".slice(1),
	split: "a b".split(" ")[0], cast: /** @type {boolean} */ (make(1)), whole: require("./other").count
};
`,
			`
/** @typedef {object} Named @property {string} label a label @property {number=} count how many */
/** @typedef {number} Kind */
class Base {
	/** @returns {boolean} whether it is one */
	get kind() { return true; }
}
class Box extends Base {
	/** @param {string} content what it holds */
	constructor(content) { super(); this.content = content; /** @type {number[]} */ this.list = []; }
	/** @returns {string} it */
	text() { return this.content; }
}
const make = (value) => globalThis[value];
module.exports = { Box, make };
module.exports.count = 3;
`
		].map((code, i) =>
			parseUnit({
				code,
				file: ["/index.js", "/other.js"][i],
				goal: "commonjs",
				isAutomatic: true,
				requires: new Map([["./other", 1]])
			})
		);
		const file = /** @type {FileTypes} */ (new ProgramTypes(parsed).fileAt(0));
		const { member } = /** @type {Required<DeclaredType>} */ (
			file.valueNamed("values")
		);
		const kinds = Object.fromEntries(
			/** @type {string[]} */ (
				parsed[0].unit.code
					.slice(parsed[0].unit.code.indexOf("const values"))
					.match(/\b\w+(?=[:,]|\n\};)/g)
			)
				.map((name) => /** @type {const} */ ([name, member(name)]))
				.filter(([, type]) => type !== undefined)
				.map(([name, type]) => [name, type === null ? null : type.kind])
		);
		for (const { site } of parsed) site.release();
		expect(kinds).toMatchObject({
			first: "number",
			second: "string",
			other: "number",
			text: "string",
			length: "number",
			joined: "string",
			found: "number",
			mapped: "number",
			filtered: "string",
			item: "string",
			view: "Uint8Array",
			had: "boolean",
			element: "number",
			count: "number",
			read: "number",
			matched: "RegExp",
			tested: "boolean",
			named: "string",
			size: "number",
			inner: "string",
			returned: "number",
			conditional: null,
			either: null,
			label: "string",
			sort: "number",
			key: "string",
			isText: "boolean",
			boxed: "string",
			got: "string",
			inherited: "boolean",
			made: null,
			sum: "number",
			text2: "string",
			unknown: null,
			negated: "boolean",
			minus: "number",
			chosen: "number",
			or: "string",
			floor: "number",
			pi: "number",
			parsed: "number",
			code: "string",
			keys: "string",
			json: "string",
			regexp: "RegExp",
			bytes: "Uint8Array",
			set: "Set",
			sliced: "string",
			split: "string",
			cast: "boolean",
			whole: "number"
		});
	});

	it("puts a small function where a type says it is called", async () => {
		const {
			ProgramTypes
		} = require("../../../tooling/ironclad/dynamic/declared");
		const {
			inlineCalls,
			visit
		} = require("../../../tooling/ironclad/dynamic/inline");
		const { lowerProgram } = require("../../../tooling/ironclad/dynamic/lower");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		const units = await programUnits(path.join(FIXTURES, "objects.js"));
		const operationsOf = (/** @type {boolean} */ hasTypes) => {
			const program = lowerProgram(
				units.map((unit) => ({ ...unit, isAutomatic: hasTypes })),
				[],
				false,
				null,
				(parsed) => new ProgramTypes(parsed)
			);
			inlineCalls(program, 0);
			/** @type {string[]} */
			const operations = [];
			for (const { name, code } of program.functions) {
				if (name === "lengths" || name === "read") {
					visit(code, ({ op, target }) => {
						if (target !== undefined)
							operations.push(`${name} ${op} ${target.name}`);
					});
				}
			}
			return operations;
		};
		expect(operationsOf(true)).toEqual([
			"read readGetter last",
			"lengths getter length"
		]);
		expect(operationsOf(false)).toEqual([]);
	});

	it("compiles a program without types to the same bytes", async () => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		const units = await programUnits(
			path.join(FIXTURES, "../ironclad-dynamic/language.js")
		);
		const options = { optimize: false, isSplit: true };
		const automatic = await compileDynamic(units, options);
		const dynamic = await compileDynamic(
			units.map((unit) => ({ ...unit, isAutomatic: false })),
			options
		);
		expect(Buffer.from(automatic.binary).equals(dynamic.binary)).toBe(true);
	}, 240000);

	it("reports a program as it was compiled", () => {
		const output = path.join(
			fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-")),
			"state.wasm"
		);
		const { stdout } = childProcess.spawnSync(
			process.execPath,
			[
				path.join(IRONCLAD, "compile.js"),
				"--dynamic",
				"--report",
				"state.js",
				"-o",
				output
			],
			{ cwd: FIXTURES, encoding: "utf8" }
		);
		expect(fs.existsSync(output)).toBe(true);
		fs.rmSync(path.dirname(output), { recursive: true });
		expect(stdout).toContain("state.js: 3 of 16 functions strict\n");
		expect(stdout).toContain(
			"  counted: dynamic: 12:33: it writes `count`, a variable of the module: count++;"
		);
		expect(stdout).toContain("  aligned: strict\n");
		expect(stdout).toContain("\n3 of 16 functions are strict, 13 dynamic.\n");
	}, 240000);
});
