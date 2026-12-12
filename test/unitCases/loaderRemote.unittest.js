"use strict";

const v8 = require("v8");
const UnsupportedLoaderThreadApiError = require("../../lib/errors/UnsupportedLoaderThreadApiError");
const {
	createRemoteClient,
	createRemoteServer
} = require("../../lib/loaders/remoteObjects");

/** @typedef {import("../../lib/loaders/remoteObjects").RemoteOp} RemoteOp */

/**
 * Connects a client to a server the way a thread reaches the main thread: a
 * structured clone each way, so nothing passes by reference.
 * @template {{ module: {}, compilation: {}, compiler: {} }} R
 * @param {R} roots the main-thread objects, typed as the proxies mirror them
 * @returns {{ remote: R, unsupported: Error[], ops: RemoteOp[], internals: string[] }} the proxies, what they reported, what they sent and the internals read
 */
const connect = (roots) => {
	// Plain stand-ins for webpack's objects: the server only reads and writes keys
	const server = createRemoteServer({ ...roots, loaderContext: {} });
	/** @type {Error[]} */
	const unsupported = [];
	/** @type {RemoteOp[]} */
	const ops = [];
	/** @type {string[]} */
	const internals = [];
	// the proxies mirror the stand-ins they reach
	/** @type {R & { loaderContext: Record<string, never> }} */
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
	return {
		remote,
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
	});

	it.each([
		{ value: 4 },
		{ value: 4, writable: false, enumerable: false, configurable: true },
		{ writable: false },
		{ get: () => 4 }
	])(
		"refuses a property definition before changing the real object: %p",
		(descriptor) => {
			const module = { value: 1 };
			const { remote, unsupported, ops } = connect({
				module,
				compilation: {},
				compiler: {}
			});
			const before = Object.getOwnPropertyDescriptor(module, "value");

			expect(() =>
				Object.defineProperty(remote.module, "value", descriptor)
			).toThrow(/Defining a property/);
			expect(Object.getOwnPropertyDescriptor(module, "value")).toEqual(before);
			expect(ops).toHaveLength(0);
			expect(unsupported).toHaveLength(1);
		}
	);

	it.each(["object", "array"])(
		"reports a circular %s before sending it",
		(kind) => {
			/** @type {import("../../lib/loaders/remoteObjects").RemoteRecord} */
			const object = {};
			/** @type {import("../../lib/loaders/remoteObjects").RemoteArray} */
			const array = [];
			const value = kind === "object" ? object : array;
			if (kind === "object") object.self = object;
			else array.push(array);
			const module = { value };
			const { remote, unsupported, ops } = connect({
				module,
				compilation: {},
				compiler: {}
			});

			expect(() => {
				remote.module.value = value;
			}).toThrow(/Passing a circular object/);
			expect(ops).toHaveLength(0);
			expect(module.value).toBe(value);
			expect(unsupported).toHaveLength(1);
			delete object.self;
			array.length = 0;
			remote.module.value = value;
			expect(module.value).toEqual(value);
			expect(module.value).not.toBe(value);
		}
	);

	it("copies repeated references without mistaking them for a cycle", () => {
		const shared = { value: 42 };
		const module = { values: [shared, shared] };
		const { remote, unsupported } = connect({
			module,
			compilation: {},
			compiler: {}
		});

		remote.module.values = [shared, shared];
		expect(module.values).toEqual([{ value: 42 }, { value: 42 }]);
		expect(unsupported).toHaveLength(0);
	});

	it.each([Symbol("local"), Symbol.for("global"), Symbol.iterator])(
		"reports a symbol read or returned by a method: %s",
		(value) => {
			const compiler = { value, read: () => value };
			const { remote, unsupported } = connect({
				module: {},
				compilation: {},
				compiler
			});

			expect(() => remote.compiler.value).toThrow(/Reading a symbol/);
			expect(() => remote.compiler.read()).toThrow(/Reading a symbol/);
			expect(unsupported).toHaveLength(2);
		}
	);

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

	it("sends only the bytes of a Buffer viewing a larger ArrayBuffer", () => {
		const compilation = {
			/**
			 * @param {Buffer} content the content
			 * @returns {boolean} whether it arrived as a Buffer
			 */
			emit(content) {
				return Buffer.isBuffer(content);
			}
		};
		const { remote, ops } = connect({ module: {}, compilation, compiler: {} });
		/**
		 * @param {Buffer} content what the thread emits
		 * @returns {Uint8Array} the bytes put on the wire
		 */
		const send = (content) => {
			expect(remote.compilation.emit(content)).toBe(true);
			const op = ops[ops.length - 1];
			if (op[0] !== "apply") throw new Error("expected a call");
			const wire = op[3][0];
			expect(wire[0]).toBe("B");
			return /** @type {Uint8Array} */ (wire[1]);
		};
		// what Node's pool hands out for a small Buffer; Bun has no pool
		const view = Buffer.from(new ArrayBuffer(8), 2, 3);
		const own = Buffer.alloc(3);

		// a structured clone copies the whole ArrayBuffer, so only the bytes go
		expect(send(view).buffer.byteLength).toBe(3);
		expect(send(own)).toBe(own);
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
		).toThrow(/Defining a property/);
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
