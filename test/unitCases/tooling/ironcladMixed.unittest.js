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
	"kept.js",
	"mismatches.js",
	"misuse.js",
	"notes.js",
	"ownership.js",
	"plain.js",
	"steps.js",
	"tables.js",
	"told.js"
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

/**
 * Ended closures and cached values are let go of some runs later, so the least
 * of ten runs counts: one left behind by each run would add twenty to it.
 * @param {() => string[]} run what may leave something behind
 * @param {() => number} liveCells how many values are left
 * @param {() => number} liveBlocks how many blocks are left
 * @returns {void}
 */
const expectNoneLeft = (run, liveCells, liveBlocks) => {
	/** @type {[number, number][]} */
	const least = [];
	for (let i = 0; i < 40; i++) {
		run();
		if (i % 10 === 0) least.push([Infinity, Infinity]);
		const own = least[least.length - 1];
		own[0] = Math.min(own[0], liveCells());
		own[1] = Math.min(own[1], liveBlocks());
	}
	expect(least[3][0] - least[1][0]).toBeLessThanOrEqual(5);
	expect(least[3][1] - least[1][1]).toBeLessThanOrEqual(5);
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
				"",
				"undefined",
				'{"name":"a path","origin":{"x":0,"y":0,"name":"a path origin"},"points":[]}',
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
				"TypeError: a typed array strict code has borrowed, which is not all its buffer shows, was changed through another meanwhile",
				"TypeError: an array of strict code takes a Point as `value`, not 1",
				"TypeError: an array strict code has cannot be written past its end: it has an item at each place",
				"TypeError: an array strict code has cannot lose one within: it has an item at each place",
				"TypeError: an array of strict code cannot take `value` over: strict code owns it already, or it is in use",
				"TypeError: an array strict code has cannot be frozen: it has an item at each place",
				"TypeError: strict code cannot take a typed array over that is not all its buffer shows: the two would be copies of each other",
				"TypeError: strict code cannot take a typed array over that is not all its buffer shows: the two would be copies of each other",
				"TypeError: adopt takes an Int32Array as `types`, not [object Array]",
				"TypeError: adopt takes an Int32Array as `types`, not [object Uint8Array]",
				"TypeError: an array strict code has cannot grow so: it has an item at each place",
				"RangeError: Invalid array length",
				"TypeError: Path.points cannot take `value` over: strict code owns it already, or it is in use",
				"TypeError: `items` is in use by mapAll, a strict function that still runs",
				"TypeError: an array of strict code cannot use `this`: a strict function that still runs is using it",
				"point(5, 2) 15 kept origin"
			]);
			expectNoneLeft(run, liveCells, liveBlocks);
		}
	}, 240000);

	it("throws a TypeError where dynamic code changes an error strict code has, and leaves nothing behind", async () => {
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		const compiled = await compileRefused("kept.js");
		for (const collectsEvery of [0, 1, 7]) {
			const { exports, liveBlocks, liveCells } = instantiate(compiled, {
				collectsEvery
			});
			const { run } = /** @type {{ run: () => string[] }} */ (exports);
			expect(run()).toEqual([
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `name` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: the prototype of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `at` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `at` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `at` of an error strict code still has cannot be changed: strict code would not see it",
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"gives kept RangeError 7 kept",
				"gives 1",
				"TypeError: `message` of an error strict code still has cannot be changed: strict code would not see it",
				"gives new",
				"gives new kept",
				"TypeError: strict code cannot change an error that dynamic code made read-only",
				"gives kept kept"
			]);
			expectNoneLeft(run, liveCells, liveBlocks);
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
				"3,5",
				"TypeError: fill cannot run now: it may change what a strict function that still runs is using",
				"3",
				"1 one,two,three none untyped v?"
			]);
			expectNoneLeft(run, liveCells, liveBlocks);
		}
	}, 240000);

	it.each([
		"absent.js",
		"again.js",
		"columns.js",
		"data.js",
		"drops.js",
		"errors.js",
		"failures.js",
		"functions.js",
		"getters.js",
		"instances.js",
		"kept.js",
		"lent.js",
		"links.js",
		"lists.js",
		"makers.js",
		"nested.js",
		"options.js",
		"passed.js",
		"pool.js",
		"records.js",
		"rethrown.js",
		"same.js",
		"switches.js",
		"unbound.js",
		"views.js",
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
				"shapes.js:104:2: `keyed` takes `Map<Array<i32>, i32>` as `table`, and only numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays, maps, sets and records of them",
				"shapes.js:106:2: `names` does not enter a dynamic file: strict code may write it, and dynamic code would have a copy",
				"shapes.js:107:2: `origin` does not enter a dynamic file: it is an instance strict code keeps, and dynamic code would own what it is given",
				"shapes.js:109:2: `replace` takes `{ point: Point }` as `holder`: `{ point: Point }` is lent to be written and always holds an instance: strict code cannot be without that one while it takes another"
			].join("\n")
		);
		await expect(compileRefused("untyped.js")).rejects.toThrow(
			"untyped.js:3:28: `../files/plain` is a dynamic file: take its functions at the top level with their types"
		);
		await expect(compileRefused("early.js")).rejects.toThrow(
			"a strict file's top-level code calls a dynamic file or the host, or throws"
		);
		await expect(compileRefused("limits.js")).rejects.toThrow(
			[
				"limits.js:49:33: `either` returns `Array<i32> | null | undefined`, which holds both alike, and can be either there",
				"limits.js:49:20: `Odd` does not enter a dynamic file: strict code may catch one dynamic code throws, and its constructor does not set each field once, one after another",
				"limits.js:49:25: `Placed` does not enter a dynamic file: strict code may catch one dynamic code throws, and `place` of it is no number, string or boolean"
			].join("\n")
		);
		await expect(compileRefused("spread.js")).rejects.toThrow(
			"spread.js:12:33: a spread has its own copy of `place`, which JavaScript shares, and a dynamic file sees it: write `place` after the spread"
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
			files: 41,
			strictFiles: 32,
			functions: 295,
			strictFunctions: 260,
			crossingFunctions: 251,
			dynamicFunctions: 35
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
