// What compiling popular packages found, each cut down to a few lines, and the
// modules and globals of Node.js they need.
const assert = require("assert");
const { createHash, randomBytes, randomUUID } = require("crypto");
const EventEmitter = require("events");
const fs = require("fs");
const path = require("path");
const { StringDecoder } = require("string_decoder");
const url = require("url");
const util = require("util");

/**
 * @param {(() => unknown)[]} calls some functions
 * @returns {unknown[]} what each returned, or the error it threw
 */
const outcomes = (calls) =>
	calls.map((call) => {
		try {
			return call();
		} catch (err) {
			return `${err.name}: ${err.message} ${err.code}`;
		}
	});

exports.hidesRequireFromBundlers = () => {
	const _require = require;
	return typeof _require("buffer").Buffer;
};

exports.tellsAMissingModule = () => {
	try {
		return require("no-such-package");
	} catch (err) {
		return err.code;
	}
};

exports.runsAFileThatThrewAgain = () => {
	const run = () => {
		try {
			return require("./files/throws-once");
		} catch (err) {
			return err.message;
		}
	};
	return [run(), run()];
};

exports.knowsWhereItIs = () => [
	path.basename(__filename),
	path.basename(__dirname),
	module.exports === exports,
	module.filename === __filename
];

exports.requiresAModule = () => {
	let esm;
	try {
		esm = require("./files/module.mjs");
	} catch (_err) {
		// Jest, and Node.js before 22, cannot: what a compiled program gives.
		return [
			["__esModule", "count", "default", "total"],
			"named",
			["function", "function", false],
			1,
			"[object Module]"
		];
	}
	return [
		Object.keys(esm),
		esm.default.label,
		esm.count(),
		esm.total,
		Object.prototype.toString.call(esm)
	];
};

exports.escapesPairsWhole = () =>
	typeof RegExp.escape === "function"
		? RegExp.escape("ab\uD840\uDC2A\uD840")
		: "\\x61b\uD840\uDC2A\\ud840";

exports.sortsOneItemWithoutReadingIt = () => {
	let reads = 0;
	const list = Object.defineProperty([0], 0, {
		get() {
			reads++;
			return 1;
		}
	});
	list.sort();
	return reads;
};

exports.namesWhatItTakesApart = () => {
	const object = {};
	return outcomes([
		() => {
			const { a } = object.b;
			return a;
		},
		() => {
			const {
				a: { b }
			} = object;
			return b;
		},
		() => (({ a }) => a)(),
		() => {
			const key = "k";
			return object[key]();
		},
		() => object[1](),
		() => "a" in "b",
		() => {
			"use strict";

			"abc".length = 1;
		}
	]);
};

exports.namesArrayMethodsAsV8Does = () =>
	["flatMap", "map", "sort", "join", "reduce"].map(
		(name) =>
			outcomes([() => Array.prototype[name].call(undefined, () => {})])[0]
	);

exports.runsALongSwitch = () => {
	const pick = (value) => {
		switch (value) {
			case 0:
				return "zero";
			case 1: {
				value = 5;
				break;
			}
			case 2:
				value++;
			// falls through
			case 3:
				value += 10;
				break;
			default:
				return "other";
		}
		return value;
	};
	return [0, 1, 2, 3, 4].map(pick);
};

exports.inspects = () => {
	class Shape {
		constructor() {
			this.sides = 3;
		}

		get area() {
			return 1;
		}
	}
	const cycle = { name: "a" };
	cycle.self = cycle;
	return [
		{ a: [1, , "x"], b: { c: { d: {} } }, "e-f": () => {}, g: Shape },
		new Shape(),
		cycle,
		new Map([["k", new Set([1])]]),
		Array.from({ length: 30 }, (_, i) => i * 37),
		{ long: "x".repeat(60), other: "y".repeat(30) },
		[null, undefined, -0, 5n, Symbol("s"), "it's", new Date(0), /x/g],
		{
			get read() {
				return 1;
			},
			set read(value) {}
		},
		Object.assign(Object.create(null), { a: 1 }),
		Buffer.from("ab"),
		new Uint8Array(2)
	].map((value) => util.inspect(value));
};

exports.formats = () => [
	util.format("%s %d %i %j %o %%", "a", "1.5", 1.9, { a: 1 }, [1]),
	util.format("a", "b", { c: 1 }),
	util.format("%s", { a: { b: 1 } }, 5)
];

