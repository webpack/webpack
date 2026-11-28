/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const NormalModule = require("../module/NormalModule");
const makeSerializable = require("../util/makeSerializable");

/** @import { CssData } from "../template/DependencyTemplate.js" */
/** @import Module, { BuildMeta, ModuleKinds } from "../module/Module.js" */
/**
 * @import {
 * 	NormalModuleBuildInfo,
 * 	NormalModuleCreateData
 * } from "../module/NormalModule.js"
 */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @typedef {GenericObjectDeserializerContext<[CssLayer, Supports, Media, Inheritance | undefined, InheritanceTargets | undefined, CssParserExportType | undefined]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[CssLayer, Supports, Media, Inheritance | undefined, InheritanceTargets | undefined, CssParserExportType | undefined]>} ObjectSerializerContext */
/** @import { CssParserExportType } from "../../declarations/WebpackOptions.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */

/** @typedef {string | undefined} CssLayer */
/** @typedef {string | undefined} Supports */
/** @typedef {string | undefined} Media */
/** @typedef {[CssLayer, Supports, Media]} InheritanceItem */
/** @typedef {InheritanceItem[]} Inheritance */
/** @typedef {string[]} InheritanceTargets */

/** @typedef {NormalModuleCreateData & { cssLayer: CssLayer, supports: Supports, media: Media, inheritance?: Inheritance, inheritanceTargets?: InheritanceTargets, exportType?: CssParserExportType }} CssModuleCreateData */

/**
 * Defines the build info properties specific to css modules.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownCssModuleBuildInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownCssModuleBuildInfo
 * @property {CssData=} cssData
 * @property {string=} charset charset at-rule
 * @property {true=} openAtEnd the source ends inside a comment, string or block
 */

/** @typedef {NormalModuleBuildInfo & KnownCssModuleBuildInfo} CssModuleBuildInfo */

/**
 * Defines the build meta properties specific to css modules.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownCssModuleBuildMeta { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownCssModuleBuildMeta
 * @property {boolean=} isCssModule
 */

/** @typedef {BuildMeta & KnownCssModuleBuildMeta} CssModuleBuildMeta */

/**
 * A css module before or after its build, typed with its build info and build meta.
 * @typedef {NormalModule & { buildInfo?: CssModuleBuildInfo, buildMeta?: CssModuleBuildMeta }} CssNormalModule
 */

/**
 * A built css module, typed with its build info and build meta.
 * @typedef {NormalModule & { buildInfo: CssModuleBuildInfo, buildMeta: CssModuleBuildMeta }} BuiltCssModule
 */

class CssModule extends NormalModule {
	/**
	 * Creates an instance of CssModule.
	 * @param {CssModuleCreateData} options options object
	 */
	constructor(options) {
		super(options);

		// Redeclared with the css specific shape
		/** @type {CssModuleBuildInfo | undefined} */
		this.buildInfo = undefined;
		/** @type {CssModuleBuildMeta | undefined} */
		this.buildMeta = undefined;

		// Avoid override `layer` for `Module` class, because it is a feature to run module in specific layer
		/** @type {CssModuleCreateData['cssLayer']} */
		this.cssLayer = options.cssLayer;
		/** @type {CssModuleCreateData['supports']} */
		this.supports = options.supports;
		/** @type {CssModuleCreateData['media']} */
		this.media = options.media;
		/** @type {CssModuleCreateData['inheritance']} */
		this.inheritance = options.inheritance;
		// The stylesheet each entry of `inheritance` was imported as, so a copy
		// names the files on every path to it
		/** @type {CssModuleCreateData['inheritanceTargets']} */
		this.inheritanceTargets = options.inheritanceTargets;
		/** @type {CssModuleCreateData['exportType']} */
		this.exportType = options.exportType;
	}

