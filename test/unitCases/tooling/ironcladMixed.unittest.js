"use strict";

const childProcess = require("child_process");
const fs = require("fs");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-mixed");
const REFUSED = path.join(FIXTURES, "refused");
// Each fixture's other files are compiled strict, so that what has no ownership
// type crosses too: types alone would leave it to the dynamic mode.
const DYNAMIC = new Set([
	"mismatches.js",
	"notes.js",
	"ownership.js",
	"plain.js",
	"steps.js"
]);
/**
 * @param {string} file a file's path
 * @returns {"dynamic" | "strict"} what it is compiled as
 */
const modeOf = (file) =>
	DYNAMIC.has(path.basename(file)) ||
	(path.dirname(file) === FIXTURES && path.basename(file) !== "entry.js")
		? "dynamic"
		: "strict";
const IRONCLAD = path.join(__dirname, "../../../tooling/ironclad");

/**
 * @param {string} name a file of `refused/`
 * @returns {Promise<import("../../../tooling/ironclad/dynamic/index.js").DynamicModule>} it compiled, with the files it requires
 */
const compileRefused = async (name) => {
	const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
	const { programUnits } = require("../../../tooling/ironclad/dynamic/program");

	return compileDynamic(await programUnits(path.join(REFUSED, name), modeOf), {
		optimize: false,
		isSplit: true
	});
};

