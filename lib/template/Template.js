/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ConcatSource, PrefixSource } = require("webpack-sources");
const {
	WEBPACK_MODULE_TYPE_RUNTIME
} = require("../module/ModuleTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { toJsStringLiteral } = require("../util/identifier");

/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	OutputNormalizedWithDefaults as OutputOptions
 * } from "../config/defaults.js"
 */
/** @import Chunk, { ChunkFilenameTemplate } from "../graph/Chunk.js" */
/** @import ChunkGraph, { ModuleId } from "../graph/ChunkGraph.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import { AssetInfo, PathData, PathDataChunk } from "../Compilation.js" */
/** @import DependencyTemplates from "./DependencyTemplates.js" */
/** @import Module from "../module/Module.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import ModuleTemplate from "./ModuleTemplate.js" */
/** @import RuntimeModule from "../runtime/RuntimeModule.js" */
/** @import RuntimeTemplate from "./RuntimeTemplate.js" */
/**
 * @import {
 * 	ChunkRenderContext,
 * 	RenderContext
 * } from "../javascript/JavascriptModulesPlugin.js"
 */

const START_LOWERCASE_ALPHABET_CODE = "a".charCodeAt(0);
const START_UPPERCASE_ALPHABET_CODE = "A".charCodeAt(0);
const DELTA_A_TO_Z = "z".charCodeAt(0) - START_LOWERCASE_ALPHABET_CODE + 1;
const NUMBER_OF_IDENTIFIER_START_CHARS = DELTA_A_TO_Z * 2 + 2; // a-z A-Z _ $
const NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS =
	NUMBER_OF_IDENTIFIER_START_CHARS + 10; // a-z A-Z _ $ 0-9
const FUNCTION_CONTENT_REGEX = /^function\s?\(\)\s?\{\r?\n?|\r?\n?\}$/g;
// JSDoc type annotations exist only to type the runtime template; strip them so
// they are never emitted into the bundle. Whole-line blocks drop the line too.
const JSDOC_LINE_REGEX = /^[ \t]*\/\*\*(?:[^*]|\*(?!\/))*\*\/[ \t]*\r?\n/gm;
const JSDOC_INLINE_REGEX = /\/\*\*(?:[^*]|\*(?!\/))*\*\/[ \t]*/g;
const INDENT_MULTILINE_REGEX = /^\t/gm;
// Start of every non-blank line after the first. A lookahead keeps the next
// character out of the match, so the replacement neither captures nor re-emits it.
const LINE_START_REGEX = /\n(?=[^\n])/g;
const LINE_SEPARATOR_REGEX = /\r?\n/g;
const IDENTIFIER_NAME_REPLACE_REGEX = /^([^a-z$_])/i;
const IDENTIFIER_ALPHA_NUMERIC_NAME_REPLACE_REGEX = /[^a-z0-9$]+/gi;
// Runtime modules sit behind a `/******/ ` line prefix, which itself ends a
// block comment, so a line terminator has to go along with `*/`. The `@` of a
// `@@webpack` is split off, as the fill pass of ESM output would rewrite it.
const COMMENT_UNSAFE_REGEX = /\*\/|[\n\r\u2028\u2029]|@(?=@webpack)/g;
const LINE_COMMENT_UNSAFE_REGEX = /[\n\r\u2028\u2029]|@(?=@webpack)/g;
const PATH_NAME_NORMALIZE_REPLACE_REGEX = /[^a-zA-Z0-9_!§$()=\-^°]+/g;
const MATCH_PADDED_HYPHENS_REPLACE_REGEX = /^-|-$/g;

/**
 * Returns text that keeps a comment open in place of a sequence that ends it,
 * and keeps a reserved name of ESM output from being spelled in it.
 * @param {string} match a comment end, a line terminator or the `@` of a `@@webpack`
 * @returns {string} the replacement text
 */
const escapeCommentMatch = (match) => {
	switch (match) {
		case "*/":
			return "* /";
		case "@":
			return "@ ";
		case "\n":
			return "\\n";
		case "\r":
			return "\\r";
		case "\u2028":
			return "\\u2028";
		default:
			return "\\u2029";
	}
};

/**
 * Decimal digit count of a non-negative integer, without allocating a string.
 * @param {number} n non-negative integer
 * @returns {number} number of decimal digits
 */
const numberLength = (n) => {
	if (n < 10) return 1;
	if (n < 100) return 2;
	if (n < 1000) return 3;
	if (n < 10000) return 4;
	if (n < 100000) return 5;
	if (n < 1000000) return 6;
	if (n < 10000000) return 7;
	return String(n).length;
};

