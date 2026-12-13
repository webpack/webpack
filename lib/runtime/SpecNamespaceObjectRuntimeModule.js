/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const Template = require("../template/Template");
const HelperRuntimeModule = require("./HelperRuntimeModule");
const RuntimeGlobals = require("./RuntimeGlobals");

/** @import { Attached } from "./RuntimeModule.js" */

class SpecNamespaceObjectRuntimeModule extends HelperRuntimeModule {
	constructor() {
		super("spec namespace object");
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<SpecNamespaceObjectRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const cst = runtimeTemplate.renderRuntimeDeclaration();
		const lt = runtimeTemplate.renderRuntimeDeclaration();
		const fn = RuntimeGlobals.specNamespaceObject;
		/**
		 * @param {string} prop trap name
		 * @param {string} args trap arguments
		 * @param {string | string[]} body trap body
		 * @returns {string} trap code
		 */
		const m = (prop, args, body) => runtimeTemplate.method(prop, args, body);
		return Template.asString([
			`${fn} = ${runtimeTemplate.basicFunction("exports, record, mode", [
				// One namespace per module: a module's own exports object identifies it,
				// while a synthesized one is fresh per site, so its record identifies it.
				`${cst} owner = record || exports;`,
				`${lt} slots = ${fn}.c.get(owner);`,
				`if (!slots) ${fn}.c.set(owner, (slots = { __proto__: null }));`,
				// A synthesized namespace carries different names per mode, so one
				// module can owe its importers more than one namespace.
				`${cst} cached = slots[mode];`,
				"if (cached) return cached;",
				// The exports object keeps the live bindings; the sealed target
				// carries only their names, so the traps stay invariant-safe.
				`${cst} names = Object.getOwnPropertyNames(exports).filter(${runtimeTemplate.returningFunction(
					"name !== '__esModule'",
					"name"
				)}).sort();`,
				`${cst} target = { __proto__: null };`,
				"for (var i = 0; i < names.length; i++) Object.defineProperty(target, names[i], { writable: true, enumerable: true });",
				"Object.defineProperty(target, Symbol.toStringTag, { value: 'Module' });",
				"Object.preventExtensions(target);",
				`${cst} own = ${runtimeTemplate.returningFunction(
					`typeof name === 'string' && ${runtimeTemplate.objectHasOwn("target", "name")}`,
					"name"
				)};`,
				`${cst} ns = new Proxy(target, {`,
				Template.indent([
					"__proto__: null,",
					`${m("getPrototypeOf", "", "return null;")},`,
					`${m("setPrototypeOf", "_, proto", "return proto === null;")},`,
					`${m("isExtensible", "", "return false;")},`,
					`${m("preventExtensions", "", "return true;")},`,
					`${m("get", "_, name, receiver", "return own(name) ? exports[name] : Reflect.get(target, name, receiver);")},`,
					`${m("has", "_, name", "return own(name) || Reflect.has(target, name);")},`,
					`${m("ownKeys", "", "return Reflect.ownKeys(target);")},`,
					// The trap result is completed with `configurable: false`.
					`${m("getOwnPropertyDescriptor", "_, name", "return own(name) ? { value: exports[name], writable: true, enumerable: true } : Reflect.getOwnPropertyDescriptor(target, name);")},`,
					`${m("set", "", "return false;")},`,
					// A namespace may only be redefined to the descriptor it
					// already reports, so anything else is rejected.
					`${m("defineProperty", "_, name, descriptor", [
						// Symbol keys are ordinary, so redefining Symbol.toStringTag
						// to the descriptor it already has must still succeed.
						"if (typeof name === 'symbol') return Reflect.defineProperty(target, name, descriptor);",
						"if (!own(name) || 'get' in descriptor || 'set' in descriptor) return false;",
						"if (descriptor.configurable === true || descriptor.enumerable === false || descriptor.writable === false) return false;",
						"return !('value' in descriptor) || Object.is(descriptor.value, exports[name]);"
					])},`,
					m(
						"deleteProperty",
						"_, name",
						"return !own(name) && !Reflect.has(target, name);"
					)
				]),
				"});",
				"slots[mode] = ns;",
				"return ns;"
			])};`,
			// The same owner must always yield the same namespace.
			`${fn}.c = new WeakMap();`
		]);
	}
}

module.exports = SpecNamespaceObjectRuntimeModule;
