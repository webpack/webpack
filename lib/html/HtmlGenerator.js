/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { RawSource, ReplaceSource } = require("webpack-sources");
const CssModulesPlugin = require("../css/CssModulesPlugin");
const WebpackError = require("../errors/WebpackError");
const Generator = require("../module/Generator");
const {
	HTML_TYPE,
	HTML_TYPES,
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES
} = require("../module/ModuleSourceTypeConstants");
const ConcatenationScope = require("../optimize/ConcatenationScope");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const Template = require("../template/Template");
const {
	QUERY_OR_FRAGMENT_DELIMITER_REGEXP,
	escapeFilenameForUrl,
	getUndoPath
} = require("../util/identifier");
const memoize = require("../util/memoize");
const {
	MARKER_PREFIX,
	PUBLIC_PATH_AUTO,
	escapeMarkers
} = require("../util/publicPathPlaceholder");
const { VOID } = require("./data");

/**
 * The source without the edits that fall inside a range another edit replaces.
 * `ReplaceSource` writes such an edit's content after the outer one's, so an
 * attribute rewrite inside a dropped or inlined tag would land as loose markup.
 * @param {ReplaceSource} source the edited source
 * @param {Source} originalSource what it edits
 * @returns {ReplaceSource} the source, or a copy holding only the outer edits
 */
const withoutNestedReplacements = (source, originalSource) => {
	const replacements = source.getReplacements();
	// Widest first among edits starting at one offset, so the outer comes first.
	const byReach = [...replacements].sort(
		(a, b) => a.start - b.start || b.end - a.end
	);
	/** @type {Set<(typeof replacements)[number]> | undefined} */
	let nested;
	let reachStart = -1;
	let reachEnd = -1;
	for (const replacement of byReach) {
		const { start, end } = replacement;
		// An insertion (`end < start`) is nested only strictly inside the range.
		const inside =
			end < start
				? start > reachStart && start <= reachEnd
				: end <= reachEnd && (start !== reachStart || end !== reachEnd);
		if (inside) {
			if (nested === undefined) nested = new Set();
			nested.add(replacement);
		} else if (end > reachEnd) {
			reachStart = start;
			reachEnd = end;
		}
	}
	if (nested === undefined) return source;
	const kept = new ReplaceSource(originalSource);
	for (const replacement of replacements) {
		if (nested.has(replacement)) continue;
		kept.replace(
			replacement.start,
			replacement.end,
			replacement.content,
			replacement.name
		);
	}
	return kept;
};

// A stand-in's first character, with the source ending that reads it on into
// a reference or a comment: a digit after `&#`, `-` after `<!-`.
const STAND_IN_LEADS = [
	{ char: "0", opens: /&#x?$/i },
	{ char: "-", opens: /<!-$/ }
];

/**
 * Swaps the first `_` of each placeholder or marker spelled by the page's own
 * text, outside every range a dependency rewrites, for a stand-in absent from
 * the page, so only the ones webpack wrote resolve.
 * @param {ReplaceSource} source the rendered source, before `source()` is read
 * @param {Source} originalSource the module's original source
 * @returns {string | undefined} the stand-in, when the page spells one
 */
const hideMarkerText = (source, originalSource) => {
	const original = originalSource.source();
	if (typeof original !== "string") return undefined;
	let idx = original.indexOf(MARKER_PREFIX);
	if (idx === -1) return undefined;
	const replacements = source.getReplacements();
	// Swept once by where each starts, as the markers are read in order.
	const sorted = [...replacements].sort((a, b) => a.start - b.start);
	let next = 0;
	let reach = -1;
	/** @type {number[]} */
	const kept = [];
	for (; idx !== -1; idx = original.indexOf(MARKER_PREFIX, idx + 1)) {
		const start = idx;
		const end = idx + MARKER_PREFIX.length;
		// A replacement's `end` is inclusive; an insertion (`end < start`) lands
		// before its `start`.
		let touched = false;
		for (; next < sorted.length && sorted[next].start < end; next++) {
			const r = sorted[next];
			if (r.end < r.start) {
				if (r.start > start) touched = true;
			} else if (r.end > reach) {
				reach = r.end;
			}
		}
		if (!touched && reach < start) kept.push(start);
	}
	if (kept.length === 0) return undefined;
	/**
	 * @param {string} candidate a stand-in
	 * @returns {boolean} whether the rendered page cannot hold it otherwise
	 */
	const isFree = (candidate) =>
		!original.includes(candidate) &&
		replacements.every((r) => !r.content.includes(candidate));
	// Lowercase, with no `_` at its ends, so it joins no marker; led by what
	// neither the `<` nor the `&#` (or `<!-`) before it reads on into.
	const lead = STAND_IN_LEADS.find((c) =>
		kept.every(
			(start) => !c.opens.test(original.slice(Math.max(0, start - 4), start))
		)
	);
	const head = lead === undefined ? "." : lead.char;
	let n = 0;
	let text = `${head}webpackhtmltext${n}x`;
	while (!isFree(text)) text = `${head}webpackhtmltext${++n}x`;
	for (const start of kept) source.replace(start, start, text);
	return text;
};

/**
 * Whether a chunk file is a stylesheet, read from its path: the query or
 * fragment a filename template adds is not part of the written file's name.
 * @param {string} file the chunk file
 * @returns {boolean} true when the file is a `.css` file
 */
const isCssFile = (file) => {
	const end = file.search(QUERY_OR_FRAGMENT_DELIMITER_REGEXP);
	return (end === -1 ? file : file.slice(0, end)).endsWith(".css");
};

/**
 * Whether a chunk file is a hot update, which HMR books on the chunk beside its
 * own file; a page inlines or hashes only what a fresh build emits.
 * @param {Compilation} compilation compilation
 * @param {string} file the chunk file
 * @returns {boolean} true when the file is a hot update
 */
const isHotUpdateFile = (compilation, file) => {
	const info = compilation.assetsInfo.get(file);
	return info !== undefined && info.hotModuleReplacement === true;
};

// Code generation data key of the stand-in `hideMarkerText` chose.
const MARKER_TEXT_DATA = "htmlMarkerText";

const getCreateNodeHash = memoize(() => require("crypto").createHash);

const getCssParser = memoize(() => require("../css/syntax").parser);

const getHtmlParser = memoize(() => require("./syntax").parser);

const getHtmlSyntax = memoize(() => require("./syntax"));
const getHtmlCssModuleNamesDependency = memoize(() =>
	require("../dependencies/html/HtmlCssModuleNamesDependency")
);
// only a page in an encoding other than UTF-8 reads it
const getDocumentEncoding = memoize(() => require("./documentEncoding"));

const getInlineScript = memoize(() => require("../javascript/inlineScript"));

// a `<noscript>` start tag, which a `</noscript` in inlined code could end
const NOSCRIPT_OPEN_REGEXP = /<noscript/i;

// What "escape a string" writes in text mode, newlines kept as they are.
const TEXT_ESCAPE_REGEXP = /[&<>\u00A0]/g;
/** @type {Record<string, string>} */
const TEXT_ESCAPES = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\u00A0": "&nbsp;"
};
/**
 * @param {string} c matched character
 * @returns {string} its character reference
 */
const escapeTextChar = (c) => TEXT_ESCAPES[c];

/**
 * @typedef {object} PageSections
 * @property {string} head the head's content without its title and comments
 * @property {string | null} body the body's content, `null` without a `<body>` tag
 * @property {string | null} title the title's text, `null` without a title
 */

/**
 * Cuts the sections the HMR shim patches out of a page with the HTML parser, so
 * tag text inside an attribute value, a comment or raw text is never a tag. A
 * section is its element's children, each as its source spells it, less any the
 * parser moved out of a later one's source (text fostered out of a table).
 * @param {string} html the page
 * @returns {PageSections} the sections
 */
const extractPageSections = (html) => {
	const { NodeType, Part } = getHtmlParser();
	const { SourceProcessor } = getHtmlSyntax();
	/** @type {number | undefined} */
	let headNode;
	/** @type {number | undefined} */
	let bodyNode;
	/** @typedef {{ start: number, markup: string }} SectionPart */
	/** @type {SectionPart[]} */
	const head = [];
	/** @type {SectionPart[] | null} */
	let body = null;
	/** @type {string | null} */
	let title = null;
	/** @type {number | undefined} */
	let titleNode;
	// A `<title>` in these is not the document's.
	let foreignDepth = 0;
	/**
	 * Adds a child of the head or body to its section.
	 * @param {HtmlPath} path the node's path
	 * @param {boolean} inHead whether a head child counts
	 * @param {string=} text the markup of a text node, whose source span can take in end tags the parser ignored
	 */
	const add = (path, inHead, text) => {
		const parent = path.parent;
		if (parent === null) return;
		const markup =
			text === undefined ? html.slice(path.start(), path.end()) : text;
		const part = { start: path.start(), markup };
		if (parent === bodyNode) {
			/** @type {SectionPart[]} */ (body).push(part);
		} else if (parent === headNode && inHead) {
			head.push(part);
		}
	};
	/**
	 * @param {SectionPart[]} parts a section's children in tree order
	 * @returns {string} their markup, without a child a later one's source holds
	 */
	const join = (parts) => {
		let markup = "";
		let nextStart = Infinity;
		for (let i = parts.length - 1; i >= 0; i--) {
			const { start, markup: partMarkup } = parts[i];
			// A node without a source offset holds no other's.
			if (start < 0 || start < nextStart) {
				markup = partMarkup + markup;
				if (start >= 0) nextStart = start;
			}
		}
		return markup;
	};
	new SourceProcessor()
		.use({
			[NodeType.Element]: {
				enter: (path) => {
					const name = path.name();
					// A parser-inserted head or body has no tag to patch from.
					const tagged = path.startOf(Part.content) !== -1;
					if (name === "head") {
						if (headNode === undefined && tagged) headNode = path.node;
					} else if (name === "body") {
						if (bodyNode === undefined && tagged) {
							bodyNode = path.node;
							body = [];
						}
					} else if (name === "svg" || name === "math" || name === "template") {
						foreignDepth++;
					} else if (name === "title" && foreignDepth === 0 && title === null) {
						title = "";
						titleNode = path.node;
					}
				},
				exit: (path) => {
					const name = path.name();
					if (name === "svg" || name === "math" || name === "template") {
						foreignDepth--;
					}
					add(path, path.node !== titleNode);
				}
			},
			[NodeType.Text]: (path) => {
				// `document.title` takes text, so the title's references are read.
				if (path.parent === titleNode) title += path.value();
				add(
					path,
					true,
					path.value().replace(TEXT_ESCAPE_REGEXP, escapeTextChar)
				);
			},
			[NodeType.Comment]: (path) => add(path, false)
		})
		.process(html, { skip: { doctype: true } });
	return {
		head: join(head).trim(),
		body: body === null ? null : join(body),
		title
	};
};

// Lazy: the dependency templates need this module's sentinel helpers on every
// build, but the HTML tokenizer is only reached once HTML is actually emitted.
// Lazy so loading the HTML generator doesn't pull in the whole CSS pipeline.

// The CSS tokenizer, used to locate `url(...)` when rebasing inlined stylesheets.
// node's crypto - real SHA hashes for Content-Security-Policy source lists
// (the wasm hashes are xxhash, unusable for CSP), loaded only when CSP is on.

// HTML void elements - serialized without a closing tag when a tag descriptor
// (`output.html` `injectTags`) doesn't say otherwise.

/**
 * Serializes an attribute map: `true` -> bare attribute, `false`/`undefined`/
 * `null` -> omitted, else a quoted (escaped) value.
 * @param {Record<string, string | boolean | undefined> | undefined} attrs attributes
 * @returns {string} the leading-space-prefixed attribute string
 */
const serializeAttrs = (attrs) => {
	let out = "";
	if (attrs) {
		const { escapeAttribute } = getHtmlParser();
		for (const name of Object.keys(attrs)) {
			const value = attrs[name];
			if (value === false || value === undefined || value === null) continue;
			out +=
				value === true
					? ` ${name}`
					: ` ${name}="${escapeAttribute(`${value}`)}"`;
		}
	}
	return out;
};

/**
 * Serializes one tag descriptor. `attrs` values: `true` -> bare attribute,
 * `false`/`undefined` -> omitted, else a quoted (escaped) value.
 * @param {HtmlTagDescriptor} tag the descriptor
 * @returns {string} the tag's HTML
 */
const serializeTag = (tag) => {
	const attrs = serializeAttrs(tag.attrs);
	const isVoid =
		tag.voidTag !== undefined ? tag.voidTag : VOID.has(tag.tag.toLowerCase());
	return isVoid
		? `<${tag.tag}${attrs}>`
		: `<${tag.tag}${attrs}>${tag.children || ""}</${tag.tag}>`;
};

/**
 * Canonical string of an attribute map (present keys, sorted) - used to detect
 * whether an `transformTags` plugin changed a tag, so unchanged tags stay untouched.
 * `false`/`undefined`/`null` count as absent.
 * @param {Record<string, string | boolean | undefined>} attrs attributes
 * @returns {string} a comparable snapshot
 */
const snapshotAttrs = (attrs) =>
	JSON.stringify(
		Object.keys(attrs)
			.filter((name) => {
				const value = attrs[name];
				return value !== false && value !== undefined && value !== null;
			})
			.sort()
			.map((name) => [name, attrs[name]])
	);

/**
 * Whether an attribute renders (present and not `false`/`undefined`/`null`).
 * @param {Record<string, string | boolean | undefined>} attrs attributes
 * @param {string} name attribute name
 * @returns {boolean} true if it renders
 */
const attrPresent = (attrs, name) => {
	const value = attrs[name];
	return value !== undefined && value !== false && value !== null;
};

/**
 * Whether a `<meta>`'s attributes declare a Content-Security-Policy (case-
 * insensitive `http-equiv`) with a policy, as a browser needs to apply one.
 * @param {Record<string, string | boolean | undefined>} attrs attributes
 * @returns {boolean} true if it is a CSP meta with a non-empty `content`
 */
const metaIsCsp = (attrs) => {
	let isCsp = false;
	let hasPolicy = false;
	for (const name of Object.keys(attrs)) {
		const value = attrs[name];
		if (typeof value !== "string") continue;
		const lowerName = name.toLowerCase();
		if (lowerName === "http-equiv") {
			isCsp = value.trim().toLowerCase() === "content-security-policy";
		} else if (lowerName === "content") {
			hasPolicy = value.trim() !== "";
		}
	}
	return isCsp && hasPolicy;
};