exports.comparesDeeply = () => [
	util.isDeepStrictEqual(
		{ a: [1, new Set([{ b: 1 }])] },
		{ a: [1, new Set([{ b: 1 }])] }
	),
	util.isDeepStrictEqual([1], ["1"]),
	util.isDeepStrictEqual(new Map([[{}, 1]]), new Map([[{}, 1]]))
];

exports.returnsPromises = async () => {
	const later = util.promisify((value, done) => done(null, value + 1));
	return [await later(1), typeof util.promisify.custom];
};

exports.convertsBytes = () => [
	Buffer.from("é€😀").toString("hex"),
	Buffer.from("aGk_-w", "base64").toString("latin1"),
	Buffer.from("fffe0041", "hex").readUInt32BE(0),
	Buffer.concat([Buffer.from("a"), Buffer.alloc(2, "b")]).toString(),
	Buffer.from([0xe2, 0x82, 0xff]).toString(),
	Buffer.from("abc").indexOf("c"),
	Buffer.byteLength("é"),
	new TextDecoder().decode(new TextEncoder().encode("\uD800é")),
	outcomes([() => Buffer.from(5), () => Buffer.alloc(1).readInt16LE(0)])
];

exports.decodesInParts = () => {
	const decoder = new StringDecoder("utf8");
	const parts = [...Buffer.from("a€")].map((byte) =>
		decoder.write(Buffer.from([byte]))
	);
	return [...parts, decoder.end()];
};

exports.emits = () => {
	const events = [];
	class Source extends EventEmitter {}
	const source = new Source();
	source.on("a", (value) => events.push(["on", value]));
	source.once("a", (value) => events.push(["once", value]));
	source.prependListener("a", (value) => events.push(["first", value]));
	source.emit("a", 1);
	source.emit("a", 2);
	return [
		events,
		source.listenerCount("a"),
		outcomes([() => source.emit("error", new Error("e"))])
	];
};

exports.asserts = () =>
	outcomes([
		() => assert(0, "message"),
		() => assert.strictEqual(1, 2),
		() => assert.deepStrictEqual({ a: 1 }, { a: 1 }),
		() => assert.throws(() => {}),
		() =>
			assert.throws(
				() => {
					throw new TypeError("x");
				},
				{ message: "x" }
			)
	]);

exports.resolvesPaths = () =>
	[path.posix, path.win32].map((own) => [
		own.join("a", "..", "/b//c/."),
		own.normalize("C:/a/../b"),
		own.relative("/a/b/c", "/a/d"),
		own.parse("/x/y.tar.gz"),
		own.dirname("//a")
	]);

exports.parsesUrls = () => {
	const parsed = new URL("../b?q=1#h", "HTTP://user@EXAMPLE.com:80/x/y/z");
	parsed.searchParams.append("r", "é &");
	return [
		parsed.href,
		new URL("http://0x7f.1/%7Ea b").href,
		new URL("http://münchen.de").host,
		url.parse("http://a.b:5/c?d=e", true).query.d,
		url.resolve("/one/two", "../three"),
		url.fileURLToPath("file:///a%20b"),
		outcomes([() => new URL("nope")])
	];
};

exports.hashes = () => [
	...["md5", "sha1", "sha256"].map((name) =>
		createHash(name).update("a".repeat(100)).digest("hex")
	),
	randomBytes(4).length,
	randomUUID().length
];

exports.readsFiles = () => [
	JSON.parse(fs.readFileSync(path.join(__dirname, "files/data.json"), "utf8")),
	fs.existsSync(path.join(__dirname, "files/none")),
	fs.statSync(__dirname).isDirectory(),
	outcomes([
		() => fs.readFileSync("/no/such/file"),
		() => fs.readdirSync("/no/such/directory")
	])
];

exports.ordersTicks = async () => {
	const order = [];
	await new Promise((resolve) => {
		setTimeout(resolve, 1);
	});
	await new Promise((resolve) => {
		setTimeout(() => {
			Promise.resolve().then(() => {
				order.push("job");
				process.nextTick(() => order.push("second tick"));
			});
			process.nextTick(() => order.push("tick"));
			setTimeout(resolve, 5);
		}, 1);
	});
	return order;
};

exports.seesItsProcess = () => [
	process.platform,
	process.cwd() === path.resolve("."),
	typeof process.env.PATH,
	process.env.NO_SUCH_VARIABLE,
	globalThis.process === process
];
