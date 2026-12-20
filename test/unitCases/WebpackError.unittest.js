"use strict";

const fs = require("fs");
const path = require("path");
const util = require("util");
const WebpackError = require("../../lib/errors/WebpackError");

describe("WebpackError", () => {
	class CustomError extends WebpackError {
		constructor() {
			super();

			this.name = "CustomError";
			this.message = "CustomMessage";
			this.details = "CustomDetails";

			Error.captureStackTrace(this, this.constructor);
		}
	}

	it("should provide inspect method for use by for util.inspect", () => {
		const error = new CustomError();
		expect(error.toString()).toContain("CustomError: CustomMessage");
		expect(error.stack).toContain(__filename);
		expect(util.inspect(error)).toBe(`${error.stack}\nCustomDetails`);
	});
});

describe("error codes", () => {
	const errorsDirectory = path.resolve(__dirname, "../../lib/errors");
	/** @type {[string, string | undefined][]} */
	const classes = [];
	for (const file of fs.readdirSync(errorsDirectory).sort()) {
		const source = fs.readFileSync(path.join(errorsDirectory, file), "utf8");
		const match = /^class (\w+(?:Error|Warning)) extends /m.exec(source);
		if (!match || match[1] === "WebpackError") continue;
		const count = (source.match(/this\.code = /g) || []).length;
		const code = /this\.code = "([^"]*)"/.exec(source);
		classes.push([match[1], count === 1 && code ? code[1] : undefined]);
	}

	it("should find the error classes", () => {
		expect(classes.length).toBeGreaterThan(90);
	});

	it.each(classes)("%s should set the code its name gives", (name, code) => {
		const kind = name.endsWith("Warning") ? "WARN" : "ERR";
		const words = name
			.replace(/(?:Error|Warning)$/, "")
			.replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2")
			.replace(/([a-z0-9])([A-Z])/g, "$1_$2")
			.toUpperCase();
		expect(code).toBe(`${kind}_WEBPACK_${words}`);
	});

	it("should give each class its own code", () => {
		const codes = classes.map(([, code]) => code);
		expect(new Set(codes).size).toBe(codes.length);
	});
});

describe("wrapped error codes", () => {
	const ModuleBuildError = require("../../lib/errors/ModuleBuildError");
	const ModuleWarning = require("../../lib/errors/ModuleWarning");
	const CssParseError = require("../../lib/errors/CssParseError");
	const CssParseWarning = require("../../lib/errors/CssParseWarning");

	/**
	 * @param {string | undefined} code the code to give the error
	 * @returns {Error & { code?: string }} an error with that code
	 */
	const errorWithCode = (code) =>
		Object.assign(new Error("inner"), code === undefined ? {} : { code });

	it.each([
		["a webpack error code", new CssParseError("x"), "ERR_WEBPACK_CSS_PARSE"],
		["a warning code", new CssParseWarning("x"), "ERR_WEBPACK_MODULE_BUILD"],
		[
			"a code from elsewhere",
			errorWithCode("ENOENT"),
			"ERR_WEBPACK_MODULE_BUILD"
		],
		["no code", errorWithCode(undefined), "ERR_WEBPACK_MODULE_BUILD"],
		["a message", "inner", "ERR_WEBPACK_MODULE_BUILD"]
	])("an error wrapping %s should report %s", (_, inner, code) => {
		expect(new ModuleBuildError(inner).code).toBe(code);
	});

	it("should keep a warning's code inside a warning only", () => {
		expect(new ModuleWarning(new CssParseWarning("x")).code).toBe(
			"WARN_WEBPACK_CSS_PARSE"
		);
		expect(new ModuleWarning(new CssParseError("x")).code).toBe(
			"WARN_WEBPACK_MODULE"
		);
	});
});

describe("missing referenced asset error", () => {
	const MissingReferencedAssetError = require("../../lib/errors/MissingReferencedAssetError");

	it("should keep its message and report its code", () => {
		const error = new MissingReferencedAssetError("a cached asset is gone");
		expect(error.message).toBe("a cached asset is gone");
		expect(error.code).toBe("ERR_WEBPACK_MISSING_REFERENCED_ASSET");
	});
});