/**
 * The bodies of the inline `<style>`s a browser with scripting off applies from
 * inside a `<noscript>`, which one that runs scripts reads as text.
 * @param {string} content the page
 * @returns {string[]} the style bodies, in page order
 */
const noscriptStyleBodies = (content) => {
	const { NodeType, Part } = getHtmlParser();
	const { SourceProcessor } = getHtmlSyntax();
	/** @type {string[]} */
	const bodies = [];
	let noscriptDepth = 0;
	new SourceProcessor()
		.use({
			[NodeType.Element]: {
				enter: (path) => {
					const name = path.name();
					if (name === "noscript") {
						noscriptDepth++;
					} else if (name === "style" && noscriptDepth > 0) {
						bodies.push(
							content.slice(
								path.startOf(Part.content),
								path.endOf(Part.content)
							)
						);
					}
				},
				exit: (path) => {
					if (path.name() === "noscript") noscriptDepth--;
				}
			}
		})
		.process(content, { skip: { text: true, doctype: true } });
	return bodies;
};

/** @import { BuiltHtmlModule, HtmlModuleBuildInfo, HtmlNormalModule } from "./HtmlModule.js" */
/** @import { Source } from "webpack-sources" */
/** @import { HtmlGeneratorOptions, OutputHtmlOptions, OutputNormalized } from "../../declarations/WebpackOptions.js" */
/** @typedef {OutputHtmlOptions["csp"]} CspOption */
/** @typedef {OutputNormalized["html"]} HtmlOption */
/** @import { HtmlTagDescriptor, HtmlMutableTag } from "./HtmlModulesPlugin.js" */
/** @typedef {"head" | "body"} HtmlTagLocation */
/**
 * @typedef {object} HtmlTagSpan
 * @property {number} start opening `<` offset
 * @property {number} openEnd offset just after the opening `>`
 * @property {number} end offset just after the whole element
 * @property {HtmlTagLocation} location the `<head>`/`<body>` region it sits in
 * @property {number} nameEnd offset after the tag name (nonce insertion point), `-1` for non-`<script>`/`<style>`
 * @property {number} contentEnd raw-text body end for `<script>`/`<style>`, `-1` otherwise
 * @property {boolean} selfClosing whether the element is self-closing
 * @property {boolean} headChild whether its parent is the `<head>`, where a `<meta http-equiv>` must stand to apply
 */
/** @typedef {{ headOpen: number, headEnd: number, bodyOpen: number, bodyEnd: number }} HtmlAnchors */
/** @typedef {{ tags: HtmlMutableTag[], spans: (HtmlTagSpan | null)[], originals: (string | null)[], descriptors: (HtmlTagDescriptor | null)[], anchors: HtmlAnchors, hasNoscript: boolean }} HtmlModel */
/** @import Chunk from "../graph/Chunk.js" */
/** @import Compilation, { DependencyConstructor } from "../Compilation.js" */
/** @typedef {{ files: Map<string, string[]>, chunks: Map<string, Chunk>, safariFix: boolean }} NomoduleFallback */
/** @typedef {boolean | string[] | ((asset: { chunk: Chunk, filename: string }) => string[] | false)} HtmlIntegrity */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import Dependency from "../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../template/DependencyTemplate.js" */
/** @import { GenerateContext, UpdateHashContext } from "../module/Generator.js" */
/**
 * @import Module, {
 * 	SourceType,
 * 	SourceTypes,
 * 	ConcatenationBailoutReasonContext,
 * 	CodeGenerationResultData,
 * 	RuntimeRequirements
 * } from "../module/Module.js"
 */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import NormalModule from "../module/NormalModule.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import Hash from "../util/Hash.js" */
/** @import InitFragment from "../template/InitFragment.js" */
/** @import { HtmlPath } from "./syntax-parser.js" */
/** @import { TemplatePath } from "../template/TemplatedPathPlugin.js" */
/** @import DependenciesBlock from "../graph/DependenciesBlock.js" */
/** @import { ChunkRenderContext } from "../javascript/JavascriptModulesPlugin.js" */

/**
 * @type {ReadonlySet<"javascript" | "html">}
 */
const JAVASCRIPT_AND_HTML_TYPES = new Set([JAVASCRIPT_TYPE, HTML_TYPE]);

/** @type {WeakMap<Compilation, Map<string, Chunk>>} */
const chunksByIdCache = new WeakMap();

/**
 * `String(chunk.id)` -> chunk lookup, memoized per compilation and shared by the
 * URL and integrity sentinel resolvers.
 * @param {Compilation} compilation compilation
 * @returns {Map<string, Chunk>} chunks keyed by stringified id
 */
const getChunksById = (compilation) => {
	let chunksById = chunksByIdCache.get(compilation);
	if (chunksById === undefined) {
		chunksById = new Map();
		for (const chunk of compilation.chunks) {
			chunksById.set(String(chunk.id), chunk);
		}
		chunksByIdCache.set(compilation, chunksById);
	}
	return chunksById;
};

/** @type {WeakMap<Compilation, Map<string, Module>>} */
const modulesByIdentifierCache = new WeakMap();

/**
 * `module.identifier()` -> module lookup, memoized per compilation so the asset
 * URL sentinel resolver doesn't re-scan the whole module graph per HTML module.
 * @param {Compilation} compilation compilation
 * @returns {Map<string, Module>} modules keyed by identifier
 */
const getModulesByIdentifier = (compilation) => {
	let modulesByIdentifier = modulesByIdentifierCache.get(compilation);
	if (modulesByIdentifier === undefined) {
		modulesByIdentifier = new Map();
		for (const module of compilation.modules) {
			modulesByIdentifier.set(module.identifier(), module);
		}
		modulesByIdentifierCache.set(compilation, modulesByIdentifier);
	}
	return modulesByIdentifier;
};

// Hoisted, shared global-flag instance: `String#replace` resets `lastIndex`.
// A url sentinel inside `n` levels of `<iframe srcdoc>` ends in `__n<n>`; its
// url is escaped once more for each level the attribute value decodes.
const CHUNK_URL_SENTINEL_REGEXP =
	/__WEBPACK_HTML_CHUNK_URL__([0-9a-f]+)__([a-z]+)(?:__n(\d+))?__END__/g;

// Sentinel for a linked HTML page (a tag mapped to the `html` source type);
// resolved to the page's emitted filename once it has been built. Keyed by the
// linked module's id so it shares the `<iframe srcdoc>` nested-module mechanism.
const HTML_PAGE_URL_SENTINEL_REGEXP =
	/__WEBPACK_HTML_PAGE_URL__([0-9a-f]+)(?:__n(\d+))?__END__/g;

// Sentinel for a URL-referenced asset in a resource-hint `<link>`, resolved at
// `HtmlModulesPlugin` render because HtmlEntry deps run while the HTML module
// is codegen'd, before the asset's own. Keyed by hex-encoded identifier.
const ASSET_URL_SENTINEL_REGEXP =
	/__WEBPACK_HTML_ASSET_URL__([0-9a-f]+)(?:__n(\d+))?__END__/g;

const FRAGMENT_SENTINEL_REGEXP =
	/__WEBPACK_HTML_FRAGMENT__([0-9a-f]+)__([0-9a-f]+)__([0-9a-f]+)__([01])(?:__n(\d+))?__END__/g;

// Where the `nomodule` scripts of a page's module script go, keyed by the
// hex-encoded entry name and the tag's `nonce`; the fallback build's files are
// known only once it ran. Inside `<iframe srcdoc>` it names the frames (`__d`).
const NOMODULE_SENTINEL_REGEXP =
	/__WEBPACK_HTML_NOMODULE__([0-9a-f]+)_([0-9a-f]*)(?:__d([0-9x]+))?(?:__n(\d+))?__END__/g;

