"use strict";

const fs = require("fs");
const path = require("path");
const RequestShortener = require("../../lib/util/RequestShortener");
const ErrorHelpers = require("../../lib/errors/ErrorHelpers");
const ModuleBuildError = require("../../lib/errors/ModuleBuildError");
const ModuleError = require("../../lib/errors/ModuleError");
const ModuleWarning = require("../../lib/errors/ModuleWarning");
const NonErrorEmittedError = require("../../lib/errors/NonErrorEmittedError");

const { toError } = ErrorHelpers;
const REPOSITORY_ROOT = path.join(__dirname, "..", "..");
const LIB_ROOT = path.join(REPOSITORY_ROOT, "lib");

/**
 * @param {string} dir directory to walk
 * @param {string[]} found accumulator
 * @returns {string[]} every .js file under dir
 */
const walkJsFiles = (dir, found = []) => {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walkJsFiles(full, found);
		else if (entry.name.endsWith(".js")) found.push(full);
	}
	return found;
};

describe("ErrorHelpers.toError", () => {
	it("should return an error as it is", () => {
		const error = new Error("loader boom");

		expect(toError(error)).toBe(error);
	});

	it("should name the value something failed with instead", () => {
		const error = toError("the tap gave up");

		expect(error).toBeInstanceOf(NonErrorEmittedError);
		expect(error.message).toBe(
			"(Emitted value instead of an instance of Error) the tap gave up"
		);
	});

	it("should not start the stack at the wrapping", () => {
		// an engine that hands back no frames at all still must not name this one
		expect(toError("the tap gave up").stack || "").not.toContain(
			"ErrorHelpers.js"
		);
	});

	it("should safely wrap Symbol and null-prototype object values", () => {
		const symError = toError(Symbol("loader boom"));

		expect(symError).toBeInstanceOf(NonErrorEmittedError);
		expect(symError.message).toBe(
			"(Emitted value instead of an instance of Error) Symbol(loader boom)"
		);

		const nullProtoEmpty = toError(Object.create(null));

		expect(nullProtoEmpty).toBeInstanceOf(NonErrorEmittedError);
		expect(nullProtoEmpty.message).toBe(
			"(Emitted value instead of an instance of Error) [object Object]"
		);

		const nullProtoWithFields = Object.assign(Object.create(null), {
			message: "ignored non-Error message",
			stack: "ignored non-Error stack"
		});
		const wrappedNullProto = toError(nullProtoWithFields);

		expect(wrappedNullProto).toBeInstanceOf(NonErrorEmittedError);
		expect(wrappedNullProto.message).toBe(
			"(Emitted value instead of an instance of Error) [object Object]"
		);
	});
});

describe("ModuleBuildError, ModuleError and ModuleWarning", () => {
	it("should safely format Symbol and null-prototype objects", () => {
		expect(
			new ModuleBuildError(/** @type {any} */ (Symbol("build sym"))).message
		).toBe("Module build failed: Symbol(build sym)");
		expect(new ModuleBuildError(Object.create(null)).message).toBe(
			"Module build failed: [object Object]"
		);

		const hideStackNullProto = Object.assign(Object.create(null), {
			hideStack: true,
			stack: "Error: detail\n    at file.js:1:1"
		});
		expect(new ModuleBuildError(hideStackNullProto).message).toBe(
			"Module build failed: [object Object]"
		);

		const withFields = Object.assign(Object.create(null), {
			message: "null-proto message",
			stack: "Error: null-proto message\n    at file.js:1:1"
		});
		const withFieldsErr = new ModuleBuildError(withFields);
		expect(withFieldsErr.message).toContain("null-proto message");

		expect(
			new ModuleError(/** @type {any} */ (Symbol("mod sym"))).message
		).toBe("Module Error: Symbol(mod sym)");
		expect(new ModuleWarning(Object.create(null)).message).toBe(
			"Module Warning: [object Object]"
		);
	});
});

describe("ErrorHelpers.contextifyStackFrames", () => {
	const shortener = new RequestShortener(REPOSITORY_ROOT);

	/**
	 * @param {string} file file the frame names
	 * @returns {string} the frame as an engine writes it
	 */
	const frameNaming = (file) => `    at doThing (${file}:12:34)`;

	/**
	 * @param {string} file file the frame names
	 * @returns {boolean} whether the frame kept its line and column
	 */
	const keepsPosition = (file) =>
		/:\d+:\d+/.test(
			ErrorHelpers.contextifyStackFrames(frameNaming(file), shortener)
		);

	// A position in webpack's own source names a line the next release moves.
	// The prefix deciding that is derived from this file's own directory, so a
	// source file moving deeper is what silently narrows it.
	it("should drop the position of every frame naming a file under lib/", () => {
		const kept = walkJsFiles(LIB_ROOT)
			.filter(keepsPosition)
			.map((file) => path.relative(LIB_ROOT, file));

		expect(kept).toEqual([]);
	});

	it("should drop it whatever depth the file sits at", () => {
		expect(keepsPosition(path.join(LIB_ROOT, "NormalModule.js"))).toBe(false);
		expect(
			keepsPosition(path.join(LIB_ROOT, "errors", "ErrorHelpers.js"))
		).toBe(false);
	});

	it("should keep the position of a file the project owns", () => {
		expect(keepsPosition(path.join(REPOSITORY_ROOT, "src", "index.js"))).toBe(
			true
		);
	});
});