	/**
	 * Returns the unique identifier used to reference this module.
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		let identifier = super.identifier();

		// Labelled, so `layer(print)` and `print` media differ, and the anonymous
		// layer (`""`) differs from none
		if (this.cssLayer !== undefined) {
			identifier += `|layer=${this.cssLayer}`;
		}

		if (this.supports) {
			identifier += `|supports=${this.supports}`;
		}

		if (this.media) {
			identifier += `|media=${this.media}`;
		}

		if (this.inheritance) {
			// Append directly, without an intermediate array (`identifier()` is
			// uncached and called repeatedly per module).
			for (let i = 0; i < this.inheritance.length; i++) {
				const item = this.inheritance[i];
				identifier += `|inheritance_${i}|${
					item[0] === undefined ? "" : `layer=${item[0]}`
				}|${item[1] ? `supports=${item[1]}` : ""}|${
					item[2] ? `media=${item[2]}` : ""
				}`;
				if (this.inheritanceTargets) {
					identifier += `|target=${this.inheritanceTargets[i]}`;
				}
			}
		}

		if (this.exportType) {
			identifier += `|${this.exportType}`;
		}

		// We generate extra code for HMR, so we need to invalidate the module
		if (this.hot) {
			identifier += `|${this.hot}`;
		}

		return identifier;
	}

	/**
	 * Returns a human-readable identifier for this module.
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		const readableIdentifier = super.readableIdentifier(requestShortener);

		let identifier = `css ${readableIdentifier}`;

		if (this.cssLayer !== undefined) {
			identifier += this.cssLayer ? ` (layer: ${this.cssLayer})` : " (layer)";
		}

		if (this.supports) {
			identifier += ` (supports: ${this.supports})`;
		}

		if (this.media) {
			identifier += ` (media: ${this.media})`;
		}

		if (this.exportType) {
			identifier += ` (exportType: ${this.exportType})`;
		}

		return identifier;
	}

	/**
	 * Whether a concatenation may defer this module behind its lazy CommonJS
	 * accessor. A generator ignoring `ConcatenationScope#isWrapped` answers false.
	 * @returns {boolean} true, when it may be wrapped
	 */
	canBeWrappedInConcatenation() {
		// CssGenerator puts each export in the shared scope as a const and never
		// writes `module.exports`, so a wrapper would hand out an empty object
		return false;
	}

	/**
	 * Assuming this module is in the cache. Update the (cached) module with
	 * the fresh module from the factory. Usually updates internal references
	 * and properties.
	 * @param {Module} module fresh module
	 * @returns {void}
	 */
	updateCacheModule(module) {
		super.updateCacheModule(module);
		const m = /** @type {CssModule} */ (module);
		this.cssLayer = m.cssLayer;
		this.supports = m.supports;
		this.media = m.media;
		this.inheritance = m.inheritance;
		this.inheritanceTargets = m.inheritanceTargets;
		this.exportType = m.exportType;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.cssLayer)
			.write(this.supports)
			.write(this.media)
			.write(this.inheritance)
			.write(this.inheritanceTargets)
			.write(this.exportType);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 * @returns {CssModule} the deserialized object
	 */
	static deserialize(context) {
		const obj = new CssModule(
			// the rest is restored by `deserialize` and `updateCacheModule`
			/** @type {CssModuleCreateData} */ ({
				type: "",
				resource: "",
				context: ""
			})
		);
		obj.deserialize(context);
		return obj;
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.cssLayer = context.read();
		const c1 = context.rest;
		this.supports = c1.read();
		const c2 = c1.rest;
		this.media = c2.read();
		const c3 = c2.rest;
		this.inheritance = c3.read();
		const c4 = c3.rest;
		this.inheritanceTargets = c4.read();
		const c5 = c4.rest;
		this.exportType = c5.read();
		super.deserialize(c5.rest);
	}
}

makeSerializable(CssModule, "webpack/lib/CssModule");

/** @type {Set<keyof ModuleKinds>} */
CssModule.KINDS = new Set([...NormalModule.KINDS, "css"]);

module.exports = CssModule;
