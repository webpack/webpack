/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	SVG_ASPECT_RATIO_ELEMENTS,
	SVG_ATTRIBUTES,
	SVG_COLOR_ATTRIBUTES,
	SVG_DEFINITION_ELEMENTS,
	SVG_EDITOR_NAMESPACES,
	SVG_ELEMENTS,
	SVG_EMPTY_CONTAINERS,
	SVG_EMPTY_DRAWING_CONTAINERS,
	SVG_GEOMETRY_ELEMENTS,
	SVG_GROUP_ATTRIBUTE_TARGETS,
	SVG_GROUP_INERT_ATTRIBUTES,
	SVG_HIDDEN_ELEMENT_TARGETS,
	SVG_INHERITED_CLEANUP_ATTRIBUTES,
	SVG_INHERITED_INITIAL_VALUES,
	SVG_LOCAL_DEFAULTS,
	SVG_NUMERIC_ATTRIBUTES,
	SVG_PATH_ARGUMENTS,
	SVG_PRESENTATION_NUMERIC_ATTRIBUTES,
	SVG_SHAPE_ZERO_ATTRIBUTES,
	SVG_STRUCTURAL_PRESENTATION_VALUES,
	SVG_TRANSFORM_FOLD_TARGETS,
	SVG_UNUSED_DEFINITION_CONTENT,
	SVG_WHITESPACE_CONTAINERS,
	XML_ID_LIST_ATTRIBUTES
} = require("./data");
const {
	ATTRIBUTE_VALUE_NORMALIZED_BY_DTD,
	NS_SVG,
	NodeType,
	S,
	SVG_DATA_NUMBER_REGEXP,
	SVG_ZERO_NUMBER,
	T,
	XML_STYLED_NAMESPACES,
	asciiLowercase,
	composeSvgTransform,
	cssParser,
	dataOf,
	exactSvgPathCoordinate,
	findAttr,
	isRemovableEmptyAttribute,
	isSvgColor,
	keepComment,
	minifyStyleAttribute,
	parseSteps,
	renderedSheet,
	rendersNow,
	roundSvgDecimal,
	shortenSvgNumber,
	shortenSvgNumericValue,
	shortenSvgPath,
	shortenSvgTransform,
	stripAsciiWhitespace,
	svgLocalName,
	tagNameOf,
	trimSvgValue,
	writeSvgAttribute,
	xmlAttributeValue,
	xmlElementIsStyled,
	xmlForeignCache,
	xmlNamespaceCache
} = require("./syntax-core");
const {
	MINIFY_CONVERT_SVG_TRANSFORMS,
	MINIFY_MERGE_DISJOINT_SVG_PATHS,
	MINIFY_REMOVE_EMPTY_ATTRIBUTES,
	MINIFY_REMOVE_EMPTY_ELEMENTS,
	MINIFY_REMOVE_SVG_EDITOR_DATA,
	MINIFY_REMOVE_SVG_METADATA,
	MINIFY_REMOVE_UNUSED_SVG_NAMESPACES,
	MINIFY_SHORTEN_SVG_COLORS,
	MINIFY_SHORTEN_SVG_NUMBERS,
	MINIFY_SHORTEN_SVG_PATH_DATA,
	MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS
} = require("./syntax-options");
const { isXmlWhitespace } = require("./syntax-tokenizer");

/** @import { HtmlNodeRef, HtmlProcessOptions } from "./syntax-parser.js" */
/** @import { PrintContext } from "./syntax-printer.js" */
/** @typedef {{ tag: string, ids: string[], classes: string[], attributes: [string, string | null][], pseudo: string[], not: SvgCssCompound[], child: boolean }} SvgCssCompound */

/**
 * Preserve ID-bearing subtrees without guessing which references can reach them.
 * @returns {void}
 */
const collectSvgIdAncestors = () => {
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element) continue;
		const start = T._attrStarts[node];
		const end = start + T._attrCounts[node];
		for (let attribute = start; attribute < end; attribute++) {
			const name = T._attrNames[attribute];
			if (
				(name !== "id" && name !== "xml:id") ||
				xmlAttributeValue(attribute) === "" ||
				(S._xmlRemovedAttributes !== null &&
					S._xmlRemovedAttributes.has(attribute))
			) {
				continue;
			}
			// Each ancestor is marked once even when many descendants have IDs.
			for (
				let ancestor = node;
				ancestor !== 0 && !S._svgIdAncestors.has(ancestor);
				ancestor = T._parents[ancestor]
			) {
				S._svgIdAncestors.add(ancestor);
			}
			break;
		}
	}
};

/**
 * Whether CSS depends on attribute spellings, mentions a property or imports unread styles.
 * @param {string} source a stylesheet or declaration list
 * @param {string=} property the geometry property, or omitted to check attribute selectors
 * @returns {boolean} whether the stylesheet can depend on the spelling
 */
const hasSvgStyleProperty = (source, property) => {
	const { TokenType, readToken, unescapeIdentifier } = cssParser();

	const token = {
		type: 0,
		start: 0,
		end: 0,
		isId: false,
		contentStart: 0,
		contentEnd: 0,
		unitStart: 0
	};
	let position = 0;
	while (readToken(source, position, token) !== undefined) {
		position = token.end;
		if (property === undefined && token.type === TokenType.LeftSquareBracket) {
			return true;
		}
		if (
			(token.type === TokenType.AtKeyword &&
				asciiLowercase(
					unescapeIdentifier(source.slice(token.start + 1, token.end))
				) === "import") ||
			(token.type === TokenType.Function &&
				asciiLowercase(
					unescapeIdentifier(source.slice(token.start, token.end - 1))
				) === "attr")
		) {
			return true;
		}
		if (
			token.type === TokenType.Ident &&
			asciiLowercase(
				unescapeIdentifier(source.slice(token.start, token.end))
			) === property
		) {
			return true;
		}
	}
	return false;
};

/**
 * Keep attribute spellings compatible with selectors, animation targets and unread styles.
 * @param {string=} property the geometry property, or omitted to check attribute selectors
 * @returns {boolean} whether a document may depend on the spelling
 */
const hasSvgGeometryDependency = (property) => {
	// Only an element's own attributes: a tag the input ran out in leaves its
	// attributes in the columns, but no element holds them.
	const removedNodes = S._xmlRemovedNodes;
	const removedAttributes = S._xmlRemovedAttributes;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			(removedNodes !== null && removedNodes.has(node))
		) {
			continue;
		}
		const start = T._attrStarts[node];
		const end = start + T._attrCounts[node];
		for (let attribute = start; attribute < end; attribute++) {
			// What an earlier pass removed, an inlined stylesheet among it, is gone.
			if (removedAttributes !== null && removedAttributes.has(attribute)) {
				continue;
			}
			const name = T._attrNames[attribute];
			if (name === "attributeName") {
				const value = xmlAttributeValue(attribute);
				if (
					value === property ||
					(property === "transform" && value.endsWith("Transform"))
				) {
					return true;
				}
			} else if (
				(name === "rel" &&
					asciiLowercase(xmlAttributeValue(attribute))
						.split(/[\t\n\f\r ]+/)
						.includes("stylesheet")) ||
				(name === "style" &&
					hasSvgStyleProperty(xmlAttributeValue(attribute), property))
			) {
				return true;
			}
		}
	}
	for (let node = 1; node <= T._nodeCount; node++) {
		if (removedNodes !== null && removedNodes.has(node)) continue;
		if (
			T._types[node] === NodeType.ProcessingInstruction &&
			S._piTargets.get(node) === "xml-stylesheet"
		) {
			return true;
		}
		if (T._types[node] !== NodeType.Element) continue;
		const name = tagNameOf(node);
		const localName = name.slice(name.indexOf(":") + 1);
		if (
			property === "transform" &&
			(localName === "animateTransform" || localName === "animateMotion")
		) {
			return true;
		}
		if (localName !== "style") continue;
		let source = "";
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] === NodeType.Text) source += T._strings[child];
		}
		if (hasSvgStyleProperty(source, property)) return true;
	}
	return false;
};

/**
 * Find a stylesheet or a link to one inside an element, which applies wherever it sits.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} whether a descendant is a style or links a stylesheet
 */
const holdsXmlStylesheetLink = (node) => {
	const pending = [T._firstChildren[node]];
	while (pending.length !== 0) {
		for (
			let child = /** @type {number} */ (pending.pop());
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] !== NodeType.Element) continue;
			if (svgLocalName(child) === "style") return true;
			const start = T._attrStarts[child];
			for (let i = start; i < start + T._attrCounts[child]; i++) {
				if (
					T._attrNames[i] === "rel" &&
					/(?:^|[\t\n\f\r ])stylesheet(?:$|[\t\n\f\r ])/i.test(
						xmlAttributeValue(i)
					)
				) {
					return true;
				}
			}
			pending.push(T._firstChildren[child]);
		}
	}
	return false;
};

/**
 * Unlink every removed node from its parent's children.
 * @returns {void}
 */
const spliceRemovedXmlNodes = () => {
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removed.has(node)) continue;
		let previous = 0;
		for (let child = T._firstChildren[node]; child !== 0;) {
			const next = T._nextSiblings[child];
			if (removed.has(child)) {
				if (previous === 0) T._firstChildren[node] = next;
				else T._nextSiblings[previous] = next;
				if (T._lastChildren[node] === child) {
					T._lastChildren[node] = previous;
				}
			} else {
				previous = child;
			}
			child = next;
		}
	}
};

/**
 * Resolve a prefix through the `xmlns` declarations in scope at an element.
 * @param {HtmlNodeRef} node the element
 * @param {string} prefix the prefix
 * @returns {string} its namespace, or "" when none is declared
 */
const xmlPrefixNamespace = (node, prefix) => {
	const declaration = `xmlns:${prefix}`;
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		const start = T._attrStarts[current];
		for (let i = start; i < start + T._attrCounts[current]; i++) {
			if (T._attrNames[i] === declaration) return xmlAttributeValue(i);
		}
	}
	return "";
};

/**
 * Whether an element sits inside one with a given local name.
 * @param {HtmlNodeRef} node the element
 * @param {string} name the ancestor's local name
 * @returns {boolean} true when an ancestor has that name
 */
const hasSvgAncestor = (node, name) => {
	for (
		let ancestor = T._parents[node];
		T._types[ancestor] === NodeType.Element;
		ancestor = T._parents[ancestor]
	) {
		if (svgLocalName(ancestor) === name) return true;
	}
	return false;
};

/**
 * Whether an element is a link inside a switch, which Blink renders as a switch itself.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when its children must keep their order and count
 */
const isSvgSwitchLink = (node) =>
	svgLocalName(node) === "a" && hasSvgAncestor(node, "switch");

/**
 * Whether an element holds a descendant with a given local name.
 * @param {HtmlNodeRef} node the element
 * @param {string} name the local name
 * @returns {boolean} true when a descendant has it
 */
const svgSubtreeHas = (node, name) => {
	const pending = [T._firstChildren[node]];
	while (pending.length !== 0) {
		for (
			let child = /** @type {number} */ (pending.pop());
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] !== NodeType.Element) continue;
			if (svgLocalName(child) === name) return true;
			pending.push(T._firstChildren[child]);
		}
	}
	return false;
};

/**
 * Drop transform attributes whose lists compose to the identity, as if never written.
 * A transform stays above a foreign object, whose fixed boxes it would contain, and
 * on a gradient or pattern with a template, which would lend its own instead.
 * @param {HtmlNodeRef} node the element
 * @param {string} localName its local name
 * @param {Map<string, number>} attributes its attributes, updated in place
 * @returns {void}
 */
const dropIdentitySvgTransforms = (node, localName, attributes) => {
	const name =
		localName === "pattern"
			? "patternTransform"
			: localName === "linearGradient" || localName === "radialGradient"
				? "gradientTransform"
				: "transform";
	const index = attributes.get(name);
	if (index === undefined) return;
	if (name === "transform") {
		if (
			!SVG_TRANSFORM_FOLD_TARGETS.has(localName) ||
			svgSubtreeHas(node, "foreignObject")
		) {
			return;
		}
	} else {
		for (const attribute of attributes.keys()) {
			if (attribute === "href" || attribute.endsWith(":href")) return;
		}
	}
	const value = svgAttributeValue(index);
	const short =
		trimSvgValue(value) === ""
			? ""
			: shortenSvgNumericValue(value, "transform");
	if (
		short === "" ||
		(short !== null &&
			/^(?:translate\(0\)|scale\(1\)|rotate\(0\)|skew[XY]\(0\))$/.test(short))
	) {
		/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(index);
		attributes.delete(name);
	}
};

/**
 * Repeat cleanup passes until a round removes and rewrites nothing, at most eight times.
 * @param {() => void} round one round of the passes
 * @returns {void}
 */
const settleSvgCleanup = (round) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	for (let count = 0; count < 8; count++) {
		const before = `${removedNodes.size} ${removedAttributes.size} ${T._attrCount}`;
		round();
		if (
			`${removedNodes.size} ${removedAttributes.size} ${T._attrCount}` ===
			before
		) {
			return;
		}
	}
};

/**
 * Mark an element and everything inside it removed.
 * @param {HtmlNodeRef} node the element
 * @returns {void}
 */
const removeXmlSubtree = (node) => {
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const pending = [node];
	while (pending.length !== 0) {
		const current = /** @type {number} */ (pending.pop());
		removed.add(current);
		if (T._types[current] !== NodeType.Element) continue;
		for (
			let child = T._firstChildren[current];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			pending.push(child);
		}
	}
};

/**
 * Spell a CSS escape's code point, U+FFFD standing for zero, a surrogate or one past U+10FFFF.
 * @param {number} code the code point
 * @returns {string} its character
 */
const cssCodePoint = (code) =>
	code === 0 || (code >= 0xd800 && code <= 0xdfff) || code > 0x10ffff
		? "\uFFFD"
		: String.fromCodePoint(code);

/**
 * Trim the whitespace CSS reads as such, which U+00A0 and other spaces are not.
 * @param {string} text the text
 * @returns {string} the text without leading and trailing CSS whitespace
 */
const trimCss = (text) => text.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, "");

/**
 * Split CSS text at a delimiter outside strings, parentheses and brackets.
 * @param {string} text the text
 * @param {string} delimiter the one-character delimiter
 * @returns {string[] | null} the parts, or null where a string or group never closes
 */
const splitSvgCss = (text, delimiter) => {
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	let quote = "";
	let start = 0;
	for (let index = 0; index < text.length; index++) {
		const char = text.charAt(index);
		if (quote !== "") {
			if (char === quote) quote = "";
		} else if (char === '"' || char === "'") {
			quote = char;
		} else if (char === "{" || char === "}") {
			return null;
		} else if (char === "(" || char === "[") {
			depth++;
		} else if (char === ")" || char === "]") {
			depth--;
			if (depth < 0) return null;
		} else if (char === delimiter && depth === 0) {
			parts.push(text.slice(start, index));
			start = index + 1;
		}
	}
	if (quote !== "" || depth !== 0) return null;
	parts.push(text.slice(start));
	return parts;
};

/**
 * Replace CSS comments outside strings with a space, as CSS reads them.
 * @param {string} text the CSS
 * @returns {string | null} the text without comments, or null where one never closes
 */
const stripSvgCssComments = (text) => {
	if (!text.includes("/*")) return text;
	let output = "";
	let quote = "";
	for (let index = 0; index < text.length; index++) {
		const char = text.charAt(index);
		if (quote !== "") {
			if (char === quote) quote = "";
		} else if (char === '"' || char === "'") {
			quote = char;
		} else if (char === "/" && text.charAt(index + 1) === "*") {
			const end = text.indexOf("*/", index + 2);
			if (end === -1) return null;
			output += " ";
			index = end + 1;
			continue;
		}
		output += char;
	}
	return output;
};

/**
 * Read a declaration list into names and values, `!important` kept on the value.
 * @param {string} text the declarations, without braces
 * @returns {[string, string][] | null} the declarations in order, or null where one does not parse
 */
const svgCssDeclarations = (text) => {
	const parts = splitSvgCss(text, ";");
	if (parts === null) return null;
	/** @type {[string, string][]} */
	const declarations = [];
	for (const part of parts) {
		if (/^[\t\n\f\r ]*$/.test(part)) continue;
		const colon = part.indexOf(":");
		if (colon === -1) return null;
		const name = trimCss(part.slice(0, colon));
		const value = trimCss(part.slice(colon + 1)).replace(
			/[\t\n\f\r ]*![\t\n\f\r ]*important$/i,
			"!important"
		);
		if (!/^-?-?[a-zA-Z][a-zA-Z0-9-]*$/.test(name) || value === "") return null;
		declarations.push([
			name.startsWith("--") ? name : asciiLowercase(name),
			value
		]);
	}
	return declarations;
};

/**
 * Read a selector into compounds of the kinds the inliner matches: type or `*`,
 * classes, IDs, attribute presence or equality, tree-structural pseudo-classes and
 * `:not()` of one compound, joined by descendant or `>`.
 * @param {string} text one selector of a list
 * @returns {{ compounds: SvgCssCompound[], specificity: number, memo: Map<number, boolean> } | null} left to right, each compound's `child` for its link to the one before; null for anything else
 */
const svgCssSelector = (text) => {
	/** @type {SvgCssCompound[]} */
	const compounds = [];
	let ids = 0;
	let classes = 0;
	let types = 0;
	const simple =
		"[.#][a-zA-Z_-][\\w-]*|\\[[\\t\\n\\f\\r ]*[a-zA-Z_][\\w-]*[\\t\\n\\f\\r ]*(?:=[\\t\\n\\f\\r ]*(?:\"[^\"]*\"|'[^']*'|[a-zA-Z_-][\\w-]*)[\\t\\n\\f\\r ]*)?\\]|:(?:first-child|last-child|only-child|root)(?![\\w-])";
	const compoundPattern = new RegExp(
		`[\\t\\n\\f\\r ]*(>)?[\\t\\n\\f\\r ]*([a-zA-Z_][\\w-]*|\\*)?((?:${simple}|:not\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*)`,
		"y"
	);
	const simplePattern =
		/([.#])([\w-]+)|\[[\t\n\f\r ]*([\w-]+)[\t\n\f\r ]*(?:=[\t\n\f\r ]*(?:"([^"]*)"|'([^']*)'|([\w-]+))[\t\n\f\r ]*)?\]|:(first-child|last-child|only-child|root)|:not\(((?:[^()"']|"[^"]*"|'[^']*')*)\)/g;
	const trimmed = trimCss(text);
	let position = 0;
	while (position < trimmed.length) {
		compoundPattern.lastIndex = position;
		const match = compoundPattern.exec(trimmed);
		if (
			match === null ||
			(match[2] === undefined && match[3] === "") ||
			(match[1] !== undefined && compounds.length === 0)
		) {
			return null;
		}
		/** @type {SvgCssCompound} */
		const compound = {
			tag: match[2] || "*",
			ids: [],
			classes: [],
			attributes: [],
			pseudo: [],
			not: [],
			child: match[1] !== undefined
		};
		if (match[2] !== undefined && match[2] !== "*") types++;
		simplePattern.lastIndex = 0;
		let part;
		while ((part = simplePattern.exec(match[3])) !== null) {
			if (part[1] === "#") {
				compound.ids.push(part[2]);
				ids++;
			} else if (part[1] === ".") {
				compound.classes.push(part[2]);
				classes++;
			} else if (part[7] !== undefined) {
				compound.pseudo.push(part[7]);
				classes++;
			} else if (part[8] !== undefined) {
				const inner = svgCssSelector(part[8]);
				if (inner === null || inner.compounds.length !== 1) return null;
				compound.not.push(inner.compounds[0]);
				ids += inner.specificity >> 16;
				classes += (inner.specificity >> 8) & 255;
				types += inner.specificity & 255;
			} else {
				const value =
					part[4] !== undefined
						? part[4]
						: part[5] !== undefined
							? part[5]
							: part[6];
				compound.attributes.push([part[3], value === undefined ? null : value]);
				classes++;
			}
		}
		compounds.push(compound);
		position = compoundPattern.lastIndex;
	}
	return compounds.length === 0
		? null
		: {
				compounds,
				specificity: ids * 65536 + classes * 256 + types,
				memo: /** @type {Map<number, boolean>} */ (new Map())
			};
};

/**
 * Whether an element matches a selector from one of its compounds leftwards.
 * @param {HtmlNodeRef} node the element
 * @param {SvgCssCompound[]} compounds the selector, left to right
 * @param {number} index the compound the element must match
 * @param {Map<number, boolean>} memo what this selector's compounds gave per element,
 * so a descendant chain that fails tries each element once per compound
 * @returns {boolean} true when it and its ancestors match through the first compound
 */
const svgCssMatches = (node, compounds, index, memo) => {
	const compound = compounds[index];
	if (compound.tag !== "*" && compound.tag !== svgLocalName(node)) {
		return false;
	}
	const attributes = svgAttributes(node);
	const id = attributes.get("id");
	const classAttribute = attributes.get("class");
	const classes =
		classAttribute === undefined
			? []
			: xmlAttributeValue(classAttribute).split(/[\t\n\f\r ]+/);
	if (
		compound.ids.some(
			(name) => id === undefined || xmlAttributeValue(id) !== name
		) ||
		compound.classes.some((name) => !classes.includes(name)) ||
		compound.attributes.some(([name, value]) => {
			const attribute = attributes.get(name);
			return (
				attribute === undefined ||
				(value !== null && xmlAttributeValue(attribute) !== value)
			);
		})
	) {
		return false;
	}
	for (const pseudo of compound.pseudo) {
		if (pseudo === "root") {
			if (T._types[T._parents[node]] !== NodeType.Document) return false;
			continue;
		}
		let before = false;
		let after = false;
		for (
			let sibling = T._firstChildren[T._parents[node]];
			sibling !== 0;
			sibling = T._nextSiblings[sibling]
		) {
			if (sibling === node) {
				before = after;
				after = false;
			} else if (
				T._types[sibling] === NodeType.Element &&
				// What another switch removed is gone from the tree the rules match.
				(S._xmlRemovedNodes === null || !S._xmlRemovedNodes.has(sibling))
			) {
				after = true;
			}
		}
		if (
			(pseudo !== "last-child" && before) ||
			(pseudo !== "first-child" && after)
		) {
			return false;
		}
	}
	for (const inner of compound.not) {
		if (svgCssMatches(node, [inner], 0, memo)) return false;
	}
	if (index === 0) return true;
	const key = node * compounds.length + index;
	const known = memo.get(key);
	if (known !== undefined) return known;
	let matches = false;
	for (
		let parent = T._parents[node];
		T._types[parent] === NodeType.Element;
		parent = T._parents[parent]
	) {
		if (svgCssMatches(parent, compounds, index - 1, memo)) {
			matches = true;
			break;
		}
		if (compound.child) break;
	}
	memo.set(key, matches);
	return matches;
};

/**
 * Move every rule of the document's stylesheets into the style attributes of the
 * elements it matches, then drop the stylesheets and the classes they named.
 * Rules come first in cascade order and an element's own declarations after, so
 * importance and order resolve within one attribute as the cascade did.
 * @param {string[]} pseudoClasses pseudo-classes, lowercase and without the colon, to inline as if always held
 * @returns {void}
 */
const inlineSvgStyles = (pseudoClasses) => {
	// WHY: anything else a rule could reach declines the whole document: other
	// selectors, at-rules, escapes, scripts, external sheets, animated classes or
	// styles, and a result that grows.
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {HtmlNodeRef[]} */
	const sheets = [];
	let css = "";
	let used = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (removedNodes.has(node)) continue;
		const type = T._types[node];
		if (
			type === NodeType.Doctype ||
			(type === NodeType.ProcessingInstruction &&
				S._piTargets.get(node) === "xml-stylesheet")
		) {
			return;
		}
		if (type !== NodeType.Element) continue;
		const localName = svgLocalName(node);
		const attributes = svgAttributes(node);
		const rel = attributes.get("rel");
		if (
			localName === "script" ||
			localName === "handler" ||
			// Only a stylesheet link brings rules in; a help link, say, stays inert.
			(localName === "link" &&
				(rel === undefined ||
					/(?:^|[\t\n\f\r ])stylesheet(?:$|[\t\n\f\r ])/i.test(
						xmlAttributeValue(rel)
					)))
		) {
			return;
		}
		for (const [name, index] of attributes) {
			if (
				asciiLowercase(name).startsWith("on") ||
				(name === "attributeName" &&
					/^[\t\n\f\r ]*(?:class|style)[\t\n\f\r ]*$/.test(
						xmlAttributeValue(index)
					))
			) {
				return;
			}
		}
		if (localName === "use") used = true;
		if (localName !== "style") continue;
		const typeAttribute = attributes.get("type");
		if (
			typeAttribute !== undefined &&
			!/^[\t\n\f\r ]*(?:text\/css)?[\t\n\f\r ]*$/i.test(
				xmlAttributeValue(typeAttribute)
			)
		) {
			// Not CSS, so not a stylesheet either.
			continue;
		}
		for (const name of attributes.keys()) {
			if (
				name !== "type" &&
				name !== "id" &&
				name !== "xmlns" &&
				!name.startsWith("xmlns:") &&
				name !== "xml:space"
			) {
				return;
			}
		}
		if (!xmlElementIsStyled(node, true)) return;
		let sheet = "";
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			const childType = T._types[child];
			if (childType === NodeType.Text) sheet += dataOf(child);
			else if (childType !== NodeType.Comment) return;
		}
		// CSS reads each sheet alone, so no rule or comment may start in one and end in the next.
		if (
			stripSvgCssComments(sheet) === null ||
			/[{}]/.test(sheet.replace(/\{[^{}]*\}/g, "")) ||
			/[^\t\n\r ]/.test(sheet.slice(sheet.lastIndexOf("}") + 1))
		) {
			return;
		}
		css += `${sheet}\n`;
		sheets.push(node);
	}
	if (sheets.length === 0) return;
	// A comment between selector tokens is no whitespace, so it is no combinator.
	if (css.replace(/\{[^{}]*\}/g, "").includes("/*")) return;
	const stripped = stripSvgCssComments(css);
	if (stripped === null) return;
	css = stripped;
	// At-rules, escapes and markup-comment tokens are left for a CSS reader.
	if (
		/[@\\<{}]/.test(css.replace(/\{[^{}]*\}/g, "")) ||
		/[@\\<]|--!?>/.test(css)
	) {
		return;
	}
	/** @type {{ selectors: { compounds: SvgCssCompound[], specificity: number, memo: Map<number, boolean> }[], declarations: [string, string][] }[]} */
	const rules = [];
	/** @type {Set<string>} */
	const named = new Set();
	const blocks = /([^{}]*)\{([^{}]*)\}/g;
	// The sheets as they would print minified, which inlining must not outgrow.
	let printed = sheets.length * "<style></style>".length;
	let block;
	while ((block = blocks.exec(css)) !== null) {
		const selectorList = splitSvgCss(block[1], ",");
		const declarations = svgCssDeclarations(block[2]);
		if (selectorList === null || declarations === null) return;
		printed += selectorList.map((part) => part.trim()).join(",").length + 1;
		for (const [name, value] of declarations) {
			printed += name.length + value.length + 2;
		}
		/** @type {{ compounds: SvgCssCompound[], specificity: number, memo: Map<number, boolean> }[]} */
		const selectors = [];
		for (const text of selectorList) {
			// A pseudo-class asked to always hold matches as if absent, yet still ranks.
			let held = 0;
			const selector = svgCssSelector(
				pseudoClasses.length === 0
					? text
					: text.replace(
							/:([a-zA-Z-]+)(?![\w(-])/g,
							/**
							 * @param {string} match the pseudo-class
							 * @param {string} name its name
							 * @returns {string} nothing for one asked to hold, else itself
							 */
							(match, name) => {
								if (!pseudoClasses.includes(asciiLowercase(name))) return match;
								held++;
								return "";
							}
						)
			);
			if (selector !== null) selector.specificity += held * 256;
			// Blink matches a use clone where it sits in the shadow tree, so only
			// what an element carries itself matches it alike there.
			if (
				selector === null ||
				(used &&
					(selector.compounds.length !== 1 ||
						selector.compounds[0].pseudo.length !== 0 ||
						selector.compounds[0].not.some(
							(inner) => inner.pseudo.length !== 0
						)))
			) {
				return;
			}
			for (const compound of selector.compounds) {
				for (const name of compound.classes) named.add(name);
			}
			selectors.push(selector);
		}
		rules.push({ selectors, declarations });
	}
	/** @type {Map<HtmlNodeRef, { declarations: [string, string][], style: [string, string][] }>} */
	const writes = new Map();
	let growth = -printed;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
			continue;
		}
		/** @type {[number, number, [string, string][]][]} */
		const matched = [];
		for (let order = 0; order < rules.length; order++) {
			let specificity = -1;
			for (const selector of rules[order].selectors) {
				if (
					selector.specificity > specificity &&
					svgCssMatches(
						node,
						selector.compounds,
						selector.compounds.length - 1,
						selector.memo
					)
				) {
					specificity = selector.specificity;
				}
			}
			if (specificity !== -1 && rules[order].declarations.length !== 0) {
				matched.push([specificity, order, rules[order].declarations]);
			}
		}
		const attributes = svgAttributes(node);
		const classAttribute = attributes.get("class");
		if (matched.length === 0 && classAttribute === undefined) continue;
		const styleAttribute = attributes.get("style");
		const style =
			styleAttribute === undefined
				? []
				: svgCssDeclarations(xmlAttributeValue(styleAttribute));
		if (style === null) return;
		matched.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
		/** @type {[string, string][]} */
		const declarations = [];
		for (const [, , list] of matched) declarations.push(...list);
		for (const [name, value] of declarations) {
			growth += name.length + value.length + 2;
		}
		if (styleAttribute === undefined && declarations.length !== 0) growth += 8;
		if (classAttribute !== undefined) {
			for (const token of xmlAttributeValue(classAttribute).split(
				/[\t\n\f\r ]+/
			)) {
				if (named.has(token)) growth -= token.length + 1;
			}
		}
		writes.set(node, { declarations, style });
	}
	if (growth > 0) return;
	for (const [node, { declarations, style }] of writes) {
		/** @type {Map<string, string>} */
		const values = new Map();
		for (const [name, index] of svgAttributes(node)) {
			if (name === "class") {
				const kept = xmlAttributeValue(index)
					.split(/[\t\n\f\r ]+/)
					.filter((token) => token !== "" && !named.has(token));
				if (kept.length !== 0) values.set(name, kept.join(" "));
			} else if (name !== "style") {
				values.set(name, svgAttributeValue(index));
			}
		}
		const merged = [...declarations, ...style];
		if (merged.length !== 0) {
			values.set(
				"style",
				merged.map(([name, value]) => `${name}:${value}`).join(";")
			);
		}
		writeSvgAttributes(node, values);
	}
	for (const sheet of sheets) removeXmlSubtree(sheet);
};