/**
 * Defines the render manifest options type used by this module.
 * @typedef {object} RenderManifestOptions
 * @property {Chunk} chunk the chunk used to render
 * @property {string} hash
 * @property {string} fullHash
 * @property {OutputOptions} outputOptions
 * @property {CodeGenerationResults} codeGenerationResults
 * @property {{ javascript: ModuleTemplate }} moduleTemplates
 * @property {DependencyTemplates} dependencyTemplates
 * @property {RuntimeTemplate} runtimeTemplate
 * @property {ModuleGraph} moduleGraph
 * @property {ChunkGraph} chunkGraph
 */

/** @typedef {RenderManifestEntryTemplated | RenderManifestEntryStatic} RenderManifestEntry */

/**
 * A render manifest entry named by a chunk's filename template, which may be a
 * function of the chunk's path data.
 * @typedef {object} RenderManifestEntryChunkTemplated
 * @property {() => Source} render
 * @property {ChunkFilenameTemplate} filenameTemplate
 * @property {PathDataChunk=} pathOptions
 * @property {AssetInfo=} info
 * @property {string} identifier
 * @property {string=} hash
 * @property {boolean=} auxiliary
 */

/**
 * A render manifest entry named by a filename template string, interpolated
 * with any path data, e.g. a module's.
 * @typedef {object} RenderManifestEntryStringTemplated
 * @property {() => Source} render
 * @property {string} filenameTemplate
 * @property {PathData=} pathOptions
 * @property {AssetInfo=} info
 * @property {string} identifier
 * @property {string=} hash
 * @property {boolean=} auxiliary
 */

/** @typedef {RenderManifestEntryChunkTemplated | RenderManifestEntryStringTemplated} RenderManifestEntryTemplated */

/**
 * Defines the render manifest entry static type used by this module.
 * @typedef {object} RenderManifestEntryStatic
 * @property {() => Source} render
 * @property {string} filename
 * @property {AssetInfo} info
 * @property {string} identifier
 * @property {string=} hash
 * @property {boolean=} auxiliary
 */

/**
 * Defines the module filter predicate type used by this module.
 * @typedef {(module: Module) => boolean} ModuleFilterPredicate
 */

/**
 * Represents the template runtime component.
 * @typedef {object} Stringable
 * @property {() => string} toString
 */

class Template {
	/**
	 * Gets function content.
	 * @param {Stringable} fn a runtime function (.runtime.js) "template"
	 * @returns {string} the updated and normalized function string
	 */
	static getFunctionContent(fn) {
		return fn
			.toString()
			.replace(JSDOC_LINE_REGEX, "")
			.replace(JSDOC_INLINE_REGEX, "")
			.replace(FUNCTION_CONTENT_REGEX, "")
			.replace(INDENT_MULTILINE_REGEX, "")
			.replace(LINE_SEPARATOR_REGEX, "\n");
	}

	/**
	 * Returns created identifier.
	 * @param {string} str the string converted to identifier
	 * @returns {string} created identifier
	 */
	static toIdentifier(str) {
		if (typeof str !== "string") return "";
		return str
			.replace(IDENTIFIER_NAME_REPLACE_REGEX, "_$1")
			.replace(IDENTIFIER_ALPHA_NUMERIC_NAME_REPLACE_REGEX, "_");
	}

	/**
	 * Returns a commented version of string.
	 * @param {string} str string to be converted to commented in bundle code
	 * @returns {string} returns a commented version of string
	 */
	static toComment(str) {
		if (!str) return "";
		return `/*! ${str.replace(COMMENT_UNSAFE_REGEX, escapeCommentMatch)} */`;
	}

	/**
	 * Returns a commented version of string.
	 * @param {string} str string to be converted to "normal comment"
	 * @returns {string} returns a commented version of string
	 */
	static toNormalComment(str) {
		if (!str) return "";
		return `/* ${str.replace(COMMENT_UNSAFE_REGEX, escapeCommentMatch)} */`;
	}

	/**
	 * Returns a `//` comment of the string that stays on one line.
	 * @param {string} str string to be converted to a line comment
	 * @returns {string} returns a line comment of string
	 */
	static toLineComment(str) {
		return `// ${str.replace(LINE_COMMENT_UNSAFE_REGEX, escapeCommentMatch)}`;
	}

	/**
	 * Returns normalized bundle-safe path.
	 * @param {string} str string path to be normalized
	 * @returns {string} normalized bundle-safe path
	 */
	static toPath(str) {
		if (typeof str !== "string") return "";
		return str
			.replace(PATH_NAME_NORMALIZE_REPLACE_REGEX, "-")
			.replace(MATCH_PADDED_HYPHENS_REPLACE_REGEX, "");
	}

