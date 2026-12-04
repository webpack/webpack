"use strict";

const v8 = require("v8");
const {
	UnsupportedLoaderThreadApiError,
	createRemoteClient,
	createRemoteServer
} = require("../../lib/loaders/loader.worker");

/** @typedef {import("../../lib/loaders/loader.worker").RemoteOp} RemoteOp */

/** @typedef {Parameters<typeof createRemoteServer>[0]} Roots */

/**
 * Connects a client to a server the way a thread reaches the main thread: a
 * structured clone each way, so nothing passes by reference.
 * @template {{ module: {}, compilation: {}, compiler: {} }} R
 * @param {R} roots the main-thread objects, typed as the proxies mirror them
 * @returns {{ remote: R, unsupported: Error[], ops: RemoteOp[], internals: string[] }} the proxies, what they reported, what they sent and the internals read
 */
const connect = (roots) => {
	// Plain stand-ins for webpack's objects: the server only reads and writes keys
	const server = createRemoteServer(
		/** @type {Roots} */ (/** @type {unknown} */ (roots))
	);
	/** @type {Error[]} */
	const unsupported = [];
	/** @type {RemoteOp[]} */
	const ops = [];
	/** @type {string[]} */
	const internals = [];
	const remote = createRemoteClient(
		(op) => {
			ops.push(op);
			return v8.deserialize(
				v8.serialize(server(v8.deserialize(v8.serialize(op))))
			);
		},
		(error) => unsupported.push(error),
		(api) => internals.push(api)
	);
	// the proxies mirror the stand-ins they reach
	return {
		remote: /** @type {R} */ (/** @type {unknown} */ (remote)),
		unsupported,
		ops,
		internals
	};
};

