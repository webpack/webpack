/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { AsyncSeriesHook, AsyncSeriesWaterfallHook } = require("tapable");
const { ConcatSource, RawSource } = require("webpack-sources");
const Compilation = require("../Compilation");
const ConstDependency = require("../dependencies/core/ConstDependency");
const StaticExportsDependency = require("../dependencies/core/StaticExportsDependency");
const EntryOptionPlugin = require("../entry/EntryOptionPlugin");
const EntryPlugin = require("../entry/EntryPlugin");
const RuntimeEntryPlugin = require("../entry/RuntimeEntryPlugin");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const {
	HTML_TYPE,
	HTML_TYPES,
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES
} = require("../module/ModuleSourceTypeConstants");
const { HTML_MODULE_TYPE } = require("../module/ModuleTypeConstants");
const NormalModule = require("../module/NormalModule");
const { toTemplateSourceFileName } = require("../template/TemplatedPathPlugin");
const {
	compareModulesByFullName,
	compareModulesByIdentifier
} = require("../util/comparators");
const createHash = require("../util/createHash");
const createHooksRegistry = require("../util/createHooksRegistry");
const {
	getRequestBaseName,
	getUndoPath,
	makePathsRelative,
	parseResource
} = require("../util/identifier");
const implicitTypeLoaderFallback = require("../util/implicitTypeLoaderFallback");
const lazyModule = require("../util/lazyModule");
const memoize = require("../util/memoize");
const { digestNonNumericOnly } = require("../util/nonNumericOnlyHash");
const {
	path: { join },
	pathToFileURL
} = require("../util/path");
const preloadModuleType = require("../util/preloadModuleType");
const {
	PUBLIC_PATH_AUTO: autoPlaceholder
} = require("../util/publicPathPlaceholder");
const { removeBOMFromResult } = require("../util/removeBOM");
const HtmlModule = require("./HtmlModule");

const getMimeTypes = memoize(() => require("../util/mimeTypes"));
const getRequestKeepingTaps = memoize(() =>
	require("../watch/requestKeepingTaps")
);
const getIgnoredHtmlOptionWarning = memoize(() =>
	require("../errors/IgnoredHtmlOptionWarning")
);

const getHtmlSyntax = memoize(() => require("./syntax").parser);

// Lazy: this plugin is applied on every build (`experiments.html` defaults on),
// but the HTML parser and tokenizer are only reached once HTML is in the graph.
const getHtmlParser = lazyModule(() => require("./HtmlParser"));

// html generation only happens once a build actually has an html module
const getHtmlGenerator = memoize(() => require("./HtmlGenerator"));
const getDocumentEncoding = memoize(() => require("./syntax").documentEncoding);

/**
 * Whether a page's bytes may be in another encoding than UTF-8, before the
 * reader that tells is loaded: a UTF-16 byte order mark, or a `charset` near
 * its start naming another encoding.
 * @param {Buffer} buffer the page's bytes
 * @returns {boolean} true when the page may be in another encoding
 */