/**
 * Read an `element:attribute:value` removal pattern, as svgo's `removeAttrs` does:
 * each part is a case-insensitive regular expression matched whole, `*` any.
 * @param {string} pattern the pattern; a lone attribute or `element:attribute` matches any value
 * @returns {RegExp[]} the element, attribute and value expressions
 */
const svgAttributePattern = (pattern) => {
	const parts = pattern.split(":");
	if (parts.length === 1) parts.unshift(".*");
	// A value can hold colons of its own, as a URL does.
	parts.splice(
		2,
		parts.length,
		parts.length > 2 ? parts.slice(2).join(":") : ".*"
	);
	return parts.map(
		(part) => new RegExp(`^(?:${part === "*" ? ".*" : part})$`, "i")
	);
};

/**
 * Say an `xlink:title`, which browsers do not all read, as the `title` child they all do.
 * Titles that go anyway take the attribute along, and an element with a `title` keeps it.
 * @param {HtmlNodeRef} node the element
 * @param {number} attribute its `xlink:title`
 * @param {boolean} untitled whether titles are removed
 * @returns {boolean} whether the attribute went
 */
const spellSvgXlinkTitle = (node, attribute, untitled) => {
	const removed = /** @type {Set<number>} */ (S._xmlRemovedAttributes);
	if (untitled) {
		removed.add(attribute);
		return true;
	}
	const text = xmlAttributeValue(attribute);
	if (text.trim() === "") return false;
	for (let child = T._firstChildren[node]; child !== 0;) {
		if (
			T._types[child] === NodeType.Element &&
			svgLocalName(child) === "title"
		) {
			return false;
		}
		child = T._nextSiblings[child];
	}
	const tag = tagNameOf(node);
	const content = parseSteps.makeTextNode(text, 0, 0);
	const element = parseSteps.mkEl(
		`${tag.slice(0, tag.indexOf(":") + 1)}title`,
		NS_SVG,
		{ start: T._attrCount + 1, count: 0 },
		null
	);
	parseSteps.appendChild(element, content);
	T._parents[element] = node;
	T._nextSiblings[element] = T._firstChildren[node];
	if (T._lastChildren[node] === 0) T._lastChildren[node] = element;
	T._firstChildren[node] = element;
	removed.add(attribute);
	return true;
};

/**
 * Remove what the opt-in SVG switches name: scripts, titles, descriptions,
 * raster images, a bare DOCTYPE, `xlink:href` spellings and root dimensions.
 * @param {HtmlProcessOptions} options the switches
 * @param {HtmlNodeRef} document the document node
 * @returns {void}
 */
const removeOptionalSvgContent = (options, document) => {
	// The first pass to remove anything, so the later ones keep these sets.
	const removedNodes = (S._xmlRemovedNodes = new Set());
	const removedAttributes = (S._xmlRemovedAttributes = new Set());
	const attributePatterns =
		options.removeSvgAttributes === undefined
			? []
			: options.removeSvgAttributes.map(svgAttributePattern);
	const removedElements = options.removeSvgElements || {};
	const removedIds = new Set(removedElements.id);
	const removedClasses = new Set(removedElements.class);
	if (
		options.removeXmlDoctype === true &&
		// An undeclared entity is well-formed only while a DTD could declare it.
		!/&(?!(?:lt|gt|amp|quot|apos);|#)/.test(S._input)
	) {
		let previous = 0;
		for (let node = T._firstChildren[document]; node !== 0;) {
			const next = T._nextSiblings[node];
			if (
				T._types[node] === NodeType.Doctype &&
				!S._input.slice(T._starts[node], T._ends[node]).includes("[")
			) {
				// The root element follows, so a DOCTYPE is never the last child.
				removedNodes.add(node);
				if (previous === 0) T._firstChildren[document] = next;
				else T._nextSiblings[previous] = next;
			} else {
				previous = node;
			}
			node = next;
		}
	}
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node)
		) {
			continue;
		}
		const name = svgLocalName(node);
		const svg = xmlElementIsStyled(node, true);
		if (
			(options.removeSvgScripts === true && name === "script") ||
			(svg &&
				((options.removeSvgTitles === true && name === "title") ||
					(options.removeSvgDescriptions === true && name === "desc")) &&
				!holdsXmlStylesheetLink(node))
		) {
			removeXmlSubtree(node);
			continue;
		}
		const attributes = svgAttributes(node);
		const id = attributes.get("id");
		const classes = attributes.get("class");
		if (
			(id !== undefined && removedIds.has(xmlAttributeValue(id))) ||
			(classes !== undefined &&
				removedClasses.size !== 0 &&
				xmlAttributeValue(classes)
					.split(/[\t\n\r ]+/)
					.some((token) => removedClasses.has(token)))
		) {
			removeXmlSubtree(node);
			continue;
		}
		if (attributePatterns.length !== 0) {
			const tagName = tagNameOf(node);
			for (const [attribute, index] of attributes) {
				const value = xmlAttributeValue(index);
				for (const [element, name, written] of attributePatterns) {
					if (
						element.test(tagName) &&
						name.test(attribute) &&
						written.test(value)
					) {
						removedAttributes.add(index);
						attributes.delete(attribute);
						break;
					}
				}
			}
		}
		if (options.removeSvgScripts === true) {
			for (const [attribute, index] of attributes) {
				const colon = attribute.indexOf(":");
				// Handlers and URLs are unprefixed; only XLink spells a link with one.
				if (
					colon !== -1 &&
					(attribute.slice(colon + 1) !== "href" ||
						xmlPrefixNamespace(node, attribute.slice(0, colon)) !==
							"http://www.w3.org/1999/xlink")
				) {
					continue;
				}
				const local = asciiLowercase(attribute.slice(colon + 1));
				// URL parsing drops tabs and newlines, and leading spaces and controls.
				const url = xmlAttributeValue(index)
					.replace(/[\t\n\r]/g, "")
					.replace(/^[\0- ]+/, "");
				if (
					local.startsWith("on") ||
					local === "srcdoc" ||
					((local === "href" ||
						local === "src" ||
						local === "action" ||
						local === "formaction" ||
						local === "data") &&
						(/^(?:java|vb)script:/i.test(url) ||
							// An SVG image's data URL draws a picture; a link's opens a document.
							((name === "a" || !svg) &&
								/^data:(?:text\/html|application\/xhtml\+xml|image\/svg\+xml)[;,]/i.test(
									url
								))))
				) {
					removedAttributes.add(index);
					attributes.delete(attribute);
				}
			}
		}
		if (!svg) continue;
		// XLink by namespace, whichever prefix spells it.
		/** @type {Map<string, number>} */
		const xlink = new Map();
		for (const [attribute, index] of attributes) {
			const colon = attribute.indexOf(":");
			if (
				colon !== -1 &&
				xmlPrefixNamespace(node, attribute.slice(0, colon)) ===
					"http://www.w3.org/1999/xlink"
			) {
				xlink.set(attribute.slice(colon + 1), index);
			}
		}
		const href = xlink.get("href");
		if (
			options.removeSvgRasterImages === true &&
			name === "image" &&
			// A data URL's media type, or else the path's extension, says what it is.
			/^(?:data:image\/(?:jpe?g|png|gif)[;,]|(?!data:)[^?#]*\.(?:jpe?g|png|gif)(?:[?#]|$))/i.test(
				trimSvgValue(
					xmlAttributeValue(
						/** @type {number} */ (
							attributes.get("href") || (href === undefined ? 0 : href)
						)
					)
				)
			)
		) {
			removeXmlSubtree(node);
			continue;
		}
		if (options.removeSvgXlink === true) {
			if (href !== undefined && !attributes.has("href")) {
				T._attrNames[href] = "href";
			}
			const title = xlink.get("title");
			if (
				title !== undefined &&
				spellSvgXlinkTitle(node, title, options.removeSvgTitles === true)
			) {
				attributes.delete(T._attrNames[title]);
			}
			const type = xlink.get("type");
			if (type !== undefined && xmlAttributeValue(type) === "simple") {
				removedAttributes.add(type);
			}
			// Browsers never read `xlink:show`; `target` says the same to them.
			const show = xlink.get("show");
			const target =
				show === undefined
					? undefined
					: { new: "_blank", replace: "_self" }[xmlAttributeValue(show)];
			if (
				show !== undefined &&
				target !== undefined &&
				name === "a" &&
				!attributes.has("target")
			) {
				T._attrNames[show] = "target";
				writeSvgAttribute(show, target);
			}
		}
		if (T._types[T._parents[node]] !== NodeType.Document || name !== "svg") {
			continue;
		}
		const width = attributes.get("width");
		const height = attributes.get("height");
		const viewBox = attributes.get("viewBox");
		const size = (/** @type {number | undefined} */ index) =>
			index === undefined
				? null
				: /^(?:[0-9]+|[0-9]*\.[0-9]+)(?:px)?$/.exec(
						trimSvgValue(xmlAttributeValue(index))
					);
		const w = size(width);
		const h = size(height);
		if (
			options.removeSvgViewBox === true &&
			viewBox !== undefined &&
			w !== null &&
			h !== null
		) {
			const box = trimSvgValue(xmlAttributeValue(viewBox)).split(/[\t\n\r ,]+/);
			if (
				box.length === 4 &&
				Number(box[0]) === 0 &&
				Number(box[1]) === 0 &&
				Number(box[2]) === Number.parseFloat(w[0]) &&
				Number(box[3]) === Number.parseFloat(h[0])
			) {
				removedAttributes.add(viewBox);
				attributes.delete("viewBox");
			}
		}
		if (options.removeSvgDimensions === true) {
			if (attributes.has("viewBox")) {
				for (const index of [width, height]) {
					if (index !== undefined) removedAttributes.add(index);
				}
			} else if (w !== null && h !== null) {
				// The size becomes the viewBox, which scales the drawing to its box.
				/** @type {Map<string, string>} */
				const values = new Map();
				for (const [attribute, index] of attributes) {
					values.set(
						attribute === "width" ? "viewBox" : attribute,
						attribute === "width"
							? `0 0 ${Number.parseFloat(w[0])} ${Number.parseFloat(h[0])}`
							: xmlAttributeValue(index)
					);
				}
				values.delete("height");
				writeSvgAttributes(node, values);
			}
		}
	}
};

/**
 * Read the element ID a local URL fragment names, which URL parsing percent-decodes.
 * @param {string} fragment the text after `#`
 * @returns {string | null} the ID, or null where a CSS escape leaves it unclear
 */
const svgFragmentId = (fragment) => {
	if (fragment.includes("\\")) return null;
	try {
		return decodeURIComponent(fragment);
	} catch (_err) {
		return fragment;
	}
};

/**
 * Name the nth shortened ID: a letter, then letters and digits.
 * @param {number} index position in the renaming order
 * @returns {string} the name
 */
const shortSvgId = (index) => {
	const first = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
	const rest = `${first}0123456789`;
	let name = first.charAt(index % first.length);
	for (
		let n = Math.floor(index / first.length);
		n > 0;
		n = Math.floor(n / rest.length)
	) {
		n -= 1;
		name += rest.charAt(n % rest.length);
	}
	return name;
};

/**
 * Drop IDs nothing in the document references and rename the rest to the shortest names.
 * References outside the document, such as a sprite's `file.svg#icon`, stop resolving.
 * @returns {void}
 */
const cleanupSvgIds = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	/** @type {Map<string, number>} */
	const ids = new Map();
	/** @type {Map<string, number>} */
	const used = new Map();
	/** @type {[number, string][]} */
	const references = [];
	const url = /url\(\s*(["']?)#([^"'()\s]+)\1\s*\)/gi;
	/**
	 * @param {string} name attribute name
	 * @param {string} value attribute value
	 * @param {(id: string) => string} rename what an ID becomes
	 * @returns {string} the value with each local reference renamed
	 */
	const rewrite = (name, value, rename) => {
		if (name === "href" || name === "xlink:href") {
			const match = /^([\t\n\r ]*)#(.+?)([\t\n\r ]*)$/.exec(value);
			return match === null
				? value
				: `${match[1]}#${rename(match[2])}${match[3]}`;
		}
		if (XML_ID_LIST_ATTRIBUTES.has(name)) {
			return value.replace(/[^\t\n\r ]+/g, rename);
		}
		// A syncbase, event or repeat value names its element before the dot;
		// an offset, `wallclock()` or `accessKey()` names none.
		if (name === "begin" || name === "end") {
			return value.replace(
				/(^|;)([\t\n\r ]*)([^\t\n\r ;.()0-9+-][^\t\n\r ;.()]*)\./g,
				/**
				 * @param {string} match the whole reference
				 * @param {string} separator the `;` before it, if any
				 * @param {string} space the whitespace before it
				 * @param {string} id the element it names
				 * @returns {string} the reference to the renamed element
				 */
				(match, separator, space, id) => `${separator}${space}${rename(id)}.`
			);
		}
		return value.replace(
			url,
			/**
			 * @param {string} match the whole reference
			 * @param {string} quote the quote around the fragment, if any
			 * @param {string} id the fragment
			 * @returns {string} the reference to the renamed fragment
			 */
			(match, quote, id) => `url(${quote}#${rename(id)}${quote})`
		);
	};
	/** @type {number[]} */
	const others = [];
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element) continue;
		let removed = false;
		for (let current = node; current !== 0; current = T._parents[current]) {
			if (removedNodes.has(current)) removed = true;
		}
		if (removed) continue;
		for (const [name, index] of svgAttributes(node)) {
			if (name === "xml:id") return;
			if (name === "id") {
				// A reference resolves to the first element with the ID.
				if (ids.has(xmlAttributeValue(index))) removedAttributes.add(index);
				else ids.set(xmlAttributeValue(index), index);
				continue;
			}
			// An escape can hide a dot in a timing ID, and an animated value can
			// name a fragment anywhere in its list.
			if (
				((name === "begin" || name === "end") &&
					xmlAttributeValue(index).includes("\\")) ||
				((name === "from" ||
					name === "to" ||
					name === "by" ||
					name === "values") &&
					xmlAttributeValue(index).includes("#"))
			) {
				return;
			}
			let referencing = false;
			let unclear = false;
			const colon = name.indexOf(":");
			const kind =
				colon !== -1 &&
				name.slice(colon + 1) === "href" &&
				xmlPrefixNamespace(node, name.slice(0, colon)) ===
					"http://www.w3.org/1999/xlink"
					? "xlink:href"
					: name;
			rewrite(kind, xmlAttributeValue(index), (fragment) => {
				const id = XML_ID_LIST_ATTRIBUTES.has(name)
					? fragment
					: svgFragmentId(fragment);
				if (id === null) unclear = true;
				else used.set(id, (used.get(id) || 0) + 1);
				referencing = true;
				return fragment;
			});
			// A CSS escape can spell `url` or the fragment some other way.
			if (unclear || /\\[\s\S]*#|#[\s\S]*\\/.test(xmlAttributeValue(index))) {
				return;
			}
			if (referencing) references.push([index, kind]);
			else if (xmlAttributeValue(index).includes("#")) others.push(index);
		}
	}
	// A local fragment spelled any other way, such as under another XLink prefix,
	// stops it; one after a document's URL names that document's element.
	const local = /(?:^|url\(\s*["']?)[\t\n\r ]*#([^\s"'()#;,]+)/gi;
	for (const index of others) {
		const value = xmlAttributeValue(index);
		local.lastIndex = 0;
		let match;
		while ((match = local.exec(value)) !== null) {
			const id = svgFragmentId(match[1]);
			if (id === null || ids.has(id)) return;
		}
	}
	/** @type {Map<string, string>} */
	const names = new Map();
	/** @type {Set<string>} */
	const shortest = new Set();
	for (const [id, index] of ids) {
		if (used.has(id)) shortest.add(shortSvgId(shortest.size));
		else removedAttributes.add(index);
	}
	// An ID already among the shortest names keeps it, so a second pass changes nothing.
	for (const id of ids.keys()) {
		if (used.has(id) && shortest.has(id)) names.set(id, id);
	}
	let next = 0;
	// A name a missing ID is referenced by would make that reference resolve.
	const taken = (/** @type {string} */ name) =>
		[...names.values()].includes(name) || (used.has(name) && !ids.has(name));
	for (const id of ids.keys()) {
		if (!used.has(id) || names.has(id)) continue;
		while (taken(shortSvgId(next))) next++;
		names.set(id, shortSvgId(next++));
	}
	for (const [id, index] of ids) {
		const name = names.get(id);
		if (name !== undefined) writeSvgAttribute(index, name);
	}
	for (const [index, kind] of references) {
		const value = xmlAttributeValue(index);
		const list = XML_ID_LIST_ATTRIBUTES.has(kind);
		const rewritten = rewrite(kind, value, (fragment) => {
			const name = names.get(
				list ? fragment : /** @type {string} */ (svgFragmentId(fragment))
			);
			return name === undefined ? fragment : name;
		});
		if (rewritten === value) continue;
		writeSvgAttribute(index, rewritten);
		if (S._xmlRenderedStyles !== null && S._xmlRenderedStyles.has(index)) {
			S._xmlRenderedStyles.set(index, minifyStyleAttribute(rewritten));
		}
	}
	S._svgIdAncestors.clear();
	collectSvgIdAncestors();
};

// Unprefixed SVG attributes whose empty value says something an absent one does not:
// a link to the document itself, an unknown language, a conditional test that fails, or
// an anonymous CORS fetch.
const SVG_EMPTY_MEANINGFUL_ATTRIBUTES = new Set([
	"xmlns",
	"href",
	"target",
	"download",
	"lang",
	"requiredExtensions",
	"requiredFeatures",
	"systemLanguage",
	"crossorigin"
]);

/**
 * Count the coordinate pairs a point list renders before its first error.
 * @param {string} points the `points` value
 * @returns {number} how many points it draws through
 */
const svgPointCount = (points) => {
	SVG_DATA_NUMBER_REGEXP.lastIndex = 0;
	let numbers = 0;
	while (SVG_DATA_NUMBER_REGEXP.exec(points) !== null) numbers++;
	return Math.floor(numbers / 2);
};

/**
 * Whether path data reaches its first error, or its end, without a drawn segment.
 * Arcs count as drawn once begun, since compact flags read as one number.
 * @param {string} data the `d` value
 * @returns {boolean} true when only moves come before the data stops
 */
const svgPathDrawsNothing = (data) => {
	const counts = { l: 2, t: 2, h: 1, v: 1, c: 6, s: 4, q: 4 };
	let index = 0;
	/**
	 * @param {number} count how many numbers to read
	 * @returns {boolean} whether all of them were there
	 */
	const read = (count) => {
		for (let n = 0; n < count; n++) {
			SVG_DATA_NUMBER_REGEXP.lastIndex = index;
			if (SVG_DATA_NUMBER_REGEXP.exec(data) === null) return false;
			index = SVG_DATA_NUMBER_REGEXP.lastIndex;
		}
		return true;
	};
	for (let first = true; ; first = false) {
		const command = /^[\t\n\f\r ]*([A-Za-z])/.exec(data.slice(index));
		if (command === null) return true;
		index += command[0].length;
		const letter = command[1].toLowerCase();
		if (letter === "m") {
			if (!read(2)) return true;
			// More pairs after a move are lines.
			if (read(2)) return false;
			continue;
		}
		// Data must begin with a move; anything else drawn ends it.
		if (first) return true;
		if (letter === "z" || letter === "a") return false;
		const count = counts[/** @type {keyof typeof counts} */ (letter)];
		return count === undefined || !read(count);
	}
};

/**
 * Find a descendant that sets a property itself, by attribute or style, or a use whose content might.
 * @param {HtmlNodeRef} node the ancestor
 * @param {string} name the property
 * @returns {boolean} whether one does
 */
const svgSubtreeSets = (node, name) => {
	const pending = [T._firstChildren[node]];
	while (pending.length !== 0) {
		for (
			let child = /** @type {number} */ (pending.pop());
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] !== NodeType.Element) continue;
			const attributes = svgAttributes(child);
			const style = attributes.get("style");
			if (
				svgLocalName(child) === "use" ||
				attributes.has(name) ||
				(style !== undefined &&
					asciiLowercase(xmlAttributeValue(style)).includes(name))
			) {
				return true;
			}
			pending.push(T._firstChildren[child]);
		}
	}
	return false;
};

/**
 * Whether an element a use names draws nothing: removed, an empty container, or a
 * path with no drawn segment and no markers of its own.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when nothing renders from it
 */
const svgDrawsNothing = (node) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	if (removedNodes.has(node)) return true;
	const name = svgLocalName(node);
	const attributes = svgAttributes(node);
	const style = attributes.get("style");
	// A filter can paint its region however empty what it filters is.
	if (
		attributes.has("filter") ||
		(style !== undefined && /filter/i.test(xmlAttributeValue(style)))
	) {
		return false;
	}
	if (name === "path") {
		const data = attributes.get("d");
		for (const attribute of attributes.keys()) {
			if (attribute === "style" || attribute.startsWith("marker")) return false;
		}
		return data === undefined || svgPathDrawsNothing(xmlAttributeValue(data));
	}
	if (!SVG_EMPTY_DRAWING_CONTAINERS.has(name)) {
		return false;
	}
	for (
		let child = T._firstChildren[node];
		child !== 0;
		child = T._nextSiblings[child]
	) {
		const type = T._types[child];
		if (
			!removedNodes.has(child) &&
			(type === NodeType.Element ||
				(type === NodeType.Text && !/^[\t\n\r ]*$/.test(dataOf(child))))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Read the value an element takes for an inherited presentation property, as written.
 * @param {HtmlNodeRef} node the element
 * @param {string} name the property
 * @returns {string | null} its value, `""` for the initial one, or null where a style hides it
 */
const svgInheritedValue = (node, name) => {
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		const attributes = svgAttributes(current);
		const style = attributes.get("style");
		let value;
		if (style !== undefined) {
			const declarations = svgPresentationStyle(xmlAttributeValue(style));
			if (declarations === null) {
				const text = asciiLowercase(xmlAttributeValue(style));
				// `all` resets the property too, and an escape or comment can hide either.
				if (
					text.includes(name.split("-", 1)[0]) ||
					/(?:^|[;\s])all\s*:/.test(text) ||
					/[\\]|\/\*/.test(text)
				) {
					return null;
				}
			} else {
				value = declarations.get(name);
			}
		}
		const own = attributes.get(name);
		if (value === undefined && own !== undefined) {
			value = trimSvgValue(xmlAttributeValue(own));
		}
		// An empty value is invalid, so the element inherits as if it were absent.
		if (value === undefined || value === "") continue;
		const keyword = asciiLowercase(value);
		// An inherited property that rolls back past the author origin inherits.
		if (
			keyword === "inherit" ||
			keyword === "unset" ||
			keyword === "revert" ||
			keyword === "revert-layer"
		) {
			continue;
		}
		return keyword === "initial" ? "" : value;
	}
	return "";
};

/**
 * Whether a shape paints neither fill nor stroke where it sits.
 * @param {HtmlNodeRef} node the shape
 * @param {boolean} hit whether a pointer on it can matter, which a transparent paint still takes
 * @returns {boolean} true when both are none or, unless hit, fully transparent, or the stroke has no width
 */
const svgPaintsNothing = (node, hit) => {
	/**
	 * @param {string | null} value a written number
	 * @returns {boolean} whether it is zero
	 */
	const zero = (value) =>
		value !== null && /^[+-]?(?:0+\.?0*|\.0+)(?:%|px)?$/.test(value);
	const stroke = svgInheritedValue(node, "stroke");
	return (
		(svgInheritedValue(node, "fill") === "none" ||
			(!hit && zero(svgInheritedValue(node, "fill-opacity")))) &&
		(stroke === "" ||
			stroke === "none" ||
			(!hit && zero(svgInheritedValue(node, "stroke-opacity"))) ||
			zero(svgInheritedValue(node, "stroke-width")))
	);
};

/**
 * Collect what an animation can change: each target with its descendants, which
 * inherit from it, and each animation's ancestors, which hold it.
 * @returns {Set<HtmlNodeRef> | null} those elements, or null where a target is unclear
 */
const svgAnimatedNodes = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {Set<HtmlNodeRef>} */
	const animated = new Set();
	/** @type {HtmlNodeRef[]} */
	const targets = [];
	/** @type {Map<string, HtmlNodeRef> | undefined} */
	let ids;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
			continue;
		}
		const name = svgLocalName(node);
		if (!name.startsWith("animate") && name !== "set") continue;
		for (
			let ancestor = node;
			T._types[ancestor] === NodeType.Element;
			ancestor = T._parents[ancestor]
		) {
			animated.add(ancestor);
		}
		let target = T._parents[node];
		for (const [attribute, index] of svgAttributes(node)) {
			if (attribute !== "href" && !attribute.endsWith(":href")) continue;
			const reference = trimSvgValue(xmlAttributeValue(index));
			if (reference.charAt(0) !== "#" || reference.includes("\\")) {
				return null;
			}
			if (ids === undefined) {
				ids = new Map();
				for (let other = 1; other <= T._nodeCount; other++) {
					const id =
						T._types[other] === NodeType.Element
							? svgAttributes(other).get("id")
							: undefined;
					if (id !== undefined && !ids.has(xmlAttributeValue(id))) {
						ids.set(xmlAttributeValue(id), other);
					}
				}
			}
			const found = ids.get(
				/** @type {string} */ (svgFragmentId(reference.slice(1)))
			);
			if (found === undefined) return null;
			target = found;
		}
		targets.push(target);
	}
	// Nodes are numbered in document order, so a subtree is one run of them.
	for (const target of targets) {
		for (let node = target; node <= T._nodeCount; node++) {
			let ancestor = node;
			while (ancestor > target) ancestor = T._parents[ancestor];
			if (ancestor !== target) break;
			animated.add(node);
		}
	}
	return animated;
};

