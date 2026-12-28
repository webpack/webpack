"use strict";

const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");

/** @typedef {{ file: string, goal: "script" | "module", destinations: string[], destinationMode: "recording" | "throwing" | "rejected", replaceParseFloat: boolean }} Config */

(async () => {
	/** @type {Config} */
	const config = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
	const code = fs.readFileSync(config.file, "utf8");
	/** @type {unknown[]} */
	const events = [];
	/** @type {WeakMap<object, number>} */
	const identities = new WeakMap();
	let nextIdentity = 0,
		assigned = false;
	/** @type {unknown} */
	let stored;
	/** @type {number | undefined} */
	let firstIdentity;
	/** @type {{ constructor: string | undefined, name: unknown, message: unknown } | null} */
	let threw = null;
	/** @type {string[] | null} */
	let namespace = null;
	const probe = { strict: false, arguments: false };
	/**
	 * Records scalar distinctions and repeated array identity without coercion.
	 * @param {unknown} value the runtime value
	 * @returns {unknown} the JSON receipt
	 */
	function encode(value) {
		if (typeof value === "number")
			return {
				type: "number",
				value: Number.isNaN(value)
					? "NaN"
					: Object.is(value, -0)
						? "-0"
						: String(value)
			};
		if (typeof value === "bigint")
			return { type: "bigint", value: String(value) };
		if (value === undefined) return { undefined: true };
		if (value === null || typeof value !== "object") return value;
		let identity = identities.get(value);
		if (identity === undefined) {
			identity = ++nextIdentity;
			identities.set(value, identity);
		}
		if (Array.isArray(value))
			return {
				identity,
				length: value.length,
				values: Array.from({ length: value.length }, (_, index) =>
					Object.prototype.hasOwnProperty.call(value, index)
						? encode(value[index])
						: { hole: true }
				)
			};
		return { identity, type: Object.prototype.toString.call(value) };
	}
	const capture = {
		/** @param {unknown[]} values the exact observed arguments */
		log(...values) {
			events.push({ log: values.map(encode) });
		}
	};
	/** @type {Record<string, unknown>} */
	const context =
		config.goal === "module"
			? /** @type {Record<string, unknown>} */ (
					/** @type {unknown} */ (globalThis)
				)
			: {
					console: capture,
					/** @param {unknown[]} values the ordered effects */
					record: (...values) => events.push({ record: values.map(encode) }),
					unknown: 3,
					__nativeDataProbe: probe
				};
	if (config.goal === "module")
		Object.assign(globalThis, {
			console: capture,
			/** @param {unknown[]} values the ordered effects */
			record: (...values) => events.push({ record: values.map(encode) }),
			unknown: 3,
			__nativeDataProbe: probe
		});
	for (const name of config.destinations) {
		if (config.destinationMode === "rejected")
			Object.defineProperty(context, name, {
				value: "untouched",
				writable: false,
				configurable: true
			});
		else
			Object.defineProperty(context, name, {
				configurable: true,
				get() {
					return stored;
				},
				/** @param {unknown} value the assigned value */
				set(value) {
					assigned = true;
					const encoded = encode(value);
					const identity =
						value !== null && typeof value === "object"
							? identities.get(value)
							: undefined;
					if (firstIdentity === undefined) firstIdentity = identity;
					events.push({
						set: name,
						value: encoded,
						sameAsFirst: identity === firstIdentity
					});
					if (config.destinationMode === "throwing")
						throw new Error("owned array destination");
					stored = value;
				}
			});
	}
	if (config.replaceParseFloat) {
		/** @param {unknown} value the native input */
		context.parseFloat = (value) => {
			events.push({ parseFloat: encode(value) });
			return 123;
		};
	}
	try {
		if (config.goal === "module") {
			// .mjs alone can be loaded as CommonJS by Bun without ESM syntax.
			// The marker, strictness and unmapped-argument probes prove this goal.
			fs.writeFileSync(
				config.file,
				'globalThis.__nativeDataProbe.strict=(function(){return this})()===void 0;globalThis.__nativeDataProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;if(!globalThis.__nativeDataProbe.strict||!globalThis.__nativeDataProbe.arguments)throw "Not Module";\n' +
					code +
					"\nexport {};"
			);
			namespace = Object.keys(await import(pathToFileURL(config.file).href));
		} else
			new vm.Script(code, { filename: "owned-input.js" }).runInNewContext(
				context,
				{ timeout: 1000 }
			);
	} catch (caught) {
		const error =
			/** @type {{ constructor?: { name?: string }, name?: unknown, message?: unknown }} */ (
				caught
			);
		threw = {
			constructor: error && error.constructor && error.constructor.name,
			name: error && error.name,
			message: error && error.message
		};
	}
	/** @type {Record<string, unknown>} */
	const final = {};
	for (const name of config.destinations) final[name] = encode(context[name]);
	process.stdout.write(
		JSON.stringify({
			goal: config.goal,
			events,
			assigned,
			final,
			threw,
			namespace,
			probe
		}) + "\n"
	);
})().catch((error) => {
	process.stderr.write(String(error.stack || error) + "\n");
	process.exitCode = 1;
});