const mayHaveOtherEncoding = (buffer) => {
	if (buffer[0] === 0xff || buffer[0] === 0xfe) return true;
	const head = buffer.toString("latin1", 0, 1024);
	const regExp = /charset\s*=\s*["']?\s*([\w-]*)/gi;
	for (let match; (match = regExp.exec(head)) !== null;) {
		if (!/^utf-?8$/i.test(match[1])) return true;
	}
	return false;
};

// The encoding UTF-8 is named by, lowercase as `TextDecoder` names it.
// eslint-disable-next-line unicorn/text-encoding-identifier-case
const UTF8 = "utf-8";

const CSS_FILE_REGEXP = /\.css(?:[?#]|$)/;
// Past ASCII, or an ESC, which switches an ISO-2022-JP page's decoding.
// eslint-disable-next-line no-control-regex
const NON_ASCII_REGEXP = /[^\u0000-\u001A\u001C-\u007F]/;
const UTF8_CHARSET_RULE = '@charset "UTF-8";\n';

/**
 * The charsets of the pages loading the chunk, directly or on demand: "" for
 * a page declaring none webpack reads, null for an entry no page loads.
 * @param {Chunk} chunk the chunk
 * @param {Map<string, Set<string>>} pageEntryCharsets charsets by tag entry
 * @returns {Set<string | null>} the charsets
 */
const getPageCharsets = (chunk, pageEntryCharsets) => {
	/** @type {Set<string | null>} */
	const charsets = new Set();
	/** @type {Set<ChunkGroup>} */
	const visited = new Set();
	/** @type {ChunkGroup[]} */
	const queue = [...chunk.groupsIterable];
	while (queue.length > 0) {
		const group = /** @type {ChunkGroup} */ (queue.pop());
		if (visited.has(group)) continue;
		visited.add(group);
		if (group.isInitial()) {
			const known = group.name ? pageEntryCharsets.get(group.name) : undefined;
			if (known === undefined) charsets.add(null);
			else for (const charset of known) charsets.add(charset);
			continue;
		}
		for (const parent of group.parentsIterable) queue.push(parent);
	}
	return charsets;
};

/**
 * The charset a file is read in, for its asset info: the pages' where they
 * agree, else UTF-16 where one reads it so, as that asks the most of it.
 * @param {Set<string | null>} charsets the charsets of the pages loading it
 * @returns {string | null} the charset, null where unknown
 */
const getReadCharset = (charsets) => {
	for (const charset of charsets) {
		if (charset !== null && charset.startsWith("utf-16")) return charset;
	}
	const [first] = charsets;
	return charsets.size === 1 && first ? first : null;
};

/**
 * Whether a stylesheet must say it is UTF-8: always to a UTF-16 page, and to
 * another page not in UTF-8, or not saying, where it is not ASCII.
 * @param {Source} source the stylesheet
 * @param {Set<string | null>} charsets the charsets of the pages loading it
 * @returns {boolean} true when it needs `@charset "UTF-8"`
 */
const needsCharsetRule = (source, charsets) => {
	let other = false;
	for (const charset of charsets) {
		if (charset === null || charset === UTF8) continue;
		if (charset.startsWith("utf-16")) return startsWithoutCharset(source);
		other = true;
	}
	return (
		other &&
		startsWithoutCharset(source) &&
		NON_ASCII_REGEXP.test(/** @type {string} */ (source.source()))
	);
};

/**
 * @param {Source} source the stylesheet
 * @returns {boolean} true when it does not open with `@charset`
 */
const startsWithoutCharset = (source) => {
	const text = source.source();
	return typeof text === "string" && !text.startsWith("@charset ");
};

// only reached once a page names a CSS chunk of its own
const getCssModulesPlugin = memoize(() => require("../css/CssModulesPlugin"));

/**
 * @import {
 * 	EntryDescriptionNormalized,
 * 	FilenameTemplate,
 * 	OutputHtmlOptions,
 * 	HtmlFaviconIcon,
 * 	HtmlGeneratorOptions, HashFunction
 * } from "../../declarations/WebpackOptions.js"
 */
/**
 * @import {
 * 	OutputNormalizedWithDefaults as OutputOptions
 * } from "../config/defaults.js"
 */
/** @typedef {OutputHtmlOptions["favicon"]} FaviconOption */
/** @typedef {OutputHtmlOptions["manifest"]} ManifestOption */
/** @typedef {Exclude<HtmlFaviconIcon, string>} FaviconIcon */
/** @import Chunk, { ChunkFilenameTemplate, ChunkFilenameTemplateFn } from "../graph/Chunk.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import ChunkGroup from "../graph/ChunkGroup.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import Entrypoint from "../graph/Entrypoint.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Dependency from "../graph/Dependency.js" */
/** @import { JSONSchema7 } from "json-schema" */
/** @import { Schema } from "schema-utils" */
/** @import Module, { Built, CodeGenerationResultData } from "../module/Module.js" */
/** @import { EntryData, AssetInfo } from "../Compilation.js" */
/** @import { HtmlModuleBuildInfo } from "./HtmlModule.js" */
/** @import HtmlParser from "./HtmlParser.js" */
/** @import { Source } from "webpack-sources" */
/** @import { HtmlIntegrity } from "./HtmlGenerator.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import { TemplatePath } from "../template/TemplatedPathPlugin.js" */
/** @typedef {{ request: string, entryName: string, index: number, type: "script" | "script-module" | "modulepreload" | "stylesheet" | "html" | "preload" | "prefetch", css?: boolean, chunkName?: string }} HtmlEntryInfo */
/**
 * What one extracted entry needs to be named. Recorded in page order once
 * every page is built, and resolved to filenames once chunks exist.
 * @typedef {object} PendingName
 * @property {string} base name the tag's url (or its page) asks for, before numbering
 * @property {FilenameTemplate} jsTemplate `output.filename` for this entry, as configured
 * @property {string=} freeName name of a page-only entry, which emits nothing and leaves it free
 * @property {boolean=} keepsJsName whether that entry still emits a runtime another entry depends on, so only its CSS name is free
 */

/** @typedef {{ outputName: string }} HtmlTransformHtmlContext */
/** @typedef {{ outputName: string }} HtmlEmittedContext */
/**
 * A tag to inject into an emitted page as a structured descriptor. Injected
 * verbatim (not re-bundled) at the `injectTo` position.
 * @typedef {object} HtmlTagDescriptor
 * @property {string} tag tag name, e.g. `"script"` / `"link"` / `"meta"`
 * @property {Record<string, string | boolean | undefined>=} attrs attributes; `true` renders a bare boolean attribute, `false`/`undefined` is omitted
 * @property {string=} children inner content (ignored for void elements like `<link>`/`<meta>`)
 * @property {("head" | "body" | "head-prepend" | "body-prepend")=} injectTo placement; defaults to `"head"`
 * @property {boolean=} voidTag force a void element (no closing tag); inferred from the tag name when omitted
 */
/** @typedef {{ outputName: string, html: string }} HtmlInjectTagsContext */
/**
 * A `<script>`/`<link>`/`<style>`/`<meta>` tag already present in an emitted
 * page, exposed for in-place mutation by `transformTags`. Mutate `attrs`, set
 * `remove`, or change `injectTo` to move it; don't reorder the array itself.
 * @typedef {object} HtmlMutableTag
 * @property {string} tag the (lowercased) tag name
 * @property {Record<string, string | boolean | undefined>} attrs mutable attributes; a string value renders `name="value"`, `true` a bare attribute, `false`/`undefined`/deleting the key drops it
 * @property {("head" | "body" | "head-prepend" | "body-prepend")=} injectTo the tag's current region (`"head"`/`"body"`); set a different value to move it there (`*-prepend` to the region's start)
 * @property {boolean=} remove set true to delete the whole element
 */
/** @typedef {{ outputName: string, html: string }} HtmlTransformTagsContext */
/** @typedef {{ context: string, request: string, name: string, index: number, dependOn: string[] | undefined, page: boolean, leader: boolean, stylesheet: boolean }} HtmlEntrySpec */

const createCompilationHooks = () => ({
	/**
	 * Called with the list of extra tags to inject into each page (initially empty) plus the current HTML; push `HtmlTagDescriptor`s and return the list - webpack serializes and places them by `injectTo`. A structured alternative to the string-level `transformHtml` for adding tags; runs before CSP so injected inline tags are hashed.
	 * @type {AsyncSeriesWaterfallHook<[HtmlTagDescriptor[], HtmlInjectTagsContext]>}
	 * @since 5.109.0
	 */
	injectTags: new AsyncSeriesWaterfallHook(["tags", "context"]),
	/**
	 * Called with the page's `<script>`/`<link>`/`<style>`/`<meta>` tags (webpack's own and any injected) as mutable descriptors; mutate `attrs` (add a `nonce`/`data-*`, switch `defer`<->`async`, ...), set `remove: true`, or change `injectTo` to move a tag between `<head>` and `<body>`, and webpack rewrites the changed tags. Add new tags with `injectTags` instead.
	 * @type {AsyncSeriesHook<[HtmlMutableTag[], HtmlTransformTagsContext]>}
	 * @since 5.109.0
	 */
	transformTags: new AsyncSeriesHook(["tags", "context"]),
	/**
	 * Called with each emitted page's final HTML (all sentinels resolved) just before it is written; return the (possibly transformed) HTML - e.g. to minify, inject a CSP meta, or rewrite tags.
	 * @type {AsyncSeriesWaterfallHook<[string, HtmlTransformHtmlContext]>}
	 * @since 5.109.0
	 */
	transformHtml: new AsyncSeriesWaterfallHook(["html", "context"]),
	/**
	 * Called once each page's HTML asset has been finalized - a post-emit notification (nothing to return).
	 * @type {AsyncSeriesHook<[HtmlEmittedContext]>}
	 * @since 5.109.0
	 */
	htmlEmitted: new AsyncSeriesHook(["context"])
});

/**
 * @typedef {ReturnType<typeof createCompilationHooks>} HtmlCompilationHooks
 */

const PLUGIN_NAME = "HtmlModulesPlugin";

// The asset info field a content-hashed page carries its emitted name in until
// `processAssets` has followed it through `RealContentHashPlugin`'s rename.
const EMITTED_NAME_INFO = "htmlPageEmittedName";

// The entry dependencies a page's tags add, so an entry holding nothing else is
// known to be one a page made rather than one configured.
/** @type {WeakSet<Dependency>} */
const PAGE_ENTRY_DEPENDENCIES = new WeakSet();

// A global entry's dependencies handed to each entry but page-only ones, so
// an entry a page made still holds nothing configured.
/** @type {WeakSet<Dependency>} */
const GLOBAL_ENTRY_DEPENDENCIES = new WeakSet();

// Per compiler, the entries `output.html` wraps in a synthetic page, so a
// configured `data:text/html` entry is not taken for one.
/** @type {WeakMap<Compiler, Set<string>>} */
const OUTPUT_HTML_WRAPPED_ENTRIES = new WeakMap();

// Built-in default favicon, referenced as a `file:` request so the wrapper's
// `<link rel="icon">` flows through the normal asset pipeline: emitted hashed,
// with the right publicPath and no direct IO.
const DEFAULT_FAVICON = new URL("./favicon.svg", pathToFileURL(__filename))
	.href;

// mime-db is heavy - only load it when a favicon actually needs a `type`.

/**
 * Resolves `output.html.favicon` for one page to `[rel, icon]` pairs.
 * `false`/absent -> none; `true` -> the webpack logo; a string -> one `icon`
 * link; an object maps each `rel` to an icon (a path string, an attributes
 * object, or an array of those for several icons under one `rel`); a function
 * receives the page name and returns any of those. Each icon is normalized to
 * an object so `faviconLinkTag` reads one shape.
 * @param {FaviconOption} favicon favicon option
 * @param {string} name page/entry name
 * @returns {[string, FaviconIcon][]} rel/icon pairs, in order
 */
const resolveFaviconLinks = (favicon, name) => {
	const value = typeof favicon === "function" ? favicon(name) : favicon;
	if (value === true) return [["icon", { href: DEFAULT_FAVICON }]];
	if (typeof value === "string") return [["icon", { href: value }]];
	if (value && typeof value === "object") {
		/** @type {[string, FaviconIcon][]} */
		const pairs = [];
		for (const [rel, icon] of Object.entries(value)) {
			for (const one of Array.isArray(icon) ? icon : [icon]) {
				pairs.push([rel, typeof one === "string" ? { href: one } : one]);
			}
		}
		return pairs;
	}
	return [];
};

/**
 * @param {string} rel link relation
 * @param {FaviconIcon} icon icon `href` plus optional link attributes
 * @returns {string} a `<link rel=... [attrs...] href=...>` tag; `type` defaults to the file format
 */
const faviconLinkTag = (rel, icon) => {
	const { escapeAttribute } = getHtmlSyntax();
	const type = icon.type || getMimeTypes().lookup(icon.href) || "";
	const attrs = [
		`rel="${escapeAttribute(rel)}"`,
		icon.sizes && `sizes="${escapeAttribute(icon.sizes)}"`,
		type && `type="${escapeAttribute(type)}"`,
		icon.media && `media="${escapeAttribute(icon.media)}"`,
		icon.color && `color="${escapeAttribute(icon.color)}"`,
		icon.crossorigin && `crossorigin="${escapeAttribute(icon.crossorigin)}"`,
		`href="${escapeAttribute(icon.href)}"`
	];
	return `<link ${attrs.filter(Boolean).join(" ")}>`;
};

/**
 * Resolves `output.html.manifest` for one page to a `<link rel="manifest">`
 * tag, or `""` when unset. A string is a path to an existing `.webmanifest`
 * file; an object is serialized to a base64 `data:application/manifest+json`
 * URL (routed to `asset/webmanifest` by a default rule, so its relative icon
 * `src`s are hashed like any request); a function receives the page name.
 * Base64 (not percent-encoding) is required because this tag is embedded in
 * the outer `data:text/html` wrapper, which is itself percent-decoded - a
 * percent-encoded inner URL would be corrupted by that decode.
 * @param {ManifestOption} manifest manifest option
 * @param {string} name page/entry name
 * @returns {string} the `<link>` tag, or ""
 */
const manifestLinkTag = (manifest, name) => {
	/** @type {ReturnType<Extract<ManifestOption, (name: string) => void>> | undefined} */
	const value = typeof manifest === "function" ? manifest(name) : manifest;
	if (!value) return "";
	const href =
		typeof value === "string"
			? value
			: `data:application/manifest+json;base64,${Buffer.from(
					JSON.stringify(value),
					"utf8"
				).toString("base64")}`;
	return `<link rel="manifest" href="${getHtmlSyntax().escapeAttribute(
		href
	)}">`;
};

// Decided while the page's HTML is generated, which happens once per module -
// and one synthetic page module can back several entries - so an entry's `html`
// object can't override it.
/** @type {"inline"[]} */
const GLOBAL_ONLY_HTML_OPTIONS = ["inline"];

/**
 * SRI is on when `integrity` names at least one algorithm.
 * @param {OutputHtmlOptions["integrity"]} integrity integrity option
 * @returns {boolean} true when integrity attributes must be emitted
 */
const isIntegrityEnabled = (integrity) =>
	integrity === true ||
	typeof integrity === "function" ||
	(Array.isArray(integrity) && integrity.length > 0);

// `\.html`/`\.css` request matchers for the synthetic `output.html` wrapper.
const HTML_REQUEST_RE = /\.html(\?|$)/i;
const CSS_REQUEST_RE = /\.css(\?|$)/i;
/**
 * An entry's dependencies but a global entry's, which every entry was handed.
 * @param {Dependency[]} dependencies an entry's dependencies
 * @returns {Dependency[]} the entry's own
 */
const ownDependencies = (dependencies) =>
	dependencies.filter(
		(dependency) => !GLOBAL_ENTRY_DEPENDENCIES.has(dependency)
	);

/**
 * Whether an entry is the whole of a page: its one own dependency is the page,
 * and it asks for nothing else.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {EntryData} data the entry
 * @param {Module} module html module
 * @returns {boolean} true when the entry is the page alone
 */
const isWholePageEntry = (moduleGraph, data, module) => {
	const dependencies = ownDependencies(data.dependencies);
	return (
		dependencies.length === 1 &&
		ownDependencies(data.includeDependencies).length === 0 &&
		moduleGraph.getModule(dependencies[0]) === module
	);
};

/**
 * Whether an entry asks for exports, through its own `library` or else
 * `output.library`.
 * @param {Compilation} compilation compilation
 * @param {EntryData} data the entry
 * @returns {boolean} true when the entry is a library
 */
const hasLibrary = (compilation, data) => {
	const { library } = data.options;
	return (
		(library === undefined ? compilation.options.output.library : library) !==
		undefined
	);
};

/**
 * The entry a page is the whole of: nothing imports the module and the entry
 * asks for nothing else, so the entry's JavaScript would be the page itself.
 * @param {Compilation} compilation compilation
 * @param {Module} module html module
 * @returns {{ name: string, data: EntryData } | undefined} the page's own entry, when it has one
 */
const getPageEntry = (compilation, module) => {
	const { moduleGraph } = compilation;
	for (const connection of moduleGraph.getIncomingConnections(module)) {
		if (connection.originModule) return undefined;
	}
	for (const [name, data] of compilation.entries) {
		if (isWholePageEntry(moduleGraph, data, module)) return { name, data };
	}
	return undefined;
};

/**
 * The entry of a page that emits nothing but its markup, so its chunk carries
 * no JavaScript. An `output.library` asks for the page's exports, and keeps it.
 * @param {Compilation} compilation compilation
 * @param {Module} module html module
 * @returns {{ name: string, data: EntryData } | undefined} the entry, when the page is all it emits
 */
const getPageOnlyEntry = (compilation, module) => {
	const entry = getPageEntry(compilation, module);
	if (entry === undefined) return undefined;
	return hasLibrary(compilation, entry.data) ? undefined : entry;
};

/**
 * The names of every entry that is the whole of the page, since several entry
 * names can resolve to one module.
 * @param {Compilation} compilation compilation
 * @param {Module} module html module
 * @returns {string[]} the entry names
 */
const getPageEntryNames = (compilation, module) => {
	const { moduleGraph } = compilation;
	/** @type {Mutable<string[]>} */
	const names = [];
	for (const [name, data] of compilation.entries) {
		if (isWholePageEntry(moduleGraph, data, module)) names.push(name);
	}
	return names;
};

/**
 * Whether another entry depends, through `dependOn`, on any entry that is the
 * whole of the page.
 * @param {Compilation} compilation compilation
 * @param {Module} module html module
 * @returns {boolean} true when another entry needs the page's runtime and chunks
 */
const isPageDependedOn = (compilation, module) => {
	for (const name of getPageEntryNames(compilation, module)) {
		for (const other of compilation.entries.values()) {
			const { dependOn } = other.options;
			if (dependOn !== undefined && dependOn.includes(name)) return true;
		}
	}
	return false;
};

/**
 * The entry of a page that emits no JavaScript at all: under none of its names
 * does a `library` ask for it, or another entry depend on its runtime through
 * `dependOn`.
 * @param {Compilation} compilation compilation
 * @param {Module} module html module
 * @returns {{ name: string, data: EntryData } | undefined} the page-only entry, when independent
 */
const getStandalonePageOnlyEntry = (compilation, module) => {
	const entry = getPageOnlyEntry(compilation, module);
	if (entry === undefined) return undefined;
	// Every name of the page has to be page-only: one with a `library` still
	// needs the page's JavaScript for its exports.
	const names = getPageOnlyEntryNames(compilation, module);
	if (names.length !== getPageEntryNames(compilation, module).length) {
		return undefined;
	}
	return entry;
};

/**
 * The names of a page's entries that run no JavaScript of their own, each by
 * its own `library`, since several names can resolve to one page.
 * @param {Compilation} compilation compilation
 * @param {Module} module html module
 * @returns {string[]} the names
 */
const getPageOnlyEntryNames = (compilation, module) => {
	if (getPageEntry(compilation, module) === undefined) return [];
	const dependedOn = isPageDependedOn(compilation, module);
	const wrapped = OUTPUT_HTML_WRAPPED_ENTRIES.get(compilation.compiler);
	return getPageEntryNames(compilation, module).filter(
		(name) =>
			!hasLibrary(
				compilation,
				/** @type {EntryData} */ (compilation.entries.get(name))
			) &&
			(!dependedOn || (wrapped !== undefined && wrapped.has(name)))
	);
};

/**
 * Adds a `<script>` for each chunk of the entries a page with no script of its
 * own depends on, before `</body>`: their runtime and modules are the page's.
 * @param {string} content the page
 * @param {Compilation} compilation compilation
 * @param {string[]} dependOn the entries the page depends on
 * @returns {string} the page loading them
 */
const addDependOnScripts = (content, compilation, dependOn) => {
	const HtmlEntryDependency = require("../dependencies/html/HtmlEntryDependency");

	const { chunkGraph } = compilation;
	const { crossOriginLoading, module } = compilation.options.output;
	const HtmlGenerator = getHtmlGenerator();
	// What a script tag the page wrote gets (see `HtmlEntryDependency`).
	const type = module ? ' type="module"' : "";
	const crossOrigin = crossOriginLoading
		? ` crossorigin="${crossOriginLoading}"`
		: "";
	const integrityOn = HtmlGenerator.hasIntegritySentinels(compilation);
	/** @type {Set<Chunk>} */
	const chunks = new Set();
	for (const name of dependOn) {
		const entrypoint = compilation.entrypoints.get(name);
		if (entrypoint === undefined) continue;
		for (const chunk of HtmlEntryDependency.getEntrypointChunksInLoadOrder(
			entrypoint,
			new Set()
		)) {
			if (HtmlEntryDependency.chunkHasJs(chunk, chunkGraph)) chunks.add(chunk);
		}
	}
	let tags = "";
	for (const chunk of chunks) {
		const integrity = integrityOn
			? ` integrity="${HtmlGenerator.makeChunkIntegritySentinel(chunk, "javascript")}"`
			: "";
		tags += `<script${type}${crossOrigin}${integrity} src="${HtmlGenerator.makeChunkUrlSentinel(
			chunk,
			"javascript"
		)}"></script>`;
	}
	// Comments and raw text blanked out, so an end tag spelled in them is skipped.
	const markup = content.replace(
		/<!--[\s\S]*?(?:-->|$)|<(script|style|textarea|title|xmp)\b[\s\S]*?(?:<\/\1\s*>|$)/gi,
		(text) => " ".repeat(text.length)
	);
	const bodyEnd = markup.search(/<\/body\s*>(?![\s\S]*<\/body\s*>)/i);
	const htmlEnd = markup.search(/<\/html\s*>(?![\s\S]*<\/html\s*>)/i);
	const at = bodyEnd >= 0 ? bodyEnd : htmlEnd >= 0 ? htmlEnd : content.length;
	return content.slice(0, at) + tags + content.slice(at);
};

/**
 * Whether a chunk serves only a page's page-only names, so it runs none of the
 * page's JavaScript.
 * @param {Chunk} chunk a chunk holding the page
 * @param {Set<string>} markupEntries the page's page-only entry names
 * @returns {boolean} true when every group of the chunk is one of those entries
 */
const isMarkupChunk = (chunk, markupEntries) => {
	for (const group of chunk.groupsIterable) {
		if (
			!group.isInitial() ||
			!markupEntries.has(/** @type {string} */ (group.name))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Claims `base`, numbering it while something else already emits under that
 * name, so two tags sharing a basename stay distinct.
 * @param {string} base preferred name
 * @param {MutablyBorrowed<Set<string>>} taken names this kind of output already emits under
 * @param {MutablyBorrowed<Map<string, number>>} next per base, the number every lower one is taken up to
 * @returns {string} the claimed name
 */
const claimName = (base, taken, next) => {
	let index = next.get(base) || 0;
	let name = index === 0 ? base : `${base}${index}`;
	while (taken.has(name)) name = `${base}${++index}`;
	next.set(base, index + 1);
	taken.add(name);
	return name;
};

// Placeholders that tell chunks apart on their own, so a template carrying
// one needs no `[name]`. Not `[id]`: an extracted entry's id is synthetic.
const CONTENT_PLACEHOLDER_REGEXP =
	/\[(?:chunkhash|contenthash|fullhash|hash)[\]:]/;

// Basename stem of a filename template - what `[name]` stands in for, keeping
// the directory, extension and query the template asked for.
const TEMPLATE_STEM_REGEXP = /(^|\/)[^/?]*?((?:\.[^./?]+)*)(\?.*)?$/;

const NAME_PLACEHOLDER_REGEXP = /\[name\]/g;

// Captures the stem `TEMPLATE_STEM_REGEXP` replaces.
const FIXED_STEM_REGEXP = /(?:^|\/)([^/?]*?)(?:\.[^./?]+)*(?:\?.*)?$/;

/**
 * A filename template usable for a page's extracted entries: it must tell one
 * entry from another, or every entry of the page would be emitted to the same
 * file. A template naming neither the chunk nor its content lends its directory
 * and extension to a `[name]` instead.
 * @param {string} template configured template
 * @param {string} extension extension to fall back to when the template names none
 * @returns {string} a template that tells the page's entries apart
 */
const getNamedTemplate = (template, extension) => {
	if (
		template.includes("[name]") ||
		CONTENT_PLACEHOLDER_REGEXP.test(template)
	) {
		return template;
	}
	return template.replace(
		TEMPLATE_STEM_REGEXP,
		/**
		 * Puts `[name]` in place of the stem.
		 * @param {string} _ the template
		 * @param {string} dir the directory, with its trailing slash
		 * @param {string} ext the extensions
		 * @param {string | undefined} query the query
		 * @returns {string} the template with `[name]` as its stem
		 */
		(_, dir, ext, query = "") => `${dir}[name]${ext || extension}${query}`
	);
};

/**
 * The stem a fixed filename template emits under, which an extracted entry
 * claiming that name would reach through `getNamedTemplate` too.
 * @param {string} template configured template
 * @returns {string | undefined} the stem, when the template names no chunk or content
 */
const getFixedTemplateStem = (template) => {
	if (getNamedTemplate(template, "") === template) return undefined;
	// Matches every string: its stem may be empty, never absent.
	return /** @type {RegExpExecArray} */ (FIXED_STEM_REGEXP.exec(template))[1];
};

/**
 * The filename one extracted entry emits under, with `name` filling the
 * `[name]` its template carries or the stem it leaves behind.
 * @param {string} template configured template
 * @param {string} extension extension to fall back to when the template names none
 * @param {string} name the name this entry claimed
 * @returns {string} the entry's filename template
 */
const fillNamedTemplate = (template, extension, name) =>
	getNamedTemplate(template, extension).replace(NAME_PLACEHOLDER_REGEXP, name);

/**
 * The same, for a template `output.filename` states as a function: it is called
 * at emit, and the path it returns read for a stem the same way.
 * @param {FilenameTemplate} template configured template
 * @param {string} extension extension to fall back to when the template names none
 * @param {string} name the name this entry claimed
 * @returns {ChunkFilenameTemplate} the entry's filename template
 */
const getEntryTemplate = (template, extension, name) => {
	if (typeof template === "function") {
		return (pathData, assetInfo) =>
			fillNamedTemplate(template(pathData, assetInfo), extension, name);
	}
	return fillNamedTemplate(template, extension, name);
};

/** @type {WeakMap<Compiler, string>} each compiler's last build's names and page leaders, from `getPendingNamesKey` */
const pendingNamesKeys = new WeakMap();

/**
 * Keys what the entries a page extracts ask to be named, and which one reloads it.
 * @param {Map<string, PendingName>} pendingNames the names, by entry
 * @param {Set<string>} stylesheetEntries the entries that emit only CSS
 * @param {Map<Module, string>} hotPageLeaders the entry that reloads each page
 * @returns {string} one key, equal for builds that place their pages alike
 */
const getPendingNamesKey = (
	pendingNames,
	stylesheetEntries,
	hotPageLeaders
) => {
	let key = "";
	for (const [page, leaderName] of hotPageLeaders) {
		key += `${JSON.stringify([page.identifier(), leaderName])}\n`;
	}
	for (const [entryName, { base, freeName, keepsJsName }] of pendingNames) {
		key += `${JSON.stringify([
			entryName,
			base,
			freeName,
			keepsJsName,
			stylesheetEntries.has(entryName)
		])}\n`;
	}
	return key;
};

/** @type {WeakSet<ChunkFilenameTemplateFn>} the templates that avoid a kept runtime's path */
const runtimeAvoidingTemplates = new WeakSet();

/**
 * The same, for a page whose runtime is kept under what the same function
 * returns: read at emit, once chunk ids exist, a path the runtime takes is numbered.
 * @param {ChunkFilenameTemplateFn} template configured template
 * @param {string} extension extension to fall back to when the template names none
 * @param {string} name the name this entry claimed
 * @param {Chunk} runtimeChunk the page's kept runtime chunk
 * @param {Set<string>} taken every name the page's entries claimed, which a renumbered one skips
 * @returns {ChunkFilenameTemplate} the entry's filename template
 */
const getRuntimeAvoidingTemplate = (
	template,
	extension,
	name,
	runtimeChunk,
	taken
) => {
	/** @type {ChunkFilenameTemplateFn} */
	const runtimeAvoidingTemplate = (pathData, assetInfo) => {
		const runtimePath = template(
			{ ...pathData, chunk: runtimeChunk },
			assetInfo
		);
		const path = template(pathData, assetInfo);
		let claimed = name;
		let index = 0;
		let file = fillNamedTemplate(path, extension, claimed);
		// A `[name]` or content hash already tells the two apart, and ignores `claimed`.
		if (getNamedTemplate(path, extension) === path) return file;
		while (file === runtimePath || (claimed !== name && taken.has(claimed))) {
			claimed = `${name}${++index}`;
			file = fillNamedTemplate(path, extension, claimed);
		}
		return file;
	};
	runtimeAvoidingTemplates.add(runtimeAvoidingTemplate);
	return runtimeAvoidingTemplate;
};

/**
 * Requests an `output.html` page must load for an entry: its `dependOn`
 * ancestors first (transitive, deduped - so a diamond loads each once), then
 * the entry's own imports. `.html` imports are dropped (own HTML entries).
 * @param {string} name entry name
 * @param {Record<string, EntryDescriptionNormalized>} entries normalized static entries
 * @returns {string[]} deduped requests in load order
 */
const collectHtmlEntryRequests = (name, entries) => {
	/** @type {string[]} */
	const requests = [];
	/** @type {Set<string>} */
	const seenRequests = new Set();
	/** @type {Mutable<Set<string>>} */
	const visited = new Set();
	/**
	 * Collects an entry's non-html requests, `dependOn` entries included.
	 * @param {string} entryName entry to walk
	 * @returns {void}
	 */
	const walk = (entryName) => {
		if (visited.has(entryName)) return;
		visited.add(entryName);
		const desc = entries[entryName];
		if (!desc) return;
		for (const dep of desc.dependOn || []) walk(dep);
		if (!desc.import) return;
		for (const request of desc.import) {
			if (HTML_REQUEST_RE.test(request) || seenRequests.has(request)) continue;
			seenRequests.add(request);
			requests.push(request);
		}
	};
	walk(name);
	return requests;
};

/**
 * @param {string} name definition name in `schemas/WebpackOptions.json`
 * @returns {Schema} a schema referencing `#/definitions/<name>`
 */
const getSchema = (name) => {
	const { definitions } = /** @type {JSONSchema7} */ (
		require("../../schemas/WebpackOptions.json")
	);

	return {
		definitions,
		oneOf: [{ $ref: `#/definitions/${name}` }]
	};
};

const generatorValidationOptions = {
	name: "Html Modules Plugin",
	baseDataPath: "generator"
};

const parserValidationOptions = {
	name: "Html Modules Plugin",
	baseDataPath: "parser"
};

/**
 * Whether a rendered module is an html module or a concatenation holding
 * one, so its JavaScript code may carry html sentinels.
 * @param {Module} module module
 * @returns {boolean} true, when the module has html
 */
const moduleHasHtml = (module) => {
	if (module.is("html")) return true;
	if (module.getRootModule() === module) return false;
	for (const inner of module.getSourceModules()) {
		if (inner.is("html")) return true;
	}
	return false;
};

class HtmlModulesPlugin {
	/**
	 * `output.hashFunction`/`hashSalt`/`hashDigest`/`hashDigestLength`
	 * digest of `content`, with `nonNumericOnlyHash` applied - webpack's
	 * standard `[contenthash]` recipe.
	 * @param {string | Buffer} content content to hash
	 * @param {OutputOptions} outputOptions output options
	 * @returns {string} content hash
	 */
	static computeContentHash(content, outputOptions) {
		const hash = createHash(
			/** @type {HashFunction} */
			(outputOptions.hashFunction)
		);
		if (outputOptions.hashSalt) hash.update(outputOptions.hashSalt);
		hash.update(content);
		return digestNonNumericOnly(
			hash,
			outputOptions.hashDigest,
			outputOptions.hashDigestLength
		);
	}

	/**
	 * Filename template for an extracted HTML page: `output.htmlFilename` for
	 * initial chunks, `output.htmlChunkFilename` otherwise - the HTML counterpart
	 * of `CssModulesPlugin.getChunkFilenameTemplate`.
	 * @param {Chunk} chunk chunk
	 * @param {OutputOptions} outputOptions output options
	 * @returns {ChunkFilenameTemplate} used filename template
	 */
	static getChunkFilenameTemplate(chunk, outputOptions) {
		return chunk.canBeInitial()
			? /** @type {ChunkFilenameTemplate} */ (outputOptions.htmlFilename)
			: /** @type {ChunkFilenameTemplate} */ (outputOptions.htmlChunkFilename);
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const { output } = compiler.options;
		const htmlOption = output.html;
		const globalHtmlOptions =
			typeof htmlOption === "object" ? htmlOption : undefined;
		// Collected while entries are resolved (`entryOption`, before the first
		// compilation) and reported on every compilation; a Set dedupes entries
		// that hit the same problem.
		/** @type {Set<string>} */
		const optionWarnings = new Set();
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			for (const message of optionWarnings) {
				compilation.warnings.push(new (getIgnoredHtmlOptionWarning())(message));
			}
		});

		// Resolved options per entry that owns a generated page, read back when the
		// page is emitted (`csp`, `integrity`) - one synthetic page module can back
		// several entries, so those can only be applied per emitted asset.
		/** @type {Map<string, OutputHtmlOptions>} */
		const htmlOptionsByEntry = new Map();
		// SRI sentinels are emitted before the owning entry is known, so one page
		// asking for integrity turns them on for all and the rest drop them on emit.
		// Authored `.html` pages never reach the entry hook, hence the global seed.
		let anyIntegrity = isIntegrityEnabled(
			globalHtmlOptions && globalHtmlOptions.integrity
		);

		/**
		 * Options for one page: an entry's `html` object overrides `output.html`
		 * option by option, `true` inherits it as-is.
		 * @param {EntryDescriptionNormalized["html"]} html the entry's `html` value
		 * @param {string} name entry name
		 * @returns {OutputHtmlOptions} resolved options
		 */
		const resolveHtmlOptions = (html, name) => {
			const options =
				typeof html !== "object"
					? globalHtmlOptions || {}
					: globalHtmlOptions
						? { ...globalHtmlOptions, ...html }
						: html;
			if (typeof html === "object") {
				for (const option of GLOBAL_ONLY_HTML_OPTIONS) {
					if (html[option] !== undefined) {
						optionWarnings.add(
							`entry "${name}" html.${option} is ignored \u2014 ${option} is resolved once per generated page and can only be set on output.html.`
						);
					}
				}
			}
			htmlOptionsByEntry.set(name, options);
			if (isIntegrityEnabled(options.integrity)) anyIntegrity = true;
			return options;
		};

		// `output.html` wraps a non-HTML entry in a synthetic HTML module, so the
		// existing pipeline injects its chunks. `dependOn` ancestors go first, so the
		// page loads shared and runtime chunks before the entry's own.
		EntryOptionPlugin.getHooks(compiler).entry.tap(
			PLUGIN_NAME,
			(context, name, desc) => {
				// Resolved for every entry, including the authored `.html` ones that
				// need no wrapper below - their page reads back `csp`/`integrity` too.
				const htmlObj = resolveHtmlOptions(desc.html, name);
				const html = desc.html !== undefined ? desc.html : htmlOption;
				const imports = desc.import;
				if (
					!html ||
					!imports ||
					imports.every((r) => HTML_REQUEST_RE.test(r))
				) {
					return;
				}
				const scriptLoading = htmlObj.scriptLoading || "auto";
				// ESM output emits `type="module"` (already deferred), so
				// scriptLoading is ignored under output.module - warn on an
				// explicit defer/blocking.
				let scriptAttr = " defer";
				if (output.module) {
					scriptAttr = "";
					if (scriptLoading === "defer" || scriptLoading === "blocking") {
						const source =
							typeof desc.html === "object" &&
							desc.html.scriptLoading !== undefined
								? `entry "${name}" html`
								: "output.html";
						optionWarnings.add(
							`${source}.scriptLoading: "${scriptLoading}" is ignored with output.module \u2014 ES module scripts are always deferred.`
						);
					}
				} else if (scriptLoading === "blocking") {
					scriptAttr = "";
				}
				const entries = compiler.options.entry;
				const requests =
					typeof entries === "object" && entries[name]
						? collectHtmlEntryRequests(name, entries)
						: imports.filter((r) => !HTML_REQUEST_RE.test(r));
				/** @type {string[]} */
				const links = [];
				/** @type {string[]} */
				const scripts = [];
				for (const r of requests) {
					if (CSS_REQUEST_RE.test(r)) {
						links.push(`<link rel="stylesheet" href="${r}">`);
					} else {
						scripts.push(`<script${scriptAttr} src="${r}"></script>`);
					}
				}
				// The parser injects the base, cancelling it for the emitted URLs
				// only: in the markup it would redirect the entry requests too.
				const headTags = getHtmlSyntax().buildHeadTags({
					...htmlObj,
					base: undefined
				});
				// Injected into webpack-generated pages only; each icon's href is a
				// normal request the parser turns into a hashed asset.
				const faviconTag = resolveFaviconLinks(htmlObj.favicon, name)
					.map(([rel, icon]) => faviconLinkTag(rel, icon))
					.join("");
				const manifestTag = manifestLinkTag(htmlObj.manifest, name);
				const inject = htmlObj.inject;
				const scriptsInHead =
					inject === "head" || (inject !== "body" && output.module);
				const scriptsFirst = output.module || scriptAttr === " defer";
				const headScripts = scriptsInHead ? scripts.join("") : "";
				let wrapped = OUTPUT_HTML_WRAPPED_ENTRIES.get(compiler);
				if (wrapped === undefined) {
					wrapped = new Set();
					OUTPUT_HTML_WRAPPED_ENTRIES.set(compiler, wrapped);
				}
				wrapped.add(name);
				return `data:text/html,<!doctype html><html><head>${faviconTag}${manifestTag}${headTags}${
					scriptsFirst
						? headScripts + links.join("")
						: links.join("") + headScripts
				}</head><body>${scriptsInHead ? "" : scripts.join("")}</body></html>`;
			}
		);

		// Resolved module code reused across builds while its bytes are unchanged,
		// so the module factory cache and later render caches keep hitting.
		/** @type {WeakMap<Source, { content: string, source: RawSource }>} */
		const resolvedModuleSourceCache = new WeakMap();

		// WHY: the `script` and `script-module` groups are chained through a
		// leader-only `dependOn`, so they share a runtime: the group's first entry
		// owns it and every later one sets `dependOn: [leader]`. A modulepreload
		// entry is emitted independently, with no `dependOn`, so a later script can
		// never import it as a runtime leader - which is what keeps the "preload but
		// don't execute" contract of `<link rel="modulepreload">` intact.
		// Per-compilation state: the HTML modules seen during make, so `finishMake`
		// creates their entries without scanning the module graph, plus the
		// stylesheet entry names and each emitted page's html options.
		/** @type {WeakMap<Compilation, { htmlModules: Set<Module>, stylesheetEntries: Set<string>, pendingNames: Map<string, PendingName>, htmlAssetOptions: Map<string, OutputHtmlOptions>, htmlAssetBasePrefixes: Map<string, string>, htmlAssetEncodings: Map<string, string>, pageEntryCharsets: Map<string, Set<string>>, htmlAssetBoms: Set<string>, htmlAssetMarkerTexts: Map<string, string>, htmlAssetSentinels: Map<string, number>, htmlAssetHashes: Set<string>, pageNames: Map<string, string>, hotPageLeaders: Map<Module, string>, pageDependOnScripts: Map<Module, string[]> }>} */
		const compilationState = new WeakMap();
		/**
		 * @param {Compilation} compilation compilation
		 * @returns {{ htmlModules: Set<Module>, stylesheetEntries: Set<string>, pendingNames: Map<string, PendingName>, htmlAssetOptions: Map<string, OutputHtmlOptions>, htmlAssetBasePrefixes: Map<string, string>, htmlAssetEncodings: Map<string, string>, pageEntryCharsets: Map<string, Set<string>>, htmlAssetBoms: Set<string>, htmlAssetMarkerTexts: Map<string, string>, htmlAssetSentinels: Map<string, number>, htmlAssetHashes: Set<string>, pageNames: Map<string, string>, hotPageLeaders: Map<Module, string>, pageDependOnScripts: Map<Module, string[]> }} per-compilation state
		 */
		const getState = (compilation) => {
			let state = compilationState.get(compilation);
			if (state === undefined) {
				/** @type {Map<string, PendingName>} */
				const pendingNames = new Map();
				/** @type {Map<string, OutputHtmlOptions>} */
				const htmlAssetOptions = new Map();
				/** @type {Map<string, string>} */
				const htmlAssetBasePrefixes = new Map();
				/** @type {Map<string, string>} */
				const htmlAssetEncodings = new Map();
				// The charsets of the pages each tag entry is loaded by, "" for one
				// declaring none webpack reads.
				/** @type {Map<string, Set<string>>} */
				const pageEntryCharsets = new Map();
				// The pages whose source starts with a UTF-8 byte order mark.
				/** @type {Set<string>} */
				const htmlAssetBoms = new Set();
				// The stand-in hiding each page's own placeholder and marker text.
				/** @type {Map<string, string>} */
				const htmlAssetMarkerTexts = new Map();
				// The sentinel kinds each page holds, as `HtmlGenerator.SENTINELS` bits.
				/** @type {Map<string, number>} */
				const htmlAssetSentinels = new Map();
				// The names content-hashed pages are emitted under, before any rename.
				/** @type {Set<string>} */
				const htmlAssetHashes = new Set();
				/** @type {Map<string, string>} */
				const pageNames = new Map();
				state = {
					htmlModules: new Set(),
					stylesheetEntries: new Set(),
					pendingNames,
					htmlAssetOptions,
					htmlAssetBasePrefixes,
					htmlAssetEncodings,
					pageEntryCharsets,
					htmlAssetBoms,
					htmlAssetMarkerTexts,
					htmlAssetSentinels,
					htmlAssetHashes,
					pageNames,
					hotPageLeaders: new Map(),
					pageDependOnScripts: new Map()
				};
				compilationState.set(compilation, state);
			}
			return state;
		};
		compiler.hooks.finishMake.tapAsync(PLUGIN_NAME, (compilation, callback) => {
			const {
				htmlModules,
				stylesheetEntries,
				pendingNames,
				pageNames,
				hotPageLeaders,
				pageDependOnScripts
			} = getState(compilation);
			/** @type {Set<string>} */
			const extractedNames = new Set();
			// The script each linked stylesheet's runtime was taken from, by name, so a
			// stylesheet two pages share under one name joins only the first one's.
			/** @type {Map<string, string>} */
			const stylesheetLeaders = new Map();
			// The page each `type: "html"` link built, so the naming walk below can
			// follow the links in document order instead of in build order.
			/** @type {Map<string, Module>} */
			const linkedPages = new Map();

			/** @type {WeakMap<Module, string[] | undefined>} */
			const pageDependOnCache = new WeakMap();
			/**
			 * Warns that a page's `dependOn` is ignored, and why.
			 * @param {Module} module the HTML module
			 * @param {string} reason why
			 */
			const warnIgnoredDependOn = (module, reason) => {
				const IgnoredHtmlOptionWarning = getIgnoredHtmlOptionWarning();
				const warning = new IgnoredHtmlOptionWarning(
					`The dependOn of ${module.readableIdentifier(compilation.requestShortener)} is ignored: ${reason}.`
				);
				warning.module = module;
				compilation.warnings.push(warning);
			};
			/**
			 * The `dependOn` of the entry an HTML module is the page of. A page
			 * `output.html` writes has a tag of its own for each entry it depends on.
			 * @param {Module} module the HTML module
			 * @returns {string[] | undefined} the entries it depends on
			 */
			const getPageDependOn = (module) => {
				if (pageDependOnCache.has(module)) return pageDependOnCache.get(module);
				const wrapped = OUTPUT_HTML_WRAPPED_ENTRIES.get(compilation.compiler);
				/** @type {Set<string>} */
				const keys = new Set();
				/** @type {string[] | undefined} */
				let dependOn;
				for (const [name, { dependencies, options }] of compilation.entries) {
					if (
						(wrapped === undefined || !wrapped.has(name)) &&
						dependencies.some(
							(dependency) =>
								compilation.moduleGraph.getModule(dependency) === module
						)
					) {
						keys.add(JSON.stringify(options.dependOn || null));
						if (options.dependOn !== undefined) dependOn = options.dependOn;
					}
				}
				// Entries naming one page with different `dependOn` leave it with none.
				if (keys.size > 1) {
					warnIgnoredDependOn(
						module,
						"entry points loading it depend on different entry points"
					);
					dependOn = undefined;
				}
				pageDependOnCache.set(module, dependOn);
				return dependOn;
			};
			// Collect the entries an HTML module asks for. Only the script chains share
			// a runtime, through a leader-only `dependOn`; chaining a CSS or page entry
			// into a JS leader would mix unrelated outputs into one chunk.
			/** @type {(module: Module) => HtmlEntrySpec[]} */
			const collectEntrySpecs = (module) => {
				const { htmlEntries } = /** @type {HtmlModuleBuildInfo} */ (
					module.buildInfo
				);
				if (!htmlEntries) return [];
				const context = /** @type {string} */ (module.context);
				/** @type {HtmlEntrySpec[]} */
				const specs = [];
				/** @type {Set<string>} */
				const specNames = new Set();
				for (const [groupKind, group] of Object.entries(htmlEntries)) {
					const isChainGroup =
						groupKind === "script" || groupKind === "script-module";
					/** @type {string | undefined} */
					let leaderName;
					for (const entry of group) {
						// A run's tags are added under one entry name and the first of
						// them carries its options, so a later one re-decides nothing.
						const dependOn =
							isChainGroup &&
							leaderName !== undefined &&
							!specNames.has(entry.entryName)
								? [leaderName]
								: undefined;
						const leader = isChainGroup && leaderName === undefined;
						if (leader) leaderName = entry.entryName;
						// Stylesheet entries and `as="style"` preload/prefetch entries emit
						// a CSS chunk, so they are named from `output.cssFilename` alone.
						if (groupKind === "stylesheet" || Boolean(entry.css)) {
							stylesheetEntries.add(entry.entryName);
						}
						extractedNames.add(entry.entryName);
						specNames.add(entry.entryName);
						specs.push({
							context,
							request: entry.request,
							name: entry.entryName,
							index: entry.index,
							dependOn,
							page: groupKind === "html",
							leader,
							stylesheet: groupKind === "stylesheet"
						});
					}
				}
				// A run is collected group by group, so its members are put back into
				// the document's order - an entry's array is executed in it.
				/** @type {Map<string, number[]>} */
				const positionsByName = new Map();
				for (let position = 0; position < specs.length; position++) {
					const { name } = specs[position];
					const positions = positionsByName.get(name);
					if (positions === undefined) {
						positionsByName.set(name, [position]);
					} else {
						positions.push(position);
					}
				}
				for (const positions of positionsByName.values()) {
					if (positions.length < 2) continue;
					const ordered = positions
						.map((position) => specs[position])
						.sort((a, b) => a.index - b.index);
					for (let i = 0; i < positions.length; i++) {
						specs[positions[i]] = ordered[i];
					}
				}
				// A linked stylesheet has no runtime of its own, so under HMR it shares
				// the first script's, whose CSS hot update swaps the `<link>` in place.
				// With no script, the last entry the page depends on stands in for it.
				const leaderSpec = /** @type {NormalModule} */ (module).hot
					? specs.find((spec) => spec.leader)
					: undefined;
				const pageDependOn =
					/** @type {NormalModule} */ (module).hot && leaderSpec === undefined
						? getPageDependOn(module)
						: undefined;
				const leaderName =
					leaderSpec !== undefined
						? leaderSpec.name
						: pageDependOn && pageDependOn[pageDependOn.length - 1];
				if (leaderName) {
					for (const spec of specs) {
						if (!spec.stylesheet || spec.dependOn !== undefined) continue;
						const leader = stylesheetLeaders.get(spec.name);
						if (leader === undefined) {
							stylesheetLeaders.set(spec.name, leaderName);
						}
						if (leader === undefined || leader === leaderName) {
							spec.dependOn = [leaderName];
						}
					}
				}
				return specs;
			};

			// Records what a page's entries ask to be named, then walks its links -
			// once every page is built, so the order is the documents', not the builds'.
			/** @type {(module: Module, seen: Set<Module>) => void} */
			const recordNames = (module, seen) => {
				if (seen.has(module)) return;
				seen.add(module);
				const { htmlEntries } = /** @type {HtmlModuleBuildInfo} */ (
					module.buildInfo
				);
				if (!htmlEntries) return;
				const pageEntry = getPageOnlyEntry(compilation, module);
				const namedEntry =
					pageEntry !== undefined && !extractedNames.has(pageEntry.name)
						? pageEntry
						: undefined;
				const { resource } = /** @type {NormalModule} */ (module);
				// An `output.html` page is a wrapper webpack writes around an entry, so
				// what it loads is that entry's own output and takes its name.
				const wrapsEntry =
					namedEntry !== undefined &&
					typeof resource === "string" &&
					resource.startsWith("data:text/html");
				const { filename } = compilation.options.output;
				// Kept as configured, a function included, and read for a name once the
				// chunks exist.
				const jsTemplate =
					namedEntry && namedEntry.data.options.filename !== undefined
						? namedEntry.data.options.filename
						: filename;
				// In document order, so of two tags sharing a basename the first a
				// reader sees keeps it. A linked page is named on emit instead.
				/** @type {HtmlEntryInfo[]} */
				const ordered = [];
				/** @type {HtmlEntryInfo[]} */
				const links = [];
				for (const [groupKind, group] of Object.entries(htmlEntries)) {
					for (const entry of group) {
						(groupKind === "html" ? links : ordered).push(entry);
					}
				}
				ordered.sort((a, b) => a.index - b.index);
				// An inline body has no url to be named after, so its page lends the
				// name - and a `data:` page has none either, so its holder is walked to.
				/** @type {string | undefined} */
				let pageBase;
				/** @type {Module | null | undefined} */
				let holder = module;
				while (pageBase === undefined && holder) {
					const holderResource = /** @type {NormalModule} */ (holder).resource;
					if (typeof holderResource === "string") {
						pageBase = getRequestBaseName(holderResource);
					}
					holder = compilation.moduleGraph.getIssuer(holder);
				}
				for (const entry of ordered) {
					// A name the page or `module.parser.html.chunkName` asked for is what
					// the file is called too; otherwise the tag's url lends its basename.
					const base =
						wrapsEntry && namedEntry
							? namedEntry.name
							: entry.chunkName ||
								getRequestBaseName(entry.request) ||
								pageBase ||
								entry.entryName;
					pendingNames.set(entry.entryName, {
						base,
						jsTemplate,
						freeName: namedEntry && namedEntry.name,
						keepsJsName:
							namedEntry !== undefined &&
							getStandalonePageOnlyEntry(compilation, module) === undefined
					});
				}
				links.sort((a, b) => a.index - b.index);
				for (const link of links) {
					// A linked page is named after its own path; a name the page asked
					// for replaces that, and the link to it is rewritten either way.
					if (link.chunkName && !contestedPageNames.has(link.entryName)) {
						pageNames.set(link.entryName, link.chunkName);
					}
					const page = linkedPages.get(link.entryName);
					if (page) recordNames(page, seen);
				}
			};

			// Push one collected reference as a compilation entry; resolves with
			// the built entry module.
			/** @type {(spec: HtmlEntrySpec) => Promise<Module | null>} */
			const addEntry = (spec) =>
				new Promise((resolve, reject) => {
					const dependency = EntryPlugin.createDependency(spec.request, {
						name: spec.name
					});
					PAGE_ENTRY_DEPENDENCIES.add(dependency);
					compilation.addEntry(
						spec.context,
						dependency,
						{
							name: spec.name,
							// A placeholder `afterChunks` overwrites for every entry it
							// names; only a linked page keeps it, and it emits no JavaScript.
							filename: compilation.options.output.chunkFilename || "[name].js",
							dependOn: spec.dependOn
						},
						(err, entryModule = null) =>
							err ? reject(err) : resolve(entryModule)
					);
				});

			// What each page name was claimed for, so a second page asking for a
			// taken one is refused rather than appended to the entry holding it.
			/** @type {Map<string, string>} */
			const pageRequests = new Map();
			// Names a second page asked for and did not get, so it keeps the one its
			// own path lends and emits beside the page holding the name.
			/** @type {Set<string>} */
			const contestedPageNames = new Set();
			/**
			 * @param {string} name the name two things ask for
			 * @param {string} taken what holds it
			 * @param {string} request what asked for it
			 */
			const reportNameTaken = (name, taken, request) => {
				contestedPageNames.add(name);
				compilation.errors.push(
					new (require("../errors/PageNameConflictError"))(name, request, taken)
				);
			};

			// The page each extracted name was first claimed for and its run, so a tag
			// asking for a name another entry holds is refused, as `import()` is, and
			// so is a page naming another run than the one the name holds.
			/** @type {Map<string, { page: Module, run: string }>} */
			const tagEntryOwners = new Map();
			/**
			 * @param {Module} page the page holding the tags
			 * @param {string} name the name its tags asked for
			 * @param {string} run every request the page names so, in document order
			 * @returns {boolean} true when the page's tags may be added under the name
			 */
			const claimTagEntryName = (page, name, run) => {
				const owner = tagEntryOwners.get(name);
				if (owner !== undefined && owner.run === run) return true;
				if (owner === undefined && !compilation.entries.has(name)) {
					tagEntryOwners.set(name, { page, run });
					return true;
				}
				const { requestShortener } = compilation;

				const TagChunkNameConflictError = require("../errors/TagChunkNameConflictError");

				const error = new TagChunkNameConflictError(
					name,
					page.readableIdentifier(requestShortener),
					owner === undefined
						? `entry "${name}"`
						: `a tag in ${owner.page.readableIdentifier(requestShortener)}`
				);
				error.module = page;
				compilation.errors.push(error);
				return false;
			};

			/**
			 * @param {Module} module an HTML module
			 * @returns {boolean} true when it has a script of its own
			 */
			const hasScript = (module) => {
				const { htmlEntries } = /** @type {HtmlModuleBuildInfo} */ (
					module.buildInfo
				);
				return Boolean(
					htmlEntries &&
					((htmlEntries.script && htmlEntries.script.length > 0) ||
						(htmlEntries["script-module"] &&
							htmlEntries["script-module"].length > 0))
				);
			};
			// Pages naming the same script run it on one entry, which can only depend
			// on what all of them ask for: its `dependOn` key per name, and the names
			// the pages disagree on.
			/** @type {Map<string, string>} */
			const leaderDependOnKeys = new Map();
			/** @type {Set<string>} */
			const contestedLeaders = new Set();
			/** @type {WeakMap<Module, HtmlEntrySpec[]>} */
			const collectedSpecs = new WeakMap();
			// The page whose `dependOn` each shared script was given.
			/** @type {Map<string, Module>} */
			const pageDependOnOwners = new Map();
			/**
			 * @param {string} name a script's entry name
			 * @returns {string} why a page's `dependOn` is not given to it
			 */
			const sharedScriptReason = (name) =>
				`its script "${name}" is also on a page that depends on other entry points, and one script can't depend on both`;
			/**
			 * Collects a page's entries once and records what its script runs are
			 * asked to depend on: the page's `dependOn` for its first, none for others.
			 * @param {Module} module the HTML module
			 * @returns {HtmlEntrySpec[]} its entries
			 */
			const collectPageSpecs = (module) => {
				const collected = collectedSpecs.get(module);
				if (collected !== undefined) return collected;
				const specs = collectEntrySpecs(module);
				collectedSpecs.set(module, specs);
				const pageDependOn = getPageDependOn(module);
				const firstLeader = specs.find((spec) => spec.leader);
				for (const spec of specs) {
					// A script later in a chain depends on the one before it.
					const chained = !spec.leader && !spec.stylesheet && spec.dependOn;
					if (!spec.leader && !chained) continue;
					const key = JSON.stringify(
						chained || (spec === firstLeader && pageDependOn) || null
					);
					const known = leaderDependOnKeys.get(spec.name);
					if (known === undefined) {
						leaderDependOnKeys.set(spec.name, key);
					} else if (known !== key && !contestedLeaders.has(spec.name)) {
						contestedLeaders.add(spec.name);
						// A linked page is weighed after the pages its script's entry was
						// added for, so the `dependOn` one of them gave it is taken back.
						const owner = pageDependOnOwners.get(spec.name);
						const entry = compilation.entries.get(spec.name);
						if (owner !== undefined && entry !== undefined) {
							entry.options = { ...entry.options, dependOn: undefined };
							warnIgnoredDependOn(owner, sharedScriptReason(spec.name));
						}
					}
				}
				return specs;
			};

			// Create one HTML module's entries. A `type: "html"` link is itself an
			// HTML entry, so after it builds we recurse into it - the same handling
			// every HTML entry already gets. `processed` guards diamonds and cycles.
			/** @type {WeakSet<Module>} */
			const processed = new WeakSet();
			// In the order they were reached, for the scripts given below.
			/** @type {Module[]} */
			const processedPages = [];
			/** @type {(module: Module) => Promise<void>} */
			const processEntry = async (module) => {
				if (processed.has(module)) return;
				processed.add(module);
				processedPages.push(module);
				const specs = collectPageSpecs(module);
				// A page's `dependOn` holds the runtime and modules its scripts share,
				// so its first script chain runs on it and the page loads it first.
				// A page with no script loads them itself (see `computePageEmit`).
				const pageDependOn = getPageDependOn(module);
				const firstLeader = specs.find((spec) => spec.leader);
				if (
					pageDependOn &&
					firstLeader &&
					contestedLeaders.has(firstLeader.name)
				) {
					warnIgnoredDependOn(module, sharedScriptReason(firstLeader.name));
				} else if (
					pageDependOn &&
					firstLeader &&
					firstLeader.dependOn === undefined
				) {
					firstLeader.dependOn = pageDependOn;
					pageDependOnOwners.set(firstLeader.name, module);
				} else if (pageDependOn && firstLeader === undefined) {
					pageDependOnScripts.set(module, pageDependOn);
				}
				/** @type {Map<string, string[]>} */
				const runs = new Map();
				for (const spec of specs) {
					if (spec.page) continue;
					const run = runs.get(spec.name);
					const key = `${spec.context}|${spec.request}`;
					if (run === undefined) runs.set(spec.name, [key]);
					else run.push(key);
				}
				/** @type {Set<string>} */
				const claimedNames = new Set();
				for (const [name, run] of runs) {
					if (claimTagEntryName(module, name, JSON.stringify(run))) {
						claimedNames.add(name);
					}
				}
				// What its files are read in, which the minimizers are told.
				const charset =
					/** @type {HtmlModuleBuildInfo} */ (module.buildInfo).charset || "";
				const { pageEntryCharsets } = getState(compilation);
				for (const name of claimedNames) {
					const known = pageEntryCharsets.get(name);
					if (known === undefined) {
						pageEntryCharsets.set(name, new Set([charset]));
					} else {
						known.add(charset);
					}
				}
				// The page's own chunk emits no JavaScript, so under HMR the first
				// script that runs carries it to the browser (see `afterChunks`).
				if (/** @type {NormalModule} */ (module).hot) {
					const leaderSpec = specs.find(
						(spec) => spec.leader && claimedNames.has(spec.name)
					);
					if (leaderSpec !== undefined) {
						hotPageLeaders.set(module, leaderSpec.name);
					} else if (pageDependOnScripts.has(module)) {
						const dependOn =
							/** @type {string[]} */
							(pageDependOnScripts.get(module));
						hotPageLeaders.set(module, dependOn[dependOn.length - 1]);
					}
				}
				await Promise.all(
					specs.map(async (spec) => {
						if (spec.page) {
							const claimed = pageRequests.get(spec.name);
							// The page holding the name is already an entry of its own:
							// a second link to it adds nothing, a second page cannot have it.
							if (claimed !== undefined) {
								if (claimed !== spec.request) {
									reportNameTaken(spec.name, claimed, spec.request);
								}
								return;
							}
							pageRequests.set(spec.name, spec.request);
						} else if (!claimedNames.has(spec.name)) {
							return;
						}
						const entryModule = await addEntry(spec);
						// A page entry webpack made for us holds that page alone; anything
						// else in it named the same and would be emitted over.
						if (spec.page) {
							const entry = compilation.entries.get(spec.name);
							if (entry && entry.dependencies.length !== 1) {
								reportNameTaken(
									spec.name,
									`entry "${spec.name}"`,
									spec.request
								);
								return;
							}
						}
						if (entryModule && entryModule.is("html")) {
							linkedPages.set(spec.name, entryModule);
							await processEntry(entryModule);
						}
					})
				);
			};
			// Seed with the HTML modules seen during make; linked pages are reached by
			// the recursion above. Sorted because they are tracked in build-completion
			// order, which the generated names must not depend on.
			const seeds = [...htmlModules].sort(compareModulesByIdentifier);
			// Every page is weighed before any entry is added, a page with a script
			// first: one without gives a stylesheet both share to its `dependOn` only
			// when no script already holds it.
			for (const seed of seeds) if (hasScript(seed)) collectPageSpecs(seed);
			for (const seed of seeds) collectPageSpecs(seed);
			/**
			 * Gives each page with no script of its own, and no entry point it
			 * depends on, a script running what `RuntimeEntryPlugin` adds: once every
			 * page has claimed its names, so none it asks for is taken from it.
			 * @returns {Promise<void>} resolves once they are added
			 */
			const addRuntimeScripts = async () => {
				const runtimeEntries =
					RuntimeEntryPlugin.getRuntimeEntries(compilation);
				if (runtimeEntries.length === 0) return;
				for (const page of processedPages) {
					if (hasScript(page) || pageDependOnScripts.has(page)) continue;
					if (getPageDependOn(page) !== undefined) continue;
					const names = getPageOnlyEntryNames(compilation, page);
					// A page an entry point depends on holds their runtime, which gets it:
					// the page loads its own entry's script too.
					if (names.length === 0) {
						const own = getPageEntryNames(compilation, page);
						if (
							own.length > 0 &&
							runtimeEntries.some((entry) =>
								own.every((name) => entry.filter(name, compilation))
							)
						) {
							pageDependOnScripts.set(page, own);
							if (/** @type {NormalModule} */ (page).hot) {
								hotPageLeaders.set(page, own[own.length - 1]);
							}
						}
						continue;
					}
					const wanted = runtimeEntries.filter((entry) =>
						names.every((name) => entry.filter(name, compilation))
					);
					if (wanted.length === 0) continue;
					const base = `${names[0]}.runtime`;
					let name = base;
					for (
						let index = 1;
						compilation.entries.has(name) || tagEntryOwners.has(name);
						index++
					) {
						name = `${base}${index}`;
					}
					const { runtime } = /** @type {EntryData} */ (
						compilation.entries.get(names[0])
					).options;
					for (const entry of wanted) {
						const dependency = RuntimeEntryPlugin.createDependency(entry, name);
						PAGE_ENTRY_DEPENDENCIES.add(dependency);
						await /** @type {Promise<void>} */ (
							new Promise((resolve, reject) => {
								compilation.addEntry(
									entry.context,
									dependency,
									{
										name,
										filename:
											compilation.options.output.chunkFilename || "[name].js",
										runtime
									},
									(err) => (err ? reject(err) : resolve())
								);
							})
						);
					}
					pageDependOnScripts.set(page, [name]);
					// Its next version reloads the page from the script it was given.
					if (/** @type {NormalModule} */ (page).hot) {
						hotPageLeaders.set(page, name);
						// Its stylesheets share that script's runtime, as a script's do.
						for (const spec of collectPageSpecs(page)) {
							if (!spec.stylesheet || spec.dependOn !== undefined) continue;
							const leader = stylesheetLeaders.get(spec.name);
							if (leader !== undefined && leader !== name) continue;
							const entry = compilation.entries.get(spec.name);
							// One with a runtime of its own, as `optimization.runtimeChunk` gives, keeps it.
							if (
								entry === undefined ||
								entry.options.dependOn ||
								entry.options.runtime !== undefined
							) {
								continue;
							}
							stylesheetLeaders.set(spec.name, name);
							spec.dependOn = [name];
							entry.options = { ...entry.options, dependOn: [name] };
						}
					}
				}
			};
			Promise.all(seeds.map(processEntry))
				.then(addRuntimeScripts)
				.then(() => {
					/** @type {Set<Module>} */
					const named = new Set();
					for (const seed of seeds) recordNames(seed, named);
					// A reused seal keeps the chunks' JS and CSS names and the page's place
					// in its reloading chunk; when either changes, it can't be reused.
					const namesKey = getPendingNamesKey(
						pendingNames,
						stylesheetEntries,
						hotPageLeaders
					);
					if (pendingNamesKeys.get(compiler) !== namesKey) {
						compilation._previousSeal = undefined;
					}
					pendingNamesKeys.set(compiler, namesKey);
					callback();
				}, callback);
		});

		// `csp` injects a `<meta http-equiv="Content-Security-Policy">` and
		// `integrity` resolves the SRI sentinels, both per page once its inline
		// content is final, so an entry's `html` can override them.

		// `"auto"` marks implicit enablement, the one case where loaders win over
		// the built-in type - see `applyExperimentsDefaults`.
		// TODO in the next major release: html defaults to `true`, drop this implicit-only fallback.
		const implicitlyEnabled = compiler.options.experiments.html === "auto";
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				if (implicitlyEnabled) {
					implicitTypeLoaderFallback(
						normalModuleFactory,
						PLUGIN_NAME,
						/\.html$/i,
						HTML_MODULE_TYPE
					);
				}
				const { htmlModules } = getState(compilation);
				/**
				 * Records HTML modules as they are built or restored, so `finishMake`
				 * creates their entries without scanning the whole module graph.
				 * @param {Module} module built or restored module
				 * @returns {void}
				 */
				const trackHtmlModule = (module) => {
					if (!module.is("html")) return;
					// enabled here, not on the compilation hook: an integrity build
					// with no html module must not load the generator
					if (anyIntegrity) {
						getHtmlGenerator().enableIntegritySentinels(compilation);
					}
					htmlModules.add(module);
				};
				compilation.hooks.succeedModule.tap(PLUGIN_NAME, trackHtmlModule);
				// only a watch build reuses the module graph and reads the mark
				if (compilation.compiler.watchMode) {
					getRequestKeepingTaps().add(trackHtmlModule);
				}
				compilation.hooks.stillValidModule.tap(PLUGIN_NAME, trackHtmlModule);

				// Resolve integrity and inline sentinels after `RealContentHashPlugin`,
				// so final bytes are in place. Only HTML pages carry them.

				// SRI takes effect only on a cross-origin subresource fetched with CORS,
				// so without `output.crossOriginLoading` the browser ignores `integrity`.
				// Warn once, rather than let a CDN deployment ship no-op attributes.
				if (anyIntegrity && !compilation.options.output.crossOriginLoading) {
					compilation.warnings.push(
						new (require("../errors/IntegrityWithoutCrossOriginWarning"))()
					);
				}
				compilation.hooks.processAssets.tapPromise(
					{
						name: PLUGIN_NAME,
						stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_HASH + 1
					},
					async (assets) => {
						const {
							htmlAssetOptions,
							htmlAssetBasePrefixes,
							htmlAssetEncodings,
							htmlAssetBoms,
							htmlAssetMarkerTexts,
							htmlAssetSentinels,
							htmlAssetHashes
						} = getState(compilation);
						if (htmlAssetOptions.size === 0) return;
						// `RealContentHashPlugin` renames a content-hashed page and moves its
						// asset info along, so the name kept there finds the page's options.
						/** @type {Set<string>} */
						const pages = new Set();
						let renamedAny = false;
						for (const oldName of htmlAssetHashes) {
							if (oldName in assets) pages.add(oldName);
							else renamedAny = true;
						}
						if (renamedAny) {
							for (const name of Object.keys(assets)) {
								const info = compilation.assetsInfo.get(name);
								if (info && info[EMITTED_NAME_INFO] !== undefined) {
									pages.add(name);
								}
							}
						}
						for (const name of pages) {
							const info = /** @type {AssetInfo} */ (
								compilation.assetsInfo.get(name)
							);
							const { [EMITTED_NAME_INFO]: emittedName, ...rest } = info;
							const oldName = /** @type {string} */ (emittedName);
							compilation.updateAsset(name, assets[name], () => rest);
							if (oldName === name || htmlAssetOptions.has(name)) continue;
							htmlAssetOptions.set(
								name,
								/** @type {OutputHtmlOptions} */
								(htmlAssetOptions.get(oldName))
							);
							const basePrefix = htmlAssetBasePrefixes.get(oldName);
							if (basePrefix !== undefined) {
								htmlAssetBasePrefixes.set(name, basePrefix);
							}
							const encoding = htmlAssetEncodings.get(oldName);
							if (encoding !== undefined) {
								htmlAssetEncodings.set(name, encoding);
							}
							if (htmlAssetBoms.has(oldName)) htmlAssetBoms.add(name);
							const markerText = htmlAssetMarkerTexts.get(oldName);
							if (markerText !== undefined) {
								htmlAssetMarkerTexts.set(name, markerText);
							}
							const sentinels = htmlAssetSentinels.get(oldName);
							if (sentinels !== undefined) {
								htmlAssetSentinels.set(name, sentinels);
							}
						}
						const hooks = HtmlModulesPlugin.getCompilationHooks(compilation);
						/** @type {Set<string>} */
						const inlinedFiles = new Set();
						// The pages that inlined each file, so an entry's own page alone frees it.
						/** @type {Map<string, Set<string>>} */
						const inliningPages = new Map();
						for (const name of Object.keys(assets)) {
							const pageOptions = htmlAssetOptions.get(name);
							if (pageOptions === undefined) continue;
							const { csp, integrity } = pageOptions;
							const HtmlGenerator = getHtmlGenerator();
							const { SENTINELS } = HtmlGenerator;
							const sentinels = htmlAssetSentinels.has(name)
								? /** @type {number} */ (htmlAssetSentinels.get(name))
								: SENTINELS.ALL;
							const markerText = htmlAssetMarkerTexts.get(name);
							// Most pages are final already. Leave their source unread unless a
							// late placeholder, a policy or a hook (including interceptors) needs it.
							if (
								!(
									sentinels &
									(SENTINELS.CHARSET | SENTINELS.INTEGRITY | SENTINELS.INLINE)
								) &&
								markerText === undefined &&
								!csp &&
								!hooks.injectTags.isUsed() &&
								!hooks.transformTags.isUsed() &&
								!hooks.transformHtml.isUsed() &&
								!hooks.htmlEmitted.isUsed()
							) {
								continue;
							}
							const source = assets[name].source();
							if (typeof source !== "string") continue;
							// The passes and hooks read the page without its byte order mark.
							const bom = htmlAssetBoms.has(name) ? "\uFEFF" : "";
							const content = bom ? source.slice(1) : source;
							// The page's own placeholder and marker text sits between the
							// parts, so the passes below never read it; it is put back after.
							const parts =
								markerText === undefined
									? [content]
									: content.split(markerText);
							// read once for the page: a part can lie inside its `<noscript>`
							const hasNoscript =
								(sentinels & SENTINELS.INLINE) !== 0 &&
								content.includes("__WEBPACK_HTML_INLINE__") &&
								/<noscript/i.test(content);
							for (let i = 0; i < parts.length; i++) {
								let part = parts[i];
								// The chunks' bytes are final here, so they decide each `charset`.
								if (sentinels & SENTINELS.CHARSET) {
									part = HtmlGenerator.resolveChunkCharsetSentinels(
										part,
										compilation
									);
								}
								// Sentinels are emitted whenever any page wants SRI, so a page
								// that doesn't drops them again here.
								if (
									sentinels & SENTINELS.INTEGRITY &&
									part.includes("__WEBPACK_HTML_INTEGRITY__")
								) {
									part = isIntegrityEnabled(integrity)
										? getHtmlGenerator().resolveChunkIntegritySentinels(
												part,
												compilation,
												/** @type {HtmlIntegrity} */ (integrity)
											)
										: getHtmlGenerator().stripChunkIntegritySentinels(
												part,
												compilation
											);
								}
								if (
									sentinels & SENTINELS.INLINE &&
									part.includes("__WEBPACK_HTML_INLINE__")
								) {
									/** @type {Set<string>} */
									const inlinedHere = new Set();
									part = getHtmlGenerator().resolveChunkInlineSentinels(
										part,
										compilation,
										name,
										inlinedHere,
										htmlAssetBasePrefixes.get(name),
										htmlAssetEncodings.get(name),
										hasNoscript
									);
									for (const file of inlinedHere) {
										inlinedFiles.add(file);
										const pages = inliningPages.get(file);
										if (pages === undefined) {
											inliningPages.set(file, new Set([name]));
										} else {
											pages.add(name);
										}
									}
								}
								parts[i] = part;
							}
							let resolved = parts.join("_");
							// `injectTags`, `transformTags` and CSP all run over a single parse:
							// collect the tags and anchors once, let the hooks act, then render
							// every edit in one pass.
							const injected = await hooks.injectTags.promise([], {
								outputName: name,
								html: resolved
							});
							const transformTags = hooks.transformTags.taps.length > 0;
							if (injected.length > 0 || transformTags || csp) {
								const model = getHtmlGenerator().collectHtml(resolved);
								getHtmlGenerator().addInjectedTags(model, injected);
								if (transformTags) {
									await hooks.transformTags.promise(model.tags, {
										outputName: name,
										html: resolved
									});
								}
								resolved = getHtmlGenerator().renderHtml(
									resolved,
									model,
									csp,
									htmlAssetEncodings.get(name)
								);
							}
							// Final, fully-resolved HTML - let plugins transform it (minify,
							// inject a CSP meta, rewrite tags) before it is written.
							resolved = await hooks.transformHtml.promise(resolved, {
								outputName: name
							});
							if (resolved !== content) {
								compilation.updateAsset(name, new RawSource(bom + resolved));
							}
							await hooks.htmlEmitted.promise({ outputName: name });
						}
						// An inlined chunk file is dead weight once nothing else references
						// it by URL (another page's tag, or the runtime's async chunk map);
						// a content-hashed filename makes a substring hit a real reference.
						/** @type {Set<string>} */
						const deletionCandidates = new Set(inlinedFiles);
						// A configured entry's file stays unless only that entry's own pages
						// inlined it: a page that took it in by name does not own it.
						if (deletionCandidates.size > 0) {
							for (const [name, entry] of compilation.entries) {
								if (
									entry.dependencies.every(
										(dependency) =>
											PAGE_ENTRY_DEPENDENCIES.has(dependency) ||
											GLOBAL_ENTRY_DEPENDENCIES.has(dependency) ||
											RuntimeEntryPlugin.isRuntimeEntryDependency(dependency)
									)
								) {
									continue;
								}
								const entrypoint = compilation.entrypoints.get(name);
								if (entrypoint === undefined) continue;
								/** @type {Set<string>} */
								const ownFiles = new Set();
								// The entry's own page is one of its chunks' auxiliary files.
								/** @type {Set<string>} */
								const ownPages = new Set();
								for (const chunk of entrypoint.chunks) {
									for (const file of chunk.files) ownFiles.add(file);
									for (const file of chunk.auxiliaryFiles) ownPages.add(file);
								}
								for (const file of ownFiles) {
									const pages = inliningPages.get(file);
									if (pages === undefined) continue;
									for (const page of pages) {
										if (!ownPages.has(page)) {
											deletionCandidates.delete(file);
											break;
										}
									}
								}
							}
						}
						// Materialize each other asset's source once (it can be expensive to
						// render) and test all candidates against it, rather than
						// re-materializing every asset per candidate.
						if (deletionCandidates.size > 0) {
							/** @type {Set<string>} */
							const stillReferenced = new Set();
							/** @type {string[]} */
							const pending = [];
							// The page's banner names an inlined chunk's license file, whose
							// default name (`[file].LICENSE.txt`) holds the chunk's own name
							// without referencing the chunk.
							/** @type {Map<string, string>} */
							const licenses = new Map();
							// how a page may name each candidate by url
							/** @type {Map<string, Set<string>>} */
							const urlForms = new Map();
							for (const file of deletionCandidates) {
								urlForms.set(file, getHtmlGenerator().getFileUrlForms(file));
								const info = compilation.assetsInfo.get(file);
								const license = info && info.related && info.related.license;
								if (typeof license === "string") {
									licenses.set(file, license);
								}
							}
							/**
							 * @param {string} name asset whose source may name a candidate
							 */
							const markReferenced = (name) => {
								const source = compilation.assets[name].source();
								if (typeof source !== "string") return;
								for (const file of deletionCandidates) {
									if (stillReferenced.has(file)) continue;
									const license = licenses.get(file);
									const text =
										license === undefined || !source.includes(license)
											? source
											: source.split(license).join("");
									let referenced = false;
									for (const form of /** @type {Set<string>} */ (
										urlForms.get(file)
									)) {
										if (text.includes(form)) {
											referenced = true;
											break;
										}
									}
									if (referenced) {
										stillReferenced.add(file);
										pending.push(file);
									}
								}
							};
							for (const name of Object.keys(compilation.assets)) {
								if (
									deletionCandidates.has(name) ||
									stillReferenced.size === deletionCandidates.size
								) {
									continue;
								}
								markReferenced(name);
							}
							// A kept candidate can reference another through its async chunk
							// map, so follow each until nothing new is kept.
							while (pending.length > 0) {
								markReferenced(/** @type {string} */ (pending.pop()));
							}
							for (const file of deletionCandidates) {
								if (stillReferenced.has(file)) continue;
								// Deleting an asset deletes its related ones, but the license
								// file stays: the page's banner names it now.
								if (licenses.has(file)) {
									compilation.updateAsset(
										file,
										(source) => source,
										(info) => ({
											...info,
											related: { ...(info && info.related), license: undefined }
										})
									);
								}
								compilation.deleteAsset(file);
							}
						}
					}
				);

				// A page-only entry runs no script, its scripts are entries that run a
				// global entry (`EntryPlugin` with no `name`) themselves. Given it, the
				// page would emit a script nothing loads, clashing with `output.html`'s.
				/**
				 * Move the global entry's dependencies into each script entry, as page-only entries run none.
				 * @returns {void}
				 */
				const moveGlobalEntries = () => {
					const { globalEntry } = compilation;
					if (
						globalEntry.dependencies.length === 0 &&
						globalEntry.includeDependencies.length === 0
					) {
						return;
					}
					/** @type {Set<string>} */
					const pageOnly = new Set();
					for (const page of getState(compilation).htmlModules) {
						for (const name of getPageOnlyEntryNames(compilation, page)) {
							pageOnly.add(name);
						}
					}
					if (pageOnly.size === 0) return;
					for (const dependency of [
						...globalEntry.dependencies,
						...globalEntry.includeDependencies
					]) {
						GLOBAL_ENTRY_DEPENDENCIES.add(dependency);
					}
					for (const [name, data] of compilation.entries) {
						if (pageOnly.has(name)) continue;
						// After what a `RuntimeEntryPlugin` added, which runs first.
						let leading = 0;
						while (
							leading < data.dependencies.length &&
							RuntimeEntryPlugin.isRuntimeEntryDependency(
								data.dependencies[leading]
							)
						) {
							leading++;
						}
						data.dependencies.splice(leading, 0, ...globalEntry.dependencies);
						data.includeDependencies.unshift(
							...globalEntry.includeDependencies
						);
					}
					globalEntry.dependencies.length = 0;
					globalEntry.includeDependencies.length = 0;
				};
				compilation.hooks.beforeChunks.tap(PLUGIN_NAME, moveGlobalEntries);

				// An HTML entry page is a module no loaded runtime holds, so an edit to it
				// updated nothing. In its first script's chunk its next version runs and
				// reloads the page, as Vite does.
				compilation.hooks.afterChunks.tap(PLUGIN_NAME, () => {
					// a reused seal copied the chunk graph this changed, and skipped
					// `beforeChunks`: its entries still show the move as undone
					if (compilation._sealReused) {
						moveGlobalEntries();
						return;
					}
					const { hotPageLeaders, htmlModules } = getState(compilation);
					const { chunkGraph } = compilation;
					// A page-only entry runs no JavaScript: modules its HTML pulls in
					// for their asset or URL side need no wrapper in that chunk.
					for (const page of htmlModules) {
						if (hotPageLeaders.has(page)) continue;
						const markupEntries = new Set(
							getPageOnlyEntryNames(compilation, page)
						);
						if (markupEntries.size === 0) continue;
						// A page that is also a library keeps its JavaScript, so only the
						// chunks of its page-only names drop it.
						const keepsJavaScript =
							getStandalonePageOnlyEntry(compilation, page) === undefined;
						// An unextracted page is a JavaScript string, the whole of its chunk.
						if (keepsJavaScript && !page.getSourceTypes().has(HTML_TYPE)) {
							continue;
						}
						for (const pageChunk of chunkGraph.getModuleChunksIterable(page)) {
							// A chunk another entry or an async group also loads still runs
							// that one's JavaScript, which may require these modules.
							if (!isMarkupChunk(pageChunk, markupEntries)) continue;
							if (keepsJavaScript) {
								chunkGraph.setChunkModuleSourceTypes(
									pageChunk,
									page,
									HTML_TYPES
								);
							}
							// Startup code a global entry adds runs there as JavaScript too.
							let markupOnly = true;
							for (const entryModule of chunkGraph.getChunkEntryModulesIterable(
								pageChunk
							)) {
								if (entryModule !== page) markupOnly = false;
							}
							if (!markupOnly) continue;
							for (const module of chunkGraph.getChunkModulesIterable(
								pageChunk
							)) {
								if (module === page) continue;
								const sourceTypes = chunkGraph.getChunkModuleSourceTypes(
									pageChunk,
									module
								);
								if (!sourceTypes.has(JAVASCRIPT_TYPE)) continue;
								const next = new Set(sourceTypes);
								next.delete(JAVASCRIPT_TYPE);
								if (next.size > 0) {
									chunkGraph.setChunkModuleSourceTypes(pageChunk, module, next);
								}
							}
						}
					}
					for (const [page, leaderName] of hotPageLeaders) {
						// An unextracted page is a string, with no document of its own to reload.
						if (
							!chunkGraph.isEntryModule(page) ||
							!page.getSourceTypes().has(HTML_TYPE)
						) {
							continue;
						}
						const entrypoint = /** @type {Entrypoint} */ (
							compilation.entrypoints.get(leaderName)
						);
						const chunk = entrypoint.getEntrypointChunk();
						// Overridden in its chunks, a page-only name still emits no
						// JavaScript; a library's keeps the exports it was asked for.
						const standalone =
							getStandalonePageOnlyEntry(compilation, page) !== undefined;
						const markupEntries = new Set(
							getPageOnlyEntryNames(compilation, page)
						);
						for (const pageChunk of chunkGraph.getModuleChunksIterable(page)) {
							if (standalone || isMarkupChunk(pageChunk, markupEntries)) {
								chunkGraph.setChunkModuleSourceTypes(
									pageChunk,
									page,
									HTML_TYPES
								);
							}
						}
						// A page holding the runtime it reloads from already starts in it, and
						// keeps its own types there: its markup and its JavaScript.
						if (chunkGraph.isEntryModuleInChunk(page, chunk)) continue;
						chunkGraph.connectChunkAndModule(chunk, page);
						// The page runs first: a library exports the chunk's last entry module,
						// which stays the script's.
						const scripts = [
							...chunkGraph.getChunkEntryModulesWithChunkGroupIterable(chunk)
						];
						for (const [script] of scripts) {
							chunkGraph.disconnectChunkAndEntryModule(chunk, script);
						}
						chunkGraph.connectChunkAndEntryModule(chunk, page, entrypoint);
						for (const [script, group] of scripts) {
							chunkGraph.connectChunkAndEntryModule(
								chunk,
								script,
								/** @type {Entrypoint} */ (group)
							);
						}
						chunkGraph.setChunkModuleSourceTypes(chunk, page, JAVASCRIPT_TYPES);
					}
				});

				// There is no entry-level `cssFilename`: Compilation flows
				// `options.filename` only to `chunk.filenameTemplate`, which drives JS
				// emit. So set `chunk.cssFilenameTemplate` here, once chunks exist.
				compilation.hooks.afterChunks.tap(PLUGIN_NAME, () => {
					const { stylesheetEntries, pendingNames } = getState(compilation);
					if (pendingNames.size === 0) return;
					const { chunkGraph } = compilation;
					const outputOptions = compilation.options.output;
					const jsExtension = outputOptions.module ? ".mjs" : ".js";
					// Claimed in the order the pages recorded them, which is the
					// documents' order rather than their builds'.
					const takenJsNames = new Set(compilation.entries.keys());
					const takenCssNames = new Set(takenJsNames);
					/** @type {Map<string, number>} */
					const nextJsIndex = new Map();
					/** @type {Map<string, number>} */
					const nextCssIndex = new Map();
					// An extracted entry emits nothing under its own synthetic name, so
					// that name never stands in the way of the one its tag asks for.
					for (const entryName of pendingNames.keys()) {
						takenJsNames.delete(entryName);
						takenCssNames.delete(entryName);
					}
					for (const {
						freeName,
						keepsJsName,
						jsTemplate
					} of pendingNames.values()) {
						if (freeName === undefined) continue;
						// A page-only entry emits nothing of its own, so its name is free for
						// the entries extracted from it - `app.html` keeps `app.js`.
						if (keepsJsName) {
							// Its kept runtime emits under a fixed path's stem, not its name;
							// a function's path is only known at emit, and checked there.
							if (typeof jsTemplate === "string") {
								const stem = getFixedTemplateStem(jsTemplate);
								if (stem) takenJsNames.add(stem);
							}
						} else {
							takenJsNames.delete(freeName);
						}
						takenCssNames.delete(freeName);
					}
					for (const [
						entryName,
						{ base, jsTemplate, freeName, keepsJsName }
					] of pendingNames) {
						const entrypoint = compilation.entrypoints.get(entryName);
						if (!entrypoint) continue;
						const chunk = entrypoint.getEntrypointChunk();
						if (!chunk) continue;
						// A stylesheet entry emits no JavaScript, so it claims no JS name and
						// leaves that one to a `<script src>` of the same basename.
						const emitsCss = stylesheetEntries.has(entryName);
						if (!emitsCss) {
							// `output.filename` named after the tag's url, the way an entry
							// point is named. `Compilation` set it from the placeholder above.
							const name = claimName(base, takenJsNames, nextJsIndex);
							// a reused seal keeps the copied name, which a split may have set,
							// but binds a runtime-avoiding one to this build's runtime chunk
							if (
								!compilation._sealReused ||
								(typeof chunk.filenameTemplate === "function" &&
									runtimeAvoidingTemplates.has(chunk.filenameTemplate))
							) {
								chunk.filenameTemplate =
									keepsJsName && typeof jsTemplate === "function"
										? getRuntimeAvoidingTemplate(
												jsTemplate,
												jsExtension,
												name,
												/** @type {Entrypoint} */ (
													compilation.entrypoints.get(
														/** @type {string} */ (freeName)
													)
												).getEntrypointChunk(),
												takenJsNames
											)
										: getEntryTemplate(jsTemplate, jsExtension, name);
							}
						}
						// CSS names are decided before chunks are optimized; a reused seal
						// copied them with the chunks, and its graph is already optimized
						if (compilation._sealReused) continue;
						// A `<script src>` whose chunk carries no CSS claims no CSS name, so
						// a `<link>` of the same basename still gets the plain one.
						if (
							!emitsCss &&
							!getCssModulesPlugin().chunkHasCss(chunk, chunkGraph)
						) {
							continue;
						}
						chunk.cssFilenameTemplate = getEntryTemplate(
							outputOptions.cssFilename,
							".css",
							claimName(base, takenCssNames, nextCssIndex)
						);
					}
				});
				compilation.dependencyTemplates.set(
					StaticExportsDependency,
					new StaticExportsDependency.Template()
				);
				// HtmlParser uses `ConstDependency` to insert ` type="module"` into a
				// rewritten `<script>` under `output.module`; its template has to be
				// registered for the HTML generator to run that insertion.
				compilation.dependencyTemplates.set(
					ConstDependency,
					new ConstDependency.Template()
				);
				// registered when the first html module is prepared, so a build
				// without html never loads these dependency classes
				normalModuleFactory.hooks.prepareModuleType
					.for(HTML_MODULE_TYPE)
					.tap(PLUGIN_NAME, () => {
						const HtmlSourceDependency = require("../dependencies/html/HtmlSourceDependency");
						const HtmlEntryDependency = require("../dependencies/html/HtmlEntryDependency");
						const HtmlInlineScriptDependency = require("../dependencies/html/HtmlInlineScriptDependency");
						const HtmlInlineStyleDependency = require("../dependencies/html/HtmlInlineStyleDependency");
						const HtmlInlineHtmlDependency = require("../dependencies/html/HtmlInlineHtmlDependency");
						const HtmlCssModuleDependency = require("../dependencies/html/HtmlCssModuleDependency");
						const HtmlCssModuleNamesDependency = require("../dependencies/html/HtmlCssModuleNamesDependency");

						// A linked stylesheet's names, read by the page that links it to
						// rewrite its `class` and `id` (a weak edge, adding no chunk).
						compilation.dependencyFactories.set(
							HtmlCssModuleDependency,
							normalModuleFactory
						);
						compilation.dependencyTemplates.set(
							HtmlCssModuleDependency,
							new HtmlCssModuleDependency.Template()
						);
						compilation.dependencyTemplates.set(
							HtmlCssModuleNamesDependency,
							new HtmlCssModuleNamesDependency.Template()
						);

						compilation.dependencyFactories.set(
							HtmlSourceDependency,
							normalModuleFactory
						);
						compilation.dependencyTemplates.set(
							HtmlSourceDependency,
							new HtmlSourceDependency.Template()
						);
						compilation.dependencyFactories.set(
							HtmlEntryDependency,
							normalModuleFactory
						);
						compilation.dependencyTemplates.set(
							HtmlEntryDependency,
							new HtmlEntryDependency.Template()
						);
						// Inline `<script>` content becomes its own entry through a
						// `data:text/javascript,...` request, the same pipeline as
						// `<script src>`; the template then rewrites the tag.
						compilation.dependencyFactories.set(
							HtmlInlineScriptDependency,
							normalModuleFactory
						);
						compilation.dependencyTemplates.set(
							HtmlInlineScriptDependency,
							new HtmlInlineScriptDependency.Template()
						);
						// Inline `<style>` content goes through the CSS pipeline as a
						// `data:text/css` module; the template reads the processed text
						// from the `css-text` code-generation channel.
						compilation.dependencyFactories.set(
							HtmlInlineStyleDependency,
							normalModuleFactory
						);
						compilation.dependencyTemplates.set(
							HtmlInlineStyleDependency,
							new HtmlInlineStyleDependency.Template()
						);
						// `<iframe srcdoc>` content is routed back through the HTML
						// pipeline as a `data:text/html` module; the template reads the
						// processed HTML from the nested module's `html` channel.
						compilation.dependencyFactories.set(
							HtmlInlineHtmlDependency,
							normalModuleFactory
						);
						compilation.dependencyTemplates.set(
							HtmlInlineHtmlDependency,
							new HtmlInlineHtmlDependency.Template()
						);
					});
				preloadModuleType(normalModuleFactory, PLUGIN_NAME, [
					[HTML_MODULE_TYPE, [getHtmlParser]]
				]);

				normalModuleFactory.hooks.createModuleClass
					.for(HTML_MODULE_TYPE)
					.tap(
						PLUGIN_NAME,
						(createData, _resolveData) => new HtmlModule(createData)
					);
				normalModuleFactory.hooks.createParser
					.for(HTML_MODULE_TYPE)
					.tap(PLUGIN_NAME, (parserOptions) => {
						compiler.validate(
							() => getSchema("HtmlParserOptions"),
							parserOptions,
							parserValidationOptions,
							(options) =>
								require("../../schemas/plugins/HtmlParserOptions.check")(
									options
								)
						);
						return new (getHtmlParser.loaded())(parserOptions);
					});

				normalModuleFactory.hooks.createGenerator
					.for(HTML_MODULE_TYPE)
					.tap(PLUGIN_NAME, (generatorOptions) => {
						compiler.validate(
							() => getSchema("HtmlGeneratorOptions"),
							generatorOptions,
							generatorValidationOptions,
							(options) =>
								require("../../schemas/plugins/HtmlGeneratorOptions.check")(
									options
								)
						);
						return new (getHtmlGenerator())(
							generatorOptions,
							compilation.moduleGraph,
							// A page a script carries under HMR runs there as JavaScript.
							(module) =>
								!getState(compilation).hotPageLeaders.has(module) &&
								getStandalonePageOnlyEntry(compilation, module) !== undefined
						);
					});

				NormalModule.getCompilationHooks(compilation).processResult.tap(
					PLUGIN_NAME,
					(result, module) => {
						if (module.is("html")) {
							const bytes = result[0];
							// before the byte order mark is removed, which decides the encoding
							if (Buffer.isBuffer(bytes) && mayHaveOtherEncoding(bytes)) {
								const { getDocumentEncoding: getEncoding, decodeDocument } =
									getDocumentEncoding();
								const encoding = getEncoding(bytes);
								if (encoding !== undefined) {
									// read so its bytes are written back as they are
									result = /** @type {typeof result} */ ([
										decodeDocument(bytes, encoding),
										...result.slice(1)
									]);
									/** @type {HtmlModuleBuildInfo} */ (
										module.buildInfo
									).charset = encoding;
								}
							}
							const withoutBOM = removeBOMFromResult(result);
							// a UTF-8 BOM is a page's encoding declaration, so its file keeps it
							if (withoutBOM !== result) {
								const buildInfo = /** @type {HtmlModuleBuildInfo} */ (
									module.buildInfo
								);
								buildInfo.bom = true;
								buildInfo.charset = UTF8;
							}
							return withoutBOM;
						}

						return result;
					}
				);

				// WHY: emit extracted `.html` files for any HTML module that opted in.
				// `HtmlGenerator#_shouldExtract` computes that opt-in -
				// `module.generator.html.extract: true` always extracts, `false` never,
				// and unset extracts only a compilation entry - and the iteration below
				// picks up only modules whose generator reported the `html` source type,
				// so that decision is honoured implicitly. The filename comes from
				// `output.htmlFilename` for initial chunks and `output.htmlChunkFilename`
				// otherwise, mirroring the CSS pipeline, and the path data follows the
				// asset-module pattern with `chunk` deliberately left out, so `[name]`
				// resolves to the HTML source's basename rather than the chunk's.

				// `renderManifest` runs per `(chunk, module)`, but resolved content and
				// its hash depend only on the module source, so memoize. Scoped to this
				// compilation, since resolution embeds chunk filenames.
				/** @type {WeakMap<Source, { resolvedContent: string, contentHash: string, fragmentContent: string | undefined }>} */
				const resolvedSentinelHashCache = new WeakMap();
				/** @type {WeakMap<Source, { resolvedContent: string, contentHash: string, fragmentContent: string | undefined }>} */
				const fallbackFragmentHashCache = new WeakMap();
				/** @type {WeakMap<Source, { resolvedContent: string, contentHash: string, fragmentContent: string | undefined }>} */
				const functionFragmentHashCache = new WeakMap();

				/**
				 * Computes an HTML page's emitted filename, chunk-URL-resolved content and
				 * content hash. Links to other pages stay sentinels, so a page's filename
				 * never depends on the filenames of the pages it links to.
				 * @param {NormalModule} module the page's html module
				 * @param {Chunk} chunk chunk the page is emitted from
				 * @returns {{ resolvedContent: string, contentHash: string, filename: string, info: AssetInfo, data: CodeGenerationResultData | undefined } | undefined} the page's emit, or `undefined` when it generates no html
				 */
				const computePageEmit = (module, chunk) => {
					const { chunkGraph } = compilation;
					const outputOptions = compilation.options.output;
					const codeGenResult = /** @type {CodeGenerationResults} */ (
						compilation.codeGenerationResults
					).get(module, chunk.runtime);
					const placeholderSource = codeGenResult.sources.get(HTML_TYPE);
					if (!placeholderSource) return undefined;
					const filenameTemplate = /** @type {TemplatePath} */ (
						HtmlModulesPlugin.getChunkFilenameTemplate(chunk, outputOptions)
					);
					const useFallback =
						typeof filenameTemplate === "function" ||
						/\[(?:contenthash|hash)(?::[^\]]+)?\]/i.test(filenameTemplate);
					const hashCache =
						typeof filenameTemplate === "function"
							? functionFragmentHashCache
							: useFallback
								? fallbackFragmentHashCache
								: resolvedSentinelHashCache;
					let cached = hashCache.get(placeholderSource);
					if (cached === undefined) {
						// Resolve chunk-URL sentinels before hashing, so the page's
						// `[contenthash]` tracks the referenced chunks. An inlined chunk has
						// no URL, so its sentinel carries the chunk content hash instead.

						// Asset URL sentinels resolve here rather than in `template.apply`,
						// which would race with asset-module codegen.
						const { charset: encoding, bom } =
							/** @type {HtmlModuleBuildInfo} */ (module.buildInfo);
						const HtmlGenerator = getHtmlGenerator();
						const { SENTINELS } = HtmlGenerator;
						const sentinels = HtmlGenerator.getSentinels(codeGenResult.data);
						let resolvedContent = /** @type {string} */ (
							placeholderSource.source()
						);
						const dependOn =
							getState(compilation).pageDependOnScripts.get(module);
						if (dependOn !== undefined) {
							resolvedContent = addDependOnScripts(
								resolvedContent,
								compilation,
								dependOn
							);
						}
						if (sentinels & SENTINELS.CHUNK_URL || dependOn !== undefined) {
							resolvedContent = HtmlGenerator.resolveChunkUrlSentinels(
								resolvedContent,
								compilation,
								false,
								encoding
							);
						}
						if (sentinels & SENTINELS.INLINE) {
							resolvedContent = HtmlGenerator.embedInlineChunkHashes(
								resolvedContent,
								compilation
							);
						}
						if (sentinels & SENTINELS.ASSET_URL) {
							resolvedContent = HtmlGenerator.resolveAssetUrlSentinels(
								resolvedContent,
								compilation,
								false,
								encoding
							);
						}
						const fragmentContent =
							typeof filenameTemplate === "function"
								? resolvedContent
								: undefined;
						if (useFallback && sentinels & SENTINELS.FRAGMENT) {
							resolvedContent =
								HtmlGenerator.resolveFragmentSentinels(resolvedContent);
						}
						cached = {
							resolvedContent,
							fragmentContent,
							// the byte order mark is written back later, but is part of the page
							contentHash: HtmlModulesPlugin.computeContentHash(
								bom ? `\uFEFF${resolvedContent}` : resolvedContent,
								outputOptions
							)
						};
						hashCache.set(placeholderSource, cached);
					}
					const resource = module.getResource() || module.resource;
					// A page is named after its own path, unless it asked for a name; a
					// synthetic `output.html` entry has none, so its entry names it.
					const requestedPageName = chunk.name
						? getState(compilation).pageNames.get(chunk.name)
						: undefined;
					const sourceFilename =
						requestedPageName ||
						(resource.startsWith("data:text/html") && chunk.name
							? chunk.name
							: toTemplateSourceFileName(
									makePathsRelative(
										compiler.context,
										resource,
										compiler.root
									).replace(/^\.\//, ""),
									compilation
								));
					let usesContentHash = false;
					/** @type {TemplatePath} */
					const trackedTemplate =
						typeof filenameTemplate === "function"
							? (data, assetInfo) => {
									// A content-dependent filename cannot be decided again after
									// fragment rewriting without changing the hash it depends on.
									const trackedData = new Proxy(data, {
										get(target, property, receiver) {
											if (property === "contentHash") usesContentHash = true;
											return Reflect.get(target, property, receiver);
										},
										getOwnPropertyDescriptor(target, property) {
											if (property === "contentHash") usesContentHash = true;
											return Reflect.getOwnPropertyDescriptor(target, property);
										}
									});
									const template = filenameTemplate(trackedData, assetInfo);
									if (/\[(?:contenthash|hash)(?::[^\]]+)?\]/i.test(template)) {
										usesContentHash = true;
									}
									return template;
								}
							: filenameTemplate;
					const { path: filename, info } = compilation.getPathWithInfo(
						trackedTemplate,
						{
							module,
							runtime: chunk.runtime,
							chunkGraph,
							contentHash: cached.contentHash,
							contentHashType: HTML_TYPE,
							filename: sourceFilename,
							hash: compilation.hash
						}
					);
					return {
						resolvedContent:
							typeof filenameTemplate === "function" &&
							!usesContentHash &&
							cached.fragmentContent !== undefined
								? cached.fragmentContent
								: cached.resolvedContent,
						contentHash: cached.contentHash,
						filename,
						info,
						data: codeGenResult.data
					};
				};

				/** @type {Map<string, string>} */
				const htmlPageFilenameCache = new Map();
				/**
				 * Emitted filename of a linked `type: "html"` page, read from the page's
				 * own entry chunk so chunk render order cannot affect it.
				 * @param {string} entryName entry name of the linked page
				 * @returns {string} the page's emitted filename, `"data:,"` when it has none
				 */
				const computePageFilenameByEntry = (entryName) => {
					const cached = htmlPageFilenameCache.get(entryName);
					if (cached !== undefined) return cached;
					let filename = "data:,";
					const entrypoint = compilation.entrypoints.get(entryName);
					const chunk = entrypoint && entrypoint.getEntrypointChunk();
					if (chunk) {
						const modules =
							compilation.chunkGraph.getOrderedChunkModulesIterableBySourceType(
								chunk,
								HTML_TYPE,
								compareModulesByFullName(compilation.compiler)
							);
						const module =
							modules &&
							/** @type {IteratorResult<NormalModule, undefined>} */
							(modules[Symbol.iterator]().next()).value;
						if (module) {
							const emit = computePageEmit(module, chunk);
							if (emit) filename = emit.filename;
						}
					}
					htmlPageFilenameCache.set(entryName, filename);
					return filename;
				};

				// `[chunkhash]` names a file, so it changes with what the pages loading
				// it read it in, which can add `@charset` to a stylesheet.
				compilation.hooks.chunkHash.tap(PLUGIN_NAME, (chunk, hash) => {
					const { pageEntryCharsets } = getState(compilation);
					if (pageEntryCharsets.size === 0) return;
					const charsets = [
						...getPageCharsets(chunk, pageEntryCharsets)
					].filter((charset) => charset !== null && charset !== UTF8);
					// "" stands for a page declaring no charset webpack reads
					if (charsets.length > 0) {
						hash.update(`page-charset:${charsets.sort().join(",")}`);
					}
				});

				// A file is read in the charset of the pages loading it, which its
				// asset info names for the minimizers; one in another charset than
				// UTF-8 is told it is UTF-8 where it reads otherwise.
				compilation.hooks.processAssets.tap(
					{
						name: PLUGIN_NAME,
						stage: Compilation.PROCESS_ASSETS_STAGE_PRE_PROCESS
					},
					(assets) => {
						const { pageEntryCharsets } = getState(compilation);
						if (pageEntryCharsets.size === 0) return;
						for (const chunk of compilation.chunks) {
							const charsets = getPageCharsets(chunk, pageEntryCharsets);
							const charset = getReadCharset(charsets);
							for (const file of chunk.files) {
								if (!(file in assets)) continue;
								const source = assets[file];
								const addRule =
									CSS_FILE_REGEXP.test(file) &&
									needsCharsetRule(source, charsets);
								if (!addRule && charset === null) continue;
								compilation.updateAsset(
									file,
									addRule
										? new ConcatSource(UTF8_CHARSET_RULE, source)
										: source,
									charset === null ? {} : { charset }
								);
							}
						}
					}
				);

				// A page that started with a UTF-8 byte order mark gets it back after
				// the minimizers and before `RealContentHashPlugin`, which hashes it too.
				compilation.hooks.processAssets.tap(
					{
						name: PLUGIN_NAME,
						stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_HASH - 1
					},
					(assets) => {
						for (const name of getState(compilation).htmlAssetBoms) {
							if (!(name in assets)) continue;
							const content = assets[name].source();
							if (typeof content !== "string") continue;
							compilation.updateAsset(name, new RawSource(`\uFEFF${content}`));
						}
					}
				);

				// A page in another encoding is worked on as text and written in its
				// encoding once every step that reads the text is done.
				compilation.hooks.processAssets.tap(
					{
						name: PLUGIN_NAME,
						stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_HASH + 2
					},
					(assets) => {
						const { htmlAssetEncodings } = getState(compilation);
						for (const [name, encoding] of htmlAssetEncodings) {
							if (!(name in assets)) continue;
							const content = assets[name].source();
							if (typeof content !== "string") continue;
							compilation.updateAsset(
								name,
								new RawSource(
									getDocumentEncoding().encodeDocument(content, encoding)
								)
							);
						}
					}
				);

				compilation.hooks.renderManifest.tap(
					PLUGIN_NAME,
					(result, { chunk }) => {
						// HMR's `HotUpdateChunk`s reach this hook but are not output chunks,
						// so extracting `.html` for them would emit stray hot-update files.
						// `CssModulesPlugin` early-returns for the same reason.
						if (chunk.isHotUpdate()) return result;
						const { chunkGraph } = compilation;
						const modules =
							chunkGraph.getOrderedChunkModulesIterableBySourceType(
								chunk,
								HTML_TYPE,
								compareModulesByFullName(compilation.compiler)
							);
						if (!modules) return result;
						const outputOptions = compilation.options.output;
						for (const module of modules) {
							const normalModule = /** @type {NormalModule} */ (module);
							// WHY: an `<iframe srcdoc>` module exposes `html` only so that
							// `HtmlInlineHtmlDependency` can write the processed markup back
							// into the host attribute; it is never a standalone page.
							// `generator.extract: "inline"` marks it so no `.html` file is
							// emitted - without it they would collide on the `data:text/html`
							// to chunk-name path, every srcdoc module in a chunk emitting
							// `<chunk>.html`. An O(1) flag check rather than a scan.
							const generatorOptions =
								/** @type {HtmlGeneratorOptions | undefined} */
								(normalModule.generatorOptions);
							if (generatorOptions && generatorOptions.extract === "inline") {
								continue;
							}

							const emit = computePageEmit(normalModule, chunk);
							if (!emit) continue;
							const { resolvedContent, contentHash, filename, info } = emit;

							// Resolve the remaining `[webpack/auto]` placeholders against the
							// emitted page's own location, so URLs stay relative to `output.path`
							// from a subdirectory. A relative `<base href>` prepends `../`s.
							const basePrefix =
								/** @type {HtmlModuleBuildInfo} */ (normalModule.buildInfo)
									.baseUrlPrefix || "";
							const undoPath =
								basePrefix + getUndoPath(filename, outputOptions.path, false);
							// Resolve linked-page sentinels before the undo path, so the href is
							// relative to this page. Its own marker text stays hidden until
							// `processAssets` has resolved the markers webpack wrote.
							const { SENTINELS } = getHtmlGenerator();
							// The scripts a page with none of its own loads carry URLs and,
							// with SRI, integrity sentinels the page's own render did not write.
							const pageSentinels =
								getHtmlGenerator().getSentinels(emit.data) |
								(getState(compilation).pageDependOnScripts.has(normalModule)
									? SENTINELS.CHUNK_URL |
										SENTINELS.PUBLIC_PATH |
										SENTINELS.INTEGRITY
									: 0);
							let pageContent =
								pageSentinels & SENTINELS.PAGE_URL
									? getHtmlGenerator().resolveHtmlPageUrlSentinels(
											resolvedContent,
											computePageFilenameByEntry
										)
									: resolvedContent;
							// Two pages written to one name hold both their sentinels.
							const { htmlAssetSentinels } = getState(compilation);
							htmlAssetSentinels.set(
								filename,
								(htmlAssetSentinels.get(filename) || 0) | pageSentinels
							);
							if (
								pageSentinels & SENTINELS.FRAGMENT &&
								pageContent.includes("__WEBPACK_HTML_FRAGMENT__")
							) {
								const { path: pagePath, query: pageQuery } =
									parseResource(filename);
								const rootPage = new URL(
									pagePath.split("/").map(encodeURIComponent).join("/"),
									"https://webpack.invalid/"
								);
								pageContent = getHtmlGenerator().resolveFragmentSentinels(
									pageContent,
									join(outputOptions.path, pagePath) + pageQuery,
									rootPage.href + pageQuery
								);
							}
							// Resolving a URL sentinel writes the placeholder too, so only the
							// kinds known to write no URL skip the split.
							const finalContent =
								pageSentinels &
								~(
									SENTINELS.CHARSET |
									SENTINELS.INTEGRITY |
									SENTINELS.INLINE |
									SENTINELS.FRAGMENT
								)
									? pageContent.split(autoPlaceholder).join(undoPath)
									: pageContent;
							const markerText = getHtmlGenerator().getMarkerText(emit.data);
							if (markerText !== undefined) {
								getState(compilation).htmlAssetMarkerTexts.set(
									filename,
									markerText
								);
							}
							const finalSource = new RawSource(finalContent);
							// One module can land in several chunks whose filename shapes give
							// different undo paths, so the emitted filename joins the cache key
							// and the post-undo content the hash - else variants alias.
							const {
								charset: encoding,
								bom,
								fragmentContext
							} = /** @type {HtmlModuleBuildInfo} */ (normalModule.buildInfo);
							const finalContentHash =
								finalContent === resolvedContent
									? contentHash
									: HtmlModulesPlugin.computeContentHash(
											bom ? `\uFEFF${finalContent}` : finalContent,
											outputOptions
										);

							if (bom) getState(compilation).htmlAssetBoms.add(filename);
							if (encoding !== undefined) info.charset = encoding;
							if (fragmentContext !== undefined) {
								info.fragmentContext = fragmentContext;
							}
							if (encoding !== undefined && encoding !== UTF8) {
								getState(compilation).htmlAssetEncodings.set(
									filename,
									encoding
								);
							}
							if (basePrefix) {
								getState(compilation).htmlAssetBasePrefixes.set(
									filename,
									basePrefix
								);
							}
							// Track HTML pages (never JS chunks) with the html options of the
							// entry that owns them, read back by the emit passes below. Other
							// chunks rendering the same page never replace the owner's options.
							const { htmlAssetOptions, htmlAssetHashes } =
								getState(compilation);
							if (info.contenthash) {
								htmlAssetHashes.add(filename);
								info[EMITTED_NAME_INFO] = filename;
							}
							/** @type {OutputHtmlOptions | undefined} */
							let ownerOptions;
							if (
								chunk.name &&
								chunkGraph.isEntryModuleInChunk(module, chunk)
							) {
								ownerOptions = htmlOptionsByEntry.get(chunk.name);
							} else if (chunkGraph.isEntryModule(module)) {
								// `splitChunks` or `dependOn` moved the page out of its entry's chunk
								for (const [name, entrypoint] of compilation.entrypoints) {
									if (
										chunkGraph.isEntryModuleInChunk(
											module,
											entrypoint.getEntrypointChunk()
										)
									) {
										ownerOptions = htmlOptionsByEntry.get(name);
										break;
									}
								}
							}
							if (ownerOptions !== undefined) {
								htmlAssetOptions.set(filename, ownerOptions);
							} else if (!htmlAssetOptions.has(filename)) {
								htmlAssetOptions.set(filename, globalHtmlOptions || {});
							}

							result.push({
								render: () => finalSource,
								filename,
								info,
								auxiliary: true,
								identifier: `htmlModule${chunkGraph.getModuleId(
									module
								)}|${filename}`,
								hash: finalContentHash
							});
						}
						return result;
					}
				);

				// Resolve sentinels when each html module's code is rendered into a
				// chunk, after hashing; scanning the whole chunk would also rewrite text
				// other modules and their header comments hold. Before `eval` wraps it.
				const jsHooks =
					JavascriptModulesPlugin.getCompilationHooks(compilation);
				jsHooks.renderModuleContent.tap(
					{ name: PLUGIN_NAME, stage: -10 },
					(source, module, { chunk, codeGenerationResults }) => {
						// No HTML modules => no sentinels; skip materializing the JS source.
						if (htmlModules.size === 0) return source;
						if (!moduleHasHtml(module)) return source;
						const sentinels = getHtmlGenerator().getSentinels(
							codeGenerationResults.get(module, chunk.runtime).data
						);
						if (sentinels === 0) return source;
						const raw = source.source();
						if (typeof raw !== "string") return source;
						// Every sentinel shares this prefix - one scan answers the common
						// sentinel-free case instead of five.
						if (!raw.includes("__WEBPACK_HTML_")) return source;
						// Exact re-check on a prefix hit, so text spelling only the prefix
						// bails before the resolvers run.
						if (
							!raw.includes("__WEBPACK_HTML_CHUNK_URL__") &&
							!raw.includes("__WEBPACK_HTML_PAGE_URL__") &&
							!raw.includes("__WEBPACK_HTML_INTEGRITY__") &&
							!raw.includes("__WEBPACK_HTML_CHARSET__") &&
							!raw.includes("__WEBPACK_HTML_INLINE__") &&
							!raw.includes("__WEBPACK_HTML_ASSET_URL__")
						) {
							return source;
						}
						// Strip integrity and inline sentinels (not resolve): a JS chunk
						// can't hold real SRI hashes for its own not-yet-final bytes, and
						// inline content belongs only in the final .html, never in JS bundles.
						const resolved = getHtmlGenerator().stripChunkInlineSentinels(
							getHtmlGenerator().resolveChunkCharsetSentinels(
								getHtmlGenerator().stripChunkIntegritySentinels(
									getHtmlGenerator().resolveAssetUrlSentinels(
										getHtmlGenerator().resolveHtmlPageUrlSentinels(
											getHtmlGenerator().resolveChunkUrlSentinels(
												raw,
												compilation,
												true
											),
											computePageFilenameByEntry,
											true
										),
										compilation,
										true
									),
									compilation
								),
								compilation,
								true
							),
							compilation
						);
						if (resolved === raw) return source;
						const prior = resolvedModuleSourceCache.get(source);
						if (prior !== undefined && prior.content === resolved) {
							return prior.source;
						}
						const newSource = new RawSource(resolved);
						resolvedModuleSourceCache.set(source, {
							content: resolved,
							source: newSource
						});
						return newSource;
					}
				);
			}
		);
	}

	/**
	 * Returns true, when the chunk has html.
	 * @param {Chunk} chunk chunk
	 * @param {ChunkGraph} chunkGraph chunk graph
	 * @returns {boolean} true, when the chunk has html
	 */
	static chunkHasHtml(chunk, chunkGraph) {
		if (chunkGraph.getChunkModulesIterableBySourceType(chunk, HTML_TYPE)) {
			return true;
		}
		// Scope-hoisted HTML loses HTML_TYPE on the ConcatenatedModule, but its
		// JS export can still carry unresolved sentinels that need this path.
		for (const module of chunkGraph.getChunkModulesIterable(chunk)) {
			if (module.is("html")) return true;
			if (module.getRootModule() === module) continue;
			for (const inner of module.getSourceModules()) {
				if (inner.is("html")) return true;
			}
		}
		return false;
	}
}

/**
 * Per-compilation hooks for the experimental HTML support.
 * @param {Compilation} compilation the compilation
 * @returns {HtmlCompilationHooks} the hooks
 */
HtmlModulesPlugin.getCompilationHooks = createHooksRegistry(
	createCompilationHooks
);

module.exports = HtmlModulesPlugin;