/**
 * Remove SVG-namespace elements no SVG specification defines, with their content, which
 * renders nothing either; a switch child stays, since the switch weighs it.
 * @returns {void}
 */
const removeUnknownSvgElements = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	let removedAny = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] === NodeType.Element &&
			!removedNodes.has(node) &&
			T._types[T._parents[node]] === NodeType.Element &&
			svgElementIsUnknown(node) &&
			!hasSvgAncestor(node, "switch")
		) {
			removeXmlSubtree(node);
			removedAny = true;
		}
	}
	if (removedAny) spliceRemovedXmlNodes();
};

/**
 * Trim every attribute value and collapse each run of whitespace in it to one space.
 * @returns {void}
 */
const collapseSvgAttributeWhitespace = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
			continue;
		}
		const start = T._attrStarts[node];
		for (let index = start; index < start + T._attrCounts[node]; index++) {
			const value = xmlAttributeValue(index);
			const collapsed = value.replace(/[\t\n\r ]+/g, " ").trim();
			if (collapsed !== value) writeSvgAttribute(index, collapsed);
		}
	}
};

/**
 * Say an SVG element's `xml:lang` as `lang` in place of the `lang` it overrides, or drop it.
 * @param {boolean} unsafe whether to drop `xml:lang` outright, losing the language it names
 * @returns {void}
 */
const removeDeprecatedSvgAttributes = (unsafe) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const language = attributes.get("xml:lang");
		if (language === undefined) continue;
		/** @type {Map<string, string>} */
		const values = new Map();
		for (const [name, index] of attributes) {
			// `xml:lang` wins over `lang`, so its language takes the place of both.
			if (name === "xml:lang") {
				if (!unsafe) values.set("lang", xmlAttributeValue(language));
			} else if (name !== "lang" || unsafe) {
				values.set(name, svgAttributeValue(index));
			}
		}
		writeSvgAttributes(node, values);
	}
};

/**
 * Remove the unprefixed attributes no SVG, ARIA or animation specification defines from
 * the elements SVG does; data, ARIA and event handler attributes stay.
 * @param {boolean} unsafe whether `role` goes too, as svgo's default drops it, though assistive technology reads it
 * @returns {void}
 */
const removeUnknownSvgAttributes = (unsafe) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node, true) ||
			!SVG_ELEMENTS.has(svgLocalName(node))
		) {
			continue;
		}
		for (const [name, index] of svgAttributes(node)) {
			if (
				!name.includes(":") &&
				name !== "xmlns" &&
				!/^(?:aria-|data-|on)/.test(name) &&
				(!SVG_ATTRIBUTES.has(name) || (unsafe && name === "role"))
			) {
				removedAttributes.add(index);
			}
		}
	}
};

/**
 * Remove SVG content that renders nothing and that nothing references.
 * Opacity and zero sizes still count toward boxes, so filters, masks and clips decline them.
 * @returns {void}
 */
const removeHiddenSvgElements = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const animated = svgAnimatedNodes();
	if (animated === null) return;
	let removedAny = false;
	/** @type {Map<string, HtmlNodeRef> | undefined} */
	let targets;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			S._svgIdAncestors.has(node) ||
			animated.has(node) ||
			T._types[T._parents[node]] !== NodeType.Element ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const name = svgLocalName(node);
		if (!SVG_HIDDEN_ELEMENT_TARGETS.has(name)) continue;
		const attributes = svgAttributes(node);
		const style = attributes.get("style");
		// A style can set geometry, such as a path's `d`, or override what hides it.
		const declarations =
			style === undefined
				? /** @type {Map<string, string>} */ (new Map())
				: svgPresentationStyle(xmlAttributeValue(style));
		if (declarations === null) continue;
		// A switch still picks a hidden child, a link in one acts as one, and
		// hidden text still takes up its advance.
		// A tref without a reference holds no characters, so it advances nothing.
		const bareReference =
			name === "tref" &&
			[...attributes.keys()].every(
				(attribute) => !(attribute === "href" || attribute.endsWith(":href"))
			);
		if (
			hasSvgAncestor(node, "switch") ||
			(hasSvgAncestor(node, "text") && !bareReference)
		) {
			continue;
		}
		let boxed = false;
		let clipped = false;
		let pointed = false;
		// Its own filter can paint a region however empty its geometry.
		for (
			let ancestor = node;
			T._types[ancestor] === NodeType.Element;
			ancestor = T._parents[ancestor]
		) {
			const own = svgAttributes(ancestor);
			const style = own.get("style");
			// A use can filter, mask or clip an ancestor with an ID elsewhere.
			if (
				own.has("id") ||
				own.has("filter") ||
				own.has("mask") ||
				own.has("clip-path") ||
				(style !== undefined &&
					/filter|mask|clip/i.test(xmlAttributeValue(style)))
			) {
				boxed = true;
			}
			if (svgLocalName(ancestor) === "clipPath") clipped = true;
			if (
				own.has("pointer-events") ||
				(style !== undefined && /pointer/i.test(xmlAttributeValue(style)))
			) {
				pointed = true;
			}
		}
		/** @type {number | undefined} */
		let link;
		for (const [attribute, index] of attributes) {
			const colon = attribute.indexOf(":");
			if (
				colon === -1
					? attribute === "href"
					: attribute.slice(colon + 1) === "href" &&
						link === undefined &&
						xmlPrefixNamespace(node, attribute.slice(0, colon)) ===
							"http://www.w3.org/1999/xlink"
			) {
				link = index;
			}
		}
		let target = 0;
		if (name === "use" && link !== undefined) {
			const reference = trimSvgValue(xmlAttributeValue(link));
			if (targets === undefined) {
				targets = new Map();
				for (let other = 1; other <= T._nodeCount; other++) {
					const id =
						T._types[other] === NodeType.Element
							? svgAttributes(other).get("id")
							: undefined;
					if (id !== undefined && !targets.has(xmlAttributeValue(id))) {
						targets.set(xmlAttributeValue(id), other);
					}
				}
			}
			if (reference.charAt(0) === "#") {
				target = targets.get(reference.slice(1)) || 0;
			}
		}
		/**
		 * @param {string} attribute the attribute name
		 * @returns {string | undefined} its trimmed value
		 */
		const value = (attribute) => {
			const declared = declarations.get(attribute);
			if (declared !== undefined) return trimSvgValue(declared);
			const index = attributes.get(attribute);
			return index === undefined
				? undefined
				: trimSvgValue(xmlAttributeValue(index));
		};
		/**
		 * @param {string} attribute the attribute name
		 * @returns {boolean} whether it is written as a zero length
		 */
		const zero = (attribute) => {
			const written = value(attribute);
			return (
				written !== undefined && /^[+-]?(?:0+\.?0*|\.0+)(?:px)?$/.test(written)
			);
		};
		const visibility = value("visibility");
		const data = value("d") || "";
		let marked = false;
		for (
			let current = node;
			T._types[current] === NodeType.Element && !marked;
			current = T._parents[current]
		) {
			for (const [attribute, index] of svgAttributes(current)) {
				if (
					((attribute === "marker" || attribute.startsWith("marker-")) &&
						trimSvgValue(xmlAttributeValue(index)) !== "none") ||
					(attribute === "style" &&
						asciiLowercase(xmlAttributeValue(index)).includes("marker"))
				) {
					marked = true;
				}
			}
		}
		if (
			(name === "tref" && link === undefined) ||
			value("display") === "none" ||
			(!boxed &&
				((!clipped && /^(?:0+\.?0*|\.0+)$/.test(value("opacity") || "")) ||
					(name === "rect" && (zero("width") || zero("height"))) ||
					(name === "circle" && zero("r")) ||
					(name === "ellipse" && (zero("rx") || zero("ry"))) ||
					(name === "image" && (zero("width") || zero("height"))) ||
					// No vertex either without data, so no marker.
					(name === "path" &&
						(/^[\t\n\f\r ]*$/.test(data) ||
							(!marked && svgPathDrawsNothing(data)))) ||
					(!marked &&
						name === "polyline" &&
						svgPointCount(value("points") || "") < 2) ||
					(name === "polygon" && svgPointCount(value("points") || "") === 0) ||
					// Nothing painted is nothing to hit either, unless pointer events say so.
					(!clipped &&
						!marked &&
						!pointed &&
						SVG_GEOMETRY_ELEMENTS.has(name) &&
						T._firstChildren[node] === 0 &&
						// A link or an event-begun animation hears a pointer on a
						// transparent paint, which `visiblePainted` still hit-tests.
						svgPaintsNothing(
							node,
							animated.size !== 0 || hasSvgAncestor(node, "a")
						)) ||
					// A use of what draws nothing draws nothing either.
					(target !== 0 &&
						!marked &&
						!animated.has(target) &&
						svgDrawsNothing(target)) ||
					// A use's content can make itself visible again.
					(name !== "use" &&
						(visibility === "hidden" || visibility === "collapse") &&
						!svgSubtreeSets(node, "visibility"))))
		) {
			removeXmlSubtree(node);
			removedAny = true;
		}
	}
	if (!removedAny) return;
	/** @type {Set<string>} */
	const prefixes = new Set();
	for (const node of removedNodes) {
		if (T._types[node] !== NodeType.Element) continue;
		for (const name of [tagNameOf(node), ...svgAttributes(node).keys()]) {
			if (name.includes(":") && !name.startsWith("xml")) {
				prefixes.add(name.slice(0, name.indexOf(":")));
			}
		}
	}
	pruneRemovedSvgPrefixes(prefixes);
	spliceRemovedXmlNodes();
};

/**
 * Apply optional SVG cleanup and merge newly adjacent text.
 * @returns {void}
 */
