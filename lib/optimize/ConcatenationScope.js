/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	DEFAULT_EXPORT,
	NAMESPACE_OBJECT_EXPORT
} = require("../util/concatenate");

/** @import { Source } from "webpack-sources" */
/** @import Module from "../module/Module.js" */
/**
 * @import {
 * 	ConcatenatedModuleInfo,
 * 	ModuleInfo,
 * 	ExportName as Ids
 * } from "./ConcatenatedModule.js"
 */

/** @typedef {{ start: number, end: number, name: string, leaked: boolean }} ModuleReferenceMatch */

const MODULE_REFERENCE_TOKEN = "__WEBPACK_MODULE_REFERENCE__";

const MODULE_REFERENCE_REGEXP =
	/^__WEBPACK_MODULE_REFERENCE__(\d+)_([\da-f]+|ns)(_call)?(_directImport)?(_deferredImport)?(_mangleableNs)?(_moduleExportsAccess)?(_requireCall)?(?:_asiSafe(\d))?__$/;

// unanchored variant: findModuleReferences finds tokens textually
const MODULE_REFERENCE_SCAN_REGEXP = new RegExp(
	MODULE_REFERENCE_REGEXP.source.slice(1, -1),
	"g"
);

const IDENTIFIER_CHARACTER_REGEXP = /[\w$]/;

/** @type {WeakMap<Source, ModuleReferenceMatch[]>} */
const moduleReferencesCache = new WeakMap();

/**
 * Hex encodings of the export paths a concatenation references, keyed by the
 * module map every scope of that concatenation shares, so they die with it.
 * @type {WeakMap<Map<Module, ModuleInfo>, { single: Map<string, string>, multi: Map<string, string> }>}
 */
const exportDataCache = new WeakMap();

/**
 * Built module references, keyed by the scope's module map, then the module,
 * its export path's encoding and the reference's flags as a bit mask.
 * @type {WeakMap<Map<Module, ModuleInfo>, Map<Module, Map<string, Map<number, string>>>>}
 */
const moduleReferenceStrings = new WeakMap();

/**
 * Hex-encodes one export path. A path is named by many references over one
 * concatenation, so the encoding is cached rather than rebuilt per reference.
 * @param {Map<Module, ModuleInfo>} modulesMap the scope's module map
 * @param {string[]} ids the export path
 * @returns {string} the hex encoding of the path
 */
const encodeExportData = (modulesMap, ids) => {
	let caches = exportDataCache.get(modulesMap);
	if (caches === undefined) {
		/** @type {Map<string, string>} */
		const single = new Map();
		/** @type {Map<string, string>} */
		const multi = new Map();
		caches = { single, multi };
		exportDataCache.set(modulesMap, caches);
	}
	// a one-element path is keyed by the element itself, so the common case
	// costs no key building; anything longer is keyed by its JSON
	const single = ids.length === 1;
	const cache = single ? caches.single : caches.multi;
	const key = single ? ids[0] : JSON.stringify(ids);
	const cached = cache.get(key);
	if (cached !== undefined) return cached;
	const encoded = Buffer.from(
		single ? JSON.stringify(ids) : key,
		"utf8"
	).toString("hex");
	cache.set(key, encoded);
	return encoded;
};

/**
 * Encodes how a concatenated module reference should be interpreted when it is
 * later reconstructed from its placeholder identifier.
 * @typedef {object} ModuleReferenceOptions
 * @property {Ids} ids the properties or exports selected from the referenced module
 * @property {boolean} call true, when this referenced export is called
 * @property {boolean} directImport true, when this referenced export is directly imported (not via property access)
 * @property {boolean} deferredImport true, when this referenced export is deferred
 * @property {boolean} mangleableNamespace true, when a whole-namespace reference may use a decoupled namespace object that keeps the original export names
 * @property {boolean} moduleExportsAccess true, when the reference resolves to the module's own exports value with plain property access, skipping ESM interop (how `require()` and a wrapped module's side-effect init see it)
 * @property {boolean} requireCall true, when the reference is a `require()` call, which runs a module that deleted its cache entry again
 * @property {boolean | undefined} asiSafe if the position is ASI safe or unknown
 */

/**
 * Tracks the symbols and cross-module references needed while rendering a
 * concatenated module.
 */
