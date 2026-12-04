"use strict";

// `depd` reads V8 structured stack traces to locate deprecation call sites, but
// Bun does not provide them under jest (`prepareStackTrace` yields a string), so
// loading express/serve-index throws there. It only emits deprecation warnings, so
// a no-op keeps the dev server working uniformly on Node, Bun and Deno.
/**
 * The no-op stub of what `depd` hands out: a deprecation function with helpers.
 * @typedef {{ (): void, function: <T>(fn: T) => T, property: () => void }} Deprecate
 */

jest.mock("depd", () => () => {
	const deprecate = /** @type {Deprecate} */ (() => {});
	deprecate.function = (fn) => fn;
	deprecate.property = () => {};
	return deprecate;
});

const { describeCases } = require("./templates/DevServerTestCases");

describeCases();
