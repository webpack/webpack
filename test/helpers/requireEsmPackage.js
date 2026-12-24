"use strict";

const Module = require("module");

/** @typedef {{ entities: typeof import("entities"), "fast-check": typeof import("fast-check"), parse5: typeof import("parse5") }} EsmPackages */

// Jest's own `require` loads an ES module on Node.js 24.9 and up alone, not on
// 22 or Deno. Its `module` extends the runtime's, whose `createRequire` does.
/** @type {typeof Module} */
const parent = Object.getPrototypeOf(Module);
const nativeRequire = (
	typeof parent.createRequire === "function" ? parent : Module
).createRequire(__filename);

/**
 * Loads a package published as an ES module alone, outside Jest's registry.
 * @template {keyof EsmPackages} K
 * @param {K} name the package
 * @returns {EsmPackages[K]} its exports
 */
const requireEsmPackage = (name) => nativeRequire(name);

module.exports = { requireEsmPackage };