const removeXmlData = () => {
	// `:empty` and unread stylesheets can tell whitespace-only text from none.
	let collapseWhitespace =
		S._collapseWhitespace !== "none" && !hasSvgGeometryDependency("empty");
	// The unread part of a DTD can supply defaults, including namespace bindings.
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Doctype ||
			(S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node))
		) {
			continue;
		}
		const declarations = S._input.slice(T._starts[node], T._ends[node]);
		if (declarations.includes("<!ELEMENT")) {
			S._minifyOptions &= ~MINIFY_REMOVE_EMPTY_ELEMENTS;
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_METADATA;
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_EDITOR_DATA;
		}
		if (S._doctypeSystemId !== null || declarations.includes("%")) {
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_METADATA;
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_EDITOR_DATA;
			S._minifyOptions &= ~MINIFY_REMOVE_EMPTY_ATTRIBUTES;
			S._minifyOptions &= ~MINIFY_REMOVE_UNUSED_SVG_NAMESPACES;
			collapseWhitespace = false;
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_NUMBERS;
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_COLORS;
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_PATH_DATA;
			S._minifyOptions &= ~MINIFY_REMOVE_EMPTY_ELEMENTS;
			break;
		}
	}
	// Kept from the opt-in removals, which run first so the rest sees them.
	if (S._xmlRemovedNodes === null) S._xmlRemovedNodes = new Set();
	if (S._xmlRemovedAttributes === null) S._xmlRemovedAttributes = new Set();
	const removedNodes = S._xmlRemovedNodes;
	const removedAttributes = S._xmlRemovedAttributes;
	/** @type {Map<HtmlNodeRef, Map<string, number>>} */
	const scopes = new Map();
	/** @type {Set<HtmlNodeRef>} */
	const svgContexts = new Set();
	/** @type {Set<HtmlNodeRef>} */
	const whitespaceContainers = new Set();
	/** @type {HtmlNodeRef[]} */
	const emptyContainers = [];
	/** @type {Map<string, number>} */
	const emptyScope = new Map();
	// XML allocates parents before children; inherit each scope without walking
	// ancestors, and copy it only where a namespace declaration changes it.
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element) continue;
		const parent = T._parents[node];
		if (removedNodes.has(parent)) {
			removedNodes.add(node);
			continue;
		}
		const inherited = scopes.get(parent) || emptyScope;
		let scope = inherited;
		const start = T._attrStarts[node];
		const count = T._attrCounts[node];
		for (let i = start; i < start + count; i++) {
			const name = T._attrNames[i];
			if (name !== "xmlns" && !name.startsWith("xmlns:")) continue;
			if (scope === inherited) scope = new Map(inherited);
			scope.set(name === "xmlns" ? "" : name.slice(6), i);
		}
		scopes.set(node, scope);
		const name = tagNameOf(node);
		const colon = name.indexOf(":");
		const binding = scope.get(colon === -1 ? "" : name.slice(0, colon));
		const namespace = binding === undefined ? "" : xmlAttributeValue(binding);
		const svg = namespace === "http://www.w3.org/2000/svg";
		if (
			svg &&
			(S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) !== 0 &&
			T._types[parent] === NodeType.Element &&
			SVG_EMPTY_CONTAINERS.has(name.slice(colon + 1))
		) {
			const parentName = tagNameOf(parent);
			const parentColon = parentName.indexOf(":");
			const parentBinding = inherited.get(
				parentColon === -1 ? "" : parentName.slice(0, parentColon)
			);
			if (
				SVG_WHITESPACE_CONTAINERS.has(parentName.slice(parentColon + 1)) &&
				parentBinding !== undefined &&
				xmlAttributeValue(parentBinding) === "http://www.w3.org/2000/svg" &&
				!isSvgSwitchLink(parent)
			) {
				emptyContainers.push(node);
			}
		}
		const withinSvg = svg || svgContexts.has(parent);
		if (withinSvg) svgContexts.add(node);
		if (
			collapseWhitespace &&
			svg &&
			SVG_WHITESPACE_CONTAINERS.has(name.slice(colon + 1)) &&
			(!svgContexts.has(parent) || whitespaceContainers.has(parent))
		) {
			whitespaceContainers.add(node);
		}
		if (
			T._types[parent] === NodeType.Element &&
			!S._svgIdAncestors.has(node) &&
			(((S._minifyOptions & MINIFY_REMOVE_SVG_METADATA) !== 0 &&
				svg &&
				name.slice(colon + 1) === "metadata" &&
				!holdsXmlStylesheetLink(node)) ||
				((S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 &&
					withinSvg &&
					SVG_EDITOR_NAMESPACES.has(namespace || "") &&
					!holdsXmlStylesheetLink(node)))
		) {
			removedNodes.add(node);
			continue;
		}
		if (!withinSvg) continue;
		const numeric =
			svg &&
			((S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 ||
				(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0)
				? SVG_NUMERIC_ATTRIBUTES[name.slice(colon + 1)] ||
					SVG_PRESENTATION_NUMERIC_ATTRIBUTES
				: undefined;
		for (let i = start; i < start + count; i++) {
			const name = T._attrNames[i];
			// DTD declarations can constrain the spelling, not only presence.
			if (S._xmlAttributeDeclarations !== null) {
				const declarations = S._xmlAttributeDeclarations.get(tagNameOf(node));
				if (declarations !== undefined && declarations.has(name)) continue;
			}
			const colon = name.indexOf(":");
			const binding =
				colon === -1 ? undefined : scope.get(name.slice(0, colon));
			if (
				(S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 &&
				binding !== undefined &&
				!name.startsWith("xmlns:") &&
				SVG_EDITOR_NAMESPACES.has(xmlAttributeValue(binding))
			) {
				removedAttributes.add(i);
			}
			let value = xmlAttributeValue(i);
			if (
				name === "style" &&
				T._attrNameStarts[i] !== -1 &&
				XML_STYLED_NAMESPACES.has(namespace) &&
				rendersNow() &&
				value.trim() !== ""
			) {
				value = minifyStyleAttribute(value);
				if (S._xmlRenderedStyles === null) S._xmlRenderedStyles = new Map();
				S._xmlRenderedStyles.set(i, value);
			}
			if (
				svg &&
				(S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0 &&
				SVG_COLOR_ATTRIBUTES.has(name) &&
				isSvgColor(value)
			) {
				if (S._xmlColorAttributes === null) S._xmlColorAttributes = new Set();
				S._xmlColorAttributes.add(i);
			}
			const kind =
				numeric === undefined
					? undefined
					: numeric[name] || SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name];
			if (
				kind !== undefined &&
				(S._minifyOptions &
					(kind === "path"
						? MINIFY_SHORTEN_SVG_PATH_DATA
						: MINIFY_SHORTEN_SVG_NUMBERS)) !==
					0
			) {
				const shortened = shortenSvgNumericValue(value, kind);
				if (shortened !== null && shortened !== value) {
					if (S._xmlShortenedNumbers === null) {
						S._xmlShortenedNumbers = new Map();
					}
					S._xmlShortenedNumbers.set(i, shortened);
				}
			}
			if (
				(svg &&
					(name === "class" || name === "style" || name === "id") &&
					(name !== "id" || value === "") &&
					isRemovableEmptyAttribute("svg", name, value, true)) ||
				(svg &&
					(S._minifyOptions & MINIFY_REMOVE_EMPTY_ATTRIBUTES) !== 0 &&
					value === "" &&
					colon === -1 &&
					!SVG_EMPTY_MEANINGFUL_ATTRIBUTES.has(name) &&
					!/^(?:aria-|data-|on)/.test(name) &&
					!/^(?:animate|set$|discard$)/.test(svgLocalName(node)))
			) {
				// An empty value is invalid or no value at all, as an absent one reads.
				removedAttributes.add(i);
			}
		}
	}
	/**
	 * Unlink removed children and merge newly adjacent text before namespace analysis.
	 * @returns {void}
	 */
	const removeChildren = () => {
		for (let node = 1; node <= T._nodeCount; node++) {
			if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
				continue;
			}
			let previous = 0;
			let child = T._firstChildren[node];
			while (child !== 0) {
				const next = T._nextSiblings[child];
				const type = T._types[child];
				const removed =
					removedNodes.has(child) ||
					// `xml:space` lays out text content only; whitespace directly in a
					// container never renders, so it goes under `preserve` too.
					(type === NodeType.Text &&
						whitespaceContainers.has(node) &&
						/^[\t\n\r ]*$/.test(dataOf(child))) ||
					(type === NodeType.Comment &&
						!keepComment(
							dataOf(child),
							S._input.slice(T._starts[child], T._ends[child]),
							T._starts[child]
						));
				if (
					!removed &&
					type === NodeType.Text &&
					previous !== 0 &&
					T._types[previous] === NodeType.Text
				) {
					T._strings[previous] += T._strings[child];
					T._ends[previous] = T._ends[child];
				} else if (!removed) {
					previous = child;
					child = next;
					continue;
				}
				removedNodes.add(child);
				if (previous === 0) T._firstChildren[node] = next;
				else T._nextSiblings[previous] = next;
				child = next;
			}
			T._lastChildren[node] = previous;
		}
	};
	removeChildren();
	for (let index = emptyContainers.length - 1; index >= 0; index--) {
		const node = emptyContainers[index];
		let child = T._firstChildren[node];
		while (child !== 0 && removedNodes.has(child)) {
			child = T._nextSiblings[child];
		}
		if (child !== 0) continue;
		const start = T._attrStarts[node];
		let attribute = start;
		const declarations =
			S._xmlAttributeDeclarations === null
				? undefined
				: S._xmlAttributeDeclarations.get(tagNameOf(node));
		while (attribute < start + T._attrCounts[node]) {
			const name = T._attrNames[attribute];
			if (
				!removedAttributes.has(attribute) &&
				((declarations !== undefined && declarations.has(name)) ||
					(name !== "xmlns" && !name.startsWith("xmlns:")))
			) {
				break;
			}
			attribute++;
		}
		if (attribute === start + T._attrCounts[node]) removedNodes.add(node);
	}
	if (emptyContainers.length !== 0) removeChildren();
	if ((S._minifyOptions & MINIFY_REMOVE_UNUSED_SVG_NAMESPACES) !== 0) {
		/** @type {Set<number>} */
		const used = new Set();
		/**
		 * Keep the declaration supplying a prefix in this scope.
		 * @param {Map<string, number>} scope active namespace declarations
		 * @param {string} prefix referenced prefix
		 * @returns {void}
		 */
		const use = (scope, prefix) => {
			const binding = scope.get(prefix);
			if (binding !== undefined) used.add(binding);
		};
		/**
		 * Preserve prefixes that application data could read as qualified names.
		 * @param {Map<string, number>} scope active namespace declarations
		 * @param {string} value decoded content
		 * @returns {void}
		 */
		const useValue = (scope, value) => {
			const prefixes =
				/([A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF-]*)(:)?/g;
			let match;
			while ((match = prefixes.exec(value)) !== null) {
				if (match[2] !== undefined) use(scope, match[1]);
			}
		};
		for (let node = 1; node <= T._nodeCount; node++) {
			const parent = T._parents[node];
			if (removedNodes.has(node) || removedNodes.has(parent)) continue;
			const scope = scopes.get(node) || scopes.get(parent);
			if (scope === undefined) continue;
			if (T._types[node] !== NodeType.Element) {
				const data = dataOf(node);
				const css = T._types[node] === NodeType.Text && isXmlStylesheet(node);
				useValue(
					scope,
					css && rendersNow() && data.trim() !== "" ? renderedSheet(data) : data
				);
				continue;
			}
			const name = tagNameOf(node);
			const colon = name.indexOf(":");
			if (colon !== -1) use(scope, name.slice(0, colon));
			const start = T._attrStarts[node];
			for (let i = start; i < start + T._attrCounts[node]; i++) {
				const name = T._attrNames[i];
				if (
					removedAttributes.has(i) ||
					name === "xmlns" ||
					name.startsWith("xmlns:")
				) {
					continue;
				}
				const colon = name.indexOf(":");
				if (colon !== -1) use(scope, name.slice(0, colon));
				useValue(
					scope,
					S._xmlRenderedStyles !== null && S._xmlRenderedStyles.has(i)
						? /** @type {string} */ (S._xmlRenderedStyles.get(i))
						: xmlAttributeValue(i)
				);
			}
		}
		for (let node = 1; node <= T._nodeCount; node++) {
			if (!svgContexts.has(node) || removedNodes.has(node)) continue;
			const declarations =
				S._xmlAttributeDeclarations === null
					? undefined
					: S._xmlAttributeDeclarations.get(tagNameOf(node));
			const start = T._attrStarts[node];
			for (let i = start; i < start + T._attrCounts[node]; i++) {
				if (
					T._attrNames[i].startsWith("xmlns:") &&
					!used.has(i) &&
					(declarations === undefined || !declarations.has(T._attrNames[i]))
				) {
					removedAttributes.add(i);
				}
			}
		}
	}
};

/**
 * Whether an element holds nothing but whitespace and comments.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when no element, character data or meaningful text is inside
 */
const isEmptyXmlElement = (node) => {
	for (
		let child = T._firstChildren[node];
		child !== 0;
		child = T._nextSiblings[child]
	) {
		const type = T._types[child];
		if (
			type !== NodeType.Comment &&
			(type !== NodeType.Text || !/^[\t\n\r ]*$/.test(dataOf(child)))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Index symbol IDs for structural rewrites, declining documents with observable dependencies.
 * @param {boolean} definitions include resource definitions within defs
 * @param {boolean} symbols include symbol definitions outside defs
 * @param {boolean=} tolerant accept animations and repeated IDs, for the passes that
 * keep what an animation can change and drop a repeat no reference resolves to
 * @returns {Map<HtmlNodeRef, string> | null} symbol IDs, or null when structure must stay
 */
const svgStructureSymbols = (definitions, symbols, tolerant = false) => {
	/** @type {Map<HtmlNodeRef, string>} */
	const keys = new Map();
	/** @type {Set<string>} */
	const ids = new Set();
	// WHY: `xml:space` lays out text, so it declines only a document with text where
	// it renders; whitespace in a container or a shape renders nothing either way.
	let preserved = false;
	let textual = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) continue;
		const type = T._types[node];
		if (
			type === NodeType.Doctype ||
			(type === NodeType.ProcessingInstruction &&
				S._piTargets.get(node) === "xml-stylesheet")
		) {
			return null;
		}
		if (type === NodeType.Text && !textual) {
			const parent = T._parents[node];
			textual =
				T._types[parent] === NodeType.Element &&
				!(
					xmlElementIsStyled(parent, true) &&
					(SVG_WHITESPACE_CONTAINERS.has(svgLocalName(parent)) ||
						SVG_GEOMETRY_ELEMENTS.has(svgLocalName(parent)))
				);
		}
		if (type !== NodeType.Element) continue;
		const name = tagNameOf(node);
		const localName = name.slice(name.indexOf(":") + 1);
		if (
			(localName === "style" && !isEmptyXmlElement(node)) ||
			localName === "script" ||
			localName === "link" ||
			localName === "handler" ||
			(!tolerant && (localName.startsWith("animate") || localName === "set")) ||
			localName === "discard"
		) {
			return null;
		}
		let key = "";
		const start = T._attrStarts[node];
		for (let i = start; i < start + T._attrCounts[node]; i++) {
			if (S._xmlRemovedAttributes !== null && S._xmlRemovedAttributes.has(i)) {
				continue;
			}
			const name = T._attrNames[i];
			if (
				asciiLowercase(name).startsWith("on") ||
				name === "xml:base" ||
				(name === "pointer-events" &&
					(xmlAttributeValue(i) === "bounding-box" ||
						!svgContextFreePresentation(name, xmlAttributeValue(i)))) ||
				(name === "style" &&
					hasSvgStyleProperty(xmlAttributeValue(i), "pointer-events"))
			) {
				return null;
			}
			if (name === "xml:space" && xmlAttributeValue(i) !== "default") {
				preserved = true;
			}
			if (name !== "id" && name !== "xml:id") continue;
			const value = xmlAttributeValue(i);
			if (value === "") continue;
			if (ids.has(value)) {
				if (tolerant) continue;
				return null;
			}
			ids.add(value);
			if (key === "" || name === "id") key = value;
		}
		if (
			((symbols && localName === "symbol") ||
				(definitions &&
					SVG_DEFINITION_ELEMENTS.has(localName) &&
					svgLocalName(T._parents[node]) === "defs")) &&
			key !== "" &&
			xmlElementIsStyled(node, true)
		) {
			keys.set(node, definitions ? `${localName} ${key}` : key);
		}
	}
	return preserved && textual ? null : keys;
};

/**
 * Whether an element is in the SVG namespace but no SVG specification defines it,
 * so neither it nor its content renders.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true for an unknown SVG element
 */
const svgElementIsUnknown = (node) =>
	xmlElementIsStyled(node, true) && !SVG_ELEMENTS.has(svgLocalName(node));

/**
 * Read the attributes structural cleanup can safely reason about.
 * @param {HtmlNodeRef} node the element
 * @returns {Map<string, number>} live attribute indices by name
 */
const svgAttributes = (node) => {
	/** @type {Map<string, number>} */
	const attributes = new Map();
	const start = T._attrStarts[node];
	for (let i = start; i < start + T._attrCounts[node]; i++) {
		if (S._xmlRemovedAttributes === null || !S._xmlRemovedAttributes.has(i)) {
			attributes.set(T._attrNames[i], i);
		}
	}
	return attributes;
};

/**
 * Read a number's final spelling before structural comparison.
 * @param {number} attribute the attribute index
 * @returns {string} the value the XML printer will use
 */
const svgAttributeValue = (attribute) =>
	S._xmlShortenedNumbers !== null && S._xmlShortenedNumbers.has(attribute)
		? /** @type {string} */ (S._xmlShortenedNumbers.get(attribute))
		: xmlAttributeValue(attribute);

/**
 * Replace a structural rewrite's attribute list with decoded final values.
 * @param {HtmlNodeRef} node the element
 * @param {Map<string, string>} values attribute names and decoded values
 * @returns {void}
 */
const writeSvgAttributes = (node, values) => {
	for (const name of values.keys()) {
		if (name.startsWith("xmlns")) {
			xmlForeignCache.clear();
			xmlNamespaceCache.clear();
			break;
		}
	}
	const start = T._attrCount + 1;
	for (const [name, value] of values) {
		const index = parseSteps.makeAttr(name, value, 0, 0, -1, -1);
		writeSvgAttribute(index, value);
		if (
			(S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0 &&
			SVG_COLOR_ATTRIBUTES.has(name) &&
			isSvgColor(value)
		) {
			if (S._xmlColorAttributes === null) S._xmlColorAttributes = new Set();
			S._xmlColorAttributes.add(index);
		}
	}
	T._attrStarts[node] = start;
	T._attrCounts[node] = values.size;
};

/**
 * Validate one presentation declaration as its attribute would read it.
 * @param {string} name the property
 * @param {string} value its value, trimmed
 * @returns {string | null} the value to write, shortened where numbers are, or null
 */
const svgPresentationValue = (name, value) => {
	// A lone paint server reads the same from either place; a fallback or escape stays.
	if (
		(name === "fill" || name === "stroke") &&
		/^url\((?:"[^"\\\n]*"|'[^'\\\n]*'|[^"'()\\\t\n\f\r ]*)\)$/i.test(value)
	) {
		return value;
	}
	if (
		!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) ||
		!/^[^:;!{}]+$/.test(value)
	) {
		return null;
	}
	const kind = SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name];
	if (SVG_COLOR_ATTRIBUTES.has(name)) {
		if (
			!isSvgColor(value) &&
			(name === "color" || !/^(?:none|currentColor)$/.test(value))
		) {
			return null;
		}
	} else if (kind !== undefined) {
		const compact = shortenSvgNumericValue(value, kind);
		const number = Number.parseFloat(value);
		if (
			compact === null ||
			!Number.isFinite(number) ||
			/[eE][+-]?\d/.test(value) ||
			((name === "stroke-width" || name === "font-size") && number < 0) ||
			(name === "stroke-miterlimit" && number < 1) ||
			((name === "letter-spacing" || name === "word-spacing") &&
				value.endsWith("%")) ||
			// CSS reads a bare number only for the stroke lengths; an attribute reads
			// one everywhere, so the move would turn an ignored declaration on.
			(kind === "length" &&
				name !== "stroke-width" &&
				name !== "stroke-dashoffset" &&
				number !== 0 &&
				/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value))
		) {
			return null;
		}
		if ((S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0) return compact;
	} else if (!svgContextFreePresentation(name, value)) {
		return null;
	}
	return value;
};

/**
 * Read a complete list of independent presentation declarations without CSS recovery.
 * @param {string} style the authored declaration list
 * @returns {Map<string, string> | null} validated last declarations, or null
 */
const svgPresentationStyle = (style) => {
	const parts = style.trim().replace(/;\s*$/, "").split(";");
	/** @type {Map<string, string>} */
	const values = new Map();
	/** @type {Set<string>} */
	const important = new Set();
	for (const part of parts) {
		const match =
			/^\s*([a-z-]+)\s*:\s*([^:;!{}]+?)\s*(!\s*important\s*)?$/i.exec(part);
		if (match === null) return null;
		const name = match[1];
		const value = svgPresentationValue(name, match[2]);
		if (value === null) return null;
		// Without stylesheets or animations importance only ranks a block's own values.
		if (match[3] !== undefined) important.add(name);
		else if (important.has(name)) continue;
		values.set(name, value);
	}
	return values;
};

/**
 * Split a style into the presentation declarations an attribute can carry and the rest.
 * A declaration moves only when no other one in the style touches its property family,
 * since the attribute ranks below what stays; ones CSS drops for lack of a colon go.
 * @param {string} style the authored declaration list
 * @returns {{ moved: Map<string, string>, rest: string, length: number } | null} the split and the compacted style's length, or null where nothing moves
 */
const splitSvgPresentationStyle = (style) => {
	const text = stripSvgCssComments(style);
	const parts = text === null ? null : splitSvgCss(text, ";");
	if (parts === null) return null;
	/** @type {[string, string][]} */
	const declarations = [];
	let dropped = false;
	for (const part of parts) {
		const colon = part.indexOf(":");
		if (colon === -1) {
			if (!/^[\t\n\f\r ]*$/.test(part)) dropped = true;
			continue;
		}
		// A name's escapes read as the characters they stand for.
		const name = trimCss(part.slice(0, colon)).replace(
			/\\(?:([0-9a-fA-F]{1,6})[\t\n\f\r ]?|([^\n\r\f0-9a-fA-F]))/g,
			/**
			 * @param {string} match the escape
			 * @param {string | undefined} hex its hexadecimal code point
			 * @param {string} char the character it escapes, where no code point is given
			 * @returns {string} what it stands for
			 */
			(match, hex, char) =>
				hex === undefined ? char : cssCodePoint(Number.parseInt(hex, 16))
		);
		if (!/^-?-?[a-zA-Z][a-zA-Z0-9-]*$/.test(name)) return null;
		declarations.push([name, trimCss(part.slice(colon + 1))]);
	}
	// `all` resets every property, a moved one too, from the style that outranks it.
	if (declarations.some(([name]) => asciiLowercase(name) === "all")) {
		return null;
	}
	/** @type {Map<string, string>} */
	const moved = new Map();
	/** @type {string[]} */
	const rest = [];
	for (const [name, value] of declarations) {
		const family = asciiLowercase(name).split("-", 1)[0];
		const written =
			declarations.filter(
				([other]) => asciiLowercase(other).split("-", 1)[0] === family
			).length === 1
				? svgPresentationValue(
						name,
						value.replace(/[\t\n\f\r ]*![\t\n\f\r ]*important$/i, "")
					)
				: null;
		if (written === null) rest.push(`${name}:${value}`);
		else moved.set(name, written);
	}
	const length = parts
		.map(trimCss)
		.filter((part) => part !== "")
		.join(";").length;
	return moved.size === 0 && !dropped
		? null
		: { moved, rest: rest.join(";"), length };
};

/**
 * Reuse unidentified leaf paths while preserving the types of ID-bearing targets.
 * A new use context must not change contextual paint.
 * @returns {void}
 */
const reuseSvgPaths = () => {
	/** @type {Map<string, string>} */
	const definitions = new Map();
	if (S._xmlRemovedAttributes === null) S._xmlRemovedAttributes = new Set();
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			svgLocalName(node) !== "path" ||
			T._firstChildren[node] !== 0 ||
			(S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		if (
			[...attributes.keys()].some(
				(name) =>
					name !== "id" &&
					name !== "d" &&
					name !== "pathLength" &&
					name !== "xmlns" &&
					!name.startsWith("xmlns:") &&
					!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
					!SVG_COLOR_ATTRIBUTES.has(name) &&
					SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name] === undefined
			)
		) {
			continue;
		}
		if (
			["fill", "stroke"].some((name) => {
				const attribute = attributes.get(name);
				return (
					attribute === undefined ||
					!svgContextFreePresentation(name, svgAttributeValue(attribute))
				);
			})
		) {
			continue;
		}
		if (
			[...attributes].some(([name, index]) => {
				const value = svgAttributeValue(index);
				const kind =
					name === "pathLength"
						? "number"
						: SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name];
				return (
					/^(?:inherit|unset|revert(?:-layer)?)$|var\(/i.test(
						trimSvgValue(value)
					) ||
					(kind !== undefined && shortenSvgNumericValue(value, kind) === null)
				);
			})
		) {
			continue;
		}
		const data = attributes.get("d");
		if (
			data === undefined ||
			shortenSvgPath(xmlAttributeValue(data)) === null
		) {
			continue;
		}
		const key = [...attributes]
			.filter(([name]) => name !== "id")
			.map(
				([name, index]) =>
					`${name.length}:${name}${
						svgAttributeValue(index).length
					}:${svgAttributeValue(index)}`
			)
			.sort()
			.join(";");
		const reference = definitions.get(key);
		if (
			reference !== undefined &&
			!attributes.has("id") &&
			svgAttributeValue(data).length > reference.length + 3
		) {
			const name = tagNameOf(node);
			T._strings[node] = `${name.slice(0, name.indexOf(":") + 1)}use`;
			for (const [name, index] of attributes) {
				if (
					name !== "id" &&
					name !== "d" &&
					name !== "xmlns" &&
					!name.startsWith("xmlns:")
				) {
					S._xmlRemovedAttributes.add(index);
				}
			}
			T._attrNames[data] = "href";
			writeSvgAttribute(data, `#${reference}`);
			if (S._xmlShortenedNumbers !== null) {
				S._xmlShortenedNumbers.delete(data);
			}
		} else {
			const id = attributes.get("id");
			if (
				id !== undefined &&
				!definitions.has(key) &&
				/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(xmlAttributeValue(id))
			) {
				definitions.set(key, xmlAttributeValue(id));
			}
		}
	}
};

/**
 * Read a path any disjoint neighbor with the same attributes may merge with.
 * Anti-aliasing can blend a pixel both share differently once merged, so this is opt-in.
 * @param {HtmlNodeRef} node the candidate
 * @returns {{ attribute: number, data: string, key: string, boxes: number[][] } | null} a candidate
 */
const svgMergeableShape = (node) => {
	if (
		T._types[node] !== NodeType.Element ||
		svgLocalName(node) !== "path" ||
		T._firstChildren[node] !== 0 ||
		!xmlElementIsStyled(node, true) ||
		S._svgIdAncestors.has(node)
	) {
		return null;
	}
	const attributes = svgAttributes(node);
	const attribute = attributes.get("d");
	if (attribute === undefined) return null;
	let strokeWidth = "1";
	let miterLimit = "4";
	let stroked = false;
	for (const [name, index] of attributes) {
		const value = svgAttributeValue(index);
		// Bounding-box units, dash phases and markers see each path alone, and a
		// non-scaling stroke's width is in viewport units the boxes cannot know.
		if (
			name === "style" ||
			name === "vector-effect" ||
			name === "pathLength" ||
			name === "clip-path" ||
			name === "mask" ||
			name === "filter" ||
			name.startsWith("marker") ||
			name.startsWith("stroke-dash") ||
			name.includes(":") ||
			value.includes("url(")
		) {
			return null;
		}
		if (name === "stroke") stroked = value.trim() !== "none";
		else if (name === "stroke-width") strokeWidth = value;
		else if (name === "stroke-miterlimit") miterLimit = value;
	}
	// An inherited stroke is the same for every sibling, so the widest case holds.
	if (!attributes.has("stroke")) stroked = true;
	const data = svgAttributeValue(attribute);
	/** @type {(number[] | null)[]} */
	const subpaths = [];
	const bounds = svgPathBounds(data, subpaths);
	const pad = stroked
		? (Number(strokeWidth) / 2) * Math.max(Number(miterLimit), Math.SQRT2)
		: 0;
	if (bounds === null || !(pad >= 0)) return null;
	let butt = !stroked;
	if (!butt) {
		butt = true;
		for (
			let element = node;
			T._types[element] === NodeType.Element;
			element = T._parents[element]
		) {
			const own = svgAttributes(element);
			const cap = own.get("stroke-linecap");
			if (
				own.has("style") ||
				(cap !== undefined && svgAttributeValue(cap).trim() !== "butt")
			) {
				butt = false;
				break;
			}
		}
	}
	// A later path's first move is relative to the earlier one's end once joined.
	let joined = data;
	const move = /^[\t\n\r ]*m/.exec(data);
	if (move !== null) {
		const number = /[\t\n\r ,]*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/y;
		// The bounds parsed, so the move holds its pair.
		number.lastIndex = move[0].length;
		number.exec(data);
		number.exec(data);
		const pair = number.lastIndex;
		const rest = data.slice(pair);
		// Pairs after the move were relative lines, and stay so after `l`.
		joined = `M${data.slice(move[0].length, pair)}${
			/^[\t\n\r ,]*[+.\d-]/.test(rest) ? "l" : ""
		}${rest}`;
	}
	const key = `shape:${[...attributes]
		.filter(([name]) => name !== "d")
		.map(([name, index]) => `${name}=${svgAttributeValue(index)}`)
		.sort()
		.join(";")}`;
	return {
		attribute,
		data: joined,
		key,
		boxes: subpaths
			.filter((box) => box !== null || !butt)
			.map((box) => {
				// A lone point paints a cap unless caps are butt.
				const [left, top, right, bottom] = box === null ? bounds : box;
				return [left - pad, top - pad, right + pad, bottom + pad];
			})
	};
};

/**
 * Read a marker-free, explicitly painted straight path for disjoint merging.
 * @param {HtmlNodeRef} node the candidate
 * @returns {{ attribute: number, data: string, key: string, boxes: number[][] } | null} a candidate
 */
const svgMergeableLine = (node) => {
	if (
		T._types[node] !== NodeType.Element ||
		svgLocalName(node) !== "path" ||
		T._firstChildren[node] !== 0 ||
		!xmlElementIsStyled(node, true)
	) {
		return null;
	}
	const attributes = svgAttributes(node);
	for (const name of attributes.keys()) {
		if (
			name !== "d" &&
			name !== "fill" &&
			name !== "stroke" &&
			name !== "stroke-width" &&
			name !== "stroke-dasharray" &&
			name !== "shape-rendering" &&
			name !== "marker-start" &&
			name !== "marker-mid" &&
			name !== "marker-end"
		) {
			return null;
		}
	}
	for (const name of [
		"fill",
		"stroke-dasharray",
		"marker-start",
		"marker-mid",
		"marker-end"
	]) {
		const attribute = attributes.get(name);
		if (attribute === undefined || xmlAttributeValue(attribute) !== "none") {
			return null;
		}
	}
	const rendering = attributes.get("shape-rendering");
	if (
		rendering === undefined ||
		xmlAttributeValue(rendering) !== "crispEdges"
	) {
		return null;
	}
	const stroke = attributes.get("stroke");
	const width = attributes.get("stroke-width");
	const attribute = attributes.get("d");
	if (
		stroke === undefined ||
		width === undefined ||
		attribute === undefined ||
		!isSvgColor(xmlAttributeValue(stroke))
	) {
		return null;
	}
	const weight = exactSvgPathCoordinate(
		shortenSvgNumber(xmlAttributeValue(width))
	);
	if (weight === null || weight <= 0) return null;
	const data = xmlAttributeValue(attribute);
	const match =
		/^M[\t\n\r ]*([-+.\d]+)[,\t\n\r ]+([-+.\d]+)[\t\n\r ]*L[\t\n\r ]*([-+.\d]+)[,\t\n\r ]+([-+.\d]+)[\t\n\r ]*$/.exec(
			data
		);
	if (match === null) return null;
	const coordinates = match
		.slice(1)
		.map((value) => exactSvgPathCoordinate(shortenSvgNumber(value)));
	if (coordinates.includes(null)) return null;
	const [x, y, endX, endY] = /** @type {number[]} */ (coordinates);
	if (x !== endX && y !== endY) return null;
	const key = [...attributes]
		.filter(([name]) => name !== "d")
		.map(([name, index]) => `${name}=${svgAttributeValue(index)}`)
		.sort()
		.join(";");
	return {
		attribute,
		data,
		key,
		boxes: [
			[
				Math.min(x, endX) - 2 * weight,
				Math.min(y, endY) - 2 * weight,
				Math.max(x, endX) + 2 * weight,
				Math.max(y, endY) + 2 * weight
			]
		]
	};
};

/**
 * Refuse inherited compositing and externally referenced contexts before merging.
 * @param {HtmlNodeRef} node the paths' parent
 * @returns {boolean} whether ancestors can change compositing
 */
const svgMergeHasCompositing = (node) => {
	for (
		let parent = node;
		T._types[parent] === NodeType.Element;
		parent = T._parents[parent]
	) {
		for (const name of svgAttributes(parent).keys()) {
			if (
				name !== "xmlns" &&
				!name.startsWith("xmlns:") &&
				name !== "width" &&
				name !== "height" &&
				name !== "viewBox" &&
				name !== "preserveAspectRatio" &&
				name !== "stroke-linecap" &&
				name !== "stroke-linejoin" &&
				name !== "shape-rendering"
			) {
				return true;
			}
		}
	}
	return false;
};

/**
 * Join adjacent relative horizontal or vertical lines running the same way, as
 * long as every point on the way is a bounded eighth that float32 holds exactly.
 * @param {string} data compact path data
 * @returns {string} the data with each such run as one line, or unchanged
 */
const joinSvgPathRuns = (data) => {
	const number =
		/[\t\n\f\r ]*,?[\t\n\f\r ]*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/y;
	const flag = /[\t\n\f\r ]*,?[\t\n\f\r ]*([01])/y;
	/** @type {[string, string[]][]} */
	const segments = [];
	/**
	 * @param {number | null} origin the coordinate a relative value starts from
	 * @param {string} value the written value
	 * @param {boolean} relative whether it is an offset
	 * @returns {number | null} the exact coordinate it reaches, or null when unknown
	 */
	const reach = (origin, value, relative) => {
		const exact = exactSvgPathCoordinate(value);
		if (exact === null || (relative && origin === null)) return null;
		const point = relative ? /** @type {number} */ (origin) + exact : exact;
		return Math.abs(point) <= 1000000 ? point : null;
	};
	/** @type {number | null} */
	let x = 0;
	/** @type {number | null} */
	let y = 0;
	/** @type {number | null} */
	let startX = 0;
	/** @type {number | null} */
	let startY = 0;
	// The x or y the last segment started from, while it is a joinable line.
	/** @type {number | null} */
	let lineOrigin = null;
	let joined = false;
	let position = 0;
	// The shortener's output: each letter starts a segment, with no space before it.
	while (position < data.length) {
		let letter = data.charAt(position++);
		let upper = letter.toUpperCase();
		const arity = Number(SVG_PATH_ARGUMENTS[upper]);
		if (arity === 0) {
			segments.push([letter, []]);
			x = startX;
			y = startY;
			lineOrigin = null;
			continue;
		}
		do {
			/** @type {string[]} */
			const values = [];
			for (let index = 0; index < arity; index++) {
				const pattern =
					upper === "A" && (index === 3 || index === 4) ? flag : number;
				pattern.lastIndex = position;
				values.push(/** @type {RegExpExecArray} */ (pattern.exec(data))[1]);
				position = pattern.lastIndex;
			}
			const relative = letter !== upper;
			const previous = segments[segments.length - 1];
			if (
				(letter === "h" || letter === "v") &&
				previous !== undefined &&
				previous[0] === letter &&
				lineOrigin !== null
			) {
				const first = Number(previous[1][0]);
				const second = Number(values[0]);
				const end = reach(letter === "h" ? x : y, values[0], true);
				const sum = exactSvgPathCoordinate(String(first + second));
				if (
					end !== null &&
					sum !== null &&
					first * second > 0 &&
					reach(lineOrigin, String(first + second), true) === end
				) {
					previous[1][0] = String(first + second);
					if (letter === "h") x = end;
					else y = end;
					joined = true;
					while (isXmlWhitespace(data.charCodeAt(position))) position++;
					continue;
				}
			}
			lineOrigin = letter === "h" ? x : letter === "v" ? y : null;
			segments.push([letter, values]);
			if (upper === "H") {
				x = reach(x, values[0], relative);
			} else if (upper === "V") {
				y = reach(y, values[0], relative);
			} else {
				x = reach(x, values[arity - 2], relative);
				y = reach(y, values[arity - 1], relative);
			}
			// Only the first pair moves; the pairs after it are lines.
			if (upper === "M") {
				startX = x;
				startY = y;
				letter = relative ? "l" : "L";
				upper = "L";
			}
			while (isXmlWhitespace(data.charCodeAt(position))) position++;
		} while (position < data.length && !/[a-zA-Z]/.test(data.charAt(position)));
	}
	return joined
		? segments.map(([letter, values]) => letter + values.join(" ")).join("")
		: data;
};

/**
 * Join same-way line runs in every path no marker can mark, where a vertex
 * that goes leaves the drawing, its dashes and its length alike.
 * @returns {void}
 */
const joinSvgDocumentPathRuns = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {number[]} */
	const data = [];
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
			continue;
		}
		if (svgLocalName(node) === "marker") return;
		const attributes = svgAttributes(node);
		for (const [name, index] of attributes) {
			if (
				name.startsWith("marker") ||
				// An escape can spell either name some other way.
				(name === "style" &&
					/marker|\bd\s*:|\\/i.test(xmlAttributeValue(index)))
			) {
				return;
			}
		}
		const d = attributes.get("d");
		if (
			d !== undefined &&
			svgLocalName(node) === "path" &&
			xmlElementIsStyled(node, true)
		) {
			data.push(d);
		}
	}
	for (const index of data) {
		const shortened = shortenSvgPath(svgAttributeValue(index));
		if (shortened === null) continue;
		const joined = joinSvgPathRuns(shortened);
		if (joined === shortened) continue;
		// A joined number is never longer than the two it replaces.
		const compact = /** @type {string} */ (shortenSvgPath(joined));
		writeSvgAttribute(index, compact);
		// The printer reads a path's spelling from here once one is there.
		if (S._xmlShortenedNumbers !== null) {
			S._xmlShortenedNumbers.set(index, compact);
		}
	}
};

/**
 * Bound a merge candidate's boxes, keeping each comparison and merge cheap: one box for
 * straight lines, which cannot interleave, and for more than 64 subpaths.
 * @param {number[][]} boxes the subpath boxes
 * @returns {number[][]} them, or the one box around them
 */
const boundSvgBoxes = (boxes) => {
	if (
		(S._minifyOptions & MINIFY_MERGE_DISJOINT_SVG_PATHS) !== 0 &&
		boxes.length <= 64
	) {
		return boxes;
	}
	const union = [Infinity, Infinity, -Infinity, -Infinity];
	for (const box of boxes) {
		if (box[0] < union[0]) union[0] = box[0];
		if (box[1] < union[1]) union[1] = box[1];
		if (box[2] > union[2]) union[2] = box[2];
		if (box[3] > union[3]) union[3] = box[3];
	}
	return [union];
};

/**
 * Merge only disjoint straight paths with explicit paint, dash and marker values.
 * @returns {void}
 */
const mergeSvgPaths = () => {
	if (S._xmlRemovedNodes === null) S._xmlRemovedNodes = new Set();
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			S._xmlRemovedNodes.has(node) ||
			!xmlElementIsStyled(node, true) ||
			svgMergeHasCompositing(node)
		) {
			continue;
		}
		let previous = 0;
		/** @type {ReturnType<typeof svgMergeableLine>} */
		let candidate = null;
		for (let child = T._firstChildren[node]; child !== 0;) {
			const next = T._nextSiblings[child];
			const current =
				((S._minifyOptions & MINIFY_MERGE_DISJOINT_SVG_PATHS) !== 0
					? svgMergeableShape(child)
					: null) || svgMergeableLine(child);
			if (current !== null) current.boxes = boundSvgBoxes(current.boxes);
			if (
				candidate !== null &&
				current !== null &&
				candidate.key === current.key &&
				candidate.boxes.every((one) =>
					current.boxes.every(
						(other) =>
							one[2] < other[0] ||
							other[2] < one[0] ||
							one[3] < other[1] ||
							other[3] < one[1]
					)
				)
			) {
				const data = candidate.data + current.data;
				writeSvgAttribute(candidate.attribute, data);
				if (S._xmlShortenedNumbers === null) {
					S._xmlShortenedNumbers = new Map();
				}
				S._xmlShortenedNumbers.set(
					candidate.attribute,
					((S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
						shortenSvgPath(data)) ||
						data
				);
				candidate.data = data;
				for (const box of current.boxes) candidate.boxes.push(box);
				candidate.boxes = boundSvgBoxes(candidate.boxes);
				S._xmlRemovedNodes.add(child);
				T._nextSiblings[previous] = next;
				if (T._lastChildren[node] === child) {
					T._lastChildren[node] = previous;
				}
			} else {
				candidate = current;
				previous = child;
			}
			child = next;
		}
	}
};

/**
 * Decline unnamed definitions containing IDs, text or unknown application data.
 * @param {HtmlNodeRef} node the definition
 * @returns {boolean} whether the entire subtree is unused graphics
 */
const isUnusedSvgDefinition = (node) => {
	if (S._svgIdAncestors.has(node)) return false;
	const pending = [node];
	while (pending.length !== 0) {
		const current = /** @type {number} */ (pending.pop());
		const type = T._types[current];
		if (type === NodeType.Element) {
			if (
				[...svgAttributes(current).keys()].some(
					(name) =>
						name !== "xmlns" &&
						!SVG_COLOR_ATTRIBUTES.has(name) &&
						!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
						SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name] === undefined &&
						(SVG_NUMERIC_ATTRIBUTES[svgLocalName(current)] === undefined ||
							SVG_NUMERIC_ATTRIBUTES[svgLocalName(current)][name] === undefined)
				) ||
				tagNameOf(current).includes(":") ||
				!SVG_UNUSED_DEFINITION_CONTENT.has(svgLocalName(current)) ||
				!xmlElementIsStyled(current, true)
			) {
				return false;
			}
			for (
				let child = T._firstChildren[current];
				child !== 0;
				child = T._nextSiblings[child]
			) {
				pending.push(child);
			}
		} else if (
			type !== NodeType.Text ||
			!/^[\t\n\r ]*$/.test(dataOf(current))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Unwrap a group whose attributes have all been removed or moved to its child.
 * @param {HtmlNodeRef} node the group
 * @returns {void}
 */
const unwrapSvgGroup = (node) => {
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const parent = T._parents[node];
	// Only an attribute-free group has no compositing, coordinate or namespace effect.
	let previous = 0;
	for (
		let sibling = T._firstChildren[parent];
		sibling !== node;
		sibling = T._nextSiblings[sibling]
	) {
		previous = sibling;
	}
	const next = T._nextSiblings[node];
	const first = T._firstChildren[node];
	const last = T._lastChildren[node];
	if (previous === 0) T._firstChildren[parent] = first || next;
	else T._nextSiblings[previous] = first || next;
	if (last !== 0) T._nextSiblings[last] = next;
	if (T._lastChildren[parent] === node) {
		T._lastChildren[parent] = last || previous;
	}
	for (
		let child = first;
		child !== next && child !== 0;
		child = T._nextSiblings[child]
	) {
		T._parents[child] = parent;
	}
	removed.add(node);
};

/**
 * Drop containers that structural rewrites made empty, when empty cleanup is enabled.
 * @returns {void}
 */
const dropEmptySvgContainers = () => {
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = T._nodeCount; node > 0; node--) {
		if (
			T._types[node] !== NodeType.Element ||
			removed.has(node) ||
			T._firstChildren[node] !== 0 ||
			!SVG_EMPTY_CONTAINERS.has(svgLocalName(node)) ||
			!xmlElementIsStyled(node, true) ||
			!SVG_WHITESPACE_CONTAINERS.has(svgLocalName(T._parents[node])) ||
			!xmlElementIsStyled(T._parents[node], true) ||
			isSvgSwitchLink(T._parents[node])
		) {
			continue;
		}
		if (
			[...svgAttributes(node).keys()].some(
				(name) => name !== "xmlns" && !name.startsWith("xmlns:")
			)
		) {
			continue;
		}
		unwrapSvgGroup(node);
	}
};

/**
 * Exclude inherited values whose meaning depends on a font, color or cascade context.
 * @param {string} name presentation attribute name
 * @param {string} value decoded attribute spelling
 * @param {boolean=} moving whether removing an ancestor rather than a duplicate
 * @returns {boolean} whether the value is context-free
 */
const svgContextFreePresentation = (name, value, moving = false) => {
	// Moving hit-testing properties to a group can make its bounding box a new target.
	if (moving && (name === "pointer-events" || name === "visibility")) {
		return false;
	}
	if (SVG_COLOR_ATTRIBUTES.has(name)) {
		return (
			(!moving || name !== "color") &&
			(isSvgColor(value) ||
				((name === "fill" || name === "stroke") && value === "none"))
		);
	}
	const kind = SVG_STRUCTURAL_PRESENTATION_VALUES[name];
	return (
		kind !== undefined &&
		(kind === "number"
			? /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) &&
				Number.isFinite(Number(value)) &&
				(name !== "stroke-width" || Number(value) >= 0) &&
				(name !== "stroke-miterlimit" || Number(value) >= 1)
			: kind.split(" ").includes(value))
	);
};