	// map number to a single character a-z, A-Z or multiple characters if number is too big
	/**
	 * Number to identifier.
	 * @param {number} n number to convert to ident
	 * @returns {string} returns single character ident
	 */
	static numberToIdentifier(n) {
		if (n >= NUMBER_OF_IDENTIFIER_START_CHARS) {
			// use multiple letters
			return (
				Template.numberToIdentifier(n % NUMBER_OF_IDENTIFIER_START_CHARS) +
				Template.numberToIdentifierContinuation(
					Math.floor(n / NUMBER_OF_IDENTIFIER_START_CHARS)
				)
			);
		}

		// lower case
		if (n < DELTA_A_TO_Z) {
			return String.fromCharCode(START_LOWERCASE_ALPHABET_CODE + n);
		}
		n -= DELTA_A_TO_Z;

		// upper case
		if (n < DELTA_A_TO_Z) {
			return String.fromCharCode(START_UPPERCASE_ALPHABET_CODE + n);
		}

		if (n === DELTA_A_TO_Z) return "_";
		return "$";
	}

	/**
	 * Number to identifier continuation.
	 * @param {number} n number to convert to ident
	 * @returns {string} returns single character ident
	 */
	static numberToIdentifierContinuation(n) {
		if (n >= NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS) {
			// use multiple letters
			return (
				Template.numberToIdentifierContinuation(
					n % NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS
				) +
				Template.numberToIdentifierContinuation(
					Math.floor(n / NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS)
				)
			);
		}

		// lower case
		if (n < DELTA_A_TO_Z) {
			return String.fromCharCode(START_LOWERCASE_ALPHABET_CODE + n);
		}
		n -= DELTA_A_TO_Z;

		// upper case
		if (n < DELTA_A_TO_Z) {
			return String.fromCharCode(START_UPPERCASE_ALPHABET_CODE + n);
		}
		n -= DELTA_A_TO_Z;

		// numbers
		if (n < 10) {
			return `${n}`;
		}

		if (n === 10) return "_";
		return "$";
	}

	/**
	 * Returns converted identity.
	 * @param {string | string[]} s string to convert to identity
	 * @returns {string} converted identity
	 */
	static indent(s) {
		if (Array.isArray(s)) {
			return s.map(Template.indent).join("\n");
		}
		const str = s.trimEnd();
		if (!str) return "";
		const ind = str[0] === "\n" ? "" : "\t";
		return ind + str.replace(LINE_START_REGEX, "\n\t");
	}

	/**
	 * Returns new prefix string.
	 * @param {string | string[]} s string to create prefix for
	 * @param {string} prefix prefix to compose
	 * @returns {string} returns new prefix string
	 */
	static prefix(s, prefix) {
		const str = Template.asString(s).trim();
		if (!str) return "";
		const ind = str[0] === "\n" ? "" : prefix;
		// Keeps the capture group: `prefix` is caller-supplied and may itself hold
		// `$&`/`$1`, which expand differently against a zero-width lookahead.
		return ind + str.replace(/\n([^\n])/g, `\n${prefix}$1`);
	}

	/**
	 * Returns a single string from array.
	 * @param {string | string[]} str string or string collection
	 * @returns {string} returns a single string from array
	 */
	static asString(str) {
		if (Array.isArray(str)) {
			return str.join("\n");
		}
		return str;
	}

	/**
	 * Defines the with id type used by this module.
	 * @typedef {object} WithId
	 * @property {string | number} id
	 */

	/**
	 * Gets modules array bounds.
	 * @param {WithId[]} modules a collection of modules to get array bounds for
	 * @returns {[number, number] | false} returns the upper and lower array bounds
	 * or false if not every module has a number based id
	 */
	static getModulesArrayBounds(modules) {
		let maxId = -Infinity;
		let minId = Infinity;
		for (const module of modules) {
			const moduleId = module.id;
			if (typeof moduleId !== "number") return false;
			if (maxId < moduleId) maxId = moduleId;
			if (minId > moduleId) minId = moduleId;
		}
		if (minId < 16 + String(minId).length) {
			// add minId x ',' instead of 'Array(minId).concat(...)'
			minId = 0;
		}
		// start with -1 because the first module needs no comma
		let objectOverhead = -1;
		for (const module of modules) {
			// module id digits + colon + comma; ids are non-negative integers here
			// (non-number ids already returned false above), so count digits
			// arithmetically instead of allocating a string per module.
			const id = /** @type {number} */ (module.id);
			objectOverhead += numberLength(id) + 2;
		}
		// number of commas, or when starting non-zero the length of Array(minId).concat()
		const arrayOverhead =
			minId === 0 ? maxId : 16 + numberLength(minId) + maxId;
		return arrayOverhead < objectOverhead ? [minId, maxId] : false;
	}

