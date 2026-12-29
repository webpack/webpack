/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { CSS_TEXT_TYPE } = require("../../module/ModuleSourceTypeConstants");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const ModuleDependency = require("../core/ModuleDependency");

const getHtmlGenerator = memoize(() => require("../../html/HtmlGenerator"));
const getSyntaxParser = memoize(() => require("../../html/syntax").parser);
const getDocumentEncoding = memoize(
	() => require("../../html/syntax").documentEncoding
);

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency, { DependencyKinds, UpdateHashContext } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import Module from "../../module/Module.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @typedef {GenericObjectDeserializerContext<[boolean, boolean, boolean, boolean, string | undefined, Range[] | undefined]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[boolean, boolean, boolean, boolean, string | undefined, Range[] | undefined]>} ObjectSerializerContext */
/** @import Hash from "../../util/Hash.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */

// One pass over the source: each char is replaced once and replacements aren't
// re-scanned, so this matches the `&`-first sequential escape chain exactly
// while avoiding two extra full-string scans + intermediate strings.
const ATTR_ESCAPE_REGEXP = /[&"']/g;
// A decoded `</noscript>` ends a `<noscript>` read with scripting on.
const NOSCRIPT_CLOSE_REGEXP = /<(\/noscript)/gi;
/** @type {Record<string, string>} */
const ATTR_ESCAPES = { "&": "&amp;", '"': "&quot;", "'": "&#39;" };
/**
 * @param {string} c matched character
 * @returns {string} the HTML-attribute-escaped entity
 */
const escapeAttrChar = (c) => ATTR_ESCAPES[c];

// Character data needs only the two that open markup: `&` starts a character
// reference and `<` a tag. A CR is written as a reference because §13.2.3.5
// rewrites a literal one to LF before the tokenizer reads it.
const TEXT_ESCAPE_REGEXP = /[&<\r]/g;
/** @type {Record<string, string>} */
const TEXT_ESCAPES = { "&": "&amp;", "<": "&lt;", "\r": "&#13;" };
/**
 * @param {string} c matched character
 * @returns {string} the HTML-text-escaped entity
 */
const escapeTextChar = (c) => TEXT_ESCAPES[c];

/**
 * Whether the attribute value starting at `start` sits between quotes.
 * @param {ReplaceSource} source the source being written
 * @param {number} start where the value starts
 * @returns {boolean} true for a quoted value
 */
const isQuotedValue = (source, start) => {
	const quote = /** @type {string} */ (source.original().source()).charCodeAt(
		start - 1
	);
	return quote === 0x22 || quote === 0x27;
};

// In CSS `<\/style` reads as `</style`, which a string or comment can hold.
const RAW_TEXT_CLOSE_REGEXP = /<\/(noscript|style)/gi;

// A CDATA section in a foreign body, whose content keeps its references as written.
const CDATA_SECTION_REGEXP = /<!\[CDATA\[([\s\S]*?)(?:\]\]>|$)/g;

/**
 * @param {string} content a CDATA section's content
 * @returns {string} it spelled so decoding reads it as written, on its own
 */
const literalCharacterData = (content) =>
	// spaced apart, as the section's ends part a delimiter around them
	` ${content.replace(/&/g, "&amp;")} `;

/**
 * Represents inline CSS in an HTML module - either a `<style>...</style>`
 * block (a stylesheet) or an element's `style="..."` attribute (a CSS
 * block's contents). The content is fed into webpack's CSS pipeline as a
 * virtual CSS module with `exportType: "text"` so `url()` and `\@import`
 * references are resolved relative to the HTML file. At render time the
 * original content range is replaced with the processed CSS text read from
 * the CSS module's code generation data.
 */
class HtmlInlineStyleDependency extends ModuleDependency {
	/**
	 * Creates an instance of HtmlInlineStyleDependency.
	 * @param {string} request virtual request resolving to the inline CSS (data URI)
	 * @param {Range} range range of the inline CSS content (between `<style>` and `</style>`, or the `style` attribute value)
	 * @param {boolean=} attribute true when the source is a `style="..."` attribute (a block's contents) rather than a `<style>` block (stylesheet)
	 * @param {boolean=} inAttribute true when the range is an attribute value (decoded on parse, so the processed CSS must be re-escaped on write-back); defaults to `attribute` - differs only for attribute values parsed as full stylesheets
	 * @param {boolean=} characterData true when the range is a `<style>` body in a foreign (SVG/MathML) subtree, where the content model is character data rather than raw text, so the processed CSS is escaped as text on write-back
	 * @param {boolean=} cssModule true for a `<style module>` body, a CSS module whose names the page's `class` and `id` are rewritten with
	 * @param {string=} cssModuleName the name `<style module="card">` gives it, so the page reads its names only as `card.btn`
	 */
	constructor(
		request,
		range,
		attribute = false,
		inAttribute = attribute,
		characterData = false,
		cssModule = false,
		cssModuleName = undefined
	) {
		super(request);
		this.range = range;
		/** @type {boolean} */
		this.attribute = attribute;
		/** @type {boolean} */
		this.inAttribute = inAttribute;
		/** @type {boolean} */
		this.characterData = characterData;
		/** @type {boolean} */
		this.cssModule = cssModule;
		/** @type {string | undefined} */
		this.cssModuleName = cssModuleName;
		/** @type {Range[] | undefined} where the sheet's text is in the body, when markup sits between */
		this.sourceRanges = undefined;
	}

	get type() {
		return "html inline style";
	}

	get category() {
		return this.attribute
			? "html-style-attribute"
			: this.cssModule
				? "html-module-style"
				: "html-style";
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		// Recurse so the inline CSS's transitive deps (e.g. `url(asset)`) propagate up.
		const { chunkGraph } = context;
		const module = chunkGraph.moduleGraph.getModule(this);
		if (!module) return;
		module.updateHash(hash, context);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		super.serialize(context);
		context
			.write(this.attribute)
			.write(this.inAttribute)
			.write(this.characterData)
			.write(this.cssModule)
			.write(this.cssModuleName)
			.write(this.sourceRanges);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		super.deserialize(context);
		this.attribute = context.read();
		const c1 = context.rest;
		this.inAttribute = c1.read();
		const c2 = c1.rest;
		this.characterData = c2.read();
		const c3 = c2.rest;
		this.cssModule = c3.read();
		const c4 = c3.rest;
		this.cssModuleName = c4.read();
		this.sourceRanges = c4.rest.read();
	}
}

HtmlInlineStyleDependency.Template = class HtmlInlineStyleDependencyTemplate extends (
	ModuleDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(
		dependency,
		source,
		{ module: page, moduleGraph, runtime, codeGenerationResults }
	) {
		const dep = /** @type {HtmlInlineStyleDependency} */ (dependency);
		const module = /** @type {Module} */ (moduleGraph.getModule(dep));
		if (!module) return;

		const codeGen = codeGenerationResults.get(
			module,
			codeGenerationResults.getReferencedRuntime(module, runtime)
		);
		const cssTextSource = codeGen.sources.get(CSS_TEXT_TYPE);
		// A module that failed to build has no CSS; its error is reported, and the
		// CSS stays as written rather than emptied.
		if (!cssTextSource) return;

		getHtmlGenerator().addEmbeddedCss(codeGen.data);
		let cssText = /** @type {string} */ (cssTextSource.source());

		// An attribute value was entity-decoded before parsing, so the processed CSS
		// is re-escaped to keep the markup valid in any quoting context, and the
		// generator's trailing newline dropped to keep it on one line.
		if (dep.inAttribute) {
			cssText = cssText
				.trimEnd()
				.replace(ATTR_ESCAPE_REGEXP, escapeAttrChar)
				.replace(NOSCRIPT_CLOSE_REGEXP, "&lt;$1");
			// Whitespace or `>` would end an unquoted value, so that one is quoted.
			if (!isQuotedValue(source, dep.range[0])) {
				cssText = `"${cssText}"`;
			}
		} else {
			// A `<style>` body keeps the whitespace its source ends with: the newline
			// the generator appends to hold a stylesheet's modules apart is no fixed
			// point here, and a page built from an emitted one would gain one a pass.
			if (cssText.endsWith("\n")) cssText = cssText.slice(0, -1);
			// A foreign `<style>` body was entity-decoded before parsing, so it is
			// escaped back as text. An HTML one is raw text, which an `@import`ed
			// `</style` would end, and `</noscript` the `<noscript>` around it.
			cssText = dep.characterData
				? cssText.replace(TEXT_ESCAPE_REGEXP, escapeTextChar)
				: cssText.replace(RAW_TEXT_CLOSE_REGEXP, "<\\/$1");
		}
		if (dep.inAttribute || dep.characterData) {
			cssText = getSyntaxParser().keepTemplateOpenersEscaped(
				cssText,
				// Only the sheet's own text, a space apart so no reference or delimiter
				// forms across the markup between.
				(dep.sourceRanges || [dep.range])
					.map(([start, end]) =>
						/** @type {string} */ (source.original().source()).slice(start, end)
					)
					.join(" ")
					.replace(CDATA_SECTION_REGEXP, (_, content) =>
						dep.characterData ? literalCharacterData(content) : _
					),
				dep.inAttribute,
				true
			);
		}

		// a page in another encoding gets the stylesheet in it
		cssText = getDocumentEncoding().toPage(
			page,
			cssText,
			getDocumentEncoding().escapeCssCodePoint
		);
		source.replace(dep.range[0], dep.range[1] - 1, cssText);
		// The sheet took the first run of its text: the rest go with it.
		if (dep.sourceRanges !== undefined) {
			for (const [start, end] of dep.sourceRanges) {
				if (start !== dep.range[0]) source.replace(start, end - 1, "");
			}
		}
	}
};

makeSerializable(HtmlInlineStyleDependency, [
	"webpack/lib/dependencies/html/HtmlInlineStyleDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/HtmlInlineStyleDependency"
]);

/** @type {Set<keyof DependencyKinds>} */
HtmlInlineStyleDependency.KINDS = new Set([
	...ModuleDependency.KINDS,
	"html-inline-style"
]);

module.exports = HtmlInlineStyleDependency;