/**
 * Whether Blink parses every number of a value, which it reads as float32 with at most 38 exponent digits of ten.
 * One number it refuses drops the whole transform list, so joining lists must not pull in such a number.
 * @param {string} value decoded SVG value
 * @returns {boolean} whether each number has a bounded exponent and a finite float32 value
 */
const svgNumbersParse = (value) => {
	const number = /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?(\d+))?/g;
	let match;
	while ((match = number.exec(value)) !== null) {
		if (
			(match[1] !== undefined && Number(match[1]) > 38) ||
			!(Number(match[0]) < 3.4e38)
		) {
			return false;
		}
	}
	return true;
};

/**
 * Bound the points an SVG path can reach, from its endpoints and control points.
 * An arc counts the circle its radii and chord allow around its start, so the bound is never too small.
 * @param {string} data the path data
 * @param {(number[] | null)[]=} boxes receives each subpath's bounds, or null for one that never leaves its start
 * @returns {number[] | null} `minX minY maxX maxY`, or null when the data does not parse
 */
const svgPathBounds = (data, boxes) => {
	const number = /[\t\n\r ,]*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)/y;
	const flag = /[\t\n\r ,]*([01])/y;
	const command = /[\t\n\r ]*([MmLlHhVvCcSsQqTtAaZz])/y;
	const bounds = [Infinity, Infinity, -Infinity, -Infinity];
	/**
	 * @param {number} x a reached x
	 * @param {number} y a reached y
	 * @returns {void}
	 */
	const reach = (x, y) => {
		bounds[0] = Math.min(bounds[0], x);
		bounds[1] = Math.min(bounds[1], y);
		bounds[2] = Math.max(bounds[2], x);
		bounds[3] = Math.max(bounds[3], y);
		subpath[0] = Math.min(subpath[0], x);
		subpath[1] = Math.min(subpath[1], y);
		subpath[2] = Math.max(subpath[2], x);
		subpath[3] = Math.max(subpath[3], y);
	};
	let subpath = [Infinity, Infinity, -Infinity, -Infinity];
	/**
	 * Hand the subpath read so far to `boxes`, a single point as null.
	 * @returns {void}
	 */
	const flush = () => {
		if (boxes !== undefined && subpath[0] !== Infinity) {
			boxes.push(
				subpath[0] === subpath[2] && subpath[1] === subpath[3] ? null : subpath
			);
		}
		subpath = [Infinity, Infinity, -Infinity, -Infinity];
	};
	let position = 0;
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	// The last control point a smooth curve reflects; the point itself when none.
	let controlX = 0;
	let controlY = 0;
	let letter = "";
	/**
	 * @returns {number | null} the next number, or null where none is
	 */
	const read = () => {
		number.lastIndex = position;
		const match = number.exec(data);
		if (match === null) return null;
		position = number.lastIndex;
		return Number(match[1]);
	};
	for (;;) {
		command.lastIndex = position;
		const match = command.exec(data);
		if (match !== null) {
			letter = match[1];
			position = command.lastIndex;
		} else if (/^[\t\n\r ]*$/.test(data.slice(position))) {
			break;
		} else if (letter === "" || letter === "z" || letter === "Z") {
			return null;
		}
		const relative = letter === letter.toLowerCase();
		const upper = letter.toUpperCase();
		const baseX = relative ? x : 0;
		const baseY = relative ? y : 0;
		if (upper === "Z") {
			x = startX;
			y = startY;
			controlX = x;
			controlY = y;
			continue;
		}
		/** @type {number[]} */
		const values = [];
		const count =
			upper === "H" || upper === "V"
				? 1
				: upper === "M" || upper === "L" || upper === "T"
					? 2
					: upper === "S" || upper === "Q"
						? 4
						: upper === "C"
							? 6
							: 7;
		for (let index = 0; index < count; index++) {
			if (upper === "A" && (index === 3 || index === 4)) {
				flag.lastIndex = position;
				const bit = flag.exec(data);
				if (bit === null) return null;
				position = flag.lastIndex;
				values.push(Number(bit[1]));
				continue;
			}
			const value = read();
			if (value === null || !Number.isFinite(value)) return null;
			values.push(value);
		}
		let nextX = x;
		let nextY = y;
		if (upper === "H") {
			nextX = baseX + values[0];
		} else if (upper === "V") {
			nextY = baseY + values[0];
		} else {
			nextX = baseX + values[count - 2];
			nextY = baseY + values[count - 1];
		}
		let nextControlX = nextX;
		let nextControlY = nextY;
		if (upper === "C" || upper === "Q") {
			for (let index = 0; index < count - 2; index += 2) {
				reach(baseX + values[index], baseY + values[index + 1]);
			}
			nextControlX = baseX + values[count - 4];
			nextControlY = baseY + values[count - 3];
		} else if (upper === "S" || upper === "T") {
			// A reflected control point, then, for `S`, the second one written.
			const reflectedX = 2 * x - controlX;
			const reflectedY = 2 * y - controlY;
			reach(reflectedX, reflectedY);
			if (upper === "S") {
				reach(baseX + values[0], baseY + values[1]);
				nextControlX = baseX + values[0];
				nextControlY = baseY + values[1];
			} else {
				nextControlX = reflectedX;
				nextControlY = reflectedY;
			}
		} else if (upper === "A") {
			// Radii too small to reach the end grow until they do, so bound the grown ellipse.
			const turn = (values[2] * Math.PI) / 180;
			const halfX =
				(Math.cos(turn) * (x - nextX) + Math.sin(turn) * (y - nextY)) / 2;
			const halfY =
				(Math.cos(turn) * (y - nextY) - Math.sin(turn) * (x - nextX)) / 2;
			const rx = Math.abs(values[0]);
			const ry = Math.abs(values[1]);
			const growth =
				rx > 0 && ry > 0
					? Math.sqrt(Math.max(1, (halfX / rx) ** 2 + (halfY / ry) ** 2))
					: 1;
			const radius = Math.max(
				2 * growth * Math.max(rx, ry),
				Math.hypot(nextX - x, nextY - y)
			);
			reach(x - radius, y - radius);
			reach(x + radius, y + radius);
		}
		// A move reaches only its target; the point it leaves is not drawn.
		if (upper === "M") flush();
		else reach(x, y);
		reach(nextX, nextY);
		x = nextX;
		y = nextY;
		controlX = nextControlX;
		controlY = nextControlY;
		if (upper === "M") {
			startX = x;
			startY = y;
			// Pairs after a move are lines.
			letter = relative ? "l" : "L";
		}
	}
	flush();
	return bounds[0] === Infinity ? null : bounds;
};

/**
 * Read path data as absolute segments: `M`, `L`, `C`, `Q`, `A` and `Z` with their arguments.
 * `H` and `V` become lines and a smooth curve takes its reflected control explicitly.
 * @param {string} data the path data
 * @param {boolean=} float whether to sum relative points in float32, as Blink does
 * @returns {(string | number)[][] | null} the segments, or null where the data does not parse
 */
const parseSvgPathSegments = (data, float = false) => {
	// A sum, in float32 where a renderer would sum there.
	/** @type {(a: number, b: number) => number} */
	const sum = float
		? (a, b) => Math.fround(Math.fround(a) + Math.fround(b))
		: (a, b) => a + b;
	// One comma at most between arguments, and none right after a command letter.
	const number =
		/[\t\n\f\r ]*,?[\t\n\f\r ]*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)/y;
	const first = /[\t\n\f\r ]*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)/y;
	const flag = /[\t\n\f\r ]*,?[\t\n\f\r ]*([01])/y;
	const command = /[\t\n\f\r ]*([MmLlHhVvCcSsQqTtAaZz])/y;
	/** @type {(string | number)[][]} */
	const segments = [];
	let position = 0;
	let letter = "";
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	let controlX = 0;
	let controlY = 0;
	let previous = "";
	for (;;) {
		command.lastIndex = position;
		const match = command.exec(data);
		if (match !== null) {
			letter = match[1];
			position = command.lastIndex;
		} else if (/^[\t\n\f\r ]*$/.test(data.slice(position))) {
			break;
		} else if (letter === "" || letter === "z" || letter === "Z") {
			return null;
		}
		const upper = letter.toUpperCase();
		const relative = letter !== upper;
		if (upper === "Z") {
			segments.push(["Z"]);
			x = startX;
			y = startY;
			previous = "Z";
			continue;
		}
		const count =
			upper === "H" || upper === "V"
				? 1
				: upper === "M" || upper === "L" || upper === "T"
					? 2
					: upper === "S" || upper === "Q"
						? 4
						: upper === "C"
							? 6
							: 7;
		/** @type {number[]} */
		const values = [];
		for (let index = 0; index < count; index++) {
			const pattern =
				upper === "A" && (index === 3 || index === 4)
					? flag
					: index === 0 && match !== null
						? first
						: number;
			pattern.lastIndex = position;
			const found = pattern.exec(data);
			if (found === null) return null;
			position = pattern.lastIndex;
			values.push(Number(found[1]));
		}
		if (values.some((one) => !Number.isFinite(one))) return null;
		const fromX = x;
		const fromY = y;
		/**
		 * @param {number} index an x argument's index
		 * @returns {number[]} the absolute point it starts
		 */
		const point = (index) =>
			relative
				? [sum(fromX, values[index]), sum(fromY, values[index + 1])]
				: [sum(0, values[index]), sum(0, values[index + 1])];
		const reflects = previous === "C" || previous === "Q";
		if (upper === "M" || upper === "L" || upper === "T") {
			const [px, py] = point(0);
			if (upper === "T") {
				const cx = previous === "Q" ? sum(2 * x, -controlX) : x;
				const cy = previous === "Q" ? sum(2 * y, -controlY) : y;
				segments.push(["Q", cx, cy, px, py]);
				controlX = cx;
				controlY = cy;
			} else {
				segments.push([upper, px, py]);
			}
			if (upper === "M") {
				startX = px;
				startY = py;
				// Pairs after a move are lines.
				letter = relative ? "l" : "L";
			}
			x = px;
			y = py;
		} else if (upper === "H" || upper === "V") {
			const px = upper === "H" ? sum(relative ? x : 0, values[0]) : x;
			const py = upper === "V" ? sum(relative ? y : 0, values[0]) : y;
			segments.push(["L", px, py]);
			x = px;
			y = py;
		} else if (upper === "C" || upper === "S") {
			const [c1x, c1y] =
				upper === "C"
					? point(0)
					: previous === "C" && reflects
						? [sum(2 * x, -controlX), sum(2 * y, -controlY)]
						: [x, y];
			const [c2x, c2y] = point(upper === "C" ? 2 : 0);
			const [px, py] = point(upper === "C" ? 4 : 2);
			segments.push(["C", c1x, c1y, c2x, c2y, px, py]);
			controlX = c2x;
			controlY = c2y;
			x = px;
			y = py;
		} else if (upper === "Q") {
			const [cx, cy] = point(0);
			const [px, py] = point(2);
			segments.push(["Q", cx, cy, px, py]);
			controlX = cx;
			controlY = cy;
			x = px;
			y = py;
		} else {
			const [px, py] = point(5);
			segments.push([
				"A",
				values[0],
				values[1],
				values[2],
				values[3],
				values[4],
				px,
				py
			]);
			x = px;
			y = py;
		}
		previous =
			upper === "S" ? "C" : upper === "T" ? "Q" : upper === "M" ? "M" : upper;
	}
	return segments.length === 0 || segments[0][0] !== "M" ? null : segments;
};

/**
 * Map absolute path segments through a matrix; an arc's ellipse maps to the one its axes span.
 * @param {(string | number)[][]} segments the absolute segments
 * @param {number[]} matrix `a b c d e f`
 * @returns {(string | number)[][]} the mapped segments
 */
const transformSvgPathSegments = (segments, matrix) => {
	const [a, b, c, d, e, f] = matrix;
	const determinant = a * d - b * c;
	/**
	 * @param {number} px an x
	 * @param {number} py its y
	 * @returns {number[]} the mapped point
	 */
	const map = (px, py) => [a * px + c * py + e, b * px + d * py + f];
	/** @type {(string | number)[][]} */
	const mapped = [];
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	for (const segment of segments) {
		const letter = /** @type {string} */ (segment[0]);
		const values = /** @type {number[]} */ (segment.slice(1));
		const fromX = x;
		const fromY = y;
		if (letter === "Z") {
			x = startX;
			y = startY;
		} else {
			x = values[values.length - 2];
			y = values[values.length - 1];
			if (letter === "M") {
				startX = x;
				startY = y;
			}
		}
		if (letter === "A") {
			const [, , rotation, large, sweep, px, py] = values;
			const [mx, my] = map(px, py);
			const turn = (rotation * Math.PI) / 180;
			// Radii too small to reach the end grow until they do; zero ones draw a line.
			const halfX =
				(Math.cos(turn) * (fromX - px) + Math.sin(turn) * (fromY - py)) / 2;
			const halfY =
				(Math.cos(turn) * (fromY - py) - Math.sin(turn) * (fromX - px)) / 2;
			const growth = Math.sqrt(
				Math.max(1, (halfX / values[0]) ** 2 + (halfY / values[1]) ** 2)
			);
			const rx = Math.abs(values[0]) * growth;
			const ry = Math.abs(values[1]) * growth;
			if (!(rx > 0 && ry > 0)) {
				mapped.push(["L", mx, my]);
				continue;
			}
			// The ellipse's axes map to the columns p r, q s; their singular values are the radii.
			const p = rx * (a * Math.cos(turn) + c * Math.sin(turn));
			const r = rx * (b * Math.cos(turn) + d * Math.sin(turn));
			const q = ry * (c * Math.cos(turn) - a * Math.sin(turn));
			const t = ry * (d * Math.cos(turn) - b * Math.sin(turn));
			const even = Math.hypot((p + t) / 2, (r - q) / 2);
			const odd = Math.hypot((p - t) / 2, (r + q) / 2);
			const radiusX = even + odd;
			const radiusY = Math.abs(even - odd);
			const angle =
				((Math.atan2(r - q, p + t) + Math.atan2(r + q, p - t)) * 90) / Math.PI;
			mapped.push([
				"A",
				radiusX,
				radiusY,
				Math.abs(radiusX - radiusY) < 1e-9 ? 0 : angle,
				large,
				determinant < 0 ? 1 - sweep : sweep,
				mx,
				my
			]);
			continue;
		}
		/** @type {(string | number)[]} */
		const next = [letter];
		for (let index = 0; index < values.length; index += 2) {
			next.push(...map(values[index], values[index + 1]));
		}
		mapped.push(next);
	}
	return mapped;
};

/**
 * Write absolute path segments, each absolute or relative, whichever is shorter.
 * Points round where they land, so error never accumulates; with places -1, none round and all stay absolute.
 * @param {(string | number)[][]} segments the absolute segments
 * @param {number} places decimal places, or -1 for exact
 * @returns {string} path data
 */
const writeSvgPathSegments = (segments, places) => {
	/**
	 * @param {number} value a number
	 * @returns {number} it rounded to the places
	 */
	const round = (value) =>
		places === -1 ? value : Number(value.toFixed(places)) || 0;
	/**
	 * @param {number[]} numbers arguments
	 * @returns {string} them shortened, separated only where a sign or second dot does not
	 */
	const pack = (numbers) => {
		let packed = "";
		for (const number of numbers) {
			const spelling = shortenSvgNumber(String(number));
			packed +=
				packed === "" ||
				spelling[0] === "-" ||
				(spelling[0] === "." && /\.\d*$/.test(packed))
					? spelling
					: ` ${spelling}`;
		}
		return packed;
	};
	// Rounded points can each be half a unit off, so a reflection one unit off is kept.
	const unit = places === -1 ? 0 : 1.000001 * 10 ** -places;
	let output = "";
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	let previous = "";
	let controlX = 0;
	let controlY = 0;
	for (const segment of segments) {
		const letter = /** @type {string} */ (segment[0]);
		if (letter === "Z") {
			previous = "Z";
			output += "z";
			x = startX;
			y = startY;
			continue;
		}
		const first = letter === "A" ? 5 : 0;
		const values = /** @type {number[]} */ (segment.slice(1)).map(
			(value, index) =>
				letter === "A" && index > 1 && index < 5 ? value : round(value)
		);
		let spelled = letter;
		let points = values;
		const impliedX = previous === letter ? 2 * x - controlX : x;
		const impliedY = previous === letter ? 2 * y - controlY : y;
		previous = letter;
		controlX = values[values.length - 4];
		controlY = values[values.length - 3];
		// A control that reflects the previous one is implied by a smooth curve.
		if (
			(letter === "C" || letter === "Q") &&
			// A quadratic's reflection compounds through `T` runs, so it must match as written;
			// a cubic's second control is spelled out, so a unit off stays a unit off.
			Math.abs(values[0] - impliedX) <= (letter === "Q" ? unit / 2 : unit) &&
			Math.abs(values[1] - impliedY) <= (letter === "Q" ? unit / 2 : unit)
		) {
			spelled = letter === "C" ? "S" : "T";
			points = values.slice(2);
			// A quadratic's next reflection starts from the control its output implies.
			if (letter === "Q") {
				controlX = impliedX;
				controlY = impliedY;
			}
		}
		const endX = values[values.length - 2];
		const endY = values[values.length - 1];
		if (letter === "L" && (endX === x || endY === y)) {
			spelled = endY === y ? "H" : "V";
			points = [endY === y ? endX : endY];
		}
		const absolute = `${spelled}${pack(points)}`;
		const fromX = x;
		const fromY = y;
		const relative =
			places === -1
				? null
				: `${spelled.toLowerCase()}${pack(
						points.map((value, index) =>
							index < first
								? value
								: round(
										value -
											(spelled === "V" ||
											(spelled !== "H" && (index - first) % 2 !== 0)
												? fromY
												: fromX)
									)
						)
					)}`;
		output +=
			relative !== null && relative.length <= absolute.length
				? relative
				: absolute;
		x = endX;
		y = endY;
		if (letter === "M") {
			startX = x;
			startY = y;
		}
	}
	return output;
};

/**
 * Whether an element is still in the document, neither it nor an ancestor removed.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true while it is kept
 */
const svgNodeIsKept = (node) => {
	// Path data shortening ran removeXmlData first, so the set exists.
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		if (removed.has(current)) return false;
	}
	return true;
};

/**
 * Whether an element or an ancestor has an ID, which a `use` can clone it under with other paint.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when one has a nonempty ID
 */
const svgHasNamedAncestor = (node) => {
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		const attributes = svgAttributes(current);
		for (const name of ["id", "xml:id"]) {
			const index = attributes.get(name);
			if (index !== undefined && svgAttributeValue(index) !== "") return true;
		}
	}
	return false;
};

/**
 * Whether the document keeps a `marker` element, whose vertices a path's segments place.
 * @returns {boolean} true when one is kept
 */
const svgHasMarkers = () => {
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] === NodeType.Element &&
			svgLocalName(node) === "marker" &&
			svgNodeIsKept(node)
		) {
			return true;
		}
	}
	return false;
};

/**
 * Whether no filter, mask or clip on an element or its ancestors can size itself to the
 * element's bounding box, nor a style that may set one.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when nothing on the way up measures the box
 */
const svgBoxIsUnmeasured = (node) => {
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		for (const name of svgAttributes(current).keys()) {
			if (
				name === "style" ||
				name === "filter" ||
				name === "mask" ||
				name === "clip-path"
			) {
				return false;
			}
		}
	}
	return true;
};

/**
 * Drop what a path's subpaths draw twice: a line back to the start before `z`, a move nothing
 * draws from and, unpainted by a stroke, zero-length segments, `z` and a last line back to the start.
 * @param {(string | number)[][]} segments the absolute segments
 * @param {boolean} fillOnly whether only the fill renders, which closes each subpath itself
 * @param {boolean} unmeasured whether nothing reads the path's bounding box, so a lone line, which fills nothing, may go
 * @returns {(string | number)[][]} the segments left
 */
const closeSvgPathSegments = (segments, fillOnly, unmeasured) => {
	/** @type {(string | number)[][]} */
	const kept = [];
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	let subpath = 0;
	let pending = false;
	/**
	 * @returns {boolean} whether the last kept segment is a line ending at the subpath start
	 */
	const returns = () => {
		const last = kept[kept.length - 1];
		return (
			kept.length - 1 > subpath &&
			last[0] === "L" &&
			(last[1] === startX && last[2] === startY
				? true
				: fillOnly && unmeasured && kept.length - 2 === subpath)
		);
	};
	for (let index = 0; index < segments.length; index++) {
		const segment = segments[index];
		const letter = segment[0];
		if (letter === "M") {
			pending = false;
			if (fillOnly) while (returns()) kept.pop();
			// A move nothing draws from renders nothing, even with a stroke's caps.
			if (
				kept.length - 1 === subpath &&
				kept.length > 0 &&
				kept[subpath][0] === "M"
			) {
				kept.pop();
			}
			subpath = kept.length;
			kept.push(segment);
			x = startX = /** @type {number} */ (segment[1]);
			y = startY = /** @type {number} */ (segment[2]);
			continue;
		}
		if (letter === "Z") {
			if (!fillOnly) {
				if (returns()) kept.pop();
				kept.push(segment);
			} else {
				// What follows starts a subpath at the start, which a move then says.
				pending = true;
			}
			x = startX;
			y = startY;
			continue;
		}
		if (pending) {
			pending = false;
			while (returns()) kept.pop();
			subpath = kept.length;
			kept.push(["M", startX, startY]);
		}
		const endX = /** @type {number} */ (segment[segment.length - 2]);
		const endY = /** @type {number} */ (segment[segment.length - 1]);
		const fromX = x;
		const fromY = y;
		if (
			fillOnly &&
			segment.every(
				(value, at) =>
					at === 0 ||
					(letter === "A" && at < 6) ||
					value === ((at - (letter === "A" ? 6 : 1)) % 2 === 0 ? fromX : fromY)
			)
		) {
			continue;
		}
		kept.push(segment);
		x = endX;
		y = endY;
	}
	if (fillOnly) while (returns()) kept.pop();
	return kept;
};

/**
 * Rewrite a path's `d` as already shortened data, its other attributes kept in order.
 * @param {HtmlNodeRef} node the path
 * @param {Map<string, number>} attributes its attributes, by name
 * @param {string} shortened the shortened data
 * @returns {void}
 */
const replaceSvgPathData = (node, attributes, shortened) => {
	/** @type {Map<string, string>} */
	const values = new Map();
	for (const [name, index] of attributes) {
		values.set(name, name === "d" ? shortened : svgAttributeValue(index));
	}
	writeSvgPathAttributes(node, values);
};

/**
 * Write a path's attributes, its `d` already shortened.
 * @param {HtmlNodeRef} node the path
 * @param {Map<string, string>} values the attribute values, by name, `d` among them
 * @returns {void}
 */
const writeSvgPathAttributes = (node, values) => {
	if (S._xmlShortenedNumbers === null) S._xmlShortenedNumbers = new Map();
	writeSvgAttributes(node, values);
	const written = svgAttributes(node).get("d");
	if (written !== undefined) {
		S._xmlShortenedNumbers.set(
			written,
			/** @type {string} */ (values.get("d"))
		);
	}
};

/**
 * Whether a renderer summing relative points in float32 reaches other points than exact sums.
 * Absolute rewrites of such data would move them.
 * @param {string} data the path data
 * @returns {boolean} true when any point differs
 */
const svgPathDrifts = (data) => {
	const exact = /** @type {(string | number)[][]} */ (
		parseSvgPathSegments(data)
	);
	const summed = /** @type {(string | number)[][]} */ (
		parseSvgPathSegments(data, true)
	);
	return exact.some((segment, index) =>
		segment.some(
			(value, at) =>
				at > 0 &&
				Math.fround(/** @type {number} */ (value)) !== summed[index][at]
		)
	);
};

/**
 * Drop the closing segments each path draws twice, where no marker, stroke dash or reference
 * measures the segments.
 * @returns {void}
 */
const closeSvgPaths = () => {
	if (svgHasMarkers()) return;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			svgLocalName(node) !== "path" ||
			!xmlElementIsStyled(node, true) ||
			S._svgIdAncestors.has(node) ||
			!svgNodeIsKept(node) ||
			svgHasNamedAncestor(node)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const d = attributes.get("d");
		if (
			d === undefined ||
			[...attributes.keys()].some(
				(name) => name.startsWith("marker") || name === "pathLength"
			)
		) {
			continue;
		}
		const stroke = svgInheritedValue(node, "stroke");
		const pointer = svgInheritedValue(node, "pointer-events");
		const fill = svgInheritedValue(node, "fill");
		if (stroke === null || pointer === null || fill === null) continue;
		// A box paint measures the path, which a dropped move can shrink.
		if (/url\(/i.test(stroke + fill)) continue;
		const fillOnly =
			(stroke === "" || asciiLowercase(stroke.trim()) === "none") &&
			/^(?:|auto|visiblepainted|visiblefill|painted|fill|none)$/.test(
				asciiLowercase(pointer.trim())
			);
		const value = svgAttributeValue(d);
		const segments = parseSvgPathSegments(value);
		if (segments === null) continue;
		// Written absolute, the points must be the ones the renderer summed.
		if (S._svgPrecision === -1 && svgPathDrifts(value)) continue;
		const closed = closeSvgPathSegments(
			segments,
			fillOnly,
			svgBoxIsUnmeasured(node)
		);
		if (
			closed.length === segments.length &&
			closed.every((segment, index) => segment === segments[index])
		) {
			continue;
		}
		const data = writeSvgPathSegments(closed, S._svgPrecision);
		const shortened = shortenSvgPath(data);
		const original = shortenSvgPath(value);
		if (
			shortened === null ||
			(original !== null && shortened.length >= original.length)
		) {
			continue;
		}
		replaceSvgPathData(node, attributes, shortened);
	}
};

// A cubic's squared distance to a point, or to another cubic, is a polynomial of degree
// six at most; Markov's inequality bounds its second derivative by 3600 times its peak,
// so between these steps it can exceed its sampled peak by a factor of 1 / SVG_CUBIC_SLACK.
const SVG_CUBIC_STEPS = 128;
const SVG_CUBIC_SLACK = 1 - 450 / SVG_CUBIC_STEPS ** 2;

/**
 * Points on a cubic curve at `SVG_CUBIC_STEPS` even steps of its parameter, ends left out.
 * @param {number} fromX the curve's start x
 * @param {number} fromY its start y
 * @param {number[]} curve the controls and end, `x1 y1 x2 y2 x3 y3`
 * @returns {number[]} the points' x and y in turn
 */
