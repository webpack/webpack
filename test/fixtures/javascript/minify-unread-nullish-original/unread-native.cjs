"use strict";
const fs = require("fs");
const { createHash } = require("crypto");
const { pathToFileURL } = require("url");

/** @returns {Promise<void>} the exact actual-Module observation */
async function main() {
	const [, , file, goal, scenario] = process.argv;
	if (goal !== "module")
		throw new Error("Expected an actual Module observation");
	const source = fs.readFileSync(file, "utf8");
	/** @type {string[][]} */
	const timeline = [];
	/** @type {string[][]} */
	const calls = [];
	/** @type {string[]} */
	const lines = [];
	const probe = { strict: false, arguments: false };
	const IntrinsicError = Error,
		typeError = TypeError,
		referenceError = ReferenceError;
	/** @param {string} where the authored error's getter @returns {Error} its exact error */
	const custom = (where) => {
		const error = new IntrinsicError("authored " + where);
		Object.defineProperty(error, "message", {
			get() {
				timeline.push(["message", where]);
				return "authored " + where;
			}
		});
		return error;
	};
	const object = {
		/** @param {string} hint the actual conversion hint @returns {string} its result */
		[Symbol.toPrimitive](hint) {
			timeline.push(["coerce", hint]);
			return "object";
		}
	};
	/** @type {null | undefined | number | bigint | symbol | typeof object} */
	let supplied;
	switch (scenario) {
		case "null":
		case "other-throw":
			supplied = null;
			break;
		case "zero":
		case "rhs-throw":
			supplied = 0;
			break;
		case "undefined":
			supplied = undefined;
			break;
		case "bigint":
			supplied = BigInt(1);
			break;
		case "symbol":
			supplied = Symbol("supplied");
			break;
		case "object":
			supplied = object;
			break;
		default:
			throw new Error("Unknown owned native scenario");
	}
	const capture = {
		/** @template T @param {T[]} values the actual values logged */
		log(...values) {
			/** @type {string[]} */
			const rendered = values.map(String);
			calls.push(rendered);
			lines.push(rendered.join(" "));
			timeline.push(["log", ...rendered]);
		}
	};
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {{ constructor: string, name: string, message: string, intrinsicTypeError: boolean, intrinsicReferenceError: boolean, customError: boolean } | null} */
	let threw = null;
	try {
		if (typeof global.globalThis === "undefined") global.globalThis = global;
		Object.assign(globalThis, { console: capture, __unreadGoalProbe: probe });
		Object.defineProperty(globalThis, "_a", {
			configurable: true,
			get() {
				timeline.push(["get", "_a"]);
				if (scenario === "rhs-throw") throw custom("rhs");
				return supplied;
			}
		});
		Object.defineProperty(globalThis, "b", {
			configurable: true,
			get() {
				timeline.push(["get", "b"]);
				if (scenario === "other-throw") throw custom("other");
				return "other";
			}
		});
		const executed =
			'globalThis.__unreadGoalProbe.strict=(function(){return this})()===void 0;globalThis.__unreadGoalProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;if(!globalThis.__unreadGoalProbe.strict||!globalThis.__unreadGoalProbe.arguments)throw Error("Not true Module");\n' +
			source +
			"\nexport {};\n";
		fs.writeFileSync(file, executed);
		namespace = Object.keys(await import(pathToFileURL(file).href));
	} catch (error) {
		const caught = /** @type {Error} */ (error);
		threw = {
			constructor: caught.constructor.name,
			name: caught.name,
			message: caught.message,
			intrinsicTypeError: caught.constructor === typeError,
			intrinsicReferenceError: caught.constructor === referenceError,
			customError: caught.constructor === IntrinsicError
		};
	} finally {
		fs.writeFileSync(file, source);
	}
	process.stdout.write(
		JSON.stringify({
			inputHash: createHash("sha256").update(source).digest("hex"),
			observation: {
				timeline,
				lines,
				calls,
				threw,
				goal,
				namespace,
				probe,
				scriptA: null
			}
		}) + "\n"
	);
}
main().catch((error) => {
	process.stderr.write(/** @type {Error} */ (error).stack + "\n");
	process.exitCode = 1;
});