	/**
	 * Renders chunk modules.
	 * @param {ChunkRenderContext} renderContext render context
	 * @param {Module[]} modules modules to render (should be ordered by identifier)
	 * @param {(module: Module, renderInArray?: boolean) => Source | null} renderModule function to render a module
	 * @param {string=} prefix applying prefix strings
	 * @returns {Source | null} rendered chunk modules in a Source object or null if no modules
	 */
	static renderChunkModules(renderContext, modules, renderModule, prefix = "") {
		const { chunkGraph } = renderContext;
		const source = new ConcatSource();
		if (modules.length === 0) {
			return null;
		}
		/** @type {{ id: ModuleId, module: Module }[]} */
		const modulesWithId = modules.map((m) => ({
			id: /** @type {ModuleId} */ (chunkGraph.getModuleId(m)),
			module: m
		}));
		const bounds = Template.getModulesArrayBounds(modulesWithId);
		const renderInObject = bounds === false;

		/** @type {{ id: ModuleId, source: Source | "false" }[]} */
		const allModules = modulesWithId.map(({ id, module }) => ({
			id,
			source: renderModule(module, renderInObject) || "false"
		}));

		if (bounds) {
			// Render a spare array
			const minId = bounds[0];
			const maxId = bounds[1];
			if (minId !== 0) {
				source.add(`Array(${minId}).concat(`);
			}
			source.add("[\n");
			/** @type {Map<ModuleId, { id: ModuleId, source: Source | "false" }>} */
			const modules = new Map();
			for (const module of allModules) {
				modules.set(module.id, module);
			}
			for (let idx = minId; idx <= maxId; idx++) {
				const module = modules.get(idx);
				if (idx !== minId) {
					source.add(",\n");
				}
				source.add(`/* ${idx} */`);
				if (module) {
					source.add("\n");
					source.add(module.source);
				}
			}
			source.add(`\n${prefix}]`);
			if (minId !== 0) {
				source.add(")");
			}
		} else {
			// Render an object
			source.add("{\n");
			for (let i = 0; i < allModules.length; i++) {
				const module = allModules[i];
				if (i !== 0) {
					source.add(",\n");
				}
				source.add(
					`\n/***/ ${toJsStringLiteral(module.id)}${
						renderContext.runtimeTemplate.supportsMethodShorthand() &&
						module.source !== "false"
							? ""
							: ":"
					}\n`
				);
				source.add(module.source);
			}
			source.add(`\n\n${prefix}}`);
		}
		return source;
	}

	/**
	 * Renders runtime modules.
	 * @param {RuntimeModule[]} runtimeModules array of runtime modules in order
	 * @param {RenderContext & { codeGenerationResults?: CodeGenerationResults }} renderContext render context
	 * @returns {Source} rendered runtime modules in a Source object
	 */
	static renderRuntimeModules(runtimeModules, renderContext) {
		const source = new ConcatSource();
		for (const module of runtimeModules) {
			const codeGenerationResults = renderContext.codeGenerationResults;
			/** @type {undefined | Source} */
			let runtimeSource;
			if (codeGenerationResults) {
				runtimeSource = codeGenerationResults.getSource(
					module,
					renderContext.chunk.runtime,
					WEBPACK_MODULE_TYPE_RUNTIME
				);
			} else {
				const codeGenResult = module.codeGeneration({
					chunkGraph: renderContext.chunkGraph,
					dependencyTemplates: renderContext.dependencyTemplates,
					moduleGraph: renderContext.moduleGraph,
					runtimeTemplate: renderContext.runtimeTemplate,
					runtime: renderContext.chunk.runtime,
					runtimes: [renderContext.chunk.runtime],
					codeGenerationResults
				});
				if (!codeGenResult) continue;
				runtimeSource = codeGenResult.sources.get("runtime");
			}
			if (runtimeSource) {
				source.add(`${Template.toNormalComment(module.identifier())}\n`);
				if (!module.shouldIsolate()) {
					source.add(runtimeSource);
					source.add("\n\n");
				} else if (renderContext.runtimeTemplate.supportsArrowFunction()) {
					source.add("(() => {\n");
					source.add(new PrefixSource("\t", runtimeSource));
					source.add("\n})();\n\n");
				} else {
					source.add("!function() {\n");
					source.add(new PrefixSource("\t", runtimeSource));
					source.add("\n}();\n\n");
				}
			}
		}
		return source;
	}

	/**
	 * Renders chunk runtime modules.
	 * @param {RuntimeModule[]} runtimeModules array of runtime modules in order
	 * @param {RenderContext} renderContext render context
	 * @returns {Source} rendered chunk runtime modules in a Source object
	 */
	static renderChunkRuntimeModules(runtimeModules, renderContext) {
		return new PrefixSource(
			"/******/ ",
			new ConcatSource(
				`function(${RuntimeGlobals.require}) { // webpackRuntimeModules\n`,
				this.renderRuntimeModules(runtimeModules, renderContext),
				"}\n"
			)
		);
	}
}

Template.NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS =
	NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS;
Template.NUMBER_OF_IDENTIFIER_START_CHARS = NUMBER_OF_IDENTIFIER_START_CHARS;

module.exports = Template;