class ConcatenationScope {
	/**
	 * Creates the mutable scope object used while rendering a concatenated
	 * module and its cross-module references.
	 * @param {ModuleInfo[] | Map<Module, ModuleInfo>} modulesMap all module info by module
	 * @param {ConcatenatedModuleInfo} currentModule the current module info
	 * @param {Set<string>} usedNames all used names
	 */
	constructor(modulesMap, currentModule, usedNames) {
		/** @type {ConcatenatedModuleInfo} */
		this._currentModule = currentModule;
		if (Array.isArray(modulesMap)) {
			/** @type {Map<Module, ConcatenatedModuleInfo>} */
			const map = new Map();
			for (const info of modulesMap) {
				map.set(info.module, /** @type {ConcatenatedModuleInfo} */ (info));
			}
			modulesMap = map;
		}
		/** @type {Set<string>} */
		this.usedNames = usedNames;
		/** @type {Map<Module, ModuleInfo>} */
		this._modulesMap = modulesMap;
	}

	/**
	 * Checks whether a module participates in the current concatenation scope.
	 * @param {Module} module the referenced module
	 * @returns {boolean} true, when it's in the scope
	 */
	isModuleInScope(module) {
		return this._modulesMap.has(module);
	}

	/**
	 * Whether an in-scope module's body renders inside the lazy wrapper.
	 * @param {Module} module the referenced module
	 * @returns {boolean} true, when it's wrapped
	 */
	isModuleWrapped(module) {
		const info = this._modulesMap.get(module);
		return info !== undefined && info.wrapped;
	}

	/**
	 * Marks a wrapped module as eagerly imported, so its accessor is called at its
	 * own slot in evaluation order instead of from inside the importing body.
	 * @param {Module} module the referenced module
	 */
	registerEagerModule(module) {
		const info = this._modulesMap.get(module);
		if (info !== undefined) info.eager = true;
	}

	/**
	 * Whether the current module runs inside the lazy wrapper. Exports then live
	 * on a real exports object, not hoisted bindings, so templates emit runtime
	 * code.
	 * @returns {boolean} true, when the current module is wrapped
	 */
	isWrapped() {
		return this._currentModule.wrapped;
	}

	/**
	 * Records the symbol that should be used when the current module exports a
	 * named binding.
	 * @param {string} exportName name of the export
	 * @param {string} symbol identifier of the export in source code
	 */
	registerExport(exportName, symbol) {
		if (!this._currentModule.exportMap) {
			this._currentModule.exportMap = new Map();
		}
		if (!this._currentModule.exportMap.has(exportName)) {
			this._currentModule.exportMap.set(exportName, symbol);
		}
	}

	/**
	 * Records a raw expression that can be used to reference an export without
	 * going through the normal symbol map.
	 * @param {string} exportName name of the export
	 * @param {string} expression expression to be used
	 */
	registerRawExport(exportName, expression) {
		if (!this._currentModule.rawExportMap) {
			this._currentModule.rawExportMap = new Map();
		}
		if (!this._currentModule.rawExportMap.has(exportName)) {
			this._currentModule.rawExportMap.set(exportName, expression);
		}
	}

	/**
	 * Returns the raw expression registered for an export, if one exists.
	 * @param {string} exportName name of the export
	 * @returns {string | undefined} the expression of the export
	 */
	getRawExport(exportName) {
		if (!this._currentModule.rawExportMap) {
			return undefined;
		}
		return this._currentModule.rawExportMap.get(exportName);
	}

	/**
	 * Replaces the raw expression for an export only when that export already
	 * has an entry in the raw export map.
	 * @param {string} exportName name of the export
	 * @param {string} expression expression to be used
	 */
	setRawExportMap(exportName, expression) {
		if (!this._currentModule.rawExportMap) {
			this._currentModule.rawExportMap = new Map();
		}
		if (this._currentModule.rawExportMap.has(exportName)) {
			this._currentModule.rawExportMap.set(exportName, expression);
		}
	}

	/**
	 * Records the symbol that should be used for the synthetic namespace export.
	 * @param {string} symbol identifier of the export in source code
	 */
	registerNamespaceExport(symbol) {
		this._currentModule.namespaceExportSymbol = symbol;
	}