describeCompiled("ironclad's programs of strict and dynamic files", () => {
	for (const name of fs
		.readdirSync(FIXTURES)
		.filter((name) => name.endsWith(".js"))) {
		it(`runs ${name} as Node.js does`, async () => {
			const {
				compareDynamic
			} = require("../../../tooling/ironclad/dynamic/compare");

			expect(
				await compareDynamic(
					path.join(FIXTURES, name),
					{
						optimize: false,
						isSplit: true
					},
					undefined,
					modeOf
				)
			).toEqual([]);
		}, 240000);
	}

	it("throws a TypeError where a value does not fit a strict type", async () => {
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		const { exports } = instantiate(await compileRefused("mismatches.js"));
		expect(/** @type {{ run: () => string[] }} */ (exports).run()).toEqual([
			"TypeError: gcd takes an i32 as `a`, not 1.5",
			'TypeError: gcd takes an i32 as `a`, not "4"',
			"TypeError: gcd takes an i32 as `b`, not undefined",
			"TypeError: gcd takes an i32 as `b`, not 4294967296",
			"TypeError: gcd takes an i32 as `a`, not NaN",
			"TypeError: gcd takes an i32 as `b`, not null",
			"TypeError: gcd takes an i32 as `a`, not #<Object>",
			6,
			"TypeError: flip takes a u8 as `byte`, not 256",
			"TypeError: flip takes a u8 as `byte`, not -1",
			"TypeError: not takes a boolean as `value`, not 0",
			'TypeError: mean takes a number as `a`, not "1"',
			"TypeError: mean takes a number as `a`, not true",
			"TypeError: join takes a string as `second`, not 1",
			"TypeError: join takes a string as `first`, not Symbol(s)",
			"TypeError: lengthOf takes a string or null as `text`, not undefined",
			"TypeError: ended takes a string or undefined as `end`, not null",
			'TypeError: wrong returned "text", not an i32 as its strict caller declares',
			"TypeError: wrong returned 1.5, not an i32 as its strict caller declares",
			"TypeError: wrong returned undefined, not an i32 as its strict caller declares",
			"none"
		]);
	}, 240000);

	it("throws a TypeError where strict code owns or uses what it is given, and leaves nothing behind", async () => {
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		const compiled = await compileRefused("ownership.js");
		// Under stress the collector runs at every chance.
		for (const collectsEvery of [0, 1, 7]) {
			const { exports, liveBlocks, liveCells } = instantiate(compiled, {
				collectsEvery
			});
			const { run } = /** @type {{ run: () => string[] }} */ (exports);
			expect(run()).toEqual([
				"TypeError: sumOf takes a function as `run`, not 1",
				"TypeError: run returned 0.5, not an i32 as its strict caller declares",
				"TypeError: sumOf takes a function as `run`, not undefined",
				"TypeError: change returned undefined, not a string as its strict caller declares",
				"TypeError: test returned 1, not a boolean as its strict caller declares",
				"TypeError: a function strict code lent for a call is called after it",
				'TypeError: a function of strict code takes an i32 as `a0`, not "a"',
				"TypeError: copyTo takes a Point as `second`, not #<Object>",
				"TypeError: areaOf takes a Shape as `shape`, not #<Point>",
				"TypeError: through takes a Point or null as `point`, not undefined",
				"TypeError: move takes a Point as `this`, not #<Path>",
				"TypeError: move takes a Point as `this`, not #<Point>",
				"TypeError: Point takes an i32 as `x`, not 1.5",
				"TypeError: add cannot take `point` over: strict code owns it already, or it is in use",
				"TypeError: make returned an instance that strict code owns already, or that is in use",
				"TypeError: through cannot take `point` over: strict code owns it already, or it is in use",
				"TypeError: clear cannot use `this`: a strict function that still runs is using it",
				"TypeError: add cannot use `this`: a strict function that still runs is using it",
				"TypeError: move cannot use `this`: a strict function that still runs is using it",
				"TypeError: Path.origin cannot use `this`: a strict function that still runs is using it",
				"TypeError: make returned an instance that strict code owns already, or that is in use",
				"TypeError: copyTo cannot use `second`: a strict function that still runs is using it",
				"TypeError: through cannot take `point` over: strict code owns it already, or it is in use",
				"TypeError: Cannot delete or redefine property 'x' of #<Point>, a field of a strict class",
				"TypeError: Cannot delete or redefine property 'x' of #<Point>, a field of a strict class",
				"TypeError: Cannot delete or redefine property 'x' of #<Point>, a field of a strict class",
				'TypeError: Point.x takes an i32 as `value`, not "a"',
				"TypeError: Point.x takes an i32 as `value`, not 1.5",
				"TypeError: `points` of `Path` does not enter a dynamic file: it is `Array<Point>`, and only numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays a strict function borrows or gives away",
				"TypeError: `points` of `Path` does not enter a dynamic file: it is `Array<Point>`, and only numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays a strict function borrows or gives away",
				"TypeError: `points` of `Path` does not enter a dynamic file: it is `Array<Point>`, and only numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays a strict function borrows or gives away",
				"TypeError: a dynamic class cannot extend `Point`, a class of a strict file",
				"TypeError: next takes an i64, a BigInt as `value`, not 1",
				"TypeError: next takes an i64, a BigInt as `value`, not 9223372036854775808",
				"TypeError: half takes a u64, a BigInt as `value`, not -1",
				"TypeError: sum takes an array as `values`, not #<Object>",
				'TypeError: sum takes a number as each item of `values`, not "2"',
				"TypeError: pick takes a string as each item of `words`, not 1",
				"TypeError: halve takes integers it may write in `values`, not -0",
				"TypeError: `words` was changed while pick read a copy of it",
				"TypeError: turn takes a Uint8Array as `bytes`, not [object Array]",
				"TypeError: turn is given `by` twice, and writes one of the two copies it reads",
				"point(5, 2) 15 kept origin"
			]);
			// Its caches keep the last values, now and then one more, of three blocks:
			// what a run left behind would add up over the twenty between.
			const left = [];
			for (let i = 1; i <= 40; i++) {
				run();
				if (i % 10 === 0) left.push([liveCells(), liveBlocks()]);
			}
			expect(left[3][0] - left[1][0]).toBeLessThanOrEqual(1);
			expect(left[3][1] - left[1][1]).toBeLessThanOrEqual(3);
		}
	}, 240000);

	it.each(["drops.js", "functions.js", "instances.js", "lists.js"])(
		"runs %s as Node.js does with the collector at every chance",
		async (name) => {
			const {
				compareDynamic
			} = require("../../../tooling/ironclad/dynamic/compare");

			expect(
				await compareDynamic(
					path.join(FIXTURES, name),
					{ optimize: false, isSplit: true },
					{ collectsEvery: 1 },
					modeOf
				)
			).toEqual([]);
		},
		240000
	);

	it("refuses what cannot cross, with its place", async () => {
		await expect(compileRefused("shapes.js")).rejects.toThrow(
			[
				"shapes.js:87:2: `count` takes `Array<Point>` as `points`, and an array of instances goes only from strict code that gives it away to dynamic code",
				"shapes.js:89:2: `lend` takes `(Array<i32>) => void` as `run`, and only numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays a strict function borrows or gives away",
				"shapes.js:90:2: `names` does not enter a dynamic file: functions and classes do, and constants written with literals",
				"shapes.js:91:2: `owns` takes `Array<string>` as `items` for its own, a copy: what one side then changes, the other does not see; type it `Borrowed<T>`",
				"shapes.js:92:2: `size` takes `Map<string, i32>` as `table`, and only numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays a strict function borrows or gives away",
				"shapes.js:93:2: `typed` returns `Int32Array`, and only numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays a strict function borrows or gives away",
				"shapes.js:94:2: `update` takes `Array<i32>` as `items` to write it, a copy until it returns: a dynamic function it may call meanwhile would not see what it wrote",
				"shapes.js:16:1: `Failure` does not enter a dynamic file: it extends `Error`, which no strict file of the program declares"
			].join("\n")
		);
		await expect(compileRefused("untyped.js")).rejects.toThrow(
			"untyped.js:3:28: `../files/plain` is a dynamic file: take its functions at the top level with their types"
		);
		await expect(compileRefused("early.js")).rejects.toThrow(
			"a strict file's top-level code calls a dynamic file or the host, or throws"
		);
		await expect(compileRefused("lending.js")).rejects.toThrow(
			"lending.js: `kept` does not enter a dynamic file: the strict compiler refuses the function written to call it"
		);
		await expect(compileRefused("closures.js")).rejects.toThrow(
			"closures.js:16:2: `add` does not enter a dynamic file: a closure given twice would be two functions there"
		);
		await expect(compileRefused("stored.js")).rejects.toThrow(
			"`hold` keeps `run`, a function dynamic code only lends for the call"
		);
	}, 240000);

	it("reports what compiles strict, and what the rest needs first", () => {
		const run = (/** @type {string[]} */ ...args) =>
			childProcess.spawnSync(
				process.execPath,
				[path.join(IRONCLAD, "dynamic/report.js"), ...args],
				{ cwd: FIXTURES, encoding: "utf8" }
			).stdout;
		/** @type {import("../../../tooling/ironclad/dynamic/report.js").Report} */
		const made = JSON.parse(run("--json", "files", "report"));
		expect(made.totals).toEqual({
			files: 16,
			strictFiles: 11,
			functions: 121,
			strictFunctions: 97,
			crossingFunctions: 94,
			dynamicFunctions: 24
		});
		const file = made.files.find(
			({ file }) => path.basename(file) === "steps.js"
		);
		expect(file).toMatchObject({ mode: "dynamic", failure: null });
		// A static method is judged as a function, and named as it is written.
		const statics = made.files.find(
			({ file }) => path.basename(file) === "statics.js"
		);
		expect(
			/** @type {NonNullable<typeof statics>} */ (statics).functions.map(
				({ name, mode, cause }) => [name, mode, cause && cause.message]
			)
		).toEqual([
			["Text.units", "strict", null],
			[
				"Text.same",
				"dynamic",
				"`this` in the static method `Text.same` is the class it is called on, which may be a subclass: name the class, `Text`"
			],
			[
				"Text.untyped",
				"dynamic",
				"a function returning a value needs a `@returns` type"
			],
			["twice", "strict", null],
			[
				"passed",
				"dynamic",
				"`Text.untyped` is left out: it needs a type for each parameter and for what it returns"
			]
		]);
		expect(run("--summary", "files")).toContain(
			"files/numbers.js: strict, 8 of 8 functions strict"
		);
	}, 240000);
});