const svgCubicSamples = (fromX, fromY, curve) => {
	const [x1, y1, x2, y2, x3, y3] = curve;
	/** @type {number[]} */
	const points = [];
	for (let step = 1; step < SVG_CUBIC_STEPS; step++) {
		const t = step / SVG_CUBIC_STEPS;
		const u = 1 - t;
		points.push(
			u * u * u * fromX +
				3 * u * u * t * x1 +
				3 * u * t * t * x2 +
				t * t * t * x3,
			u * u * u * fromY +
				3 * u * u * t * y1 +
				3 * u * t * t * y2 +
				t * t * t * y3
		);
	}
	return points;
};

/**
 * A cubic curve as the quadratic it stays within an error of, as written at some places, or as it is.
 * The quadratic's control is where both of the cubic's controls point, met halfway.
 * @param {number} fromX the curve's start x
 * @param {number} fromY its start y
 * @param {(string | number)[]} segment the absolute cubic segment
 * @param {number} error how far the quadratic may stray
 * @param {(value: number) => number} round how the writer rounds a coordinate
 * @returns {(string | number)[]} a quadratic segment, or the cubic one
 */
const quadraticSvgCurve = (fromX, fromY, segment, error, round) => {
	const curve = /** @type {number[]} */ (segment.slice(1));
	const [x1, y1, x2, y2, x3, y3] = curve;
	const qx = (3 * x1 - fromX + 3 * x2 - x3) / 4;
	const qy = (3 * y1 - fromY + 3 * y2 - y3) / 4;
	// Checked as written: every point of the printed quadratic against the cubic.
	// A loose fit checks the unrounded quadratic at three points, as svgo does.
	const [sx, sy, cx, cy, ex, ey] = [fromX, fromY, qx, qy, x3, y3].map(
		S._looseSvgArcs ? Number : round
	);
	const samples = svgCubicSamples(fromX, fromY, curve);
	// The squared gap between the curves peaks below its samples over the slack.
	const limit = S._looseSvgArcs ? error : error * Math.sqrt(SVG_CUBIC_SLACK);
	for (
		let step = S._looseSvgArcs ? SVG_CUBIC_STEPS / 4 : 1;
		step < SVG_CUBIC_STEPS;
		step += S._looseSvgArcs ? SVG_CUBIC_STEPS / 4 : 1
	) {
		const t = step / SVG_CUBIC_STEPS;
		const u = 1 - t;
		const px = u * u * sx + 2 * u * t * cx + t * t * ex;
		const py = u * u * sy + 2 * u * t * cy + t * t * ey;
		if (
			Math.hypot(px - samples[2 * step - 2], py - samples[2 * step - 1]) > limit
		) {
			return segment;
		}
	}
	return ["Q", qx, qy, x3, y3];
};

/**
 * The center of the circle of a radius through two points, on the side an arc's flags pick.
 * A radius too short to span them grows to half their distance.
 * @param {number} fromX the first point's x
 * @param {number} fromY its y
 * @param {number} toX the second point's x
 * @param {number} toY its y
 * @param {number} radius the radius
 * @param {(string | number)[]} segment the arc segment, its flags at 4 and 5
 * @returns {number[]} the center's x and y, and the radius used
 */
const svgArcCenter = (fromX, fromY, toX, toY, radius, segment) => {
	const half = Math.hypot(toX - fromX, toY - fromY) / 2;
	const r = Math.max(radius, half);
	const along = Math.sqrt(Math.max(0, r * r - half * half));
	const ux = (toX - fromX) / (2 * half);
	const uy = (toY - fromY) / (2 * half);
	const side = (segment[4] === 1) === (segment[5] === 1) ? -1 : 1;
	return [
		(fromX + toX) / 2 - side * along * uy,
		(fromY + toY) / 2 + side * along * ux,
		r
	];
};

/**
 * Whether points lie within a tolerance of a circle and run along it the way a sweep turns.
 * Cubic samples at `SVG_CUBIC_STEPS` are held to less, so the curves between them stay within it.
 * @param {number} cx the center's x
 * @param {number} cy its y
 * @param {number} r the radius
 * @param {number} tolerance how far a point may lie off the circle
 * @param {number} sweep 1 for increasing angles, 0 for decreasing
 * @param {number[]} points x and y in turn, in the order the path visits them
 * @returns {boolean} true when every point does
 */
const svgPointsRunOnCircle = (cx, cy, r, tolerance, sweep, points) => {
	// WHY: an error e at a sample bounds the polynomial d^2 - r^2 by e (2r + e); over the
	// curve that grows by 1 / SVG_CUBIC_SLACK at most, and |e| (2r - |e|) stays under it.
	const limit = S._looseSvgArcs
		? tolerance
		: (SVG_CUBIC_SLACK * tolerance * (2 * r - tolerance)) / (2 * r + tolerance);
	let previous = Number.NaN;
	for (let index = 0; index < points.length; index += 2) {
		const dx = points[index] - cx;
		const dy = points[index + 1] - cy;
		if (Math.abs(Math.hypot(dx, dy) - r) > limit) return false;
		const angle = Math.atan2(dy, dx);
		if (!Number.isNaN(previous)) {
			let step = angle - previous;
			if (step > Math.PI) step -= 2 * Math.PI;
			if (step < -Math.PI) step += 2 * Math.PI;
			if ((sweep === 1 ? step : -step) < -1e-9) return false;
		}
		previous = angle;
	}
	return true;
};

/**
 * The shortest-spelled radius a small circular arc may take, its ends fixed, while its middle
 * and, for a stroke of some width, its edges at the ends move within a budget.
 * A coarser radius counts only where none coarser still fits it, so another pass keeps it.
 * @param {number} radius the arc's radius, at least half its chord
 * @param {number} chord the distance between its ends
 * @param {number} budget how far the arc may move
 * @param {number} width the stroke's width, 0 for none
 * @returns {number} the radius to write
 */
const coarseSvgArcRadius = (radius, chord, budget, width) => {
	const half = chord / 2;
	/**
	 * @param {number} from a radius
	 * @returns {number | undefined} the coarsest radius within the budget of it, if any is shorter
	 */
	const coarser = (from) => {
		const spelled = String(from).replace(/^0\./, ".").length;
		// The arcs share their ends and their side, so they part most at the middle.
		const sagitta = from - Math.sqrt(from * from - half * half);
		const turn = Math.asin(Math.min(1, half / from));
		for (let digits = 0; digits < 6; digits++) {
			const candidate = Number(from.toFixed(digits));
			if (
				!(candidate >= half) ||
				String(candidate).replace(/^0\./, ".").length >= spelled
			) {
				continue;
			}
			const moved =
				Math.abs(
					candidate - Math.sqrt(candidate * candidate - half * half) - sagitta
				) +
				width * Math.abs(Math.asin(Math.min(1, half / candidate)) - turn);
			if (moved <= budget) return candidate;
		}
		return undefined;
	};
	const coarse = coarser(radius);
	return coarse === undefined || coarser(coarse) !== undefined
		? radius
		: coarse;
};

/**
 * Replace cubic curves that stay within a precision of one circle by arcs of it, joining
 * neighbors on the same circle while their sweep stays under a turn.
 * Every arc is checked as written, its ends rounded, and stays the curves it replaced if none fits.
 * @param {(string | number)[][]} segments the absolute segments
 * @param {number} places decimal places the fit may be off by, two and a half units of
 * @param {boolean} fillOnly whether no stroke paints the path, so a flat arc may draw a line
 * @param {number} strokeWidth the stroke's width where known, else -1, so a lone flat arc may draw a line too
 * @returns {{ segments: (string | number)[][], changed: boolean }} the segments and whether any changed
 */
const fitSvgPathArcs = (segments, places, fillOnly, strokeWidth) => {
	const error = 2.5 * 10 ** -places;
	/**
	 * @param {number} value a coordinate
	 * @returns {number} it as the writer rounds it
	 */
	const round = (value) => Number(value.toFixed(places)) || 0;
	/** @type {(string | number)[][]} */
	const fitted = [];
	let changed = false;
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	/** @type {{ cx: number, cy: number, r: number, sweep: number, angle: number, fromX: number, fromY: number, samples: number[], tolerance: number, segment: (string | number)[], index: number, sources: (string | number)[][] } | null} */
	let arc = null;
	/**
	 * Spell the open arc's radius as coarsely as its samples allow between its written ends,
	 * or put back what it replaced.
	 * @returns {void}
	 */
	const settle = () => {
		if (arc === null) return;
		const { segment, samples, tolerance, sweep, sources } = arc;
		const sourceX = arc.fromX;
		const sourceY = arc.fromY;
		// A loose fit measures against the source's ends, before rounding moves them.
		const at = S._looseSvgArcs ? Number : round;
		const fromX = at(arc.fromX);
		const fromY = at(arc.fromY);
		const toX = at(/** @type {number} */ (segment[6]));
		const toY = at(/** @type {number} */ (segment[7]));
		let kept = false;
		for (let digits = 0; digits <= places + 2 && !kept; digits++) {
			const radius = Number(arc.r.toFixed(digits));
			if (!(radius > 0) || Math.abs(radius - arc.r) > arc.r / 2) continue;
			const [cx, cy, r] = svgArcCenter(fromX, fromY, toX, toY, radius, segment);
			if (
				svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, [
					fromX,
					fromY,
					...samples,
					toX,
					toY
				]) &&
				// The source ends, which rounding moved off the written ones.
				svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, [sourceX, sourceY]) &&
				svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, [
					/** @type {number} */ (segment[6]),
					/** @type {number} */ (segment[7])
				])
			) {
				segment[1] = segment[2] = radius;
				kept = true;
			}
		}
		// Else a loose fit writes the circle's radius at the precision unchecked, as svgo does.
		if (!kept && S._looseSvgArcs && Number(arc.r.toFixed(places)) > 0) {
			segment[1] = segment[2] = Number(arc.r.toFixed(places));
			kept = true;
		}
		if (kept) {
			changed = true;
			// A fill-only arc no rounder than its chord draws as the line a second pass would write.
			const chord = Math.hypot(toX - fromX, toY - fromY);
			if (
				fillOnly &&
				chord > 0 &&
				[fromX, fromY, ...samples, toX, toY].every(
					(value, index, points) =>
						index % 2 === 1 ||
						Math.abs(
							(toX - fromX) * (points[index + 1] - fromY) -
								(toY - fromY) * (value - fromX)
						) /
							chord <=
							error * SVG_CUBIC_SLACK
				)
			) {
				fitted[arc.index] = ["L", segment[6], segment[7]];
			}
		} else {
			fitted.splice(arc.index, 1, ...sources);
		}
		arc = null;
	};
	for (let index = 0; index < segments.length; index++) {
		const segment = segments[index];
		const letter = segment[0];
		const fromX = x;
		const fromY = y;
		if (letter === "Z") {
			x = startX;
			y = startY;
		} else {
			x = /** @type {number} */ (segment[segment.length - 2]);
			y = /** @type {number} */ (segment[segment.length - 1]);
			if (letter === "M") {
				startX = x;
				startY = y;
			}
		}
		if (
			letter === "A" &&
			segment[1] === segment[2] &&
			/** @type {number} */ (segment[1]) > 0
		) {
			settle();
			const [cx, cy, r] = svgArcCenter(
				fromX,
				fromY,
				x,
				y,
				/** @type {number} */ (segment[1]),
				segment
			);
			const start = Math.atan2(fromY - cy, fromX - cx);
			let turn = Math.atan2(y - cy, x - cx) - start;
			if (segment[5] === 1 && turn < 0) turn += 2 * Math.PI;
			if (segment[5] === 0 && turn > 0) turn -= 2 * Math.PI;
			/** @type {number[]} */
			const samples = [];
			const chord = Math.hypot(x - fromX, y - fromY);
			// WHY: a stroke's edges and caps turn with the arc, by at most half its turn at
			// the ends, so they move by up to the width times that; an arc alone in its
			// subpath has no join for the turn to reshape, and may flatten within the rest.
			const next = segments[index + 1];
			const lone =
				strokeWidth >= 0 &&
				fitted.length > 0 &&
				fitted[fitted.length - 1][0] === "M" &&
				(next === undefined || next[0] === "M");
			const budget = fillOnly
				? error
				: lone
					? error - (strokeWidth * Math.abs(turn)) / 2
					: -1;
			let flat = budget >= 0 && chord > 0;
			for (let step = 1; step < 16; step++) {
				const px = cx + r * Math.cos(start + (step / 16) * turn);
				const py = cy + r * Math.sin(start + (step / 16) * turn);
				samples.push(px, py);
				flat =
					flat &&
					Math.abs((x - fromX) * (py - fromY) - (y - fromY) * (px - fromX)) /
						chord <=
						budget;
			}
			if (flat) {
				changed = true;
				fitted.push(["L", x, y]);
				continue;
			}
			const radius =
				segment[4] === 0 && (fillOnly || lone) && chord > 0 && r === segment[1]
					? coarseSvgArcRadius(
							r,
							chord,
							Math.min(error, 0.005 * r),
							fillOnly ? 0 : strokeWidth
						)
					: segment[1];
			if (segment[3] === 0 && radius === segment[1]) {
				fitted.push(segment);
			} else {
				changed = true;
				fitted.push(["A", radius, radius, 0, segment[4], segment[5], x, y]);
			}
			continue;
		}
		if (letter !== "C") {
			settle();
			fitted.push(segment);
			continue;
		}
		const curve = /** @type {number[]} */ (segment.slice(1));
		const [x1, y1, x2, y2, x3, y3] = curve;
		const dense = svgCubicSamples(fromX, fromY, curve);
		// The middle sample, at half the parameter.
		const mx = dense[SVG_CUBIC_STEPS - 2];
		const my = dense[SVG_CUBIC_STEPS - 1];
		// A loose fit keeps svgo's quarter points alone.
		const samples = S._looseSvgArcs
			? [
					dense[SVG_CUBIC_STEPS / 2 - 2],
					dense[SVG_CUBIC_STEPS / 2 - 1],
					mx,
					my,
					dense[(SVG_CUBIC_STEPS * 3) / 2 - 2],
					dense[(SVG_CUBIC_STEPS * 3) / 2 - 1]
				]
			: dense;
		// The circle through the ends and the middle, where their chords' bisectors cross.
		const ax = mx - fromX;
		const ay = my - fromY;
		const bx = x3 - fromX;
		const by = y3 - fromY;
		const twice = 2 * (ax * by - ay * bx);
		const turn = twice > 0 ? 1 : -1;
		const sweep = turn > 0 ? 1 : 0;
		// The control polygon turns one way, so the curve is convex and cannot weave.
		const convex =
			Math.abs(twice) > 1e-12 &&
			((x1 - fromX) * (y2 - y1) - (y1 - fromY) * (x2 - x1)) * turn >= 0 &&
			((x2 - x1) * (y3 - y2) - (y2 - y1) * (x3 - x2)) * turn >= 0;
		const a2 = ax * ax + ay * ay;
		const b2 = bx * bx + by * by;
		const cx = convex ? fromX + (by * a2 - ay * b2) / twice : 0;
		const cy = convex ? fromY + (ax * b2 - bx * a2) / twice : 0;
		const r = Math.hypot(fromX - cx, fromY - cy);
		const tolerance = Math.min(error, 0.005 * r);
		const run = [fromX, fromY, ...samples, x3, y3];
		if (
			!convex ||
			!(r < 1e15) ||
			!svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, run)
		) {
			settle();
			const quadratic = quadraticSvgCurve(fromX, fromY, segment, error, round);
			changed = changed || quadratic !== segment;
			fitted.push(quadratic);
			continue;
		}
		/**
		 * @param {number} ux one radius's x
		 * @param {number} uy its y
		 * @param {number} vx another radius's x
		 * @param {number} vy its y
		 * @returns {number} the angle between them, under a half turn
		 */
		const between = (ux, uy, vx, vy) =>
			Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy));
		// Each half turns less than a half turn, so the middle splits the sweep.
		const angle =
			between(fromX - cx, fromY - cy, mx - cx, my - cy) +
			between(mx - cx, my - cy, x3 - cx, y3 - cy);
		if (
			arc !== null &&
			arc.sweep === sweep &&
			arc.angle + angle < 2 * Math.PI - 0.01
		) {
			// The whole joined run, in order, must stay on one circle the way it turns.
			const joined = [arc.fromX, arc.fromY, ...arc.samples, ...run];
			// A short arc pins its circle loosely, so the new curve's circle may fit both instead.
			const center = svgPointsRunOnCircle(
				arc.cx,
				arc.cy,
				arc.r,
				arc.tolerance,
				sweep,
				joined
			)
				? arc
				: svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, joined)
					? { cx, cy, r, tolerance }
					: null;
			if (center !== null) {
				arc.cx = center.cx;
				arc.cy = center.cy;
				arc.r = center.r;
				arc.tolerance = center.tolerance;
				arc.angle += angle;
				arc.samples.push(fromX, fromY, ...samples);
				arc.sources.push(segment);
				arc.segment[4] = arc.angle > Math.PI ? 1 : 0;
				arc.segment[6] = x3;
				arc.segment[7] = y3;
				continue;
			}
		}
		settle();
		/** @type {(string | number)[]} */
		const written = ["A", r, r, 0, angle > Math.PI ? 1 : 0, sweep, x3, y3];
		arc = {
			cx,
			cy,
			r,
			sweep,
			angle,
			fromX,
			fromY,
			samples,
			tolerance,
			segment: written,
			index: fitted.length,
			sources: [segment]
		};
		fitted.push(written);
	}
	settle();
	return { segments: fitted, changed };
};

/**
 * Whether a marker can reach a path's vertices through it or an ancestor.
 * @param {HtmlNodeRef} node the path
 * @returns {boolean} true when a marker property or a style that may set one is on the way
 */
const svgMarkerReaches = (node) => {
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		for (const [name, index] of svgAttributes(current)) {
			if (
				name.startsWith("marker") ||
				(name === "style" && /marker|\\/i.test(svgAttributeValue(index)))
			) {
				return true;
			}
		}
	}
	return false;
};

/**
 * Write each path's cubic curves that fit a circle within the precision as arcs, where shorter.
 * Off where a `marker` element exists, since joined arcs leave out the vertices between them.
 * @returns {void}
 */
const convertSvgCurvesToArcs = () => {
	if (svgHasMarkers()) return;
	const places = S._svgPrecision === -1 ? 3 : S._svgPrecision;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			svgLocalName(node) !== "path" ||
			!xmlElementIsStyled(node, true) ||
			!svgNodeIsKept(node) ||
			svgMarkerReaches(node)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const d = attributes.get("d");
		if (d === undefined) continue;
		// The source spelling, before rounding moved its points.
		const value = xmlAttributeValue(d);
		const segments = parseSvgPathSegments(value);
		if (
			segments === null ||
			segments.every((one) => !(one[0] === "C" || one[0] === "A"))
		) {
			continue;
		}
		const stroke = svgInheritedValue(node, "stroke");
		const width = svgInheritedValue(node, "stroke-width");
		const written = width === null ? "" : width.trim().replace(/px$/, "");
		// A non-scaling stroke's width is in other units than the path, and a box paint
		// or effect can measure the bulge a flat arc loses.
		const strokeWidth =
			width === null ||
			stroke === null ||
			!svgPlainPaint(stroke) ||
			attributes.has("vector-effect") ||
			!svgBoxIsUnmeasured(node)
				? -1
				: written === ""
					? 1
					: /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(written)
						? Number(written)
						: -1;
		const fitted = fitSvgPathArcs(
			segments,
			places,
			stroke !== null && (stroke.trim() === "" || stroke.trim() === "none"),
			strokeWidth
		);
		if (!fitted.changed || !svgBakedPathKeepsArcs(fitted.segments, places)) {
			continue;
		}
		const precision = S._svgPrecision;
		S._svgPrecision = places;
		/** @type {string | null} */
		let shortened;
		/** @type {string | null} */
		let original;
		try {
			shortened = shortenSvgPath(writeSvgPathSegments(fitted.segments, places));
			original = shortenSvgPath(value);
		} finally {
			S._svgPrecision = precision;
		}
		if (
			shortened === null ||
			(original !== null && shortened.length >= original.length)
		) {
			continue;
		}
		replaceSvgPathData(node, attributes, shortened);
	}
};

/**
 * Whether a paint is a plain color, `none` or initial, which no user space lays out.
 * @param {string} value the inherited paint, `""` for the initial one
 * @returns {boolean} true when it is
 */
const svgPlainPaint = (value) => {
	const text = value.trim();
	return (
		text === "" ||
		/^(?:none|currentcolor|transparent)$/i.test(text) ||
		isSvgColor(text)
	);
};

/**
 * Whether baked segments write as the same drawing: every point finite, and every arc
 * keeping a nonzero radius and an end apart from its start once rounded.
 * @param {(string | number)[][]} segments the mapped absolute segments
 * @param {number} places decimal places they are written at
 * @returns {boolean} true when they do
 */
const svgBakedPathKeepsArcs = (segments, places) => {
	/**
	 * @param {string | number} value a number
	 * @returns {number} it rounded as the writer rounds it
	 */
	const round = (value) =>
		Number(/** @type {number} */ (value).toFixed(places));
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	for (const segment of segments) {
		if (
			segment.some(
				(value, index) =>
					index > 0 && !Number.isFinite(/** @type {number} */ (value))
			)
		) {
			return false;
		}
		if (segment[0] === "Z") {
			x = startX;
			y = startY;
			continue;
		}
		const endX = round(segment[segment.length - 2]);
		const endY = round(segment[segment.length - 1]);
		if (
			segment[0] === "A" &&
			(round(segment[1]) === 0 ||
				round(segment[2]) === 0 ||
				(endX === x && endY === y))
		) {
			return false;
		}
		x = endX;
		y = endY;
		if (segment[0] === "M") {
			startX = x;
			startY = y;
		}
	}
	return true;
};

/**
 * Bake each plain path's `transform` into its points, scaling a stroke the transform scaled.
 * Rounded to the precision, so it is lossy; a marker, clip, mask, filter or `url()` paint keeps the transform.
 * @returns {void}
 */
const applySvgPathTransforms = () => {
	const places = S._svgPrecision === -1 ? 3 : S._svgPrecision;
	if (svgHasMarkers()) return;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			svgLocalName(node) !== "path" ||
			T._firstChildren[node] !== 0 ||
			!xmlElementIsStyled(node, true) ||
			!svgNodeIsKept(node) ||
			svgHasNamedAncestor(node)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const transform = attributes.get("transform");
		const d = attributes.get("d");
		if (
			transform === undefined ||
			d === undefined ||
			[...attributes].some(
				([name, index]) =>
					name === "style" ||
					name === "clip-path" ||
					name === "mask" ||
					name === "filter" ||
					name === "transform-origin" ||
					name === "transform-box" ||
					name === "pathLength" ||
					// Only a plain value is known not to lean on the parent's.
					(name === "vector-effect" &&
						!/^(?:none|non-scaling-stroke)$/.test(
							svgAttributeValue(index).trim()
						)) ||
					name.startsWith("marker") ||
					name.includes(":") ||
					svgAttributeValue(index).includes("url(")
			) ||
			shortenSvgTransform(svgAttributeValue(transform)) === null
		) {
			continue;
		}
		const fill = svgInheritedValue(node, "fill");
		const stroke = svgInheritedValue(node, "stroke");
		// A paint server lays out in the path's user space, which the transform sets;
		// a value spelled otherwise, an escape or a variable, may be one.
		if (
			fill === null ||
			stroke === null ||
			!svgPlainPaint(fill) ||
			!svgPlainPaint(stroke)
		) {
			continue;
		}
		const matrix = composeSvgTransform(svgAttributeValue(transform));
		// The source spelling, before rounding moved its points.
		const segments = parseSvgPathSegments(xmlAttributeValue(d));
		if (
			matrix === null ||
			segments === null ||
			// A singular transform draws nothing, which baked points would.
			!(Math.abs(matrix[0] * matrix[3] - matrix[1] * matrix[2]) > 1e-12)
		) {
			continue;
		}
		const mapped = transformSvgPathSegments(segments, matrix);
		if (!svgBakedPathKeepsArcs(mapped, places)) continue;
		const [a, b, c, dd] = matrix;
		const scale = Math.sqrt(Math.abs(a * dd - b * c));
		const uniform =
			Math.abs(Math.hypot(a, b) - Math.hypot(c, dd)) < 1e-9 &&
			Math.abs(a * c + b * dd) < 1e-9;
		/** @type {Map<string, string>} */
		const values = new Map();
		for (const [name, index] of attributes) {
			if (name !== "transform") values.set(name, svgAttributeValue(index));
		}
		const effect = attributes.get("vector-effect");
		const nonScaling =
			effect !== undefined &&
			svgAttributeValue(effect).trim() === "non-scaling-stroke";
		if (stroke !== "" && stroke.trim() !== "none" && !nonScaling) {
			if (!uniform) continue;
			// A stroke the transform widened is widened in the attributes instead.
			let scaled = true;
			for (const [name, initial] of [
				["stroke-width", "1"],
				["stroke-dasharray", ""],
				["stroke-dashoffset", ""]
			]) {
				const inherited = svgInheritedValue(node, name);
				if (inherited === null) {
					scaled = false;
					break;
				}
				const written = inherited === "" ? initial : inherited.trim();
				if (written === "" || written === "none") continue;
				const numbers = written.split(/[\t\n\r ,]+/);
				if (
					numbers.some(
						(one) =>
							!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?(?:px)?$/.test(
								one
							)
					)
				) {
					scaled = false;
					break;
				}
				const widened = numbers.map(
					(one) => Number(one.replace(/px$/, "")) * scale
				);
				// An overflowed width has no attribute spelling.
				if (!widened.every(Number.isFinite)) {
					scaled = false;
					break;
				}
				values.set(
					name,
					widened
						.map((one) =>
							shortenSvgNumber(
								roundSvgDecimal(String(Number(one.toFixed(places))), places)
							)
						)
						.join(" ")
				);
			}
			if (!scaled) continue;
		}
		const data = writeSvgPathSegments(mapped, places);
		const precision = S._svgPrecision;
		S._svgPrecision = places;
		// Written at these places, rounding keeps every point, and the arc check above
		// keeps each arc's ends apart, so the data always shortens.
		const shortened = /** @type {string} */ (shortenSvgPath(data));
		S._svgPrecision = precision;
		values.set("d", shortened);
		writeSvgPathAttributes(node, values);
	}
};

/**
 * Remove unnamed paths whose bounds, stroke included, lie wholly outside the root `viewBox`.
 * A path under a transform, filter, marker or style keeps its place, since its painted area is unknown.
 * @returns {void}
 */
