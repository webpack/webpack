"use strict";

// `depd` reads V8 structured stack traces to locate deprecation call sites, but
// Bun does not provide them under jest (`prepareStackTrace` yields a string), so
// loading express/serve-index throws there. It only emits deprecation warnings, so
// a no-op keeps the dev server working uniformly on Node, Bun and Deno.
jest.mock("depd", () => () => {
	const deprecate = /** @type {EXPECTED_ANY} */ (() => {});
	deprecate.function = (/** @type {EXPECTED_ANY} */ fn) => fn;
	deprecate.property = () => {};
	return deprecate;
});

const { describeCases } = require("./templates/DevServerTestCases");

describeCases();
