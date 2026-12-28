"use strict";
const fs = require("fs"),
	vm = require("vm"),
	crypto = require("crypto"),
	{ pathToFileURL } = require("url");
const primordialMap = Array.prototype.map,
	primordialJoin = Array.prototype.join,
	primordialApply = Reflect.apply;
const sha = (/** @type {string} */ value) =>
	crypto.createHash("sha256").update(value).digest("hex");
(async () => {
	const [, , file, goal] = process.argv;
	const source = fs.readFileSync(file, "utf8"),
		lines = /** @type {string[]} */ ([]),
		calls = /** @type {string[][]} */ ([]),
		arrays = /** @type {object[]} */ ([]),
		seen = new WeakSet();
	const probe = { strict: false, arguments: false };
	let arrayPrototype = Array.prototype,
		typeError = TypeError,
		namespace = /** @type {string[] | null} */ (null),
		threw =
			/** @type {{constructor: string, name: string, message: string, intrinsicTypeError: boolean} | null} */ (
				null
			);
	const capture = {
		/** @param {unknown[]} values the actual program values */
		log(...values) {
			for (const value of values)
				if (Array.isArray(value)) {
					const descriptor = Object.getOwnPropertyDescriptor(value, "0");
					const first =
						descriptor && Object.hasOwn(descriptor, "value")
							? descriptor.value
							: undefined;
					arrays.push({
						reused: seen.has(value),
						intrinsicPrototype: Object.getPrototypeOf(value) === arrayPrototype,
						length: value.length,
						ownFirst: Boolean(descriptor),
						firstType: typeof first,
						firstPrimitive:
							first === null ||
							["string", "number", "boolean", "bigint", "undefined"].includes(
								typeof first
							)
								? String(first)
								: "NONPRIMITIVE",
						negativeZero: Object.is(first, -0)
					});
					seen.add(value);
				}
			const rendered = primordialApply(primordialMap, values, [String]);
			calls.push(rendered);
			lines.push(primordialApply(primordialJoin, rendered, [" "]));
		}
	};
	const record = (/** @type {unknown[]} */ ...values) =>
		capture.log("effect", ...values);
	let executed = source;
	try {
		if (goal === "module") {
			Object.assign(globalThis, {
				console: capture,
				record,
				unknown: 3,
				__singletonGoalProbe: probe
			});
			executed =
				'globalThis.__singletonGoalProbe.strict=(function(){return this})()===void 0;globalThis.__singletonGoalProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;if(!globalThis.__singletonGoalProbe.strict||!globalThis.__singletonGoalProbe.arguments)throw Error("Not true Module");\n' +
				source +
				"\nexport {};";
			fs.writeFileSync(file, executed);
			const imported = await import(pathToFileURL(file).href);
			namespace = Object.keys(imported);
			if (typeof imported.probe === "function") imported.probe(null);
		} else {
			const context = vm.createContext({
				console: capture,
				record,
				unknown: 3
			});
			arrayPrototype = new vm.Script("Array.prototype").runInContext(context);
			typeError = new vm.Script("TypeError").runInContext(context);
			new vm.Script(source).runInContext(context, { timeout: 1000 });
		}
	} catch (error) {
		threw = {
			constructor: /** @type {Error} */ (error).constructor.name,
			name: /** @type {Error} */ (error).name,
			message: /** @type {Error} */ (error).message,
			intrinsicTypeError: /** @type {Error} */ (error).constructor === typeError
		};
	} finally {
		fs.writeFileSync(file, source);
	}
	await Promise.resolve();
	process.stdout.write(
		JSON.stringify({
			observation: { lines, calls, arrays, threw, goal, namespace, probe },
			execution: {
				file,
				inputHash: sha(source),
				executedHash: sha(executed),
				node: process.version,
				bun: process.versions.bun || null
			}
		}) + "\n"
	);
})().catch((error) => {
	process.stderr.write(/** @type {Error} */ (error).stack + "\n");
	process.exitCode = 1;
});