const removeOffCanvasSvgPaths = () => {
	// The optional removals ran first, so the set exists.
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	let root = 0;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] === NodeType.Element &&
			T._types[T._parents[node]] === NodeType.Document
		) {
			root = node;
			break;
		}
	}
	if (root === 0 || svgLocalName(root) !== "svg") return;
	const rootAttributes = svgAttributes(root);
	const viewBox = rootAttributes.get("viewBox");
	const box =
		viewBox === undefined
			? null
			: shortenSvgNumericValue(svgAttributeValue(viewBox), "viewBox");
	if (
		box === null ||
		rootAttributes.has("overflow") ||
		rootAttributes.has("style") ||
		rootAttributes.has("transform") ||
		rootAttributes.has("filter")
	) {
		return;
	}
	const [left, top, width, height] = box.split(" ").map(Number);
	if (!(width > 0 && height > 0)) return;
	let removed = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			svgLocalName(node) !== "path" ||
			!xmlElementIsStyled(node, true) ||
			S._svgIdAncestors.has(node)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const d = attributes.get("d");
		if (d === undefined || attributes.has("style")) continue;
		let stroke = "none";
		let strokeWidth = "1";
		let miterLimit = "4";
		let seen = 0;
		let plain = true;
		for (let element = node; element !== root; element = T._parents[element]) {
			if (
				T._types[element] !== NodeType.Element ||
				(element !== node && svgLocalName(element) !== "g")
			) {
				plain = false;
				break;
			}
			const own = element === node ? attributes : svgAttributes(element);
			for (const [name, index] of own) {
				if (
					name === "transform" ||
					name === "filter" ||
					name === "style" ||
					name.startsWith("marker")
				) {
					plain = false;
				}
				const value = svgAttributeValue(index);
				if (name === "stroke" && (seen & 1) === 0) {
					stroke = value;
					seen |= 1;
				} else if (name === "stroke-width" && (seen & 2) === 0) {
					strokeWidth = value;
					seen |= 2;
				} else if (name === "stroke-miterlimit" && (seen & 4) === 0) {
					miterLimit = value;
					seen |= 4;
				}
			}
			if (!plain) break;
		}
		if (!plain || rootAttributes.has("stroke-width")) continue;
		const bounds = svgPathBounds(svgAttributeValue(d));
		if (bounds === null) continue;
		// A miter reaches its limit times half the width; a square cap stays within that.
		const pad =
			stroke.trim() === "none"
				? 0
				: (Number(strokeWidth) / 2) * Math.max(Number(miterLimit), Math.SQRT2);
		if (!(pad >= 0)) continue;
		if (
			bounds[2] + pad < left ||
			bounds[0] - pad > left + width ||
			bounds[3] + pad < top ||
			bounds[1] - pad > top + height
		) {
			removedNodes.add(node);
			removed = true;
		}
	}
	if (removed) spliceRemovedXmlNodes();
};

/**
 * Hoist identical context-free values shared by every graphics child of an unnamed group.
 * @returns {void}
 */
const hoistSvgGroupAttributes = () => {
	for (let node = T._nodeCount; node > 0; node--) {
		if (
			T._types[node] !== NodeType.Element ||
			(S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) ||
			svgLocalName(node) !== "g" ||
			S._svgIdAncestors.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		// A style outranks the attributes written here; other group attributes inherit nothing.
		if (
			[...attributes].some(
				([name, index]) =>
					name === "style" ||
					(SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
						!svgContextFreePresentation(name, svgAttributeValue(index), true))
			)
		) {
			continue;
		}
		/** @type {Map<string, number>[]} */
		const children = [];
		/** @type {HtmlNodeRef[]} */
		const childNodes = [];
		let transformable = true;
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (
				T._types[child] !== NodeType.Element ||
				!xmlElementIsStyled(child, true) ||
				// An unknown element draws nothing, so what it inherits shows nowhere.
				(!SVG_GROUP_ATTRIBUTE_TARGETS.has(svgLocalName(child)) &&
					!svgElementIsUnknown(child))
			) {
				children.length = 0;
				break;
			}
			const childAttributes = svgAttributes(child);
			if (childAttributes.has("style")) {
				children.length = 0;
				break;
			}
			if (
				!SVG_TRANSFORM_FOLD_TARGETS.has(svgLocalName(child)) ||
				childAttributes.has("transform-origin") ||
				childAttributes.has("transform-box")
			) {
				transformable = false;
			}
			children.push(childAttributes);
			childNodes.push(child);
		}
		if (children.length < 2) continue;
		const values = new Map(
			[...attributes].map(([name, index]) => [name, svgAttributeValue(index)])
		);
		let changed = false;
		for (const [name, index] of children[0]) {
			const value = svgAttributeValue(index);
			if (
				!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) ||
				// Every child sets the color, so only the group's own reads would see it:
				// a `drop-shadow()` filter's default color and its text decorations.
				(name === "color"
					? !isSvgColor(value) ||
						attributes.has("filter") ||
						attributes.has("text-decoration")
					: !svgContextFreePresentation(name, value, true)) ||
				// A filter's `FillPaint` and `StrokePaint` read the group's own paint.
				(attributes.has("filter") && (name === "fill" || name === "stroke")) ||
				children.some((child) => {
					const attribute = child.get(name);
					return (
						attribute === undefined || svgAttributeValue(attribute) !== value
					);
				})
			) {
				continue;
			}
			values.set(name, value);
			for (const child of children) {
				/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(
					/** @type {number} */ (child.get(name))
				);
			}
			changed = true;
		}
		const shared = children[0].get("transform");
		const transform = attributes.get("transform");
		// Clips, masks and filters on the group would live in the moved user space.
		if (
			transformable &&
			shared !== undefined &&
			[...attributes.keys()].every(
				(name) =>
					name === "transform" ||
					name === "opacity" ||
					SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name)
			) &&
			children.every((child) => {
				const own = child.get("transform");
				return (
					own !== undefined &&
					svgAttributeValue(own) === svgAttributeValue(shared)
				);
			}) &&
			shortenSvgTransform(svgAttributeValue(shared)) !== null &&
			svgNumbersParse(svgAttributeValue(shared)) &&
			(transform === undefined ||
				(shortenSvgTransform(svgAttributeValue(transform)) !== null &&
					svgNumbersParse(svgAttributeValue(transform)))) &&
			// A descendant's `transform: inherit` reads the transform this would move.
			childNodes.every((child) => !svgSubtreeReads(child, "transform"))
		) {
			const joined =
				transform === undefined
					? svgAttributeValue(shared)
					: `${svgAttributeValue(transform)} ${svgAttributeValue(shared)}`;
			values.set(
				"transform",
				((S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0 &&
					shortenSvgNumericValue(joined, "transform")) ||
					joined
			);
			for (const child of children) {
				/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(
					/** @type {number} */ (child.get("transform"))
				);
			}
			changed = true;
		}
		if (changed) writeSvgAttributes(node, values);
	}
};

/**
 * Move inherited presentation attributes to a group's sole graphics child.
 * @returns {void}
 */
const moveSvgGroupAttributes = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	for (let node = T._nodeCount; node > 0; node--) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			svgLocalName(node) !== "g" ||
			S._svgIdAncestors.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		if (
			!SVG_WHITESPACE_CONTAINERS.has(svgLocalName(T._parents[node])) ||
			// A clip path ignores the group, but not the child it would become.
			svgLocalName(T._parents[node]) === "clipPath" ||
			!xmlElementIsStyled(T._parents[node], true) ||
			isSvgSwitchLink(T._parents[node])
		) {
			continue;
		}
		const child = T._firstChildren[node];
		if (
			child === 0 ||
			T._nextSiblings[child] !== 0 ||
			T._types[child] !== NodeType.Element ||
			!xmlElementIsStyled(child, true) ||
			!SVG_GROUP_ATTRIBUTE_TARGETS.has(svgLocalName(child))
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		if (
			[...attributes].some(
				([name, index]) =>
					!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) ||
					!svgContextFreePresentation(name, svgAttributeValue(index), true)
			)
		) {
			continue;
		}
		const children = svgAttributes(child);
		if (
			[...attributes.keys()].some(
				(name) =>
					children.has(name) &&
					!svgContextFreePresentation(
						name,
						svgAttributeValue(/** @type {number} */ (children.get(name)))
					)
			)
		) {
			continue;
		}
		if (
			children.has("style") ||
			[...children].some(
				([name, index]) =>
					SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
					/(?:^|[^a-z-])(?:inherit|unset|revert|var)(?:$|[^a-z-])/.test(
						svgAttributeValue(index)
					)
			)
		) {
			continue;
		}
		for (const [name, index] of attributes) {
			if (!children.has(name)) children.set(name, index);
		}
		const start = T._attrCount + 1;
		for (const [name, original] of children) {
			const value = svgAttributeValue(original);
			const index = parseSteps.makeAttr(name, value, 0, 0, -1, -1);
			writeSvgAttribute(index, value);
			if (
				S._xmlColorAttributes !== null &&
				S._xmlColorAttributes.has(original)
			) {
				S._xmlColorAttributes.add(index);
			}
		}
		T._attrStarts[child] = start;
		T._attrCounts[child] = children.size;
		for (const index of attributes.values()) removedAttributes.add(index);
		unwrapSvgGroup(node);
	}
};

/**
 * Recognize a defs wrapper whose children do not render outside that wrapper.
 * @param {HtmlNodeRef} node the wrapper
 * @returns {boolean} whether all children are definitions or insignificant content
 */
const hasOnlySvgDefinitions = (node) => {
	let hasDefinition = false;
	for (
		let child = T._firstChildren[node];
		child !== 0;
		child = T._nextSiblings[child]
	) {
		const type = T._types[child];
		if (type === NodeType.Comment) continue;
		if (type === NodeType.Text && /^[\t\n\r ]*$/.test(dataOf(child))) continue;
		if (type !== NodeType.Element || !xmlElementIsStyled(child, true)) {
			return false;
		}
		const name = svgLocalName(child);
		if (
			name !== "defs" &&
			name !== "filter" &&
			!SVG_DEFINITION_ELEMENTS.has(name)
		) {
			return false;
		}
		hasDefinition = true;
	}
	return hasDefinition;
};

/**
 * Drop the declarations of prefixes that only removed content used.
 * Namespace pruning runs before the passes that remove more, so they call this after.
 * @param {Set<string>} prefixes prefixes the removed content wrote
 * @returns {void}
 */
const pruneRemovedSvgPrefixes = (prefixes) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	if (
		(S._minifyOptions & MINIFY_REMOVE_UNUSED_SVG_NAMESPACES) === 0 ||
		prefixes.size === 0
	) {
		return;
	}
	/** @type {number[]} */
	const declarations = [];
	for (let node = 1; node <= T._nodeCount && prefixes.size !== 0; node++) {
		let removed = false;
		for (let current = node; current !== 0; current = T._parents[current]) {
			if (removedNodes.has(current)) removed = true;
		}
		if (removed) continue;
		if (T._types[node] !== NodeType.Element) {
			for (const prefix of prefixes) {
				if (dataOf(node).includes(`${prefix}:`)) prefixes.delete(prefix);
			}
			continue;
		}
		for (const prefix of prefixes) {
			if (tagNameOf(node).startsWith(`${prefix}:`)) prefixes.delete(prefix);
		}
		for (const [name, index] of svgAttributes(node)) {
			if (name.startsWith("xmlns:")) {
				declarations.push(index);
				continue;
			}
			for (const prefix of prefixes) {
				if (
					name.startsWith(`${prefix}:`) ||
					xmlAttributeValue(index).includes(`${prefix}:`)
				) {
					prefixes.delete(prefix);
				}
			}
		}
	}
	for (const index of declarations) {
		if (prefixes.has(T._attrNames[index].slice(6))) {
			removedAttributes.add(index);
		}
	}
};

/**
 * Read the color a gradient's sole stop paints, declining opacity and context.
 * @param {HtmlNodeRef} stop the stop element
 * @returns {string | null} its stop color, or null when not a plain color
 */
const svgSolidStopColor = (stop) => {
	let color = "#000";
	let opacity = "1";
	for (const [name, index] of svgAttributes(stop)) {
		const value = trimSvgValue(xmlAttributeValue(index));
		if (name === "stop-color") color = value;
		else if (name === "stop-opacity") opacity = value;
		else if (name !== "offset" && name !== "style") return null;
	}
	const style = svgAttributes(stop).get("style");
	if (style !== undefined) {
		for (const part of xmlAttributeValue(style)
			.replace(/;\s*$/, "")
			.split(";")) {
			const match = /^\s*(stop-color|stop-opacity)\s*:\s*([^:;!]+?)\s*$/.exec(
				part
			);
			if (match === null) return null;
			if (match[1] === "stop-color") color = match[2];
			else opacity = match[2];
		}
	}
	return opacity === "1" && isSvgColor(color) ? color : null;
};

/**
 * Paint with the color of each gradient whose single stop makes it solid.
 * Objects without area paint no fill, so only strokes need user-space units.
 * @returns {void}
 */
const convertSvgOneStopGradients = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {Map<string, { node: HtmlNodeRef, color: string, stroke: boolean | undefined, source: string }>} */
	const gradients = new Map();
	for (let node = 1; node <= T._nodeCount; node++) {
		const name = T._types[node] === NodeType.Element ? svgLocalName(node) : "";
		if (
			(name !== "linearGradient" && name !== "radialGradient") ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const id = attributes.get("id");
		if (id === undefined || attributes.has("xml:id")) continue;
		const href = attributes.get("href") || attributes.get("xlink:href");
		if (attributes.has("href") && attributes.has("xlink:href")) continue;
		let stop = 0;
		let other = false;
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			const type = T._types[child];
			if (type === NodeType.Comment) continue;
			if (type === NodeType.Text && /^[\t\n\r ]*$/.test(dataOf(child))) {
				continue;
			}
			if (
				stop !== 0 ||
				type !== NodeType.Element ||
				tagNameOf(child) !== "stop" ||
				T._firstChildren[child] !== 0 ||
				!xmlElementIsStyled(child, true)
			) {
				other = true;
				break;
			}
			stop = child;
		}
		// A singular transform paints nothing; an inheriting gradient takes its source's.
		if (
			other ||
			(stop === 0) === (href === undefined) ||
			attributes.has("gradientTransform")
		) {
			continue;
		}
		const color = stop === 0 ? "" : svgSolidStopColor(stop);
		if (color === null) continue;
		const units = attributes.get("gradientUnits");
		gradients.set(xmlAttributeValue(id), {
			node,
			color,
			stroke:
				units === undefined
					? undefined
					: trimSvgValue(xmlAttributeValue(units)) === "userSpaceOnUse",
			source: href === undefined ? "" : xmlAttributeValue(href)
		});
	}
	// A stopless gradient inherits the stops and units of the one it names.
	for (const [id, gradient] of gradients) {
		if (gradient.source === "") continue;
		const source = gradients.get(gradient.source.slice(1));
		if (
			gradient.source.charAt(0) !== "#" ||
			source === undefined ||
			source.source !== ""
		) {
			gradients.delete(id);
			continue;
		}
		gradient.color = source.color;
		if (gradient.stroke === undefined) gradient.stroke = source.stroke;
	}
	if (gradients.size === 0) return;
	/**
	 * @param {string} name attribute name
	 * @param {string} value attribute value
	 * @returns {string} the value with every convertible reference painted
	 */
	const rewrite = (name, value) => {
		if (name === "fill" || name === "stroke") {
			const match = /^\s*url\(\s*(["']?)#([^\s"'()]+)\1\s*\)\s*$/.exec(value);
			const id = match === null ? null : svgFragmentId(match[2]);
			const gradient = id === null ? undefined : gradients.get(id);
			return gradient !== undefined && (name === "fill" || gradient.stroke)
				? gradient.color
				: value;
		}
		if (name !== "style") return value;
		return value.replace(
			/(^|;)(\s*(fill|stroke)\s*:\s*)url\(\s*(["']?)#([^\s"'()]+)\4\s*\)(?=\s*(?:;|$))/g,
			/**
			 * @param {string} match the whole declaration
			 * @param {string} before the separator before it
			 * @param {string} property the property and its colon
			 * @param {string} kind `fill` or `stroke`
			 * @param {string} quote the quote around the fragment, if any
			 * @param {string} fragment the fragment
			 * @returns {string} the declaration, painted where its gradient is solid
			 */
			(match, before, property, kind, quote, fragment) => {
				const id = svgFragmentId(fragment);
				const gradient = id === null ? undefined : gradients.get(id);
				return gradient !== undefined && (kind === "fill" || gradient.stroke)
					? `${before}${property}${gradient.color}`
					: match;
			}
		);
	};
	/**
	 * Chromium rasterizes filtered solid paint unlike the same gradient paint.
	 * @param {HtmlNodeRef} node the painted element
	 * @returns {boolean} whether it or an ancestor applies a filter
	 */
	const filtered = (node) => {
		for (let current = node; current !== 0; current = T._parents[current]) {
			if (T._types[current] !== NodeType.Element) continue;
			const attributes = svgAttributes(current);
			const style = attributes.get("style");
			if (
				attributes.has("filter") ||
				(style !== undefined &&
					asciiLowercase(xmlAttributeValue(style)).includes("filter"))
			) {
				return true;
			}
		}
		return false;
	};
	const reference = /#([^\s"'()#;,]+)/g;
	/** @type {Map<HtmlNodeRef, [string, string]>} */
	const inheriting = new Map();
	for (const [id, gradient] of gradients) {
		if (gradient.source !== "") {
			inheriting.set(gradient.node, [id, gradient.source.slice(1)]);
		}
	}
	for (let pass = 0; pass < 2; pass++) {
		for (let node = 1; node <= T._nodeCount; node++) {
			if (T._types[node] !== NodeType.Element) continue;
			const start = T._attrStarts[node];
			for (let i = start; i < start + T._attrCounts[node]; i++) {
				const value = xmlAttributeValue(i);
				if (!value.includes("#")) continue;
				const name = T._attrNames[i];
				if (
					pass === 0 &&
					(name === "href" || name === "xlink:href") &&
					inheriting.has(node)
				) {
					continue;
				}
				const rewritten = filtered(node) ? value : rewrite(name, value);
				if (pass === 0) {
					// Any other spelling of a reference keeps its gradient.
					reference.lastIndex = 0;
					let match;
					while ((match = reference.exec(rewritten)) !== null) {
						const id = svgFragmentId(match[1]);
						if (id === null) return;
						gradients.delete(id);
					}
				} else if (rewritten !== value) {
					writeSvgAttribute(i, rewritten);
					if (T._attrNames[i] !== "style") {
						if ((S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0) {
							if (S._xmlColorAttributes === null) {
								S._xmlColorAttributes = new Set();
							}
							S._xmlColorAttributes.add(i);
						}
					} else if (
						S._xmlRenderedStyles !== null &&
						S._xmlRenderedStyles.has(i)
					) {
						S._xmlRenderedStyles.set(i, minifyStyleAttribute(rewritten));
					}
				}
			}
		}
		if (pass === 0) {
			// A kept gradient still reads the stops of the one it names.
			for (const [id, source] of inheriting.values()) {
				if (!gradients.has(id)) gradients.delete(source);
			}
		}
	}
	/** @type {Set<string>} */
	const prefixes = new Set();
	for (const gradient of gradients.values()) {
		removedNodes.add(gradient.node);
		for (const name of svgAttributes(gradient.node).keys()) {
			if (name.includes(":") && !name.startsWith("xml")) {
				prefixes.add(name.slice(0, name.indexOf(":")));
			}
		}
	}
	pruneRemovedSvgPrefixes(prefixes);
};

/**
 * Drop stroke details from a leaf shape no stroke reaches, and fill details under `fill="none"`.
 * Without an ID on the way up, no use can lend it paint; `stroke` stays for path reuse
 * and stroke widths still size markers, which circles, ellipses and rectangles never take.
 * @param {HtmlNodeRef} node the shape
 * @param {Map<string, number>} attributes its live attributes, updated in place
 * @returns {void}
 */
const dropUnpaintedSvgDetails = (node, attributes) => {
	if (
		!SVG_GROUP_ATTRIBUTE_TARGETS.has(svgLocalName(node)) ||
		T._firstChildren[node] !== 0
	) {
		return;
	}
	let stroked = false;
	let strokedAbove = false;
	let pointerEvents = false;
	for (let current = node; current !== 0; current = T._parents[current]) {
		if (T._types[current] !== NodeType.Element) continue;
		const own = current === node ? attributes : svgAttributes(current);
		const stroke = own.get("stroke");
		const style = own.get("style");
		if (
			own.has("id") ||
			own.has("xml:id") ||
			(style !== undefined && /stroke|pointer/i.test(xmlAttributeValue(style)))
		) {
			return;
		}
		if (
			stroke !== undefined &&
			trimSvgValue(xmlAttributeValue(stroke)) !== "none"
		) {
			stroked = true;
			if (current !== node) strokedAbove = true;
		}
		if (own.has("pointer-events")) pointerEvents = true;
	}
	const width = attributes.get("stroke-width");
	const localName = svgLocalName(node);
	const unmarked =
		localName === "circle" || localName === "ellipse" || localName === "rect";
	if (
		stroked &&
		!pointerEvents &&
		width !== undefined &&
		unmarked &&
		/^(?:0+(?:\.0*)?|\.0+)(?:px|%)?$/.test(
			trimSvgValue(xmlAttributeValue(width))
		)
	) {
		// A zero width paints and hit-tests no stroke, and these shapes take no markers.
		/** @type {Map<string, string>} */
		const values = new Map();
		for (const [name, index] of attributes) {
			if (name === "stroke" || name.startsWith("stroke-")) {
				/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(index);
			} else {
				values.set(name, svgAttributeValue(index));
			}
		}
		if (strokedAbove) {
			values.set("stroke", "none");
			writeSvgAttributes(node, values);
		}
		attributes.clear();
		for (const [name, index] of svgAttributes(node)) {
			attributes.set(name, index);
		}
		stroked = false;
	}
	const fill = attributes.get("fill");
	const unfilled =
		fill !== undefined &&
		!pointerEvents &&
		trimSvgValue(xmlAttributeValue(fill)) === "none";
	for (const [name, index] of attributes) {
		if (
			// Hit-testing a stroke reads its caps, joins and dashes, painted or not.
			(!stroked &&
				!pointerEvents &&
				(unmarked || name !== "stroke-width") &&
				name.startsWith("stroke-")) ||
			(unfilled && (name === "fill-rule" || name === "fill-opacity"))
		) {
			/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(index);
			attributes.delete(name);
		}
	}
};

/**
 * Recheck every shape once moved group paint can leave its own details unpainted.
 * @returns {void}
 */
const dropUnpaintedSvgShapeDetails = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] === NodeType.Element &&
			!removedNodes.has(node) &&
			xmlElementIsStyled(node, true)
		) {
			dropUnpaintedSvgDetails(node, svgAttributes(node));
		}
	}
};

/**
 * Drop inherited presentation values that restate the initial value no ancestor overrides.
 * Without an ID on the way up, no use can lend the element another value.
 * @returns {void}
 */
const dropInitialSvgValues = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		/** @type {[string, number][]} */
		const initial = [];
		for (const [name, index] of attributes) {
			const values = SVG_INHERITED_INITIAL_VALUES[name];
			if (
				values !== undefined &&
				` ${values} `.includes(` ${trimSvgValue(svgAttributeValue(index))} `)
			) {
				initial.push([name, index]);
			}
		}
		if (initial.length === 0) continue;
		let lent = false;
		for (
			let current = node;
			T._types[current] === NodeType.Element && !lent;
			current = T._parents[current]
		) {
			const own = svgAttributes(current);
			const style = own.get("style");
			// The family's shorthand, such as `font` or `marker`, sets it too.
			lent =
				own.has("id") ||
				own.has("xml:id") ||
				(style !== undefined &&
					initial.some(([name]) =>
						asciiLowercase(xmlAttributeValue(style)).includes(
							name.split("-", 1)[0]
						)
					)) ||
				(current !== node &&
					initial.some(
						([name]) => own.has(name) || own.has(name.split("-", 1)[0])
					));
		}
		if (lent) continue;
		for (const [, index] of initial) removedAttributes.add(index);
	}
};

/**
 * Find a descendant that could read a non-inherited value through `inherit`.
 * @param {HtmlNodeRef} node the ancestor
 * @param {string} name the presentation attribute
 * @returns {boolean} whether a descendant writes `inherit` or may style that property
 */
const svgSubtreeReads = (node, name) => {
	const pending = [T._firstChildren[node]];
	while (pending.length !== 0) {
		for (
			let child = /** @type {number} */ (pending.pop());
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] !== NodeType.Element) continue;
			const attributes = svgAttributes(child);
			const value = attributes.get(name);
			const style = attributes.get("style");
			const text =
				style === undefined ? "" : asciiLowercase(xmlAttributeValue(style));
			// `all` sets every property, and an escape can spell any name.
			if (
				(value !== undefined &&
					/inherit|unset|revert/i.test(xmlAttributeValue(value))) ||
				text.includes(name) ||
				text.includes("all") ||
				text.includes("\\")
			) {
				return true;
			}
			pending.push(T._firstChildren[child]);
		}
	}
	return false;
};

/**
 * Move a group's transform onto its only child, before the child's own.
 * The child's user space, where its clip, mask and filter live, stays the same.
 * @param {HtmlNodeRef} node the group, whose only attribute is the transform
 * @param {number} transform the group's transform attribute
 * @returns {void}
 */
const foldSvgGroupTransform = (node, transform) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	let child = 0;
	for (
		let current = T._firstChildren[node];
		current !== 0;
		current = T._nextSiblings[current]
	) {
		const type = T._types[current];
		if (type === NodeType.Comment || removedNodes.has(current)) continue;
		if (type === NodeType.Text && /^[\t\n\r ]*$/.test(dataOf(current))) {
			continue;
		}
		if (child !== 0 || type !== NodeType.Element) return;
		child = current;
	}
	if (
		child === 0 ||
		!SVG_TRANSFORM_FOLD_TARGETS.has(svgLocalName(child)) ||
		!xmlElementIsStyled(child, true)
	) {
		return;
	}
	const attributes = svgAttributes(child);
	const style = attributes.get("style");
	// An origin or box would apply to the group's part of the transform too.
	if (
		attributes.has("transform-origin") ||
		attributes.has("transform-box") ||
		(style !== undefined &&
			asciiLowercase(xmlAttributeValue(style)).includes("transform"))
	) {
		return;
	}
	const own = attributes.get("transform");
	// A number Blink refuses would drop the joined list, the other half included.
	if (
		!svgNumbersParse(svgAttributeValue(transform)) ||
		(own !== undefined && !svgNumbersParse(svgAttributeValue(own)))
	) {
		return;
	}
	const joined =
		own === undefined
			? svgAttributeValue(transform)
			: `${svgAttributeValue(transform)} ${svgAttributeValue(own)}`;
	// Shortened as one list, as the next pass would, so adjacent functions merge.
	const value =
		((S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0 &&
			shortenSvgNumericValue(joined, "transform")) ||
		joined;
	/** @type {Map<string, string>} */
	const values = new Map();
	for (const [name, index] of attributes) {
		values.set(name, name === "transform" ? value : svgAttributeValue(index));
	}
	if (own === undefined) values.set("transform", value);
	writeSvgAttributes(child, values);
	/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(transform);
};

/**
 * Remove unobservable wrappers and exactly redundant presentation spelling.
 * @param {boolean=} keepGroups defer group removal until shared values have been hoisted
 * @returns {void}
 */