	/**
	 * Encodes a reference to another concatenated module as a placeholder
	 * identifier that can be parsed later during code generation.
	 * @param {Module} module the referenced module
	 * @param {Partial<ModuleReferenceOptions>} options options
	 * @returns {string} the reference as identifier
	 */
	createModuleReference(
		module,
		{
			ids = undefined,
			call = false,
			directImport = false,
			deferredImport = false,
			mangleableNamespace = false,
			moduleExportsAccess = false,
			requireCall = false,
			asiSafe = false
		}
	) {
		const exportData = ids ? encodeExportData(this._modulesMap, ids) : "ns";
		const flags =
			(call ? 1 : 0) |
			(directImport ? 2 : 0) |
			(deferredImport ? 4 : 0) |
			(mangleableNamespace ? 8 : 0) |
			(moduleExportsAccess ? 16 : 0) |
			(requireCall ? 32 : 0) |
			(asiSafe ? 64 : 0);
		// each source replacement retains the string it receives, so one
		// reference is built once and shared
		let byModule = moduleReferenceStrings.get(this._modulesMap);
		if (byModule === undefined) {
			byModule = new Map();
			moduleReferenceStrings.set(this._modulesMap, byModule);
		}
		let byExportData = byModule.get(module);
		if (byExportData === undefined) {
			byExportData = new Map();
			byModule.set(module, byExportData);
		}
		let byFlags = byExportData.get(exportData);
		if (byFlags === undefined) {
			byFlags = new Map();
			byExportData.set(exportData, byFlags);
		} else {
			const cached = byFlags.get(flags);
			if (cached !== undefined) return cached;
		}
		const info = /** @type {ModuleInfo} */ (this._modulesMap.get(module));
		// a "._" is appended to allow "delete ...", which would cause a SyntaxError in strict mode
		const reference = `${MODULE_REFERENCE_TOKEN}${info.index}_${exportData}${
			call ? "_call" : ""
		}${directImport ? "_directImport" : ""}${
			deferredImport ? "_deferredImport" : ""
		}${mangleableNamespace ? "_mangleableNs" : ""}${
			moduleExportsAccess ? "_moduleExportsAccess" : ""
		}${requireCall ? "_requireCall" : ""}${asiSafe ? "_asiSafe1" : "_asiSafe0"}__._`;
		byFlags.set(flags, reference);
		return reference;
	}

	/**
	 * Checks whether an identifier is one of webpack's encoded concatenation
	 * module references.
	 * @param {string} name the identifier
	 * @returns {boolean} true, when it's an module reference
	 */
	static isModuleReference(name) {
		return MODULE_REFERENCE_REGEXP.test(name);
	}

	/**
	 * Checks whether an identifier buries a reference token without being one,
	 * which nothing can resolve: it would reach the output as an undeclared global.
	 * @param {string} name the identifier
	 * @returns {boolean} true, when a reference token is buried in the identifier
	 */
	static isLeakedModuleReference(name) {
		return (
			name.includes(MODULE_REFERENCE_TOKEN) &&
			!MODULE_REFERENCE_REGEXP.test(name)
		);
	}

	/**
	 * Finds all encoded module references in a generated source. A match that
	 * continues an identifier is reported as `leaked`: it is a token a wider
	 * replacement swallowed, so substituting it would rewrite the middle of a name.
	 * @param {Source} source generated source
	 * @returns {ModuleReferenceMatch[]} reference token positions (end is exclusive, excludes the appended "._")
	 */
	static findModuleReferences(source) {
		// TODO in the next major release: skip strings, template text, regexps and
		// comments, which hold data spelled like a token, as the link step does
		const cached = moduleReferencesCache.get(source);
		if (cached !== undefined) return cached;
		const code = source.source().toString();
		/** @type {ModuleReferenceMatch[]} */
		const result = [];
		MODULE_REFERENCE_SCAN_REGEXP.lastIndex = 0;
		let match = MODULE_REFERENCE_SCAN_REGEXP.exec(code);
		while (match !== null) {
			result.push({
				start: match.index,
				end: match.index + match[0].length,
				name: match[0],
				leaked:
					match.index > 0 &&
					IDENTIFIER_CHARACTER_REGEXP.test(code[match.index - 1])
			});
			match = MODULE_REFERENCE_SCAN_REGEXP.exec(code);
		}
		moduleReferencesCache.set(source, result);
		return result;
	}

	/**
	 * Parses an encoded module reference back into its module index and
	 * reference flags.
	 * @param {string} name the identifier
	 * @returns {ModuleReferenceOptions & { index: number } | null} parsed options and index
	 */
	static matchModuleReference(name) {
		const match = MODULE_REFERENCE_REGEXP.exec(name);
		if (!match) return null;
		const index = Number(match[1]);
		const asiSafe = match[9];
		return {
			index,
			ids:
				match[2] === "ns"
					? []
					: /** @type {Ids} */ (
							JSON.parse(Buffer.from(match[2], "hex").toString("utf8"))
						),
			call: Boolean(match[3]),
			directImport: Boolean(match[4]),
			deferredImport: Boolean(match[5]),
			mangleableNamespace: Boolean(match[6]),
			moduleExportsAccess: Boolean(match[7]),
			requireCall: Boolean(match[8]),
			asiSafe: asiSafe ? asiSafe === "1" : undefined
		};
	}
}

ConcatenationScope.DEFAULT_EXPORT = DEFAULT_EXPORT;
ConcatenationScope.NAMESPACE_OBJECT_EXPORT = NAMESPACE_OBJECT_EXPORT;

module.exports = ConcatenationScope;
