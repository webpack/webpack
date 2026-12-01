"use strict";

const path = require("path");
const RequestShortener = require("../../lib/util/RequestShortener");
const RuntimeTemplate = require("../../lib/template/RuntimeTemplate");
const testDirectory = path.resolve(__dirname, "..");

/**
 * @import {
 * 	OutputNormalizedWithDefaults as OutputOptions
 * } from "../../lib/config/defaults"
 */

describe("RuntimeTemplate.concatenation", () => {
	it("no args", () => {
		const runtimeTemplate = new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ environment: { templateLiteral: false } })
			),
			new RequestShortener(testDirectory)
		);
		expect(runtimeTemplate.concatenation()).toBe('""');
	});

	it("1 arg", () => {
		const runtimeTemplate = new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ environment: { templateLiteral: false } })
			),
			new RequestShortener(testDirectory)
		);
		expect(
			runtimeTemplate.concatenation({
				expr: /** @type {string} */ (/** @type {unknown} */ (1))
			})
		).toBe('"" + 1');
		expect(runtimeTemplate.concatenation("str")).toBe('"str"');
	});

	it("es5", () => {
		const runtimeTemplate = new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ environment: { templateLiteral: false } })
			),
			new RequestShortener(testDirectory)
		);

		expect(
			runtimeTemplate.concatenation({ expr: "__webpack__.p" }, "str/a")
		).toBe('__webpack__.p + "str/a"');
		expect(
			runtimeTemplate.concatenation(
				{ expr: "__webpack__.p" },
				{ expr: "str.a" },
				"str"
			)
		).toBe('"" + __webpack__.p + str.a + "str"');
		expect(
			runtimeTemplate.concatenation("a", "b", {
				expr: /** @type {string} */ (/** @type {unknown} */ (1))
			})
		).toBe('"a" + "b" + 1');
		expect(
			runtimeTemplate.concatenation(
				"a",
				{ expr: /** @type {string} */ (/** @type {unknown} */ (1)) },
				"b"
			)
		).toBe('"a" + 1 + "b"');
	});

	describe("es6", () => {
		const runtimeTemplate = new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ environment: { templateLiteral: true } })
			),
			new RequestShortener(testDirectory)
		);

		it("should prefer shorten variant #1", () => {
			expect(
				runtimeTemplate.concatenation(
					{ expr: /** @type {string} */ (/** @type {unknown} */ (1)) },
					"a",
					{ expr: /** @type {string} */ (/** @type {unknown} */ (2)) }
				)
			).toBe('1 + "a" + 2');
		});

		it("should prefer shorten variant #2", () => {
			expect(
				runtimeTemplate.concatenation(
					{ expr: /** @type {string} */ (/** @type {unknown} */ (1)) },
					"a",
					{ expr: /** @type {string} */ (/** @type {unknown} */ (2)) },
					"b"
				)
			).toBe('1 + "a" + 2 + "b"');
		});

		it("should prefer shorten variant #3", () => {
			/* eslint-disable no-template-curly-in-string */
			expect(
				runtimeTemplate.concatenation(
					"a",
					{ expr: /** @type {string} */ (/** @type {unknown} */ (1)) },
					"b"
				)
			).toBe("`a${1}b`");
			/* eslint-enable */
		});

		it("should escape what ends or interpolates a template literal", () => {
			/* eslint-disable no-template-curly-in-string */
			const code = runtimeTemplate.concatenation(
				"a`\\${x}",
				{ expr: "1" },
				"b"
			);
			expect(code).toBe("`a\\`\\\\\\${x}${1}b`");
			expect(eval(code)).toBe("a`\\${x}1b");
			/* eslint-enable */
		});

		it("should not open a substitution across adjacent strings", () => {
			/* eslint-disable no-template-curly-in-string */
			const code = runtimeTemplate.concatenation(
				"a",
				{ expr: "1" },
				"$",
				"{x}",
				{ expr: "2" },
				"b"
			);
			expect(eval(code)).toBe("a1${x}2b");
			/* eslint-enable */
		});
	});

	it("should escape U+2028 and U+2029 in string literals", () => {
		const runtimeTemplate = new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ environment: { templateLiteral: false } })
			),
			new RequestShortener(testDirectory)
		);
		expect(runtimeTemplate.concatenation("a\u2028")).toBe('"a\\u2028"');
		expect(runtimeTemplate.concatenation({ expr: "p" }, "b\u2029")).toBe(
			'p + "b\\u2029"'
		);
	});
});

