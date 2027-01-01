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
	"misuse.js",
	"notes.js",
	"ownership.js",
	"plain.js",
	"steps.js",
	"tables.js"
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
				"TypeError: `points` of `Path` does not enter a dynamic file: it is `Array<Point>`, and a field holding an array, a map, a set or a record is for the class's own methods: what one side wrote there, the other would not see",
				"TypeError: `points` of `Path` does not enter a dynamic file: it is `Array<Point>`, and a field holding an array, a map, a set or a record is for the class's own methods: what one side wrote there, the other would not see",
				"TypeError: `points` of `Path` does not enter a dynamic file: it is `Array<Point>`, and a field holding an array, a map, a set or a record is for the class's own methods: what one side wrote there, the other would not see",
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
			// Its caches keep the last values, a few more at times, within the same five
			// over 1500 runs: one left behind by each run would add up to twenty here.
			const left = [];
			for (let i = 1; i <= 40; i++) {
				run();
				if (i % 10 === 0) left.push([liveCells(), liveBlocks()]);
			}
			expect(left[3][0] - left[1][0]).toBeLessThanOrEqual(5);
			expect(left[3][1] - left[1][1]).toBeLessThanOrEqual(5);
		}
	}, 240000);

	it("throws a TypeError where an array, a map, a set, a record or an options object does not fit, and leaves nothing behind", async () => {
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		const compiled = await compileRefused("misuse.js");
		for (const collectsEvery of [0, 1, 7]) {
			const { exports, liveBlocks, liveCells } = instantiate(compiled, {
				collectsEvery
			});
			const { run } = /** @type {{ run: () => string[] }} */ (exports);
			expect(run()).toEqual([
				"TypeError: weigh takes a Map as `table`, not [object Array]",
				"TypeError: weigh takes a string as each key of `table`, not 1",
				'TypeError: weigh takes a number as each value of `table`, not "2"',
				"TypeError: sieve takes an i32 as each item of `seen`, not 1.5",
				"TypeError: countOf takes a Set or null as `marks`, not undefined",
				"TypeError: countOf takes an array or undefined as `names`, not null",
				"TypeError: show takes an object as `entry`, not null",
				"TypeError: show takes an i32 as `count` of `entry`, not 1.5",
				"TypeError: show takes a string or undefined as `note` of `entry`, not 2",
				"TypeError: show takes an i32 as `count` of `entry`, not undefined",
				"TypeError: totalOf takes an i32 as `count` of each item of `entries`, not undefined",
				"TypeError: widen takes an array as each item of `rows`, not 2",
				'TypeError: widen takes an i32 as each item of each item of `rows`, not "2"',
				'TypeError: addTo takes an i32 as each item of each value of `groups`, not "x"',
				"TypeError: sizeOf takes a Box as each item of `all`, not #<Object>",
				"TypeError: grow cannot take each item of `all` over: strict code owns it already, or it is in use",
				"TypeError: countAll takes a string as each item of `words`, not 2",
				"TypeError: Cannot assign to read only property 'count' of object '#<Object>'",
				"TypeError: Cannot assign to read only property '0' of object '[object Array]'",
				"TypeError: mapAll takes integers it may write in `values`, not -0",
				"TypeError: `values` is in use by mapAll, a strict function that still runs",
				"TypeError: `values` is in use by mapAll, a strict function that still runs",
				"TypeError: `values` is in use by mapAll, a strict function that still runs",
				"stopped 1,2,3",
				"TypeError: Cannot add property 2, object is not extensible",
				"TypeError: Cannot assign to read only property 'count' of object '#<Object>'",
				"TypeError: a constant that strict and dynamic files share cannot be changed: each side has a copy",
				"TypeError: Cannot add property 2, object is not extensible",
				"TypeError: Cannot assign to read only property 'length' of object '[object Array]'",
				"TypeError: read takes an object as `options`, not 1",
				"TypeError: read takes an object as `options`, not null",
				"TypeError: read takes a boolean or undefined as `strict` of `options`, not 1",
				"TypeError: read takes a string or undefined as `dialect` of `options`, not 5",
				'TypeError: read takes an array as `kinds` of `options`, not "yaml"',
				"TypeError: read takes a string as each item of `kinds` of `options`, not 1",
				'TypeError: read takes a number or undefined as `scale` of `options`, not "2"',
				"TypeError: number 1 is not a function",
				'TypeError: measure returned "x", not an i32 as its strict caller declares',
				"TypeError: read takes a Remark as each item of `remarks` of `options`, not 1",
				"TypeError: read cannot take each item of `remarks` of `options` over: strict code owns it already, or it is in use",
				"TypeError: `ranges` is in use by read, a strict function that still runs",
				"stopped 1,2",
				"RangeError: unread",
				"TypeError: logAll keeps `log` of each item of `all`, a function that reads `this`: strict code calls it with none",
				"undefined",
				"TypeError: hold keeps `run`, a function that reads `this`: strict code calls it with none",
				"4",
				"TypeError: `half` does not enter a dynamic file: `Spare` has a method the strict compiler refuses, links.js:25:10: `arguments` has no fixed type; use a rest parameter (no-arguments)",
				'TypeError: bitsOf takes "strip" or a boolean or undefined as `types` of `switches`, not "strict"',
				'TypeError: bitsOf takes "latest" or a number or undefined as `edition` of `switches`, not null',
				'TypeError: pair takes "strip" or a boolean as `types`, not 1',
				'TypeError: scanAll takes "strip" or a boolean or undefined as `types` of `options`, not 5',
				"a untyped old",
				"TypeError: ends does not enter a dynamic file: the strict compiler refuses what would call it",
				"TypeError: fill cannot run now: it may change what a strict function that still runs is using",
				"3",
				"1 one,two,three none untyped v?"
			]);
			// Its caches keep the last values, a few more at times, within the same five
			// over 1500 runs: one left behind by each run would add up to twenty here.
			const left = [];
			for (let i = 1; i <= 40; i++) {
				run();
				if (i % 10 === 0) left.push([liveCells(), liveBlocks()]);
			}
			expect(left[3][0] - left[1][0]).toBeLessThanOrEqual(5);
			expect(left[3][1] - left[1][1]).toBeLessThanOrEqual(5);
		}
	}, 240000);

	it.each([
		"data.js",
		"drops.js",
		"errors.js",
		"functions.js",
		"instances.js",
		"lent.js",
		"links.js",
		"lists.js",
		"options.js",
		"pool.js",
		"switches.js",
		"wide.js"
	])(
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
				"shapes.js:99:2: `Failure` does not enter a dynamic file: an error goes over as its name and message, and `Failure` sets another field, or not its `name` once to a text of its own",
				"shapes.js:102:2: `adder` returns `{ add: (i32) => i32 }`: strict code lends a function for a call only, and not in what it gives",
				"shapes.js:104:2: `keyed` takes `Map<Array<i32>, i32>` as `table`, and only numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays, maps, sets and records of them",
				"shapes.js:105:2: `lend` takes `run`: a `Int32Array` crosses only as strict code borrows it, or as a new one it gives away: another view of its buffer would not see what the other side writes",
				"shapes.js:106:2: `names` does not enter a dynamic file: strict code may write it, and dynamic code would have a copy",
				"shapes.js:107:2: `origin` does not enter a dynamic file: it is an instance strict code keeps, and dynamic code would own what it is given",
				"shapes.js:108:2: `owns` takes `Int32Array` as `items`: a `Int32Array` crosses only as strict code borrows it, or as a new one it gives away: another view of its buffer would not see what the other side writes",
				"shapes.js:109:2: `replace` takes `{ point: Point }` as `holder`: `{ point: Point }` is lent to be written and always holds an instance: strict code cannot be without that one while it takes another",
				"shapes.js:110:2: `update` takes `Int32Array` as `items`: a `Int32Array` crosses only as strict code borrows it, or as a new one it gives away: another view of its buffer would not see what the other side writes"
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
			files: 26,
			strictFiles: 18,
			functions: 202,
			strictFunctions: 168,
			crossingFunctions: 160,
			dynamicFunctions: 34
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