describe("loaderRemote", () => {
	it("reports the webpack internals a loader reads, by root key", () => {
		const { remote, internals } = connect({
			module: { buildMeta: { a: 1 } },
			compilation: { outputOptions: { hashFunction: "md4" } },
			compiler: /** @type {{ [Symbol.iterator]?: () => void }} */ ({})
		});

		void remote.module.buildMeta.a;
		void remote.compilation.outputOptions.hashFunction;
		void remote.compiler[Symbol.iterator];
		// Only the keys read on a root: deeper reads are part of the same access
		expect(internals).toEqual([
			"_module.buildMeta",
			"_compilation.outputOptions"
		]);
	});

	it("reads, writes and deletes through to the main-thread object", () => {
		/** @type {{ resource: string, buildMeta: { a?: number, b?: number, c?: { nested: boolean }, d?: number }, flags: number[] }} */
		const module = { resource: "/a.js", buildMeta: { a: 1 }, flags: [1, 2] };
		const { remote } = connect({ module, compilation: {}, compiler: {} });

		expect(remote.module.resource).toBe("/a.js");
		remote.module.buildMeta.b = 2;
		Object.assign(remote.module.buildMeta, { c: { nested: true } });
		expect(module.buildMeta).toEqual({ a: 1, b: 2, c: { nested: true } });
		expect("a" in remote.module.buildMeta).toBe(true);
		expect("missing" in remote.module.buildMeta).toBe(false);
		expect(delete remote.module.buildMeta.a).toBe(true);
		expect(module.buildMeta).toEqual({ b: 2, c: { nested: true } });
		Object.defineProperty(remote.module.buildMeta, "d", { value: 4 });
		expect(module.buildMeta).toEqual({ b: 2, c: { nested: true }, d: 4 });
	});

	it("keeps identity and hands back the real object for a proxy", () => {
		const shared = { id: 1 };
		const compilation = {
			shared,
			/**
			 * @param {{ id: number }} value a value
			 * @returns {boolean} whether it is the shared object
			 */
			isShared(value) {
				return value === shared;
			},
			/**
			 * @param {{ inner: { id: number }, list: { id: number }[] }} value data holding handles
			 * @returns {boolean} whether both hold the shared object
			 */
			holdsShared(value) {
				return value.inner === shared && value.list[0] === shared;
			}
		};
		const { remote } = connect({ module: {}, compilation, compiler: {} });

		expect(remote.compilation.shared).toBe(remote.compilation.shared);
		expect(remote.compilation.isShared(remote.compilation.shared)).toBe(true);
		// A proxy nested in data a loader passes travels as a handle too
		expect(
			remote.compilation.holdsShared({
				inner: remote.compilation.shared,
				list: [remote.compilation.shared]
			})
		).toBe(true);
	});

	it("behaves like arrays and plain objects for generic code", () => {
		const compiler = {
			options: { rules: [{ test: "a" }, { test: "b" }], name: "x" }
		};
		const { remote } = connect({ module: {}, compilation: {}, compiler });
		const rules = remote.compiler.options.rules;

		expect(Array.isArray(rules)).toBe(true);
		expect(rules).toHaveLength(2);
		// A callback stays on the thread: `map` and `filter` are generic built-ins
		expect(rules.map((rule) => rule.test)).toEqual(["a", "b"]);
		expect(rules.filter((rule) => rule.test === "b")).toHaveLength(1);
		expect([...rules].length).toBe(2);
		expect(Object.keys(remote.compiler.options)).toEqual(["rules", "name"]);
		expect({ ...remote.compiler.options }.name).toBe("x");
		expect(JSON.stringify(remote.compiler.options)).toBe(
			JSON.stringify(compiler.options)
		);
		expect(
			Object.getPrototypeOf(remote.compiler.options) === Object.prototype
		).toBe(true);
		expect(Object.getPrototypeOf(rules) === Array.prototype).toBe(true);
		expect(remote.compiler.options.hasOwnProperty("name")).toBe(true);
	});

	it("calls methods on the real object, including Maps and constructors", () => {
		class Entry {
			/**
			 * @param {string} name a name
			 */
			constructor(name) {
				this.name = name;
			}
		}
		const compilation = {
			assets: new Map([["a.js", 1]]),
			Entry,
			/**
			 * @param {string} name a name
			 * @returns {string} a path
			 */
			getPath(name) {
				return `dist/${name}`;
			}
		};
		const { remote } = connect({ module: {}, compilation, compiler: {} });

		expect(remote.compilation.getPath("a")).toBe("dist/a");
		expect(remote.compilation.getPath.call(remote.compilation, "b")).toBe(
			"dist/b"
		);
		expect(remote.compilation.assets.get("a.js")).toBe(1);
		remote.compilation.assets.set("b.js", 2);
		expect(compilation.assets.get("b.js")).toBe(2);
		expect([...remote.compilation.assets.keys()]).toEqual(["a.js", "b.js"]);
		expect(typeof remote.compilation.getPath).toBe("function");
		const entry = new remote.compilation.Entry("main");
		expect(entry.name).toBe("main");
	});

	it("runs array mutators on the main thread as one call", () => {
		const compilation = { warnings: ["a"] };
		const { remote, ops } = connect({ module: {}, compilation, compiler: {} });
		const warnings = remote.compilation.warnings;
		const before = ops.length;

		expect(warnings.push("b", "c")).toBe(3);
		// One read of `push`, one call: no length read and write another job could interleave with
		expect(ops.slice(before).map((op) => op[0])).toEqual(["get", "apply"]);
		warnings.splice(0, 1);
		expect(compilation.warnings).toEqual(["b", "c"]);
		// A comparator stays on the thread: `sort` runs as the generic built-in
		warnings.sort((a, b) => b.localeCompare(a));
		expect(compilation.warnings).toEqual(["c", "b"]);
	});

	it("reports a class instance passed to the main thread", () => {
		class Source {
			buffer() {
				return Buffer.from("x");
			}
		}
		const compilation = {
			/**
			 * @template T
			 * @param {T} source a source
			 * @returns {T} the source
			 */
			emit(source) {
				return source;
			}
		};
		const { remote, unsupported } = connect({
			module: {},
			compilation,
			compiler: {}
		});

		expect(() => remote.compilation.emit(new Source())).toThrow(
			/Passing a class instance/
		);
		expect(unsupported).toHaveLength(1);
		expect(remote.compilation.emit(new Date(0)).getTime()).toBe(0);
	});

	it("copies buffers, dates and regexps instead of handing out handles", () => {
		const module = {
			source: Buffer.from("abc"),
			at: new Date(0),
			test: /a/g
		};
		const { remote } = connect({ module, compilation: {}, compiler: {} });

		expect(Buffer.from(remote.module.source).toString()).toBe("abc");
		expect(remote.module.at.getTime()).toBe(0);
		expect(remote.module.test.source).toBe("a");
	});

	it("rethrows a main-thread error on the thread", () => {
		const module = {
			get broken() {
				throw new TypeError("broken getter");
			}
		};
		const { remote } = connect({
			module,
			compilation: {},
			compiler: {}
		});

		expect(() => remote.module.broken).toThrow("broken getter");
	});

	it("reports a function or symbol passed to the main thread", () => {
		/** @type {{ hooks: { done: { tap: (name: string, fn: () => void) => void }, mark?: symbol, getter?: number } & { [key: symbol]: number } }} */
		const compiler = { hooks: { done: { tap: () => {} } } };
		const { remote, unsupported } = connect({
			module: {},
			compilation: {},
			compiler
		});

		expect(() => remote.compiler.hooks.done.tap("x", () => {})).toThrow(
			UnsupportedLoaderThreadApiError
		);
		expect(() => {
			remote.compiler.hooks.mark = Symbol("x");
		}).toThrow(/Passing a symbol/);
		expect(() => {
			remote.compiler.hooks[Symbol("x")] = 1;
		}).toThrow(/Setting a symbol key/);
		expect(() =>
			Object.defineProperty(remote.compiler.hooks, "getter", {
				get: () => 1
			})
		).toThrow(/Defining an accessor/);
		expect(unsupported).toHaveLength(4);
		expect(
			/** @type {Error & { loaderThreadUnsupported?: boolean }} */ (
				unsupported[0]
			).loaderThreadUnsupported
		).toBe(true);
	});

	it("answers unknown symbols and missing properties without a round trip error", () => {
		/** @type {{ a: number, missing?: number } & { [key: symbol]: number }} */
		const module = { a: 1 };
		const { remote, ops } = connect({
			module,
			compilation: {},
			compiler: {}
		});
		const before = ops.length;

		expect(remote.module[Symbol("private")]).toBeUndefined();
		expect(Symbol("private") in remote.module).toBe(false);
		expect(
			Object.getOwnPropertyDescriptor(remote.module, Symbol("x"))
		).toBeUndefined();
		expect(ops).toHaveLength(before);
		expect(remote.module.missing).toBeUndefined();
		expect(
			Object.getOwnPropertyDescriptor(remote.module, "missing")
		).toBeUndefined();
	});
});