const cleanupSvgStructure = (keepGroups = false) => {
	if (S._xmlRemovedNodes === null) S._xmlRemovedNodes = new Set();
	if (S._xmlRemovedAttributes === null) S._xmlRemovedAttributes = new Set();
	/** @type {boolean | undefined} */
	let hasFilter;
	/** @type {Set<string>} */
	const unwrapped = new Set();
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			S._xmlRemovedNodes.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const parent = T._parents[node];
		const parentName = tagNameOf(parent);
		const name = tagNameOf(node);
		const localName = name.slice(name.indexOf(":") + 1);
		const parentLocalName = parentName.slice(parentName.indexOf(":") + 1);
		const background = svgAttributes(node).get("enable-background");
		const backgroundStyle = svgAttributes(node).get("style");
		if (
			(background !== undefined ||
				(backgroundStyle !== undefined &&
					/enable-background/i.test(xmlAttributeValue(backgroundStyle)))) &&
			hasFilter === undefined
		) {
			hasFilter = false;
			for (let other = 1; other <= T._nodeCount; other++) {
				if (
					T._types[other] === NodeType.Element &&
					svgLocalName(other) === "filter"
				) {
					hasFilter = true;
					break;
				}
			}
		}
		if (
			backgroundStyle !== undefined &&
			hasFilter === false &&
			/enable-background/i.test(xmlAttributeValue(backgroundStyle))
		) {
			const declarations = xmlAttributeValue(backgroundStyle)
				.split(";")
				.filter(
					(declaration) =>
						!/^[\t\n\r ]*enable-background[\t\n\r ]*:[^!]*$/i.test(declaration)
				)
				.join(";")
				.replace(/^[\t\n\r ;]+|[\t\n\r ;]+$/g, "");
			if (declarations === "") {
				S._xmlRemovedAttributes.add(backgroundStyle);
			} else {
				writeSvgAttribute(backgroundStyle, declarations);
				if (S._xmlRenderedStyles !== null) {
					S._xmlRenderedStyles.set(
						backgroundStyle,
						minifyStyleAttribute(declarations)
					);
				}
			}
		}
		if (background !== undefined) {
			const attributes = svgAttributes(node);
			const width = attributes.get("width");
			const height = attributes.get("height");
			const match = /^new\s+0\s+0\s+(\S+)\s+(\S+)$/.exec(
				trimSvgValue(xmlAttributeValue(background))
			);
			const viewBox = attributes.get("viewBox");
			// The size, or on an `svg` without one the `viewBox` it came from.
			const whole =
				match !== null &&
				(width !== undefined && height !== undefined
					? match[1] === trimSvgValue(xmlAttributeValue(width)) &&
						match[2] === trimSvgValue(xmlAttributeValue(height))
					: localName === "svg" &&
						width === undefined &&
						height === undefined &&
						viewBox !== undefined &&
						trimSvgValue(xmlAttributeValue(viewBox))
							.split(/[\t\n\r ,]+/)
							.map(Number)
							.join(" ") === `0 0 ${Number(match[1])} ${Number(match[2])}`);
			// Only filters' BackgroundImage reads it, and no browser implements that.
			if (!hasFilter || (whole && localName === "svg")) {
				S._xmlRemovedAttributes.add(background);
			} else if (whole && (localName === "mask" || localName === "pattern")) {
				writeSvgAttribute(background, "new");
			}
		}
		if (
			T._types[parent] !== NodeType.Document &&
			(!SVG_WHITESPACE_CONTAINERS.has(parentLocalName) ||
				!xmlElementIsStyled(parent, true) ||
				isSvgSwitchLink(parent))
		) {
			continue;
		}
		// A paint server, mask, marker or symbol without an ID never renders.
		if (
			(parentLocalName === "defs" || SVG_DEFINITION_ELEMENTS.has(localName)) &&
			isUnusedSvgDefinition(node)
		) {
			S._xmlRemovedNodes.add(node);
			continue;
		}
		let attributes = svgAttributes(node);
		const style = attributes.get("style");
		if (style !== undefined) {
			let declarations = svgPresentationStyle(xmlAttributeValue(style));
			let rest = "";
			let length = xmlAttributeValue(style).length;
			if (declarations === null) {
				const split = splitSvgPresentationStyle(xmlAttributeValue(style));
				if (split !== null) {
					declarations = split.moved;
					rest = split.rest;
					length = split.length;
				}
			}
			let saving = 9 + length - (rest === "" ? 0 : rest.length + 9);
			if (declarations !== null) {
				for (const [name, value] of declarations) {
					saving -= name.length + value.length + 4;
					const existing = attributes.get(name);
					if (existing !== undefined) {
						saving += name.length + svgAttributeValue(existing).length + 4;
					}
				}
			}
			if (declarations !== null && saving > 0) {
				const values = new Map(
					[...attributes]
						.filter(([name]) => name !== "style")
						.map(([name, index]) => [name, svgAttributeValue(index)])
				);
				for (const [name, value] of declarations) values.set(name, value);
				if (rest !== "") values.set("style", rest);
				writeSvgAttributes(node, values);
				attributes = svgAttributes(node);
			}
		}
		// A use clone inherits from the use, so only inherited values need no IDs.
		for (const name of (SVG_SHAPE_ZERO_ATTRIBUTES[localName] || "").split(
			" "
		)) {
			const attribute = attributes.get(name);
			if (
				attribute !== undefined &&
				svgAttributeValue(attribute).charAt(0) !== "-" &&
				SVG_ZERO_NUMBER.test(svgAttributeValue(attribute))
			) {
				S._xmlRemovedAttributes.add(attribute);
				attributes.delete(name);
			}
		}
		if (localName === "rect" && !attributes.has("style")) {
			const rx = attributes.get("rx");
			const ry = attributes.get("ry");
			if (rx !== undefined && ry !== undefined) {
				const x = shortenSvgNumericValue(svgAttributeValue(rx), "number");
				const y = shortenSvgNumericValue(svgAttributeValue(ry), "number");
				if (
					x !== null &&
					x === y &&
					/^(?:[0-9]+|[0-9]*\.[0-9]+)$/.test(x) &&
					Number(x) > 0 &&
					Number(x) <= 1000000
				) {
					// An omitted ry takes rx before each axis clamps to its own size.
					S._xmlRemovedAttributes.add(ry);
					attributes.delete("ry");
				}
			}
		}
		for (const [name, attribute] of attributes) {
			const value = svgAttributeValue(attribute);
			if (
				SVG_LOCAL_DEFAULTS[name] === value ||
				(name === "preserveAspectRatio" &&
					value === "xMidYMid meet" &&
					SVG_ASPECT_RATIO_ELEMENTS.has(localName)) ||
				// Browsers render every SVG version alike.
				(name === "version" && localName === "svg") ||
				// SVG 2 dropped `viewTarget`, which no browser read.
				(name === "viewTarget" && localName === "view") ||
				// An inherited property inherits without saying so.
				(SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
					asciiLowercase(trimSvgValue(value)) === "inherit") ||
				(localName === "g" &&
					SVG_GROUP_INERT_ATTRIBUTES.has(name) &&
					!svgSubtreeReads(node, name))
			) {
				S._xmlRemovedAttributes.add(attribute);
				attributes.delete(name);
			} else if (
				!S._svgIdAncestors.has(node) &&
				SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
				svgContextFreePresentation(name, value) &&
				(parentLocalName === "g" ||
					parentLocalName === "svg" ||
					parentLocalName === "symbol")
			) {
				const inherited = svgAttributes(parent).get(name);
				if (
					inherited !== undefined &&
					value === svgAttributeValue(inherited) &&
					!svgAttributes(parent).has("style")
				) {
					S._xmlRemovedAttributes.add(attribute);
					attributes.delete(name);
				}
			}
		}
		dropUnpaintedSvgDetails(node, attributes);
		if ((S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0) {
			dropIdentitySvgTransforms(node, localName, attributes);
		}
		if (
			(localName === "text" || localName === "tspan") &&
			attributes.size === 0 &&
			T._firstChildren[node] === 0
		) {
			S._xmlRemovedNodes.add(node);
		}
		if (
			!keepGroups &&
			localName === "defs" &&
			attributes.size === 0 &&
			hasOnlySvgDefinitions(node)
		) {
			unwrapSvgGroup(node);
			continue;
		}
		// A clip path ignores the groups and links inside it, but not their children.
		if (parentLocalName === "clipPath") continue;
		const transform = attributes.get("transform");
		if (
			!keepGroups &&
			localName === "g" &&
			transform !== undefined &&
			attributes.size === 1 &&
			!S._svgIdAncestors.has(node)
		) {
			foldSvgGroupTransform(node, transform);
			attributes = svgAttributes(node);
		}
		// A link without an address is a group too, unless links nest, which hides
		// the inner one, or a switch above makes it one.
		if (
			keepGroups ||
			(localName !== "g" && localName !== "a") ||
			attributes.size !== 0 ||
			(localName === "a" &&
				(hasSvgAncestor(node, "a") ||
					hasSvgAncestor(node, "switch") ||
					svgSubtreeHas(node, "a")))
		) {
			continue;
		}
		if (name !== localName) unwrapped.add(name.slice(0, name.indexOf(":")));
		unwrapSvgGroup(node);
	}
	pruneRemovedSvgPrefixes(unwrapped);
	spliceRemovedXmlNodes();
};

/**
 * Sort runs of symbol definitions without changing IDs, drawing order or references.
 * @param {Map<HtmlNodeRef, string>} keys symbol IDs
 * @returns {void}
 */
const sortSvgSymbols = (keys) => {
	if (keys.size < 2) return;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) continue;
		if (T._types[node] !== NodeType.Element) continue;
		const name = tagNameOf(node);
		const localName = name.slice(name.indexOf(":") + 1);
		if (
			(localName !== "svg" && localName !== "defs") ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		/** @type {HtmlNodeRef[]} */
		const children = [];
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			children.push(child);
		}
		let changed = false;
		let position = 0;
		while (position < children.length) {
			/** @type {number[]} */
			const slots = [];
			/** @type {HtmlNodeRef[]} */
			const definitions = [];
			while (position < children.length) {
				const child = children[position];
				if (keys.has(child)) {
					slots.push(position);
					definitions.push(child);
				} else if (
					!(
						T._types[child] === NodeType.Text &&
						/^[\t\n\r ]*$/.test(dataOf(child))
					) &&
					(T._types[child] !== NodeType.Comment ||
						keepComment(
							dataOf(child),
							S._input.slice(T._starts[child], T._ends[child]),
							T._starts[child]
						))
				) {
					break;
				}
				position++;
			}
			definitions.sort((left, right) => {
				const leftId = /** @type {string} */ (keys.get(left));
				const rightId = /** @type {string} */ (keys.get(right));
				return leftId < rightId ? -1 : 1;
			});
			for (let i = 0; i < definitions.length; i++) {
				if (children[slots[i]] !== definitions[i]) changed = true;
				children[slots[i]] = definitions[i];
			}
			position++;
		}
		if (!changed) continue;
		T._firstChildren[node] = children[0];
		T._lastChildren[node] = children[children.length - 1];
		for (let i = 0; i < children.length; i++) {
			T._nextSiblings[children[i]] =
				i + 1 < children.length ? children[i + 1] : 0;
		}
	}
};

/**
 * Write a square-cornered rectangle as the path its outline runs, from its top left clockwise,
 * where shorter. Only exact eighths, whose sums every engine reads exactly, are added.
 * @param {HtmlNodeRef} node the rectangle
 * @param {string} prefix its tag's namespace prefix, with the colon
 * @returns {void}
 */
const convertSvgRect = (node, prefix) => {
	const attributes = svgAttributes(node);
	/** @type {Record<string, string>} */
	const values = { x: "0", y: "0" };
	for (const [name, index] of attributes) {
		if (name === "rx" || name === "ry" || name === "style" || name === "d") {
			return;
		}
		if (name !== "x" && name !== "y" && name !== "width" && name !== "height") {
			continue;
		}
		const value = shortenSvgNumericValue(svgAttributeValue(index), "number");
		if (
			value === null ||
			!/^-?(?:\d+|\d*\.(?:125|25|375|5|625|75|875))$/.test(value) ||
			Math.abs(Number(value)) > 1000000
		) {
			return;
		}
		values[name] = value;
	}
	const width = Number(values.width);
	const height = Number(values.height);
	if (!(width > 0 && height > 0)) return;
	const x = Number(values.x);
	const y = Number(values.y);
	const path = /** @type {string} */ (
		shortenSvgPath(
			`M${values.x} ${values.y}H${x + width}V${y + height}H${values.x}z`
		)
	);
	let previous = 4;
	for (const name of ["x", "y", "width", "height"]) {
		const index = attributes.get(name);
		if (index !== undefined) {
			previous += name.length + svgAttributeValue(index).length + 4;
		}
	}
	if (path.length + 9 >= previous) return;
	// Browsers can rasterize a stroked rectangle and its equivalent path differently.
	const stroke = svgInheritedValue(node, "stroke");
	if (stroke === null || (stroke !== "" && asciiLowercase(stroke) !== "none")) {
		return;
	}
	T._strings[node] = `${prefix}path`;
	/** @type {Map<string, string>} */
	const written = new Map([["d", path]]);
	for (const [name, index] of attributes) {
		if (name !== "x" && name !== "y" && name !== "width" && name !== "height") {
			written.set(name, svgAttributeValue(index));
		}
	}
	writeSvgPathAttributes(node, written);
};

/**
 * Convert leaf line, point-list and square-cornered rectangle shapes without changing
 * coordinates or vertices.
 * @returns {void}
 */
const convertSvgShapes = () => {
	// A path takes markers, which a rectangle never shows.
	const markers = svgHasMarkers();
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			(S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) ||
			T._firstChildren[node] !== 0
		) {
			continue;
		}
		const name = tagNameOf(node);
		const colon = name.indexOf(":");
		const localName = name.slice(colon + 1);
		if (
			(localName !== "ellipse" &&
				localName !== "line" &&
				localName !== "polyline" &&
				localName !== "polygon" &&
				(localName !== "rect" || markers)) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const start = T._attrStarts[node];
		const end = start + T._attrCounts[node];
		if (localName === "ellipse") {
			// Live attributes, so a radius an earlier removal took stays gone.
			const radii = svgAttributes(node);
			const rx = radii.get("rx") || 0;
			const ry = radii.get("ry") || 0;
			if (
				rx === 0 ||
				ry === 0 ||
				findAttr(start, end - start, "r") !== 0 ||
				findAttr(start, end - start, "style") !== 0
			) {
				continue;
			}
			// An `auto` radius takes the other one (SVG 2), so the ellipse is a circle of it.
			const autoX = /^auto$/i.test(xmlAttributeValue(rx).trim());
			const autoY = /^auto$/i.test(xmlAttributeValue(ry).trim());
			const kept = autoX ? ry : rx;
			const x = shortenSvgNumericValue(xmlAttributeValue(kept), "length");
			const y =
				autoX || autoY
					? x
					: shortenSvgNumericValue(xmlAttributeValue(ry), "length");
			if (
				x === null ||
				x !== y ||
				!/^(?:[0-9]+|[0-9]*\.[0-9]+)(?:px)?$/.test(x) ||
				Number.parseFloat(x) <= 0 ||
				Number.parseFloat(x) > 1000000
			) {
				continue;
			}
			T._strings[node] = `${name.slice(0, colon + 1)}circle`;
			T._attrNames[kept] = "r";
			if (S._xmlRemovedAttributes === null) {
				S._xmlRemovedAttributes = new Set();
			}
			S._xmlRemovedAttributes.add(kept === rx ? ry : rx);
			continue;
		}
		if (localName === "rect") {
			convertSvgRect(node, name.slice(0, colon + 1));
			continue;
		}
		/** @type {number[]} */
		const attributes = [];
		const coordinates = localName === "line" ? ["0", "0", "0", "0"] : [];
		let supported = true;
		for (let i = start; i < end; i++) {
			// A coordinate cleanup already dropped as zero is the zero it omits.
			if (S._xmlRemovedAttributes !== null && S._xmlRemovedAttributes.has(i)) {
				continue;
			}
			const attribute = T._attrNames[i];
			if (attribute === "d" || attribute === "style") {
				supported = false;
				break;
			}
			const coordinate = /^[xy][12]$/.test(attribute)
				? (attribute.charAt(1) === "2" ? 2 : 0) +
					(attribute.charAt(0) === "y" ? 1 : 0)
				: -1;
			if (localName === "line" ? coordinate === -1 : attribute !== "points") {
				continue;
			}
			const value = xmlAttributeValue(i);
			const compact = shortenSvgNumericValue(
				value,
				localName === "line" ? "number" : "points"
			);
			if (compact === null) {
				supported = false;
				break;
			}
			const numbers = compact.trim().split(/[,\t\n\r ]+/);
			// Line and path bounds can round differently; lines accept exact eighths.
			if (
				numbers.some((number) => {
					const magnitude = Math.abs(Number(number));
					return (
						/[eE%a-z]/i.test(number) ||
						magnitude > 1000000 ||
						(magnitude < 0.000001 && !SVG_ZERO_NUMBER.test(number)) ||
						(localName === "line" &&
							!/^-?(?:\d+|\d*\.(?:125|25|375|5|625|75|875))$/.test(
								shortenSvgNumber(number)
							))
					);
				})
			) {
				supported = false;
				break;
			}
			attributes.push(i);
			if (localName === "line") coordinates[coordinate] = compact;
			else for (const number of numbers) coordinates.push(number);
		}
		if (!supported || attributes.length === 0 || coordinates.length < 4) {
			continue;
		}
		const path =
			localName === "line"
				? `M${coordinates[0]} ${coordinates[1]}L${coordinates[2]} ${coordinates[3]}`
				: `M${coordinates.join(" ")}${localName === "polygon" ? "z" : ""}`;
		const compact = /** @type {string} */ (shortenSvgPath(path));
		let previousLength = localName.length;
		for (const attribute of attributes) {
			previousLength +=
				T._attrNames[attribute].length +
				xmlAttributeValue(attribute).length +
				4;
		}
		if (compact.length + 9 >= previousLength) continue;
		T._strings[node] = `${name.slice(0, colon + 1)}path`;
		if (S._xmlShortenedNumbers === null) S._xmlShortenedNumbers = new Map();
		if (S._xmlRemovedAttributes === null) S._xmlRemovedAttributes = new Set();
		T._attrNames[attributes[0]] = "d";
		T._attrValues[attributes[0]] = compact;
		T._attrFlags[attributes[0]] &= ~ATTRIBUTE_VALUE_NORMALIZED_BY_DTD;
		S._xmlShortenedNumbers.set(attributes[0], compact);
		for (let index = 1; index < attributes.length; index++) {
			S._xmlRemovedAttributes.add(attributes[index]);
		}
	}
};

/**
 * Whether a text node is the whole CSS body of an SVG or XHTML style element.
 * @param {HtmlNodeRef} node the text node, inside an element
 * @returns {boolean} true when the text is a stylesheet to render
 */
const isXmlStylesheet = (node) => {
	if (
		S._renderEmbeddedSource === undefined &&
		S._deferEmbeddedSource === undefined &&
		S._embeddedAnswers === undefined
	) {
		return false;
	}
	const parent = T._parents[node];
	const name = tagNameOf(parent);
	if (name !== "style" && !name.endsWith(":style")) return false;
	const start = T._attrStarts[parent];
	for (let i = start; i < start + T._attrCounts[parent]; i++) {
		if (T._attrNames[i] !== "type") continue;
		const type = asciiLowercase(stripAsciiWhitespace(xmlAttributeValue(i)));
		if (type !== "" && type !== "text/css") return false;
	}
	return (
		T._firstChildren[parent] === node &&
		T._nextSiblings[node] === 0 &&
		xmlElementIsStyled(parent)
	);
};

/**
 * Rewrites an SVG or XHTML tree into a shorter equal one before it prints. Loaded
 * (`getCompressionPlugin` in `syntax-core.js`) by the first minifying print.
 */
class CompressionPlugin {
	/**
	 * Runs the passes the print's options turn on over the parsed tree.
	 * @param {PrintContext} writer the print context
	 * @param {HtmlProcessOptions} options process options
	 * @param {HtmlNodeRef} root the parsed document or fragment
	 * @returns {void}
	 */
	compressTree(writer, options, root) {
		const opted = writer.options;
		const optional =
			options.xml === true &&
			!S._xmlVerbatim &&
			(opted.removeSvgScripts === true ||
				opted.removeSvgTitles === true ||
				opted.removeSvgDescriptions === true ||
				opted.removeSvgRasterImages === true ||
				opted.removeSvgXlink === true ||
				opted.removeSvgDimensions === true ||
				opted.removeSvgViewBox === true ||
				opted.removeXmlDoctype === true ||
				opted.cleanupSvgIds === true ||
				opted.removeHiddenSvgElements === true ||
				opted.removeOffCanvasSvgPaths === true ||
				opted.removeUnknownSvgElements === true ||
				(opted.removeUnknownSvgAttributes !== undefined &&
					opted.removeUnknownSvgAttributes !== false) ||
				opted.removeDeprecatedSvgAttributes !== undefined ||
				opted.collapseSvgAttributeWhitespace === true ||
				opted.removeSvgAttributes !== undefined ||
				opted.removeSvgElements !== undefined ||
				opted.inlineSvgStyles === true);
		if (
			(S._minifyOptions & MINIFY_REMOVE_SVG_METADATA) !== 0 ||
			(S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 ||
			opted.cleanupSvgStructure === true ||
			opted.applySvgTransforms === true ||
			optional
		) {
			collectSvgIdAncestors();
		}
		if (optional) removeOptionalSvgContent(opted, root);
		// Before anything asks whether a stylesheet could depend on structure.
		if (optional && opted.inlineSvgStyles === true) {
			inlineSvgStyles(
				(opted.inlineSvgStylePseudoClasses || []).map((name) =>
					asciiLowercase(name.replace(/^:/, ""))
				)
			);
		}
		if (
			((S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 ||
				(S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0) &&
			hasSvgGeometryDependency()
		) {
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_NUMBERS;
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_COLORS;
		}
		if (
			(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
			hasSvgGeometryDependency("d")
		) {
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_PATH_DATA;
		}
		// An attribute selector can match an editor attribute.
		if (
			(S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 &&
			hasSvgGeometryDependency()
		) {
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_EDITOR_DATA;
		}
		if (
			(S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 &&
			!hasSvgGeometryDependency("transform")
		) {
			S._minifyOptions |= MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS;
		} else {
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS;
		}
		if (
			(S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0 &&
			writer.options.convertSvgTransforms === true
		) {
			S._minifyOptions |= MINIFY_CONVERT_SVG_TRANSFORMS;
		} else {
			S._minifyOptions &= ~MINIFY_CONVERT_SVG_TRANSFORMS;
		}
		if (
			options.xml === true &&
			((S._minifyOptions & MINIFY_REMOVE_SVG_METADATA) !== 0 ||
				(S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 ||
				(S._minifyOptions & MINIFY_REMOVE_EMPTY_ATTRIBUTES) !== 0 ||
				(S._minifyOptions & MINIFY_REMOVE_UNUSED_SVG_NAMESPACES) !== 0 ||
				(S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 ||
				(S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0 ||
				(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 ||
				(S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) !== 0 ||
				S._collapseWhitespace !== "none" ||
				optional) &&
			!S._xmlVerbatim
		) {
			// First, since a namespace it trims can make an element SVG for the rest.
			if (optional && opted.collapseSvgAttributeWhitespace === true) {
				collapseSvgAttributeWhitespace();
			}
			removeXmlData();
		}
		// Before IDs, which an unknown element may hold the only reference to.
		if (
			optional &&
			opted.removeUnknownSvgElements === true &&
			svgStructureSymbols(false, false, true) !== null
		) {
			removeUnknownSvgElements();
		}
		if (
			optional &&
			opted.removeUnknownSvgAttributes !== undefined &&
			opted.removeUnknownSvgAttributes !== false &&
			svgStructureSymbols(false, false, true) !== null
		) {
			removeUnknownSvgAttributes(opted.removeUnknownSvgAttributes === "unsafe");
		}
		if (
			optional &&
			opted.removeDeprecatedSvgAttributes !== undefined &&
			opted.removeDeprecatedSvgAttributes !== false &&
			svgStructureSymbols(false, false, true) !== null
		) {
			removeDeprecatedSvgAttributes(
				opted.removeDeprecatedSvgAttributes === "unsafe"
			);
		}
		// After metadata goes, which can hold the links a dependency check declines.
		const independent =
			optional &&
			(opted.cleanupSvgIds === true ||
				opted.removeHiddenSvgElements === true) &&
			svgStructureSymbols(false, false, true) !== null;
		const cleanIds = independent && opted.cleanupSvgIds === true;
		const hidden = independent && opted.removeHiddenSvgElements === true;
		// IDs go first so hidden content they kept can go, until neither finds more.
		if (independent) {
			settleSvgCleanup(() => {
				if (cleanIds) cleanupSvgIds();
				if (hidden) removeHiddenSvgElements();
			});
		}
		// Animations and stylesheets can read the transform, so they keep it.
		// Before closing, which writes `d` rounded, so the bake reads it exact.
		if (
			opted.applySvgTransforms === true &&
			(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
			options.xml === true &&
			!S._xmlVerbatim &&
			!hasSvgGeometryDependency("transform") &&
			svgStructureSymbols(false, false) !== null
		) {
			applySvgPathTransforms();
		}
		// Animations and stylesheets can read `d`, so they keep the curves.
		// Before closing too, so the fit reads exact data.
		if (
			(opted.convertSvgCurvesToArcs === true ||
				opted.convertSvgCurvesToArcs === "loose") &&
			(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
			options.xml === true &&
			!S._xmlVerbatim &&
			svgStructureSymbols(false, false) !== null
		) {
			S._looseSvgArcs = opted.convertSvgCurvesToArcs === "loose";
			convertSvgCurvesToArcs();
		}
		// First where the removals and merges can see what goes.
		const closing =
			(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
			options.xml === true &&
			!S._xmlVerbatim &&
			svgStructureSymbols(false, false) !== null;
		if (closing) {
			collectSvgIdAncestors();
			closeSvgPaths();
		}
		// Animations can move a path into view, so they keep the whole document.
		if (
			optional &&
			opted.removeOffCanvasSvgPaths === true &&
			svgStructureSymbols(false, false) !== null
		) {
			removeOffCanvasSvgPaths();
		}
		if (
			options.xml === true &&
			!S._xmlVerbatim &&
			(writer.options.sortSvgSymbols === true ||
				writer.options.convertSvgShapes === true ||
				writer.options.cleanupSvgStructure === true ||
				writer.options.mergeSvgPaths === true ||
				writer.options.mergeDisjointSvgPaths === true ||
				writer.options.reuseSvgPaths === true ||
				writer.options.sortSvgDefinitions === true)
		) {
			if (writer.options.mergeDisjointSvgPaths === true) {
				S._minifyOptions |= MINIFY_MERGE_DISJOINT_SVG_PATHS;
			} else {
				S._minifyOptions &= ~MINIFY_MERGE_DISJOINT_SVG_PATHS;
			}
			const symbols = svgStructureSymbols(
				writer.options.sortSvgDefinitions === true,
				writer.options.sortSvgSymbols === true
			);
			if (symbols !== null) {
				if (writer.options.cleanupSvgStructure === true) {
					cleanupSvgStructure(true);
					convertSvgOneStopGradients();
					hoistSvgGroupAttributes();
					cleanupSvgStructure();
					moveSvgGroupAttributes();
					// Before reuse, so paths that join alike compare alike.
					if ((S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0) {
						joinSvgDocumentPathRuns();
					}
				}
				if (writer.options.reuseSvgPaths === true) reuseSvgPaths();
				if (
					writer.options.mergeSvgPaths === true ||
					(S._minifyOptions & MINIFY_MERGE_DISJOINT_SVG_PATHS) !== 0
				) {
					mergeSvgPaths();
				}
				if (writer.options.cleanupSvgStructure === true) {
					moveSvgGroupAttributes();
					// Each can leave work for another, as the next pass would find it.
					settleSvgCleanup(() => {
						dropUnpaintedSvgShapeDetails();
						if (cleanIds) cleanupSvgIds();
						if (hidden) removeHiddenSvgElements();
						// After reuse, which needs paint it compares spelled out.
						dropInitialSvgValues();
						cleanupSvgStructure();
						moveSvgGroupAttributes();
						// An unwrapped group can leave children that now share a value.
						hoistSvgGroupAttributes();
					});
				}
				if ((S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) !== 0) {
					dropEmptySvgContainers();
				}
				if (writer.options.convertSvgShapes === true) {
					convertSvgShapes();
					// A converted polyline's points can join as a path's lines do.
					if (
						writer.options.cleanupSvgStructure === true &&
						(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0
					) {
						joinSvgDocumentPathRuns();
					}
				}
				if (
					writer.options.sortSvgSymbols === true ||
					writer.options.sortSvgDefinitions === true
				) {
					sortSvgSymbols(
						cleanIds
							? /** @type {Map<HtmlNodeRef, string>} */ (
									svgStructureSymbols(
										writer.options.sortSvgDefinitions === true,
										writer.options.sortSvgSymbols === true
									)
								)
							: symbols
					);
				}
			}
		}
		// Again last, since shapes, merges and joins write paths of their own.
		if (closing) closeSvgPaths();
	}
}

module.exports = CompressionPlugin;