describe("RuntimeTemplate.optionalChaining", () => {
	/**
	 * @param {boolean} optionalChaining whether the environment supports optional chaining
	 * @returns {RuntimeTemplate} runtime template
	 */
	const create = (optionalChaining) =>
		new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ environment: { optionalChaining } })
			),
			new RequestShortener(testDirectory)
		);

	it("uses optional chaining when supported", () => {
		const runtimeTemplate = create(true);
		expect(runtimeTemplate.optionalChaining("obj", "prop")).toBe("obj?.prop");
		expect(runtimeTemplate.optionalChaining("fn", "()")).toBe("fn?.()");
		expect(runtimeTemplate.optionalChaining("obj", "method(arg)")).toBe(
			"obj?.method(arg)"
		);
		expect(runtimeTemplate.optionalChaining("obj", "[key]")).toBe("obj?.[key]");
	});

	it("falls back to && when not supported", () => {
		const runtimeTemplate = create(false);
		expect(runtimeTemplate.optionalChaining("obj", "prop")).toBe(
			"obj && obj.prop"
		);
		expect(runtimeTemplate.optionalChaining("fn", "()")).toBe("fn && fn()");
		expect(runtimeTemplate.optionalChaining("obj", "method(arg)")).toBe(
			"obj && obj.method(arg)"
		);
		expect(runtimeTemplate.optionalChaining("obj", "[key]")).toBe(
			"obj && obj[key]"
		);
	});
});

describe("RuntimeTemplate.method", () => {
	/**
	 * @param {boolean} methodShorthand whether the environment supports method shorthand
	 * @param {boolean} arrowFunction whether the environment supports arrow functions
	 * @returns {RuntimeTemplate} runtime template
	 */
	const create = (methodShorthand, arrowFunction) =>
		new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({
					environment: { methodShorthand, arrowFunction }
				})
			),
			new RequestShortener(testDirectory)
		);

	it("uses method shorthand when supported", () => {
		const runtimeTemplate = create(true, true);
		expect(runtimeTemplate.method("get", "name", "return name;")).toBe(
			"get(name) {\n\treturn name;\n}"
		);
	});

	it("falls back to an arrow property when shorthand is unsupported", () => {
		const runtimeTemplate = create(false, true);
		expect(runtimeTemplate.method("get", "name", "return name;")).toBe(
			"get: (name) => {\n\treturn name;\n}"
		);
	});

	it("falls back to a function property without arrow support", () => {
		const runtimeTemplate = create(false, false);
		expect(runtimeTemplate.method("get", "name", "return name;")).toBe(
			"get: function(name) {\n\treturn name;\n}"
		);
	});
});

describe("RuntimeTemplate.objectHasOwn", () => {
	/**
	 * @param {boolean} hasOwn whether the environment supports `Object.hasOwn`
	 * @returns {RuntimeTemplate} runtime template
	 */
	const create = (hasOwn) =>
		new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ environment: { hasOwn } })
			),
			new RequestShortener(testDirectory)
		);

	it("uses Object.hasOwn when supported", () => {
		expect(create(true).objectHasOwn("obj", "prop")).toBe(
			"Object.hasOwn(obj, prop)"
		);
	});

	it("falls back to hasOwnProperty.call when not supported", () => {
		expect(create(false).objectHasOwn("obj", "prop")).toBe(
			"Object.prototype.hasOwnProperty.call(obj, prop)"
		);
	});
});

describe("RuntimeTemplate.assignOr", () => {
	/**
	 * @param {boolean} logicalAssignment whether the environment supports logical assignment
	 * @returns {RuntimeTemplate} runtime template
	 */
	const create = (logicalAssignment) =>
		new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ environment: { logicalAssignment } })
			),
			new RequestShortener(testDirectory)
		);

	it("uses ||= when supported", () => {
		expect(create(true).assignOr("scope[name]", "{}")).toBe(
			"scope[name] ||= {}"
		);
	});

	it("falls back to self-assignment when not supported", () => {
		expect(create(false).assignOr("scope[name]", "{}")).toBe(
			"scope[name] = scope[name] || {}"
		);
	});
});

describe("RuntimeTemplate.globalObject", () => {
	/**
	 * @param {string} globalObject the `output.globalObject` option
	 * @returns {string} what the runtime reads the global object as
	 */
	const globalObjectOf = (globalObject) =>
		new RuntimeTemplate(
			/** @type {import("../../lib/Compilation")} */ (
				/** @type {unknown} */ (undefined)
			),
			/** @type {OutputOptions} */ (
				/** @type {unknown} */ ({ globalObject, environment: {} })
			),
			new RequestShortener(testDirectory)
		).globalObject;

	it("keeps an identifier or a call in any letter case", () => {
		expect(globalObjectOf("Self")).toBe("Self");
		expect(globalObjectOf("WINDOW")).toBe("WINDOW");
		expect(globalObjectOf("Ω")).toBe("Ω");
		expect(globalObjectOf("GetGlobal()")).toBe("GetGlobal()");
	});

	it("wraps anything else in Object()", () => {
		expect(globalObjectOf("a.b")).toBe("Object(a.b)");
		expect(globalObjectOf("1x")).toBe("Object(1x)");
	});
});