// A `nomodule` script's ` integrity="<sentinel>"`: the fallback file's name, hex,
// then as the `src` writes it, so a content hash renaming it renames both. The
// quote may be `&quot;` inside `<iframe srcdoc>`.
const NOMODULE_INTEGRITY_SENTINEL_REGEXP =
	/ integrity=(["']?|&(?:amp;)*(?:quot|#39);)__WEBPACK_HTML_NOMODULE_INTEGRITY__([0-9a-f]+)__([^"'\s>&]+)__END__\1/g;

// The `nonce` of a script's opening tag, as written.
const NONCE_ATTRIBUTE_REGEXP =
	/\snonce\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;

/**
 * The classic script files of each entry's `nomodule` fallback, for the
 * compilations that build one, the fallback chunk of each file, and whether
 * their pages need `SAFARI_NOMODULE_FIX`.
 * @type {WeakMap<Compilation, NomoduleFallback>}
 */
const nomoduleByCompilation = new WeakMap();

// Safari 10.1 and iOS 10.3 run module scripts and `nomodule` ones too; this stops
// the latter before they load (https://gist.github.com/samthor/64b114e4a4f539915a95b91ffd340acc).
const SAFARI_NOMODULE_FIX =
	'!function(){var d=document,c=d.createElement("script");if(!("noModule"in c)&&"onbeforeload"in c){var s=!1;d.addEventListener("beforeload",function(e){if(e.target===c)s=!0;else if(!e.target.hasAttribute("nomodule")||!s)return;e.preventDefault()},!0);c.type="module";c.src=".";d.head.appendChild(c);c.remove()}}();';

// Any url sentinel, with the nesting level it may already carry.
const URL_SENTINEL_NESTING_REGEXP =
	/(__WEBPACK_HTML_(?:CHUNK_URL__[0-9a-f]+__[a-z]+|PAGE_URL__[0-9a-f]+|ASSET_URL__[0-9a-f]+|FRAGMENT__[0-9a-f]+__[0-9a-f]+__[0-9a-f]+__[01]))(?:__n(\d+))?__END__/g;

const FRAGMENT_ATTRIBUTE_ESCAPE_REGEXP = /[&"']/g;
/** @type {Record<string, string>} */
const FRAGMENT_ATTRIBUTE_ESCAPES = {
	"&": "&amp;",
	'"': "&quot;",
	"'": "&#39;"
};

/**
 * @param {string} char character in a nested srcdoc attribute
 * @returns {string} escaped character
 */
const escapeFragmentAttributeChar = (char) => FRAGMENT_ATTRIBUTE_ESCAPES[char];

// Characters that end or change the attribute a url is written into; a url
// parser percent-encodes them too, so the encoded url names the same resource.
// eslint-disable-next-line no-control-regex
const URL_ATTRIBUTE_UNSAFE_REGEXP = /[\u0000-\u0020"'<>`\u007F]/g;
// The same, plus `&` and `\`, which need escaping but not percent-encoding.
// eslint-disable-next-line no-control-regex
const URL_ATTRIBUTE_SPECIAL_REGEXP = /[\u0000-\u0020"&'<>\\`\u007F]/;

/**
 * Percent-encodes one character.
 * @param {string} char the character
 * @returns {string} its `%XX` form
 */
const percentEncode = (char) =>
	`%${char.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`;

const COMMENT_END_REGEXP = /\*\//g;
const NON_ASCII_REGEXP = /[^\0-\u007F]/;
const NON_ASCII_RUN_REGEXP = /[^\0-\u007F]+/g;

/**
 * Escapes a url resolved from a marker for the attribute value the marker
 * stands in, quoted or not. In a page exported to JavaScript the value also
 * sits in a JSON string literal, so it is escaped for that too.
 * @param {string} url the url
 * @param {boolean=} inJavaScript whether the page is a string in a JavaScript chunk
 * @param {string=} encoding the page's encoding when not UTF-8, which may lack a character of the url
 * @param {string=} nesting the `<iframe srcdoc>` levels around the attribute
 * @returns {string} the url, safe in the attribute
 */
const escapeUrlForAttribute = (url, inJavaScript, encoding, nesting) => {
	// a browser sends a url's path as UTF-8 escapes whatever the page's encoding
	if (encoding !== undefined && NON_ASCII_REGEXP.test(url)) {
		url = url.replace(NON_ASCII_RUN_REGEXP, encodeURI);
	}
	if (!URL_ATTRIBUTE_SPECIAL_REGEXP.test(url)) return url;
	let escaped = getHtmlParser().escapeAttribute(
		url.replace(URL_ATTRIBUTE_UNSAFE_REGEXP, percentEncode),
		undefined,
		true
	);
	// each `srcdoc` value around it decodes its references once more
	for (let level = Number(nesting) || 0; level > 0; level--) {
		escaped = getHtmlParser().escapeAttribute(escaped, undefined, true);
	}
	return inJavaScript ? JSON.stringify(escaped).slice(1, -1) : escaped;
};

// Compilations whose HTML modules must emit SRI sentinels (see
// `enableIntegritySentinels`).
/** @type {WeakSet<Compilation>} */
const integritySentinelCompilations = new WeakSet();

// Matches the whole ` integrity="<sentinel>"`, so the attribute can be dropped
// when the per-asset `integrity` returns `false`. Minification runs first and
// may have unquoted it, hence the optional back-referenced quote.
const INTEGRITY_SENTINEL_REGEXP =
	/ integrity=(["']?)__WEBPACK_HTML_INTEGRITY__([0-9a-f]+)__([a-z]+)__END__\1/g;

// Same attribute, but tolerant of the `\"` escaping the surrounding quotes get
// when the HTML lives inside a JS string literal - used only to strip it there.
const INTEGRITY_SENTINEL_STRIP_REGEXP =
	/ integrity=(\\?["']|)__WEBPACK_HTML_INTEGRITY__([0-9a-f]+)__[a-z]+__END__\1/g;

// A classic script's ` charset="<sentinel>"`, kept as ` charset="utf-8"` only
// where the chunk's bytes need it; its quote may be `\"` (JS) or `&quot;` (srcdoc).
const CHARSET_SENTINEL_REGEXP =
	/ charset=(\\?["']|&(?:amp;)*(?:quot|#39);|)__WEBPACK_HTML_CHARSET__([0-9a-f]+)__END__\1/g;

// The trailing `(?:__<hash>)?` is the inlined chunk's content hash, embedded so
// the host page's bytes and `[contenthash]` change with the inlined content.
// The resolver ignores it.
const INLINE_SENTINEL_REGEXP =
	/__WEBPACK_HTML_INLINE__([0-9a-f]+)__([a-z]+)(?:__[0-9a-f]+)?__END__/g;
// The same, with the `;` a minifier ends the sentinel's statement with, which a
// chunk ending in its own `;` would double.
const INLINE_SENTINEL_STATEMENT_REGEXP =
	/__WEBPACK_HTML_INLINE__([0-9a-f]+)__([a-z]+)(?:__[0-9a-f]+)?__END__(;?)/g;

/**
 * Rewrite relative `url(...)` references in a CSS chunk so they still resolve
 * after the styles are inlined into the HTML document (which may sit in a
 * different directory). webpack emits every url as `undoPath(cssFile) + <asset
 * path from the output root>`, so swapping the CSS file's undo prefix for the
 * HTML file's re-bases them - no path math. Uses the CSS tokenizer to find url
 * tokens exactly (never a `url(` inside a comment or string); webpack emits
 * unquoted url()s (special characters `\`-escaped), so only that shape occurs.
 * @param {string} css the CSS content
 * @param {string} fromFile the CSS file's output name
 * @param {string} toFile the HTML file's output name
 * @param {string} outputPath the compilation output path
 * @param {string} basePrefix `../`s cancelling the HTML file's relative `<base href>`
 * @returns {string} the CSS with rebased urls
 */
const rebaseCssUrls = (css, fromFile, toFile, outputPath, basePrefix) => {
	const fromUndo = getUndoPath(fromFile, outputPath, false);
	const toUndo = basePrefix + getUndoPath(toFile, outputPath, false);
	if (fromUndo === toUndo) return css;
	const { readToken, TokenType } = getCssParser();
	const token = {
		type: 0,
		start: 0,
		end: 0,
		isId: false,
		contentStart: 0,
		contentEnd: 0,
		unitStart: 0
	};
	let pos = 0;
	let last = 0;
	let out = "";
	while (readToken(css, pos, token) !== undefined) {
		pos = token.end;
		if (token.type !== TokenType.Url) continue;
		const url = css.slice(token.contentStart, token.contentEnd);
		// Rebase only the undo-path-relative urls; a root-relative (`/`), fragment
		// (`#`) or scheme (`data:`, ..., a `:` before any `/`) url is absolute.
		const colon = url.indexOf(":");
		const slash = url.indexOf("/");
		if (
			!url.startsWith(fromUndo) ||
			url[0] === "/" ||
			url[0] === "#" ||
			(colon !== -1 && (slash === -1 || colon < slash))
		) {
			continue;
		}
		out += `${css.slice(last, token.contentStart)}${toUndo}${url.slice(
			fromUndo.length
		)}`;
		last = token.contentEnd;
	}
	return last === 0 ? css : out + css.slice(last);
};

/**
 * The banner minimizer-webpack-plugin records in an asset's info as
 * `licenseBanner`: the comment written and the URL in it naming the license file.
 * @typedef {{ comment: string, href?: string }} LicenseBanner
 */

// The banner `extractComments` leaves in place of a chunk's license comments,
// in its default wording, for a minimizer that records no `licenseBanner`.
const LICENSE_BANNER_REGEXP =
	/(\/\*! For license information please see ).+?( \*\/)/;

/**
 * Point an inlined chunk's license banner at its license file from the HTML
 * file, which may sit elsewhere than the chunk the banner was written for.
 * @param {string} content the chunk's content
 * @param {LicenseBanner | undefined} banner the banner the minimizer recorded in the asset info
 * @param {string} license the license file's output name
 * @param {string} toFile the HTML file's output name
 * @param {string} outputPath the compilation output path
 * @param {string} basePrefix `../`s cancelling the HTML file's relative `<base href>`
 * @returns {string} the content with the banner's path rebased
 */
const rebaseLicenseBanner = (
	content,
	banner,
	license,
	toFile,
	outputPath,
	basePrefix
) => {
	// the path sits in a comment, which a `*/` in a chunk's name would end
	const href = `${basePrefix}${getUndoPath(
		toFile,
		outputPath,
		false
	)}${license}`.replace(COMMENT_END_REGEXP, "* /");
	if (banner === undefined) {
		return content.replace(
			LICENSE_BANNER_REGEXP,
			/**
			 * Rebases the banner's path onto the asset's location.
			 * @param {string} _banner the matched banner
			 * @param {string} open the text before the path
			 * @param {string} close the comment's close
			 * @returns {string} the rebased banner
			 */
			(_banner, open, close) => `${open}${href}${close}`
		);
	}
	const { comment, href: bannerHref } = banner;
	if (bannerHref === undefined) return content;
	const rebased = comment.split(bannerHref).join(href);
	return content.replace(comment, () => rebased);
};

/**
 * The module type the JSDoc inherited from `Generator` names.
 * @typedef {HtmlNormalModule} TModule
 */

/**
 * @extends {Generator<TModule>}
 */
class HtmlGenerator extends Generator {
	/**
	 * Resolves fragment names against the emitted page, or the parse-time
	 * fallback when no emitted page is available.
	 * @param {string} content HTML containing fragment sentinels
	 * @param {string=} resource emitted page resource
	 * @param {string=} rootResource emitted page URL under the web root
	 * @returns {string} HTML with fragment sentinels resolved
	 */
	static resolveFragmentSentinels(content, resource, rootResource) {
		if (!content.includes("__WEBPACK_HTML_FRAGMENT__")) return content;
		/** @type {Map<string, boolean>} */
		const localByBase = new Map();
		return content.replace(
			FRAGMENT_SENTINEL_REGEXP,
			/**
			 * @param {string} _ sentinel
			 * @param {string} hrefHex encoded base
			 * @param {string} originalHex encoded original fragment
			 * @param {string} scopedHex encoded scoped fragment
			 * @param {string} fallback parse-time local-fragment decision
			 * @param {string=} nesting srcdoc nesting depth
			 * @returns {string} selected fragment
			 */
			(_, hrefHex, originalHex, scopedHex, fallback, nesting = "0") => {
				let local = fallback === "1";
				if (resource !== undefined) {
					const cached = localByBase.get(hrefHex);
					if (cached === undefined) {
						const href = Buffer.from(hrefHex, "hex").toString("utf8");
						local = getHtmlCssModuleNamesDependency().hasLocalFragments(
							href,
							rootResource !== undefined &&
								href.charCodeAt(0) === 47 &&
								href.charCodeAt(1) !== 47
								? rootResource
								: resource
						);
						localByBase.set(hrefHex, local);
					} else {
						local = cached;
					}
				}
				let result = Buffer.from(
					local ? scopedHex : originalHex,
					"hex"
				).toString("utf8");
				for (let i = 0; i < Number(nesting); i++) {
					result = result.replace(
						FRAGMENT_ATTRIBUTE_ESCAPE_REGEXP,
						escapeFragmentAttributeChar
					);
				}
				return result;
			}
		);
	}

	/**
	 * Emit a sentinel for a chunk URL that can't be resolved at code-gen time
	 * (chunk hashes aren't computed yet); `resolveChunkUrlSentinels` swaps it
	 * for `${PUBLIC_PATH_AUTO}<chunkFilename>` once they are.
	 * @param {Chunk} chunk chunk
	 * @param {"javascript" | "css"} contentHashType which chunk content hash slot the resolved URL should reference
	 * @returns {string} sentinel
	 */
	static makeChunkUrlSentinel(chunk, contentHashType) {
		const hexId = Buffer.from(String(chunk.id), "utf8").toString("hex");
		return `__WEBPACK_HTML_CHUNK_URL__${hexId}__${contentHashType}__END__`;
	}

	/**
	 * Replace every `makeChunkUrlSentinel` sentinel in `content` with
	 * `${PUBLIC_PATH_AUTO}<chunkFilename>`. Must run after
	 * `Compilation#createHash()` so `[contenthash]` resolves.
	 * @param {string} content content
	 * @param {Compilation} compilation compilation
	 * @param {boolean=} inJavaScript whether `content` is a page exported as a string in a JavaScript chunk, where the URL is root-relative
	 * @param {string=} encoding the page's encoding when not UTF-8 (see `documentEncoding`)
	 * @returns {string} resolved content
	 */
	static resolveChunkUrlSentinels(
		content,
		compilation,
		inJavaScript,
		encoding
	) {
		if (!content.includes("__WEBPACK_HTML_CHUNK_URL__")) return content;
		const outputOptions = compilation.options.output;
		const chunksById = getChunksById(compilation);
		return content.replace(
			CHUNK_URL_SENTINEL_REGEXP,
			/**
			 * Resolves one chunk URL sentinel.
			 * @param {string} _ the sentinel
			 * @param {string} hexId the chunk id, hex-encoded
			 * @param {string} contentHashType the chunk's content hash type
			 * @param {string=} nesting the `<iframe srcdoc>` levels around it
			 * @returns {string} the chunk's URL
			 */
			(_, hexId, contentHashType, nesting) => {
				const chunkId = Buffer.from(hexId, "hex").toString("utf8");
				const chunk = chunksById.get(chunkId);
				if (!chunk) return "data:,";
				// Reuse each pipeline's own filename-template resolver so the URL
				// matches exactly what that plugin emits (worker/hot-update chunk
				// handling included), mirroring the CSS branch.
				let filenameTemplate;
				if (contentHashType === "css") {
					filenameTemplate = CssModulesPlugin.getChunkFilenameTemplate(
						chunk,
						outputOptions
					);
				} else {
					const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");

					filenameTemplate = JavascriptModulesPlugin.getChunkFilenameTemplate(
						chunk,
						outputOptions
					);
				}
				const filename = compilation.getPath(
					/** @type {TemplatePath} */
					(filenameTemplate),
					{
						chunk,
						contentHashType
					}
				);
				return `${inJavaScript ? "" : PUBLIC_PATH_AUTO}${escapeUrlForAttribute(
					escapeMarkers(filename, "%5F"),
					inJavaScript,
					encoding,
					nesting
				)}`;
			}
		);
	}

	/**
	 * Lists the forms in which a page may name a file by url.
	 * @param {string} file the file name
	 * @returns {Set<string>} the file name, escaped for each kind of page
	 */
	static getFileUrlForms(file) {
		/** @type {Set<string>} */
		const forms = new Set([file]);
		for (const inJavaScript of [false, true]) {
			forms.add(escapeUrlForAttribute(file, inJavaScript));
			// a page not in UTF-8 percent-encodes non-ASCII characters
			forms.add(escapeUrlForAttribute(file, inJavaScript, "legacy"));
		}
		return forms;
	}

	/**
	 * Emit a sentinel for a linked HTML page's URL (a tag the user mapped to
	 * the `html` source `type`). The page's emitted filename isn't known at
	 * code-gen time; `resolveHtmlPageUrlSentinels` swaps it for
	 * `${PUBLIC_PATH_AUTO}<htmlFilename>` once the page has been built.
	 * @param {string | number} moduleId id of the linked HTML module
	 * @returns {string} sentinel
	 */
	static makeHtmlPageUrlSentinel(moduleId) {
		const hexId = Buffer.from(String(moduleId), "utf8").toString("hex");
		return `__WEBPACK_HTML_PAGE_URL__${hexId}__END__`;
	}

	/**
	 * Replace every `makeHtmlPageUrlSentinel` sentinel in `content` with
	 * `${PUBLIC_PATH_AUTO}<htmlFilename>`, resolving each linked page's emitted
	 * filename through `getFilename`.
	 * @param {string} content content
	 * @param {(moduleId: string) => string} getFilename maps a linked module id to its emitted html filename
	 * @param {boolean=} inJavaScript whether `content` is a page exported as a string in a JavaScript chunk, where the URL is root-relative
	 * @returns {string} resolved content
	 */
	static resolveHtmlPageUrlSentinels(content, getFilename, inJavaScript) {
		if (!content.includes("__WEBPACK_HTML_PAGE_URL__")) return content;
		return content.replace(
			HTML_PAGE_URL_SENTINEL_REGEXP,
			/**
			 * Resolves one HTML page URL sentinel.
			 * @param {string} _ the sentinel
			 * @param {string} hexId the linked module id, hex-encoded
			 * @param {string=} nesting the `<iframe srcdoc>` levels around it
			 * @returns {string} the page's URL
			 */
			(_, hexId, nesting) =>
				`${inJavaScript ? "" : PUBLIC_PATH_AUTO}${escapeUrlForAttribute(
					escapeMarkers(
						getFilename(Buffer.from(hexId, "hex").toString("utf8")),
						"%5F"
					),
					inJavaScript,
					undefined,
					nesting
				)}`
		);
	}

	/**
	 * Marks a compilation as building `nomodule` fallbacks.
	 * @param {Compilation} compilation compilation
	 * @param {boolean} safariFix whether a page stops Safari 10.1 running both builds
	 * @returns {NomoduleFallback} the fallback files of each entry and their chunks, filled once built
	 */
	static enableNomodule(compilation, safariFix) {
		/** @type {NomoduleFallback} */
		const fallback = { files: new Map(), chunks: new Map(), safariFix };
		nomoduleByCompilation.set(compilation, fallback);
		return fallback;
	}

	/**
	 * Whether a compilation builds `nomodule` fallbacks, so its pages hold sentinels for them.
	 * @param {Compilation} compilation compilation
	 * @returns {boolean} true when it does
	 */
	static buildsNomodule(compilation) {
		return nomoduleByCompilation.has(compilation);
	}

	/**
	 * Emit a sentinel where the `nomodule` scripts of an entry a module script
	 * loads go, or nothing when the compilation builds no fallback.
	 * @param {Compilation} compilation compilation
	 * @param {string} entryName the entry the module script loads
	 * @param {string} openingTag the module script's opening tag, whose `nonce` the fallback keeps
	 * @returns {string} sentinel
	 */
	static makeNomoduleSentinel(compilation, entryName, openingTag) {
		if (!nomoduleByCompilation.has(compilation)) return "";
		const hex = Buffer.from(entryName, "utf8").toString("hex");
		const nonce = NONCE_ATTRIBUTE_REGEXP.exec(openingTag);
		const nonceHex = nonce
			? Buffer.from(
					nonce[1] !== undefined
						? nonce[1]
						: nonce[2] !== undefined
							? nonce[2]
							: nonce[3],
					"utf8"
				).toString("hex")
			: "";
		return `__WEBPACK_HTML_NOMODULE__${hex}_${nonceHex}__END__`;
	}

	/**
	 * Whether a script tag loads as a module script, so it gets a `nomodule`
	 * fallback: one written so, or any `<script>` that ES module output upgrades.
	 * @param {"esm" | "commonjs" | string} kind the tag's kind as written (`script-module`/`esm` for a module one)
	 * @param {Compilation} compilation compilation
	 * @returns {boolean} true when the page loads it as a module script
	 */
	static isModuleScript(kind, compilation) {
		if (kind === "script-module" || kind === "esm") return true;
		return (
			(kind === "script" || kind === "commonjs") &&
			compilation.outputOptions.module === true
		);
	}

	/**
	 * Replace every `makeNomoduleSentinel` sentinel in a page with the
	 * `<script nomodule>` tags loading the entry's fallback files.
	 * @param {string} content content
	 * @param {Compilation} compilation compilation
	 * @param {string=} encoding the page's encoding when not UTF-8 (see `documentEncoding`)
	 * @returns {string} resolved content
	 */
	static resolveNomoduleSentinels(content, compilation, encoding) {
		const nomodule = nomoduleByCompilation.get(compilation);
		if (!nomodule || !content.includes("__WEBPACK_HTML_NOMODULE__")) {
			return content;
		}
		const { files } = nomodule;
		const { escapeAttribute } = getHtmlParser();
		const { crossOriginLoading } = compilation.options.output;
		const crossOrigin = crossOriginLoading
			? ` crossorigin="${crossOriginLoading}"`
			: "";
		// webpack writes UTF-8, which a classic script in another page is not read as
		const charset = encoding ? ' charset="utf-8"' : "";
		const integrityOn = integritySentinelCompilations.has(compilation);
		// A runtime two module scripts of a document share runs once, as one
		// classic script; each `<iframe srcdoc>` document is one of its own.
		/** @type {Map<string, Set<string>>} */
		const writtenByDocument = new Map();
		return content.replace(
			NOMODULE_SENTINEL_REGEXP,
			/**
			 * Resolves one `nomodule` sentinel.
			 * @param {string} _ the sentinel
			 * @param {string} hex the entry name, hex-encoded
			 * @param {string} nonceHex the module script's `nonce`, hex-encoded
			 * @param {string=} documents the `<iframe srcdoc>` frames it is in
			 * @param {string=} nesting the `<iframe srcdoc>` levels around it
			 * @returns {string} the entry's `nomodule` scripts
			 */
			(_, hex, nonceHex, documents = "", nesting = "0") => {
				let written = writtenByDocument.get(documents);
				// once a document, ahead of its first `nomodule` script
				const safariFix = written === undefined && nomodule.safariFix;
				if (written === undefined) {
					written = new Set();
					writtenByDocument.set(documents, written);
				}
				const scripts = (
					files.get(Buffer.from(hex, "hex").toString("utf8")) || []
				).filter((file) => !written.has(file));
				if (scripts.length === 0) {
					if (safariFix) writtenByDocument.delete(documents);
					return "";
				}
				for (const file of scripts) written.add(file);
				const nonce = nonceHex
					? ` nonce="${escapeAttribute(
							Buffer.from(nonceHex, "hex").toString("utf8")
						)}"`
					: "";
				let markup = `${
					safariFix ? `<script${nonce}>${SAFARI_NOMODULE_FIX}</script>` : ""
				}${scripts
					.map((file) => {
						const src = escapeUrlForAttribute(
							escapeMarkers(file, "%5F"),
							false,
							encoding
						);
						return `<script nomodule defer src="${PUBLIC_PATH_AUTO}${src}"${nonce}${crossOrigin}${
							integrityOn
								? ` integrity="__WEBPACK_HTML_NOMODULE_INTEGRITY__${Buffer.from(
										file,
										"utf8"
									).toString("hex")}__${encodeURIComponent(file).replace(
										/_/g,
										"%5F"
									)}__END__"`
								: ""
						}${charset}></script>`;
					})
					.join("")}`;
				// each `srcdoc` value around it decodes its references once more
				for (let level = Number(nesting); level > 0; level--) {
					markup = markup.replace(
						FRAGMENT_ATTRIBUTE_ESCAPE_REGEXP,
						(c) => FRAGMENT_ATTRIBUTE_ESCAPES[c]
					);
				}
				return markup;
			}
		);
	}

	/**
	 * Drop every `makeNomoduleSentinel` sentinel, for a page exported as a string.
	 * @param {string} content content
	 * @returns {string} content without them
	 */
	static stripNomoduleSentinels(content) {
		if (!content.includes("__WEBPACK_HTML_NOMODULE__")) return content;
		return content.replace(NOMODULE_SENTINEL_REGEXP, "");
	}

	/**
	 * Emit a sentinel for a URL-referenced asset module. Resolved by
	 * `resolveAssetUrlSentinels` from the asset module's own codegen data
	 * (`data.get("url")`), which isn't populated when `HtmlEntryDependency`
	 * runs - the asset module's own codegen may still be pending.
	 * @param {string} moduleIdentifier the referenced asset module's `identifier()`
	 * @returns {string} sentinel
	 */
	static makeAssetUrlSentinel(moduleIdentifier) {
		const hex = Buffer.from(moduleIdentifier, "utf8").toString("hex");
		return `__WEBPACK_HTML_ASSET_URL__${hex}__END__`;
	}

	/**
	 * Replace every `makeAssetUrlSentinel` in `content` with the asset module's
	 * emitted URL, read from its codegen data. Unresolved sentinels (module
	 * absent, no codegen result yet, or no URL channel - e.g. an inlined
	 * data-URI) map to `data:,` so the surrounding `<link>` degrades cleanly
	 * instead of shipping the raw placeholder.
	 * @param {string} content content
	 * @param {Compilation} compilation compilation
	 * @param {boolean=} inJavaScript whether `content` is a page exported as a string in a JavaScript chunk, where the URL is root-relative
	 * @param {string=} encoding the page's encoding when not UTF-8 (see `documentEncoding`)
	 * @returns {string} resolved content
	 */
	static resolveAssetUrlSentinels(
		content,
		compilation,
		inJavaScript,
		encoding
	) {
		if (!content.includes("__WEBPACK_HTML_ASSET_URL__")) return content;
		const byIdentifier = getModulesByIdentifier(compilation);
		const codeGenerationResults =
			/** @type {CodeGenerationResults} */
			(compilation.codeGenerationResults);
		return content.replace(
			ASSET_URL_SENTINEL_REGEXP,
			/**
			 * Resolves one asset URL sentinel.
			 * @param {string} _ the sentinel
			 * @param {string} hex the module identifier, hex-encoded
			 * @param {string=} nesting the `<iframe srcdoc>` levels around it
			 * @returns {string} the asset's URL
			 */
			(_, hex, nesting) => {
				const id = Buffer.from(hex, "hex").toString("utf8");
				const module = byIdentifier.get(id);
				if (!module) return "data:,";
				if (!codeGenerationResults.has(module, undefined)) return "data:,";
				const codeGen = codeGenerationResults.get(module, undefined);
				const data = codeGen.data;
				if (!data) return "data:,";
				/** @type {Record<string, string | undefined> | undefined} */
				const url = data.get("url");
				// Prefer the `asset-url` channel, which is the real URL string. An asset
				// reached only from JS has none - its URL is a JS expression - so rebuild
				// one from `filename` and let the undo-path substitution run.
				if (url && url["asset-url"]) {
					let assetUrl = url["asset-url"];
					// The `"auto"` prefix the asset wrote resolves to the output root,
					// where a page exported to JavaScript resolves its URLs.
					if (inJavaScript && assetUrl.startsWith(PUBLIC_PATH_AUTO)) {
						assetUrl = assetUrl.slice(PUBLIC_PATH_AUTO.length);
					}
					return escapeUrlForAttribute(
						assetUrl,
						inJavaScript,
						encoding,
						nesting
					);
				}
				/** @type {string | undefined} */
				const filename = data.get("filename");
				if (filename) {
					return `${
						inJavaScript ? "" : PUBLIC_PATH_AUTO
					}${escapeUrlForAttribute(
						escapeMarkers(escapeFilenameForUrl(filename), "%5F"),
						inJavaScript,
						encoding,
						nesting
					)}`;
				}
				return "data:,";
			}
		);
	}

	/**
	 * Turns SRI sentinel emission on for this compilation. Tags are generated
	 * once per HTML module, but one module can back several pages with different
	 * `integrity` options, so HtmlModulesPlugin flags the compilation when any
	 * page wants SRI and each page resolves or strips the sentinels on emit.
	 * @param {Compilation} compilation compilation
	 * @returns {void}
	 */
	static enableIntegritySentinels(compilation) {
		integritySentinelCompilations.add(compilation);
	}

	/**
	 * @param {Compilation} compilation compilation
	 * @returns {boolean} true when SRI sentinels must be emitted
	 */
	static hasIntegritySentinels(compilation) {
		return integritySentinelCompilations.has(compilation);
	}

	/**
	 * Emit a sentinel for a chunk's SRI hash. Resolved late (after
	 * `RealContentHashPlugin`) by `resolveChunkIntegritySentinels`, since the
	 * hash must cover the chunk's final emitted bytes.
	 * @param {Chunk} chunk chunk
	 * @param {"javascript" | "css"} contentHashType which chunk asset to hash
	 * @returns {string} sentinel
	 */
	static makeChunkIntegritySentinel(chunk, contentHashType) {
		const hexId = Buffer.from(String(chunk.id), "utf8").toString("hex");
		return `__WEBPACK_HTML_INTEGRITY__${hexId}__${contentHashType}__END__`;
	}

	/**
	 * The `charset` a classic script tag loading the chunk needs on a page in
	 * `encoding`: UTF-16 reads no file as UTF-8 unless told, and another encoding
	 * reads ASCII the same, so the chunk's final bytes decide later.
	 * @param {Chunk} chunk chunk
	 * @param {string | undefined} encoding the page's encoding, undefined for UTF-8 or none declared
	 * @returns {string} the attribute, or a sentinel for it
	 */
	static makeChunkCharsetAttribute(chunk, encoding) {
		if (encoding !== undefined && encoding.startsWith("utf-16")) {
			return ' charset="utf-8"';
		}
		const hexId = Buffer.from(String(chunk.id), "utf8").toString("hex");
		return ` charset="__WEBPACK_HTML_CHARSET__${hexId}__END__"`;
	}

	/**
	 * Replace every ` charset="<sentinel>"` with ` charset="utf-8"` where the
	 * chunk's JavaScript holds a byte past ASCII or an ESC (which switches
	 * ISO-2022-JP), else drop it; `keep` marks every chunk, for HTML a JS chunk
	 * holds as a string before the chunks' bytes are final.
	 * @param {string} content content
	 * @param {Compilation} compilation compilation
	 * @param {boolean=} keep whether to mark every chunk
	 * @returns {string} resolved content
	 */
	static resolveChunkCharsetSentinels(content, compilation, keep) {
		if (!content.includes("__WEBPACK_HTML_CHARSET__")) return content;
		const chunksById = getChunksById(compilation);
		return content.replace(
			CHARSET_SENTINEL_REGEXP,
			/**
			 * Resolves one charset sentinel.
			 * @param {string} match the sentinel
			 * @param {string} quote the attribute's quote, as escaped
			 * @param {string} hexId the chunk id, hex-encoded
			 * @returns {string} the attribute, or nothing
			 */
			(match, quote, hexId) => {
				const chunk = chunksById.get(
					Buffer.from(hexId, "hex").toString("utf8")
				);
				// Webpack names a chunk it built, so text naming none is data.
				if (!chunk) return match;
				const attribute = ` charset=${quote}utf-8${quote}`;
				if (keep) return attribute;
				for (const file of chunk.files) {
					if (isHotUpdateFile(compilation, file) || isCssFile(file)) continue;
					const asset = compilation.getAsset(file);
					if (!asset) continue;
					const buffer = asset.source.buffer();
					for (let i = 0; i < buffer.length; i++) {
						if (buffer[i] > 0x7f || buffer[i] === 0x1b) return attribute;
					}
					return "";
				}
				return "";
			}
		);
	}

	/**
	 * Drop every ` integrity="<sentinel>"` from `content`. Used on the HTML
	 * string embedded in a JS chunk (e.g. `<iframe srcdoc>`), where a real SRI
	 * hash can't be produced - the chunk's own bytes aren't final at render time
	 * - and resolving it later would mutate the chunk after its content hash was
	 * computed. Only real HTML output assets keep the sentinel for late resolution.
	 * @param {string} content content
	 * @param {Compilation} compilation compilation
	 * @returns {string} content with integrity sentinels removed
	 */
	static stripChunkIntegritySentinels(content, compilation) {
		if (!content.includes("__WEBPACK_HTML_INTEGRITY__")) return content;
		const chunksById = getChunksById(compilation);
		return content.replace(
			INTEGRITY_SENTINEL_STRIP_REGEXP,
			/**
			 * Drops one integrity sentinel, keeping text that names no chunk.
			 * @param {string} match the sentinel
			 * @param {string} _quote the attribute's quote
			 * @param {string} hexId the chunk id, hex-encoded
			 * @returns {string} the replacement
			 */
			(match, _quote, hexId) =>
				chunksById.has(Buffer.from(hexId, "hex").toString("utf8")) ? "" : match
		);
	}

	/**
	 * Drop every inline sentinel from `content`, the HTML string embedded in a
	 * JS chunk, where a chunk's content is never written. Text naming no chunk
	 * is data and stays.
	 * @param {string} content content
	 * @param {Compilation} compilation compilation
	 * @returns {string} content with inline sentinels removed
	 */
	static stripChunkInlineSentinels(content, compilation) {
		if (!content.includes("__WEBPACK_HTML_INLINE__")) return content;
		const chunksById = getChunksById(compilation);
		return content.replace(
			INLINE_SENTINEL_REGEXP,
			/**
			 * Drops one inline sentinel, keeping text that names no chunk.
			 * @param {string} match the sentinel
			 * @param {string} hexId the chunk id, hex-encoded
			 * @returns {string} the replacement
			 */
			(match, hexId) =>
				chunksById.has(Buffer.from(hexId, "hex").toString("utf8")) ? "" : match
		);
	}

	/**
	 * Replace every ` integrity="<sentinel>"` with the chunk's real SRI hashes,
	 * or drop the attribute when `integrity` (a function) returns `false` for it.
	 * @param {string} content content
	 * @param {Compilation} compilation compilation
	 * @param {HtmlIntegrity} integrity the `output.html.integrity` option
	 * @returns {string} resolved content
	 */
	static resolveChunkIntegritySentinels(content, compilation, integrity) {
		if (!content.includes("_INTEGRITY__")) return content;

		const crypto = require("crypto");

		// Report each bad hash algorithm once, not once per referencing tag.
		/** @type {Set<string>} */
		const reportedBadAlgorithms = new Set();

		/**
		 * The integrity attribute of a file.
		 * @param {Chunk} chunk the chunk the file belongs to
		 * @param {string | undefined} filename the file
		 * @param {string} quote the attribute's quote, as escaped
		 * @returns {string} the attribute, or nothing
		 */
		const integrityAttribute = (chunk, filename, quote) => {
			if (!filename) return "";
			const asset = compilation.getAsset(filename);
			if (!asset) return "";
			const algorithms =
				typeof integrity === "function"
					? integrity({ chunk, filename })
					: integrity === true
						? ["sha384"]
						: integrity;
			if (!algorithms || algorithms.length === 0) return "";
			const buffer = asset.source.buffer();
			/** @type {string[]} */
			const parts = [];
			for (const algorithm of algorithms) {
				// `crypto.createHash` throws on an unknown algorithm name - turn
				// that into a webpack error and skip the algorithm instead of
				// crashing the whole compilation out of `processAssets`.
				try {
					parts.push(
						`${algorithm}-${crypto
							.createHash(algorithm)
							.update(buffer)
							.digest("base64")}`
					);
				} catch (_err) {
					if (!reportedBadAlgorithms.has(algorithm)) {
						reportedBadAlgorithms.add(algorithm);
						compilation.errors.push(
							new WebpackError(
								`output.html.integrity: unsupported hash algorithm ${JSON.stringify(
									algorithm
								)}`
							)
						);
					}
				}
			}
			if (parts.length === 0) return "";
			return ` integrity=${quote}${parts.join(" ")}${quote}`;
		};

		const chunksById = getChunksById(compilation);
		const nomodule = nomoduleByCompilation.get(compilation);
		return content
			.replace(
				INTEGRITY_SENTINEL_REGEXP,
				/**
				 * Resolves one integrity sentinel.
				 * @param {string} match the sentinel
				 * @param {string} _quote the attribute's quote
				 * @param {string} hexId the chunk id, hex-encoded
				 * @param {string} contentHashType the chunk's content hash type
				 * @returns {string} the integrity attribute
				 */
				(match, _quote, hexId, contentHashType) => {
					const chunk = chunksById.get(
						Buffer.from(hexId, "hex").toString("utf8")
					);
					// Webpack names a chunk it built, so text naming none is data.
					if (!chunk) return match;
					// `chunk.files` holds the real emitted names (after
					// `RealContentHashPlugin`), so hash those bytes - not a name
					// re-derived from the template, which still has the pre-hash value.
					/** @type {string | undefined} */
					let filename;
					for (const file of chunk.files) {
						if (isHotUpdateFile(compilation, file)) continue;
						if ((contentHashType === "css") === isCssFile(file)) {
							filename = file;
							break;
						}
					}
					return integrityAttribute(chunk, filename, '"');
				}
			)
			.replace(
				NOMODULE_INTEGRITY_SENTINEL_REGEXP,
				/**
				 * Resolves one `nomodule` fallback file's integrity sentinel.
				 * @param {string} match the sentinel
				 * @param {string} quote the attribute's quote, as escaped
				 * @param {string} hexName the file's name in the fallback build, hex-encoded
				 * @param {string} name the file's name now, URI-encoded
				 * @returns {string} the integrity attribute
				 */
				(match, quote, hexName, name) => {
					const chunk =
						nomodule &&
						nomodule.chunks.get(Buffer.from(hexName, "hex").toString("utf8"));
					// Webpack names a file it built, so text naming none is data.
					if (!chunk) return match;
					/** @type {string | undefined} */
					let filename;
					try {
						filename = decodeURIComponent(name);
					} catch (_err) {
						return "";
					}
					return integrityAttribute(chunk, filename, quote || '"');
				}
			);
	}

	/**
	 * Drop every ` integrity="<sentinel>"` of a `nomodule` script, for a page
	 * that opts out of integrity.
	 * @param {string} content content
	 * @returns {string} content without them
	 */
	static stripNomoduleIntegritySentinels(content) {
		if (!content.includes("__WEBPACK_HTML_NOMODULE_INTEGRITY__")) {
			return content;
		}
		return content.replace(NOMODULE_INTEGRITY_SENTINEL_REGEXP, "");
	}

	/**
	 * Whether a chunk's content may be written into the page at all. An ES
	 * module chunk another group loads the runtime from must stay a file, or
	 * the page would run two copies of it.
	 * @param {Compilation} compilation the compilation
	 * @param {Chunk} chunk chunk to test
	 * @returns {boolean} false when the chunk has to stay a separate file
	 */
	static canInlineChunk(compilation, chunk) {
		if (compilation.options.output.module !== true) return true;
		for (const group of chunk.groupsIterable) {
			if (group.getChildren().length > 0) return false;
		}
		return true;
	}

	/**
	 * Whether `output.html.inline` writes a chunk's content into the page rather
	 * than referencing it. The string forms select by asset type, since a
	 * chunk's JavaScript and CSS share one name.
	 * @param {HtmlOption} htmlOption the `output.html` option
	 * @param {Chunk} chunk chunk to test
	 * @param {"javascript" | "css"} contentType which asset of the chunk is emitted
	 * @returns {boolean} true when that content is written into the page
	 */
	static isChunkInlined(htmlOption, chunk, contentType) {
		const inlineOption =
			typeof htmlOption === "object" ? htmlOption.inline : undefined;
		if (!inlineOption) return false;
		if (inlineOption === true) return true;
		if (inlineOption === "script") return contentType === "javascript";
		if (inlineOption === "style") return contentType === "css";
		// A tag's chunk is named after its page, so the template it emits under is
		// matched too; a global pattern carries `lastIndex`, so it is reset.
		const name = chunk.name || String(chunk.id);
		const { filenameTemplate } = chunk;
		return inlineOption.some((re) => {
			re.lastIndex = 0;
			if (re.test(name)) return true;
			if (typeof filenameTemplate !== "string") return false;
			re.lastIndex = 0;
			return re.test(filenameTemplate);
		});
	}

	/**
	 * @param {Chunk} chunk chunk
	 * @param {"javascript" | "css"} contentHashType which chunk asset to inline
	 * @returns {string} sentinel
	 */
	static makeChunkInlineSentinel(chunk, contentHashType) {
		const hexId = Buffer.from(String(chunk.id), "utf8").toString("hex");
		return `__WEBPACK_HTML_INLINE__${hexId}__${contentHashType}__END__`;
	}

	/**
	 * Replace every inline sentinel with the chunk's actual source content.
	 * Must run after `RealContentHashPlugin` so the final emitted filenames are
	 * known (we look up the asset by filename from `chunk.files`).
	 * @param {string} content content
	 * @param {Compilation} compilation compilation
	 * @param {string} htmlFilename output name of the HTML file being resolved (to rebase CSS urls)
	 * @param {Set<string>=} inlinedFiles collects every chunk file inlined here, so the caller can drop now-unreferenced assets
	 * @param {string=} basePrefix `../`s cancelling the HTML file's relative `<base href>`
	 * @param {string=} encoding the page's encoding when not UTF-8 (see `documentEncoding`)
	 * @param {boolean=} hasNoscript whether the whole page holds a `<noscript>`, when `content` is one part of it
	 * @returns {string} resolved content
	 */
	static resolveChunkInlineSentinels(
		content,
		compilation,
		htmlFilename,
		inlinedFiles,
		basePrefix = "",
		encoding = undefined,
		hasNoscript = NOSCRIPT_OPEN_REGEXP.test(content)
	) {
		if (!content.includes("__WEBPACK_HTML_INLINE__")) return content;
		const chunksById = getChunksById(compilation);
		const outputPath = compilation.options.output.path;
		// which chunk of the page it is, which tells a script from an equal one
		let inlined = 0;
		// `</noscript` only ends something on a page with a `<noscript>`
		const closers = hasNoscript
			? { css: /<\/(style|noscript)/gi, js: /<(\/(?:script|noscript)|!--)/gi }
			: { css: /<\/(style)/gi, js: /<(\/script|!--)/gi };
		return content.replace(
			INLINE_SENTINEL_STATEMENT_REGEXP,
			/**
			 * Inlines one chunk sentinel.
			 * @param {string} match the sentinel
			 * @param {string} hexId the chunk id, hex-encoded
			 * @param {string} contentHashType the chunk's content hash type
			 * @param {string} terminator the `;` a minifier ended the sentinel's statement with
			 * @returns {string} the chunk's code
			 */
			(match, hexId, contentHashType, terminator) => {
				const chunkId = Buffer.from(hexId, "hex").toString("utf8");
				const chunk = chunksById.get(chunkId);
				// Webpack names a chunk it built, so text naming none is data.
				if (!chunk) return match;
				const isCss = contentHashType === "css";
				let out = "";
				for (const file of chunk.files) {
					if (isCss !== isCssFile(file)) continue;
					if (isHotUpdateFile(compilation, file)) continue;
					const asset = compilation.getAsset(file);
					if (!asset) continue;
					let raw = String(asset.source.source());
					const license = asset.info.related && asset.info.related.license;
					if (typeof license === "string") {
						raw = rebaseLicenseBanner(
							raw,
							/** @type {{ licenseBanner?: LicenseBanner }} */ (asset.info)
								.licenseBanner,
							license,
							htmlFilename,
							outputPath,
							basePrefix
						);
					}
					if (isCss) {
						// Styles move into the document, so relative `url(...)` must be
						// rebased; then escape `</style` and `</noscript` so neither closes
						// the block, or a `<noscript>` around it, early.
						raw = rebaseCssUrls(
							raw,
							file,
							htmlFilename,
							outputPath,
							basePrefix
						).replace(closers.css, "<\\/$1");
					} else {
						// Escape `</script`, `</noscript` (early close of either) and `<!--`
						// (script-data escaped state).
						raw = getInlineScript().escapeScriptClosers(raw, closers.js);
					}
					out += raw;
					if (inlinedFiles) inlinedFiles.add(file);
				}
				// a page in another encoding gets the code in it
				if (encoding !== undefined) {
					const { escapeCssCodePoint, toDocument } = getDocumentEncoding();
					out = isCss
						? toDocument(out, encoding, escapeCssCodePoint)
						: getInlineScript().scriptToDocument(
								out,
								encoding,
								`inline ${inlined++}`
							);
				}
				return out.endsWith(";") ? out : out + terminator;
			}
		);
	}

	/**
	 * Parses the final HTML once and collects everything the `output.html`
	 * post-processing stages need: every `<script>`/`<link>`/`<style>`/`<meta>` as
	 * a mutable descriptor (for `transformTags`) paired with its source span, an
	 * attribute snapshot (to detect changes), and - for `<script>`/`<style>` - the
	 * raw-text body range and nonce insertion point (for CSP); plus the
	 * `<head>`/`<body>` open/content-end anchors (for `injectTags`). One parse feeds
	 * `injectTags` + `transformTags` + CSP, which `renderHtml` then applies in a
	 * single pass. Uses the pipeline's own parser (no regex).
	 * @param {string} content the final HTML (inline content already resolved)
	 * @returns {HtmlModel} the collected model
	 */
	static collectHtml(content) {
		/** @type {HtmlMutableTag[]} */
		const tags = [];
		/** @type {(HtmlTagSpan | null)[]} */
		const spans = [];
		/** @type {(string | null)[]} */
		const originals = [];
		/** @type {(HtmlTagDescriptor | null)[]} */
		const descriptors = [];
		let headOpen = -1;
		let headEnd = -1;
		let bodyOpen = -1;
		let bodyEnd = -1;
		let headDepth = 0;
		let bodyDepth = 0;
		let doctypeEnd = -1;
		let htmlContentStart = -1;
		let hasNoscript = false;
		// Names of the open elements, so a tag knows its parent.
		/** @type {string[]} */
		const open = [];
		// `skip.text` populates `contentEnd` (raw-text body end) without
		// materializing text nodes; `</script` stays escaped, so CSP hashes match
		// the exact bytes the browser sees.
		const { Field, Flag, NodeType, Part } = getHtmlParser();
		const { SourceProcessor } = getHtmlSyntax();
		/**
		 * Where an element's content starts; a parser-inserted one has no tag, so
		 * its content starts where it does.
		 * @param {HtmlPath} path the element's path
		 * @returns {number} the offset
		 */
		const contentStart = (path) => {
			const start = path.startOf(Part.content);
			return start === -1 ? path.start() : start;
		};
		new SourceProcessor()
			.use({
				[NodeType.Doctype]: (path) => {
					if (doctypeEnd < 0) doctypeEnd = path.end();
				},
				[NodeType.Element]: {
					enter: (path) => {
						const name = path.name();
						open.push(name);
						if (name === "html") {
							if (htmlContentStart < 0) {
								htmlContentStart = path.startOf(Part.content);
							}
						} else if (name === "noscript") {
							hasNoscript = true;
						} else if (name === "head") {
							if (headOpen < 0) {
								// An implied `<head>` starts after `<html>` or the doctype,
								// whichever comes last: a tag before the doctype means quirks.
								headOpen = headEnd =
									path.startOf(Part.content) !== -1
										? contentStart(path)
										: Math.max(htmlContentStart, doctypeEnd, 0);
							}
							headDepth++;
						} else if (name === "body") {
							if (bodyOpen < 0) bodyOpen = bodyEnd = contentStart(path);
							bodyDepth++;
						}
					},
					// Collected on exit, since an element's `end` is final only once it
					// closes. `script`, `style`, `link` and `meta` never nest in each
					// other, so exiting keeps them in source order.
					exit: (path) => {
						open.pop();
						const name = path.name();
						if (name === "head") {
							if (headDepth > 0) headDepth--;
							return;
						}
						if (name === "body") {
							if (bodyDepth > 0) bodyDepth--;
							return;
						}
						const end = path.end();
						if (headDepth > 0 && end > headEnd) headEnd = end;
						if (bodyDepth > 0 && end > bodyEnd) bodyEnd = end;
						if (
							name !== "script" &&
							name !== "link" &&
							name !== "style" &&
							name !== "meta"
						) {
							return;
						}
						/** @type {Record<string, string | boolean | undefined>} */
						const attrs = {};
						const count = path.fieldCount(Field.attributes);
						for (let i = 0; i < count; i++) {
							const attr = path.field(i, Field.attributes);
							const valueStart = path.startOf(Part.value, attr);
							attrs[path.name(attr)] =
								valueStart === -1
									? true
									: path.source(valueStart, path.endOf(Part.value, attr));
						}
						const isRawText = name === "script" || name === "style";
						tags.push({
							tag: name,
							attrs,
							injectTo: bodyDepth > 0 ? "body" : "head"
						});
						spans.push({
							start: path.start(),
							openEnd: path.startOf(Part.content),
							end,
							location: bodyDepth > 0 ? "body" : "head",
							nameEnd: isRawText ? path.endOf(Part.name) : -1,
							contentEnd: isRawText ? path.endOf(Part.content) : -1,
							selfClosing: path.flag(Flag.selfClosing),
							headChild: open[open.length - 1] === "head"
						});
						originals.push(snapshotAttrs(attrs));
						descriptors.push(null);
					}
				}
			})
			// Read as a browser that runs the page's scripts does, where what a
			// `<noscript>` holds is text, so no tag in one is edited.
			.process(content, { skip: { text: true }, scripting: true });
		return {
			tags,
			spans,
			originals,
			descriptors,
			anchors: { headOpen, headEnd, bodyOpen, bodyEnd },
			hasNoscript
		};
	}

	/**
	 * Appends `injectTags` descriptors to the model as spanless tags (pure inserts
	 * placed by `injectTo`), so `transformTags` sees them alongside the page's own
	 * tags and CSP hashes any injected inline `<script>`/`<style>`. `attrs` is
	 * copied so a `transformTags` mutation never corrupts the caller's descriptor.
	 * @param {HtmlModel} model the value from `collectHtml`
	 * @param {HtmlTagDescriptor[]} injected the `injectTags` descriptors
	 * @returns {void}
	 */
	static addInjectedTags(model, injected) {
		for (const descriptor of injected) {
			model.tags.push({
				tag: descriptor.tag,
				attrs: descriptor.attrs ? { ...descriptor.attrs } : {},
				injectTo: descriptor.injectTo || "head"
			});
			model.spans.push(null);
			model.originals.push(null);
			model.descriptors.push(descriptor);
		}
	}

	/**
	 * Renders the collected (and hook-mutated) model back into HTML in a single
	 * pass: injected tags are placed by `injectTo`; an existing tag is left
	 * byte-for-byte unless it was removed, moved (`<head>`<->`<body>`, honoring
	 * `*-prepend`), or had its `attrs` changed; and - when `csp` is set and the
	 * page declares no CSP - a strict `<meta http-equiv="Content-Security-Policy">`
	 * is injected with a hash of every inline `<script>`/`<style>` (page's own and
	 * injected) plus an optional placeholder `nonce` on each. Edits are applied
	 * in one ascending pass; at a shared offset an insert is emitted before a
	 * delete/replace's text.
	 * @param {string} content the collected HTML (inline content already resolved)
	 * @param {HtmlModel} model the value from `collectHtml` after the hooks
	 * @param {CspOption} csp the `output.html.csp` option
	 * @param {string=} encoding the page's encoding when not UTF-8 (see `documentEncoding`)
	 * @returns {string} the rendered HTML
	 */
	static renderHtml(content, model, csp, encoding) {
		const { escapeAttribute } = getHtmlParser();
		const { tags, spans, originals, descriptors, anchors } = model;
		// CSP setup: an author-declared policy (page's own or injected) wins.
		const options = csp ? (csp === true ? {} : csp) : undefined;
		const nonce = options && options.nonce;
		let hasCsp = false;
		if (options) {
			for (let i = 0; i < tags.length; i++) {
				const tag = tags[i];
				if (tag.remove || tag.tag !== "meta" || !metaIsCsp(tag.attrs)) {
					continue;
				}
				const span = spans[i];
				// A policy `<meta>` applies only as a child of the `<head>`.
				const applies =
					span && (tag.injectTo === undefined || tag.injectTo === span.location)
						? span.headChild
						: (tag.injectTo || "head").startsWith("head");
				if (applies) {
					hasCsp = true;
					break;
				}
			}
		}
		const addCsp = Boolean(options) && !hasCsp;
		/** @type {Set<string>} */
		const scriptSrc = new Set();
		/** @type {Set<string>} */
		const styleSrc = new Set();
		let hashOf;
		/**
		 * The characters of text taken from the page, which a policy hashes.
		 * @param {string} text the text
		 * @returns {string} the characters
		 */
		const pageText = (text) =>
			encoding === undefined
				? text
				: getDocumentEncoding().fromDocument(text, encoding);
		/**
		 * Characters put into the page, in its encoding.
		 * @param {string} text the characters
		 * @param {(codePoint: number) => string} escape escapes a character the encoding lacks
		 * @returns {string} the text
		 */
		const toPageText = (text, escape) =>
			encoding === undefined
				? text
				: getDocumentEncoding().toDocument(text, encoding, escape);
		/**
		 * An injected tag's children in the page's encoding, escaped as its body reads them.
		 * @param {HtmlTagDescriptor} descriptor the injected tag
		 * @param {number} index which of the injected tags it is, which tells a script from an equal one
		 * @returns {string} the children
		 */
		const toPageChildren = (descriptor, index) => {
			const { escapeCssCodePoint, escapeHtmlCodePoint } = getDocumentEncoding();
			const children = descriptor.children || "";
			if (descriptor.tag === "script") {
				return encoding === undefined
					? children
					: getInlineScript().scriptToDocument(
							children,
							encoding,
							`inject ${index}`
						);
			}
			return toPageText(
				children,
				descriptor.tag === "style" ? escapeCssCodePoint : escapeHtmlCodePoint
			);
		};
		if (addCsp) {
			const hashFunction =
				/** @type {Exclude<CspOption, boolean | undefined>} */ (options)
					.hashFunction || "sha256";
			const createHash = getCreateNodeHash();
			hashOf = (/** @type {string} */ body) =>
				`'${hashFunction}-${createHash(hashFunction)
					.update(body, "utf8")
					.digest("base64")}'`;
		}
		// Insertions accumulated per offset (placement order preserved); range edits
		// replace/delete an existing tag's span; region groups collect placements so
		// `*-prepend` precedes the plain name at a shared (empty-region) anchor.
		/** @type {Map<number, string>} */
		const inserts = new Map();
		/** @type {(pos: number, text: string) => void} */
		const at = (pos, text) => {
			if (text) inserts.set(pos, (inserts.get(pos) || "") + text);
		};
		// Placements accumulate per region so `*-prepend` always precedes the plain
		// name at a shared offset (an empty `<head>`/`<body>`); emitted at the anchors
		// after the loop.
		/** @type {Record<string, string>} */
		const groups = {
			"head-prepend": "",
			head: "",
			"body-prepend": "",
			body: ""
		};
		/** @type {(region: string | undefined, text: string) => void} */
		const place = (region, text) => {
			if (text) {
				groups[region !== undefined && region in groups ? region : "head"] +=
					text;
			}
		};
		/** @type {{ start: number, end: number, text: string, insert: boolean }[]} */
		const edits = [];
		for (let i = 0; i < tags.length; i++) {
			const tag = tags[i];
			const span = spans[i];
			const isRawText = tag.tag === "script" || tag.tag === "style";
			const needsNonce =
				addCsp &&
				Boolean(nonce) &&
				isRawText &&
				!attrPresent(tag.attrs, "nonce");
			// Hash an inline `<script>`/`<style>` (page's own or injected). External
			// `<script src>` is covered by `'self'`; a self-closing tag has no body.
			if (addCsp && isRawText && !tag.remove) {
				const isScript = tag.tag === "script";
				let body = "";
				if (span) {
					if (
						!span.selfClosing &&
						!(isScript && attrPresent(tag.attrs, "src"))
					) {
						body = pageText(content.slice(span.openEnd, span.contentEnd));
					}
				} else if (!(isScript && attrPresent(tag.attrs, "src"))) {
					// what the page holds once escaped, as the browser hashes it
					// escaped as the tag it became, as it is written below
					body = pageText(
						toPageChildren(
							{
								.../** @type {HtmlTagDescriptor} */ (descriptors[i]),
								tag: tag.tag
							},
							i
						)
					);
				}
				if (body !== "") {
					(isScript ? scriptSrc : styleSrc).add(
						/** @type {(body: string) => string} */ (hashOf)(body)
					);
				}
			}
			if (!span) {
				// Injected tag: serialize (with a nonce when CSP asks) and place it.
				if (tag.remove) continue;
				const descriptor = /** @type {HtmlTagDescriptor} */ (descriptors[i]);
				const attrs = needsNonce
					? { nonce: /** @type {string} */ (nonce), ...tag.attrs }
					: tag.attrs;
				// the markup is escaped first, so a reference for a character the
				// page's encoding lacks is not escaped again
				const markup = toPageText(
					serializeTag({
						tag: tag.tag,
						attrs,
						voidTag: descriptor.voidTag
					}),
					getDocumentEncoding().escapeHtmlCodePoint
				);
				const closing = `</${tag.tag}>`;
				place(
					tag.injectTo || "head",
					markup.endsWith(closing)
						? markup.slice(0, -closing.length) +
								toPageChildren({ ...descriptor, tag: tag.tag }, i) +
								closing
						: markup
				);
				continue;
			}
			// Existing tag.
			if (tag.remove) {
				edits.push({
					start: span.start,
					end: span.end,
					text: "",
					insert: false
				});
				continue;
			}
			const attrsChanged = snapshotAttrs(tag.attrs) !== originals[i];
			const moved =
				tag.injectTo !== undefined && tag.injectTo !== span.location;
			const nonceStr = needsNonce
				? ` nonce="${escapeAttribute(/** @type {string} */ (nonce))}"`
				: "";
			if (moved) {
				const opening = `<${tag.tag}${nonceStr}${serializeAttrs(tag.attrs)}>`;
				edits.push({
					start: span.start,
					end: span.end,
					text: "",
					insert: false
				});
				place(tag.injectTo, opening + content.slice(span.openEnd, span.end));
			} else if (attrsChanged) {
				// Rewrite the opening tag (a nonce, if any, lands first).
				edits.push({
					start: span.start,
					end: span.openEnd,
					text: `<${tag.tag}${nonceStr}${serializeAttrs(tag.attrs)}>`,
					insert: false
				});
			} else if (nonceStr) {
				// Nonce-only change: insert right after the tag name, rest verbatim.
				edits.push({
					start: span.nameEnd,
					end: span.nameEnd,
					text: nonceStr,
					insert: true
				});
			}
		}
		if (addCsp) {
			if (model.hasNoscript) {
				for (const body of noscriptStyleBodies(content)) {
					if (body !== "") {
						styleSrc.add(
							/** @type {(body: string) => string} */ (hashOf)(pageText(body))
						);
					}
				}
			}
			if (nonce) {
				scriptSrc.add(`'nonce-${nonce}'`);
				styleSrc.add(`'nonce-${nonce}'`);
			}
			// Strict baseline; a user `policy` directive replaces one, hashes/nonce append.
			/** @type {Map<string, Set<string>>} */
			const directives = new Map([
				["script-src", new Set(["'self'"])],
				["style-src", new Set(["'self'"])],
				["object-src", new Set(["'none'"])],
				["base-uri", new Set(["'self'"])]
			]);
			const policyOption =
				/** @type {Exclude<CspOption, boolean | undefined>} */ (options).policy;
			for (const [name, value] of Object.entries(policyOption || {})) {
				directives.set(name, new Set(Array.isArray(value) ? value : [value]));
			}
			/** @type {(name: string, extra: Set<string>) => void} */
			const append = (name, extra) => {
				let set = directives.get(name);
				if (!set) directives.set(name, (set = new Set()));
				for (const value of extra) set.add(value);
			};
			append("script-src", scriptSrc);
			append("style-src", styleSrc);
			const policy = [...directives]
				.filter(([, values]) => values.size > 0)
				.map(([name, values]) => `${name} ${[...values].join(" ")}`)
				.join("; ");
			const meta = `<meta http-equiv="Content-Security-Policy" content="${escapeAttribute(
				policy
			)}">`;
			// First at the head anchor, so it precedes any head-prepend tag.
			at(anchors.headOpen, meta);
		}
		// Emit region placements at the `<head>`/`<body>` anchors (after any CSP
		// meta, prepend before the plain name). The parser always synthesizes an
		// implied `<head>`/`<body>`, so both anchors are always present.
		at(anchors.headOpen, groups["head-prepend"]);
		at(anchors.headEnd, groups.head);
		at(anchors.bodyOpen, groups["body-prepend"]);
		at(anchors.bodyEnd, groups.body);
		for (const [pos, text] of inserts) {
			edits.push({ start: pos, end: pos, text, insert: true });
		}
		if (edits.length === 0) return content;
		// Ascending single pass over the (non-overlapping) edits - O(page + edits)
		// instead of two full-page copies per edit; the tie-break reproduces the
		// former right-to-left order (insert text lands before a replacement's).
		edits.sort(
			(a, b) => a.start - b.start || Number(b.insert) - Number(a.insert)
		);
		let result = "";
		let cursor = 0;
		for (const edit of edits) {
			result += content.slice(cursor, edit.start);
			result += edit.text;
			if (edit.end > cursor) cursor = edit.end;
		}
		return result + content.slice(cursor);
	}

	/**
	 * Embeds each inlined chunk's content hash into its inline sentinel
	 * (`...__<type>__END__` -> `...__<type>__<hash>__END__`). The sentinel otherwise
	 * carries only the stable chunk id, so the host HTML's bytes wouldn't change
	 * when the inlined content changes - the resolved chunk URL that normally
	 * busts the page `[contenthash]` is gone once inlined. Embedding the hash
	 * makes the emitted bytes content-dependent, so both the initial hash and
	 * RealContentHashPlugin's recompute pick up inlined-content changes. The
	 * resolver (`resolveChunkInlineSentinels`) ignores this segment.
	 * @param {string} content content with chunk-url sentinels already resolved
	 * @param {Compilation} compilation compilation
	 * @returns {string} content with content-hash-tagged inline sentinels
	 */
	static embedInlineChunkHashes(content, compilation) {
		if (!content.includes("__WEBPACK_HTML_INLINE__")) return content;
		const chunksById = getChunksById(compilation);
		return content.replace(
			INLINE_SENTINEL_REGEXP,
			/**
			 * Embeds the chunk's hash into one inline sentinel.
			 * @param {string} match the sentinel
			 * @param {string} hexId the chunk id, hex-encoded
			 * @param {string} contentHashType the chunk's content hash type
			 * @returns {string} the sentinel with the hash
			 */
			(match, hexId, contentHashType) => {
				const chunkId = Buffer.from(hexId, "hex").toString("utf8");
				const chunk = chunksById.get(chunkId);
				if (!chunk) return match;
				const hash =
					(chunk.contentHash && chunk.contentHash[contentHashType]) ||
					chunk.renderedHash ||
					chunk.hash;
				if (!hash) return match;
				return `__WEBPACK_HTML_INLINE__${hexId}__${contentHashType}__${hash}__END__`;
			}
		);
	}

	/**
	 * Creates an instance of HtmlGenerator.
	 * @param {HtmlGeneratorOptions=} options generator options
	 * @param {ModuleGraph=} moduleGraph the module graph; used to detect when an HTML module is reached as a compilation entry so `extract` can default to `true` for it
	 * @param {((module: NormalModule) => boolean)=} isPageOnly tells whether the module's only output is its emitted page, so it exposes no JavaScript
	 */
	constructor(options, moduleGraph, isPageOnly) {
		super();
		/** @type {HtmlGeneratorOptions} */
		this.options = options || {};
		/** @type {ModuleGraph | undefined} */
		this._moduleGraph = moduleGraph;
		/** @type {((module: NormalModule) => boolean) | undefined} */
		this._isPageOnly = isPageOnly;
		// Raw render shared between the JS and HTML passes of one `codeGeneration()`
		// call, which differ only in `undoPath`. Keyed by that call's
		// `runtimeRequirements` Set, so the entry is scoped to it and releases with it.
		/** @type {WeakMap<RuntimeRequirements, { content: string, text: string | undefined }>} */
		this._rawRenderCache = new WeakMap();
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @param {TModule} module module for which the bailout reason should be determined
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(module, context) {
		// The HMR shim references the per-module `module.hot`, and a concatenated
		// file shares one `module`, so the self-accept wiring would target the wrong
		// id. Bail out, keeping the module's own scope.
		if (module.hot) {
			return "HTML module needs its own module scope for HMR";
		}
		return undefined;
	}

	/**
	 * Whether this HTML module is reached as a compilation entry. Entry
	 * modules have at least one incoming connection without an
	 * `originModule` (the EntryDependency added by `compilation.addEntry`) -
	 * this covers both HTML-as-entry-point and a linked `type: "html"` page
	 * (added as its own entry by HtmlModulesPlugin).
	 * @param {TModule} module module
	 * @returns {boolean} true when the module is an entry
	 */
	_isEntryModule(module) {
		if (!this._moduleGraph) return false;
		for (const connection of this._moduleGraph.getIncomingConnections(module)) {
			if (!connection.originModule) return true;
		}
		return false;
	}

	/**
	 * Whether every module reading this one writes it into an `<iframe srcdoc>`,
	 * which reads only its markup, so it needs no JavaScript side.
	 * @param {TModule} module module
	 * @returns {boolean} true when only `srcdoc` attributes read the module
	 */
	_isSrcdocOnly(module) {
		if (!this._moduleGraph) return false;
		let read = false;
		for (const connection of this._moduleGraph.getIncomingConnections(module)) {
			const { dependency } = connection;
			if (!dependency || dependency.category !== "html-srcdoc") return false;
			read = true;
		}
		return read;
	}

	/**
	 * Whether to emit the extracted `.html` file for this module.
	 * `options.extract === true` always extracts; `false` and `"inline"` never;
	 * when the option is left unspecified, extraction defaults to on for HTML
	 * modules used as compilation entries - that's the HTML-as-entry-point case
	 * and a linked `type: "html"` page (which is added as its own entry).
	 * @param {TModule} module module
	 * @returns {boolean} true when the `.html` file should be emitted
	 */
	_shouldExtract(module) {
		const { extract } = this.options;
		if (extract === true) return true;
		if (extract === false || extract === "inline") return false;
		return this._isEntryModule(module);
	}

	/**
	 * Whether this module exposes the `html` source type. Like `_shouldExtract`,
	 * but `"inline"` also exposes it - the processed HTML is read back into the
	 * host attribute (e.g. `<iframe srcdoc>`) instead of emitted as a file.
	 * @param {TModule} module module
	 * @returns {boolean} true when the `html` source type is available
	 */
	_shouldExposeHtmlType(module) {
		if (this.options.extract === "inline") return true;
		return this._shouldExtract(module);
	}

	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		if (this._shouldExposeHtmlType(module)) {
			// A page nothing else reads has no JavaScript side: that chunk would
			// only re-export the markup already emitted as the `.html` asset.
			if (this._isPageOnly && this._isPageOnly(module)) return HTML_TYPES;
			if (this._isSrcdocOnly(module)) return HTML_TYPES;
			return JAVASCRIPT_AND_HTML_TYPES;
		}
		return JAVASCRIPT_TYPES;
	}

	/**
	 * @returns {boolean} whether getTypes() depends on the module's incoming connections
	 */
	getTypesDependOnIncomingConnections() {
		// Every page that can expose the html type reads incoming connections -
		// for the `extract` default, and for the page-only JavaScript drop.
		return this.options.extract !== false;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type) {
		const originalSource = module.originalSource();
		if (!originalSource) return 0;
		if (type === HTML_TYPE) return originalSource.size();
		return originalSource.size() + 10;
	}

	/**
	 * Processes the provided module.
	 * @param {Dependency} dependency the dependency to generate
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the template context (shared across all dependencies of the module)
	 * @returns {void}
	 */
	sourceDependency(dependency, source, templateContext) {
		const constructor =
			/** @type {DependencyConstructor} */
			(dependency.constructor);
		const template = templateContext.dependencyTemplates.get(constructor);
		if (!template) {
			throw new Error(
				`No template for dependency: ${dependency.constructor.name}`
			);
		}

		template.apply(dependency, source, templateContext);
	}

	/**
	 * Processes the provided dependencies block.
	 * @param {DependenciesBlock} block the dependencies block which will be processed
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the template context
	 * @returns {void}
	 */
	sourceBlock(block, source, templateContext) {
		for (const dependency of block.dependencies) {
			this.sourceDependency(dependency, source, templateContext);
		}

		for (const childBlock of block.blocks) {
			this.sourceBlock(childBlock, source, templateContext);
		}
	}

	/**
	 * Processes the provided module.
	 * @param {TModule} module the module to generate
	 * @param {InitFragment<GenerateContext>[]} initFragments mutable list of init fragments
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {GenerateContext} generateContext the generateContext
	 * @returns {void}
	 */
	sourceModule(module, initFragments, source, generateContext) {
		// Only `dependency` varies across `template.apply` calls, so one context
		// (and one lazy `chunkInitFragments` getter) serves the whole module.
		/** @type {InitFragment<ChunkRenderContext>[] | undefined} */
		let chunkInitFragments;
		/** @type {DependencyTemplateContext} */
		const templateContext = {
			runtimeTemplate: generateContext.runtimeTemplate,
			dependencyTemplates: generateContext.dependencyTemplates,
			moduleGraph: generateContext.moduleGraph,
			chunkGraph: generateContext.chunkGraph,
			module,
			runtime: generateContext.runtime,
			runtimeRequirements: generateContext.runtimeRequirements,
			concatenationScope: generateContext.concatenationScope,
			codeGenerationResults:
				/** @type {CodeGenerationResults} */
				(generateContext.codeGenerationResults),
			initFragments,
			get chunkInitFragments() {
				if (!chunkInitFragments) {
					const data =
						/** @type {NonNullable<GenerateContext["getData"]>} */
						(generateContext.getData)();
					chunkInitFragments = data.get("chunkInitFragments");
					if (!chunkInitFragments) {
						chunkInitFragments = [];
						data.set("chunkInitFragments", chunkInitFragments);
					}
				}

				return chunkInitFragments;
			}
		};

		for (const dependency of module.dependencies) {
			this.sourceDependency(dependency, source, templateContext);
		}

		if (module.presentationalDependencies !== undefined) {
			for (const dependency of module.presentationalDependencies) {
				this.sourceDependency(dependency, source, templateContext);
			}
		}

		for (const childBlock of module.blocks) {
			this.sourceBlock(childBlock, source, templateContext);
		}
	}

	/**
	 * Run all HTML dependency templates against the original module source and
	 * return the rewritten HTML. When `undoPath` is a string, `[webpack/auto]`
	 * placeholders left in by asset/url dependencies are resolved to that
	 * undo path (use `""` to make URLs root-relative). When `undoPath` is
	 * `undefined`, the placeholders are preserved so the caller (typically
	 * `HtmlModulesPlugin#renderManifest`, which only knows the final
	 * `.html` filename after code generation) can resolve them itself.
	 * @param {TModule} module the module to render
	 * @param {GenerateContext} generateContext the generate context
	 * @param {string=} undoPath value to substitute for `[webpack/auto]` placeholders
	 * @returns {{ content: string, text: string | undefined }} the rewritten HTML, and the stand-in hiding the page's own marker text
	 */
	_renderHtml(module, generateContext, undoPath) {
		// No dependency template branches on `type` or writes
		// `runtimeRequirements`, so the raw render is computed once per
		// `codeGeneration()`; the passes diverge only in the substitution below.
		const cacheKey = generateContext.runtimeRequirements;
		let raw = this._rawRenderCache.get(cacheKey);
		if (raw === undefined) {
			const originalSource = /** @type {Source} */ (module.originalSource());
			const source = new ReplaceSource(originalSource);
			/** @type {InitFragment<GenerateContext>[]} */
			const initFragments = [];

			this.sourceModule(module, initFragments, source, generateContext);
			const text = hideMarkerText(source, originalSource);
			raw = {
				content: /** @type {string} */ (
					withoutNestedReplacements(source, originalSource).source()
				),
				text
			};
			this._rawRenderCache.set(cacheKey, raw);
		}
		const { content: rawContent, text } = raw;

		// The page's own placeholder and marker text stays hidden until every
		// pass that resolves them has run; the caller puts it back.
		if (undoPath === undefined) {
			// HTML output - leave sentinels and `[webpack/auto]` for renderManifest,
			// which reads the stand-in from the code generation data.
			if (text !== undefined && generateContext.getData) {
				generateContext.getData().set(MARKER_TEXT_DATA, text);
			}
			return { content: rawContent, text };
		}

		// JS-export path - resolve `[webpack/auto]` inline; chunk-URL sentinels
		// stay for `HtmlModulesPlugin`'s `JavascriptModulesPlugin.render` tap.
		let content = rawContent;
		if (content.includes(PUBLIC_PATH_AUTO)) {
			// A relative `<base href>` prepends `../`s so the base can't misdirect
			// the rewritten URLs (see `HtmlParser`).
			const { buildInfo } = /** @type {BuiltHtmlModule} */ (module);
			const basePrefix = buildInfo.baseUrlPrefix || "";
			content = content.split(PUBLIC_PATH_AUTO).join(basePrefix + undoPath);
		}
		return { content, text };
	}

	/**
	 * The stand-in the render chose for the page's own placeholder and marker text.
	 * @param {CodeGenerationResultData | undefined} data the page module's code generation data
	 * @returns {string | undefined} the stand-in, when the page spells one
	 */
	static getMarkerText(data) {
		const text = data && data.get(MARKER_TEXT_DATA);
		return typeof text === "string" ? text : undefined;
	}

	/**
	 * Counts one more `<iframe srcdoc>` level around each url sentinel in a
	 * frame's markup written into its host's attribute.
	 * @param {string} html the frame's markup, escaped for the attribute
	 * @param {number=} frame where the frame's attribute starts in its host, naming its document
	 * @returns {string} the markup
	 */
	static nestUrlSentinels(html, frame) {
		if (!html.includes("__WEBPACK_HTML_")) return html;
		const nested = html.replace(
			URL_SENTINEL_NESTING_REGEXP,
			(_, sentinel, nesting) =>
				`${sentinel}__n${(Number(nesting) || 0) + 1}__END__`
		);
		if (!nested.includes("__WEBPACK_HTML_NOMODULE__")) return nested;
		return nested.replace(
			NOMODULE_SENTINEL_REGEXP,
			/**
			 * Puts a `nomodule` sentinel one frame deeper.
			 * @param {string} _ the sentinel
			 * @param {string} hex the entry name, hex-encoded
			 * @param {string} nonceHex the `nonce`, hex-encoded
			 * @param {string=} documents the frames it is in already
			 * @param {string=} nesting the levels around it already
			 * @returns {string} the sentinel
			 */
			(_, hex, nonceHex, documents, nesting) =>
				`__WEBPACK_HTML_NOMODULE__${hex}_${nonceHex}__d${frame === undefined ? 0 : frame}${
					documents ? `x${documents}` : ""
				}__n${(Number(nesting) || 0) + 1}__END__`
		);
	}

	/**
	 * Puts back the page's own placeholder and marker text hidden by the render.
	 * @param {string} content content with webpack's placeholders resolved
	 * @param {string | undefined} text the stand-in, from `getMarkerText`
	 * @param {string=} underscore what to write for the hidden `_`, so a host page that still resolves its markers reads it as data
	 * @returns {string} the content
	 */
	static restoreMarkerText(content, text, underscore = "_") {
		return text === undefined ? content : content.split(text).join(underscore);
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {TModule} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generate(module, generateContext) {
		const originalSource = module.originalSource();

		if (!originalSource) {
			return new RawSource("");
		}

		if (generateContext.type === HTML_TYPE) {
			// Preserve `[webpack/auto]`; renderManifest resolves it once `.html` filename is known.
			return new RawSource(
				this._renderHtml(module, generateContext, undefined).content
			);
		}

		// JS export: resolve `[webpack/auto]` to root-relative URLs. No `.html`
		// asset carries this markup, so an asset-level minimizer never sees it.
		const rendered = this._renderHtml(module, generateContext, "");
		const { charset: encoding, fragmentContext } =
			/** @type {HtmlModuleBuildInfo} */ (module.buildInfo);
		const source = new RawSource(
			HtmlGenerator.resolveFragmentSentinels(rendered.content)
		);
		const embedded =
			generateContext.runtimeTemplate.compilation._resolveEmbeddedSource(
				source,
				{
					type: HTML_TYPE,
					hostType: JAVASCRIPT_TYPE,
					module,
					as: fragmentContext
				}
			);
		const embeddedSource = embedded.source();
		let generated =
			typeof embeddedSource === "string"
				? embeddedSource
				: embeddedSource.toString("utf8");
		// a page in another encoding exports its characters, not its bytes
		// eslint-disable-next-line unicorn/text-encoding-identifier-case
		if (encoding !== undefined && encoding !== "utf-8") {
			generated = getDocumentEncoding().fromDocument(generated, encoding);
		}

		/** @type {string} */
		let sourceContent;
		// `module.hot` marks HMR being enabled, and concatenation merges into a
		// parent's scope where `module.hot.accept` would target the wrong id.
		// `getConcatenationBailoutReason` keeps such a module out of it.
		if (generateContext.concatenationScope && !module.hot) {
			generateContext.concatenationScope.registerNamespaceExport(
				ConcatenationScope.NAMESPACE_OBJECT_EXPORT
			);
			sourceContent = `${generateContext.runtimeTemplate.renderConst()} ${
				ConcatenationScope.NAMESPACE_OBJECT_EXPORT
			} = ${JSON.stringify(generated)};`;
		} else {
			generateContext.runtimeRequirements.add(RuntimeGlobals.module);
			if (module.hot && this._isEntryModule(module)) {
				// An entry page has no JavaScript that imports it to patch, so its next
				// version reloads it, whatever the client does with a decline. The hash
				// marks an edit that moved only into an extracted inline script.
				sourceContent = Template.asString([
					`${module.moduleArgument}.exports = ${JSON.stringify(generated)};`,
					`if (module.hot) { // ${
						/** @type {HtmlModuleBuildInfo} */ (module.buildInfo).hash
					}`,
					Template.indent([
						"module.hot.accept();",
						"if (module.hot.data && typeof window !== 'undefined' && window.location && typeof window.location.reload === 'function') window.location.reload();"
					]),
					"}"
				]);
			} else if (module.hot && this._shouldExtract(module)) {
				sourceContent = this._renderHmrShim(
					module,
					generated,
					generateContext.runtimeTemplate
				);
			} else {
				// A string an importer reads is updated as any module is, through the
				// importer's accept handler, or by a reload where none accepts it.
				sourceContent = `${module.moduleArgument}.exports = ${JSON.stringify(
					generated
				)};`;
			}
		}

		// The page's own marker text, now inside string literals, gets its `_`
		// as an escape no text search for a marker reads.
		return new RawSource(
			HtmlGenerator.restoreMarkerText(sourceContent, rendered.text, "\\u005F")
		);
	}

	/**
	 * Emits the JS shim with HMR self-acceptance for an extracted HTML module,
	 * which is also the document the browser is viewing: the shim patches
	 * `document.body` and `document.title` on every hot update so the
	 * rendered page reflects the new HTML without a full reload. The patching guard `module.hot.data` ensures the body is only
	 * replaced on a re-evaluation after a hot update - never on the initial
	 * page load, where `document.body` already matches the extracted HTML.
	 *
	 * The body / title / head-sans-title sections are cut out of the HTML
	 * with the HTML parser at build time and emitted as strings, so a
	 * `<body>` (or `</body>` / `<title>` / etc.) spelled inside a comment, an
	 * attribute value or a stylesheet is never taken for a tag. Real comments
	 * inside `<body>` survive into the patched DOM exactly as a full page
	 * reload would render them; the head drops its comments, so a
	 * comment-only head edit needs no reload.
	 *
	 * `<head>` changes beyond `<title>` (a new `<meta>`, a swapped
	 * `<link rel=icon>`, an inline `<style>` block, ...) are applied as a
	 * delta against the previous evaluation's authored head. Replacing
	 * `document.head.innerHTML` wholesale would tear down the runtime
	 * scripts and stylesheet links webpack injects there on initial load;
	 * a delta cannot, since those appear in neither authored head. An
	 * added `<script>` is re-created before it is inserted, so it runs the
	 * way the reload this replaces would have run it, and every addition
	 * lands at its authored position rather than at the end. Two edits are
	 * still worth reloading for: a removed `<script>` the browser *executed*,
	 * since one that has run cannot be un-run (a removed data block such as
	 * `application/ld+json` never ran, so it is patched like any other
	 * element), and a reordering of elements the delta cannot
	 * express - fine in a dev-server context because the regular
	 * (non-hot-update) `page.html` chunk is re-emitted on every rebuild,
	 * so the reloaded page picks up the new head.
	 * @param {TModule} module module
	 * @param {string} html the rewritten HTML content (with placeholders resolved)
	 * @param {RuntimeTemplate} runtimeTemplate runtime template (drives `const`/arrow emission based on environment support)
	 * @returns {string} JS shim source
	 */
	_renderHmrShim(module, html, runtimeTemplate) {
		const declare = runtimeTemplate.renderConst();
		const mutable = runtimeTemplate.renderLet();
		const sections = extractPageSections(html);
		// A chunk's mark is kept here but only where needed in the served page,
		// so a page with one compares script start tags without it.
		const keyOf = html.includes("__WEBPACK_HTML_CHARSET__")
			? (/** @type {string} */ node) =>
					`${node}.outerHTML.replace(/^(<script\\b[^>]*?) charset="utf-8"/, "$1")`
			: (/** @type {string} */ node) => `${node}.outerHTML`;
		const acceptBlock = [
			"module.hot.accept();",
			// Sections cut out with the parser at build time, so tag text in an
			// attribute, a comment or a stylesheet is never read as a tag.
			`${declare} __webpack_page_head__ = ${JSON.stringify(sections.head)};`,
			`${declare} __webpack_page_body__ = ${JSON.stringify(sections.body)};`,
			`${declare} __webpack_page_title__ = ${JSON.stringify(sections.title)};`,
			// The authored head's elements, parsed but detached.
			`${declare} __webpack_head_children__ = ${runtimeTemplate.basicFunction(
				"html",
				[
					`${declare} container = document.createElement("head");`,
					"container.innerHTML = html;",
					"return Array.prototype.slice.call(container.children);"
				]
			)};`,
			// A `<script>` parsed out of a string carries the already-started flag,
			// so appending it would never run. A fresh one with the same attributes
			// and body does, as the reload this replaces would have.
			`${declare} __webpack_revive_script__ = ${runtimeTemplate.basicFunction(
				"node",
				[
					'if (node.nodeName !== "SCRIPT") return node;',
					`${declare} script = document.createElement("script");`,
					`${declare} attributes = node.attributes;`,
					`for (${mutable} i = 0; i < attributes.length; i++) {`,
					Template.indent(
						"script.setAttribute(attributes[i].name, attributes[i].value);"
					),
					"}",
					"script.textContent = node.textContent;",
					"return script;"
				]
			)};`,
			// Apply only the difference between the two authored heads: the
			// runtime's own injected tags are in neither string, so replacing
			// `document.head` wholesale would tear them down where a delta cannot.
			`${declare} __webpack_patch_head__ = ${runtimeTemplate.basicFunction(
				"oldHtml, newHtml",
				[
					"if (!document.head) return false;",
					`${declare} oldChildren = __webpack_head_children__(oldHtml);`,
					`${declare} newChildren = __webpack_head_children__(newHtml);`,
					`${declare} count = ${runtimeTemplate.basicFunction("nodes", [
						`${declare} counts = {};`,
						`for (${mutable} i = 0; i < nodes.length; i++) {`,
						Template.indent([
							`${declare} key = "$" + ${keyOf("nodes[i]")};`,
							"counts[key] = (counts[key] || 0) + 1;"
						]),
						"}",
						"return counts;"
					])};`,
					// An element present the same number of times on both sides is
					// untouched; whatever is left over on one side is the delta.
					`${declare} surplus = ${runtimeTemplate.basicFunction(
						"nodes, others",
						[
							`${declare} counts = count(others);`,
							`${declare} out = [];`,
							`for (${mutable} i = 0; i < nodes.length; i++) {`,
							Template.indent([
								`${declare} key = "$" + ${keyOf("nodes[i]")};`,
								"if (counts[key] > 0) counts[key]--; else out.push(nodes[i]);"
							]),
							"}",
							"return out;"
						]
					)};`,
					`${declare} removed = surplus(oldChildren, newChildren);`,
					`${declare} added = surplus(newChildren, oldChildren);`,
					"if (removed.length === 0 && added.length === 0) return true;",
					// WHY: a script that has run cannot be un-run, so dropping one is the
					// single edit still worth a reload - but only a script that ran. A
					// `type` that is neither a JavaScript MIME essence, all of which end
					// in `script`, nor `module`, `importmap` or `speculationrules` is a
					// data block the browser never executed, as safe to remove as a
					// `<meta>`. An unrecognized type falls back to the reload.
					`if (removed.some(${runtimeTemplate.basicFunction("node", [
						'if (node.nodeName !== "SCRIPT") return false;',
						`${declare} type = (node.getAttribute("type") || "").trim().toLowerCase();`,
						'return type === "" || type.indexOf("script") !== -1 || type === "module" || type === "importmap" || type === "speculationrules";'
					])})) return false;`,
					// Resolve every removal before mutating, so a node the page
					// dropped on its own leaves the head as it was.
					`${declare} live = [];`,
					`for (${mutable} i = 0; i < removed.length; i++) {`,
					Template.indent([
						`${declare} key = ${keyOf("removed[i]")};`,
						`${mutable} match = null;`,
						`for (${mutable} j = 0; j < document.head.children.length; j++) {`,
						Template.indent([
							`${declare} child = document.head.children[j];`,
							`if (${keyOf("child")} === key && live.indexOf(child) === -1) { match = child; break; }`
						]),
						"}",
						"if (match === null) return false;",
						"live.push(match);"
					]),
					"}",
					`for (${mutable} i = 0; i < live.length; i++) document.head.removeChild(live[i]);`,
					// Pair each retained element with its live node, scanning forward
					// only: a moved element then finds no match and falls back to the
					// reload, while an injected node never matches either way.
					`${declare} liveByNew = [];`,
					`${mutable} searchFrom = 0;`,
					`for (${mutable} i = 0; i < newChildren.length; i++) {`,
					Template.indent([
						"if (added.indexOf(newChildren[i]) !== -1) { liveByNew.push(null); continue; }",
						`${declare} key = ${keyOf("newChildren[i]")};`,
						`${mutable} match = null;`,
						`for (${mutable} j = searchFrom; j < document.head.children.length; j++) {`,
						Template.indent([
							`${declare} child = document.head.children[j];`,
							`if (${keyOf("child")} === key) { match = child; searchFrom = j + 1; break; }`
						]),
						"}",
						"if (match === null) return false;",
						"liveByNew.push(match);"
					]),
					"}",
					// Back to front, so the element an addition must precede is
					// already placed by the time it is needed.
					`for (${mutable} i = newChildren.length - 1; i >= 0; i--) {`,
					Template.indent([
						"if (liveByNew[i] !== null) continue;",
						`${mutable} anchor = null;`,
						`for (${mutable} j = i + 1; j < newChildren.length; j++) {`,
						Template.indent(
							"if (liveByNew[j] !== null) { anchor = liveByNew[j]; break; }"
						),
						"}",
						`${declare} node = __webpack_revive_script__(newChildren[i]);`,
						"if (anchor === null) document.head.appendChild(node);",
						"else document.head.insertBefore(node, anchor);",
						"liveByNew[i] = node;"
					]),
					"}",
					"return true;"
				]
			)};`,
			"if (module.hot.data && typeof document !== 'undefined') {",
			Template.indent([
				"if (module.hot.data.__webpack_head__ !== undefined && __webpack_page_head__ !== module.hot.data.__webpack_head__ && !__webpack_patch_head__(module.hot.data.__webpack_head__, __webpack_page_head__) && typeof window !== 'undefined' && window.location && typeof window.location.reload === 'function') {",
				Template.indent("window.location.reload();"),
				"} else {",
				Template.indent([
					"if (__webpack_page_body__ !== null && document.body) document.body.innerHTML = __webpack_page_body__;",
					"if (__webpack_page_title__ !== null) document.title = __webpack_page_title__;"
				]),
				"}"
			]),
			"}",
			// Capture this evaluation's head (sans title and comments)
			// on dispose so the next module instance can diff against it.
			`module.hot.dispose(${runtimeTemplate.basicFunction(
				"data",
				"data.__webpack_head__ = __webpack_page_head__;"
			)});`
		];
		return Template.asString([
			`${declare} __webpack_html__ = ${JSON.stringify(html)};`,
			`${module.moduleArgument}.exports = __webpack_html__;`,
			"if (module.hot) {",
			Template.indent(acceptBlock),
			"}"
		]);
	}

	/**
	 * Generates fallback output for the provided error condition.
	 * @param {Error} error the error
	 * @param {TModule} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generateError(error, module, generateContext) {
		if (generateContext.type === HTML_TYPE) {
			// Strip `<`, `>`, `--` runs from the message so it can't escape the comment.
			const safe = Generator.buildErrorMessage(
				error,
				generateContext.runtimeTemplate.requestShortener
			)
				.replace(/[<>]/g, "")
				.replace(/-{2,}/g, (m) => `${"-".repeat(m.length - 1)} `);
			return new RawSource(`<!-- webpack error: ${safe} -->`);
		}
		return new RawSource(
			Generator.throwBuildErrorCode(
				error,
				undefined,
				generateContext.runtimeTemplate.requestShortener
			)
		);
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash that will be modified
	 * @param {UpdateHashContext<TModule>} updateHashContext context for updating hash
	 */
	updateHash(hash, updateHashContext) {
		hash.update("html");
		// The source-type set turns on html-type exposure and the HMR shim's
		// `extracting` branch on the emit decision. They differ only for
		// `"inline"`, which exposes html without emitting, so hash both.
		const extract = this._shouldExtract(updateHashContext.module);
		if (extract || this.options.extract === "inline") {
			hash.update("html-type");
		}
		if (extract) {
			hash.update("extract");
		}
		// The HMR shim emits additional self-accept / DOM-patch code that
		// isn't emitted in non-HMR builds, so the cached codegen must
		// invalidate when `module.hot` toggles.
		if (updateHashContext.module.hot) {
			hash.update("hot");
			if (this._isEntryModule(updateHashContext.module)) hash.update("entry");
		}
		// A `renderEmbeddedSource` tap has to reach the codegen cache key, or a
		// changed option replays the output from before it.
		const { runtimeTemplate } = updateHashContext;
		if (runtimeTemplate) {
			// Module scripts get `nomodule` sentinels only in a build making fallbacks.
			if (nomoduleByCompilation.has(runtimeTemplate.compilation)) {
				hash.update("nomodule");
			}
			runtimeTemplate.compilation.hooks.embeddedSourceHash.call(
				updateHashContext.module,
				hash
			);
		}
	}
}

module.exports = HtmlGenerator;
