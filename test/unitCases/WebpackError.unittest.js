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
