/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CssPath, Node, PrintContext, Rule } from "./syntax-parser.js" */
/** @import { ColorCall, ColorPart } from "./syntax-core.js" */

const {
	BOX_LONGHANDS,
	BOX_SHORTHANDS,
	COLOR_KEYWORDS,
	COLOR_READING_PROPERTIES,
	CSS_WIDE_KEYWORDS,
	FAMILY_LONGHANDS,
	LEGACY_PSEUDO_ELEMENTS,
	ONE_VALUE_PAIR_SHORTHANDS,
	PAIR_LONGHANDS,
	PLACE_SHORTHANDS,
	PREFIXED_SELECTORS,
	SUPPORTED_FROM,
	SUPPORT_BROWSERS,
	SYSTEM_UI_STACK,
	UNSHARED_LONGHAND_KEYWORDS,
	getDeclarationRanks,
	getPrefixedProperties,
	getSelectorSupportedFrom
} = require("./data");
const {
	A,
	DARK_PROPERTY,
	Flag,
	IMPORTANT,
	LIGHT_PROPERTY,
	NODE_TYPE_DECLARATION,
	NodeType,
	OWN_PRELUDE,
	PREFERS_DARK,
	S,
	SEP,
	T,
	TRIM_COMBINATORS,
	TRIM_NOTHING,
	alphaByteText,
	appendBody,
	appendList,
	appendSource,
	asciiLowercaseName,
	atKeywordOf,
	blockTokenOf,
	closingParenthesis,
	collapseBox,
	colorText,
	containsSubstitutionFunction,
	copyContainer,
	declarationsOf,
	decodedValue,
	delimCode,
	expandBox,
	familySlots,
	holdsInvalidSelector,
	initialKeywordRead,
	isAttributeSelector,
	isIdentCodePoint,
	isImportant,
	join,
	laterWriteWins,
	makeAdded,
	makeColorPart,
	makeContainer,
	makeLeaf,
	makePseudo,
	makeToken,
	materializeList,
	minifyPolarColorFunction,
	neededPrefixes,
	needsGoneEnginePseudo,
	neverReads,
	parted,
	prefixedDeclaration,
	printedChildren,
	printedProperty,
	printedSource,
	printedValue,
	printedValueEnd,
	readsAll,
	readsAllStated,
	readsColor,
	readsColorCall,
	renameFunction,
	replaceChildren,
	rulesOf,
	skipEscape,
	slotsUnreadable,
	spendExpansion,
	splitPrintedComponents,
	splitTopLevelSpaces,
	targetSupports,
	textLength,
	toLowerCaseIfNeeded,
	turnIntoGroup,
	valueSupportedFrom,
	wideGamutColor
} = require("./syntax-core");
const {
	ALLOWS_COLOR_FUNCTION,
	ALLOWS_COLOR_MIX,
	ALLOWS_CUSTOM_MEDIA,
	ALLOWS_DIR_SELECTOR,
	ALLOWS_DISPLAY_TWO_VALUES,
	ALLOWS_DOUBLE_POSITION,
	ALLOWS_FONT_STRETCH_PERCENTAGE,
	ALLOWS_HEX_ALPHA,
	ALLOWS_HWB_COLORS,
	ALLOWS_INSET_SHORTHAND,
	ALLOWS_IS_SELECTOR,
	ALLOWS_LAB_COLORS,
	ALLOWS_LANG_ARGUMENT_LIST,
	ALLOWS_LIGHT_DARK,
	ALLOWS_NESTING,
	ALLOWS_NOT_SELECTOR_LIST,
	ALLOWS_OKLAB_COLORS,
	ALLOWS_OVERFLOW_TWO_VALUES,
	ALLOWS_PLACE_SHORTHAND,
	ALLOWS_RANGE_SPELLING,
	ALLOWS_SYSTEM_UI,
	ALLOWS_TEXT_DECORATION_COLOR_STYLE,
	ALLOWS_TEXT_DECORATION_THICKNESS,
	ALLOWS_WHERE_SELECTOR
} = require("./syntax-targets");
const {
	CC_APOSTROPHE,
	CC_ASTERISK,
	CC_COLON,
	CC_EQUALS_SIGN,
	CC_FULL_STOP,
	CC_GREATER_THAN_SIGN,
	CC_HYPHEN_MINUS,
	CC_LEFT_CURLY,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_LESS_THAN_SIGN,
	CC_NUMBER_SIGN,
	CC_PLUS_SIGN,
	CC_QUOTATION_MARK,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_CURLY,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SEMICOLON,
	CC_TILDE,
	CC_VERTICAL_LINE,
	TT_COMMA,
	TT_DIMENSION,
	TT_FUNCTION,
	TT_HASH,
	TT_IDENTIFIER,
	TT_LEFT_PARENTHESIS,
	TT_NUMBER,
	TT_PERCENTAGE,
	TT_RIGHT_PARENTHESIS,
	TT_WHITESPACE,
	asciiCaseInsensitiveMatch,
	consumeTheRemnantsOfABadUrl,
	createToken,
	identNamesUrl,
	isAsciiWhitespace,
	isHexDigit,
	readToken,
	unescapeIdentifier
} = require("./syntax-tokenizer");

const CC_AMPERSAND = "&".charCodeAt(0);

// A call, not a name that ends in one: the character before it has to close an
// identifier, and a function name is matched without regard to case.
const LIGHT_DARK_CALL_RE = /(^|[^\w-])light-dark\(/i;

const TRIDENT_BROWSERS = ["ie", "ie_mob"].map((name) =>
	SUPPORT_BROWSERS.indexOf(name)
);

/**
 * The `rgba()` a hex color carrying an alpha says, for a target that does not
 * read the hex-alpha notation (CSS Color 4). The legacy comma form is the one
 * every engine with an alpha at all reads, so a fallback is never itself newer
 * than what it replaces. Null when the digits are no hex alpha to lower.
 * @param {string} digits a hash token's value
 * @returns {ColorCall | "transparent" | null} the color, or null
 */
const hexAlphaFallback = (digits) => {
	const n = digits.length;
	if (n !== 4 && n !== 8) return null;
	for (let i = 0; i < n; i++) {
		if (!isHexDigit(digits.charCodeAt(i))) return null;
	}
	/** @type {number[]} */
	const channels = [];
	for (let i = 0; i < 4; i++) {
		channels.push(
			Number.parseInt(
				n === 8 ? digits.slice(i * 2, i * 2 + 2) : digits[i] + digits[i],
				16
			)
		);
	}
	const alpha = /** @type {number} */ (channels.pop());
	// An opaque alpha is no alpha to spell, and `minifyHash` has already written
	// that color without one.
	if (alpha === 255) return null;
	// Transparent black is the keyword, which is shorter and as old as CSS 2.
	if (alpha === 0 && channels.every((channel) => channel === 0)) {
		return "transparent";
	}
	return {
		name: "rgba",
		space: "",
		channels: channels.map(String),
		alpha: alphaByteText(alpha),
		legacy: true
	};
};

/** @type {(path: CssPath, node: Node) => boolean} */
const isStopPosition = (path, node) => {
	const type = path.type(node);
	return (
		type === NodeType.Number ||
		type === NodeType.Percentage ||
		type === NodeType.Dimension
	);
};

/**
 * Write a color stop's two positions as the two stops they name
 * (`red 30% 40%` is `red 30%,red 40%`), for a target that does not read the
 * double-position notation (CSS Images 4). The inverse of the fold
 * `foldGradientStops` makes where the target does.
 *
 * A gradient's first argument may be its direction, shape or size rather than a
 * stop - `ellipse 50% 50%` has the shape of a double-position stop without being
 * one - so it is split only where it starts with something that is certainly a
 * color. Every later argument is a stop by the grammar.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Set<string>} implied the last positions an omitted one means
 * @param {Node[][]} args the components of each argument, rewritten in place
 * @returns {boolean} true when one was split
 */
const splitDoublePositionStops = (path, writer, implied, args) => {
	let changed = false;
	for (let i = args.length - 1; i >= 0; i--) {
		const one = args[i];
		if (
			one.length !== 3 ||
			!isStopPosition(path, one[1]) ||
			!isStopPosition(path, one[2])
		) {
			continue;
		}
		if (
			i === 0 &&
			path.type(one[0]) !== NodeType.Hash &&
			!(
				path.type(one[0]) === NodeType.Ident &&
				COLOR_KEYWORDS.has(toLowerCaseIfNeeded(writer.get(one[0])))
			)
		) {
			continue;
		}
		args.splice(
			i,
			1,
			[one[0], one[1]],
			i === args.length - 1 &&
				S._transforms.reduceFunctions &&
				implied.has(toLowerCaseIfNeeded(writer.get(one[2])))
				? [one[0]]
				: [one[0], one[2]]
		);
		changed = true;
	}
	return changed;
};

/**
 * A selector's `<name>(...)`, made from another function.
 * @param {PrintContext} writer the print context
 * @param {Node} from the function
 * @param {string} name its name
 * @param {Node[]} nodes its arguments' nodes
 * @returns {Node} the function
 */
const makeSelectorCall = (writer, from, name, nodes) =>
	makeCall(writer, from, name, nodes, TRIM_COMBINATORS);

/**
 * A `<name>(...)` holding nodes, made from another function.
 * @param {PrintContext} writer the print context
 * @param {Node} from the function
 * @param {string} name its name
 * @param {Node[]} nodes its arguments' nodes
 * @param {number=} trims which separators the join trims
 * @returns {Node} the function
 */
const makeCall = (writer, from, name, nodes, trims = TRIM_NOTHING) => {
	const call = copyContainer(from, nodes);
	renameFunction(call, name);
	writer.printedAs(
		call,
		`${name}(${join(printedChildren(call, writer, 0), false, trims)})`
	);
	return call;
};

/**
 * Write a selector list an older engine does not take inside the pseudo that
 * holds it as the `:is()` it means, whose specificity is that of its most
 * specific argument, as `:not()`'s is: `:not(a,b)` is `:not(:is(a,b))`, and
 * `:lang(a,b)` is `:is(:lang(a),:lang(b))`.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes a selector list's nodes, rewritten in place
 * @returns {void}
 */
const lowerSelectorLists = (path, writer, nodes) => {
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		if (path.type(node) !== NodeType.Function) continue;
		const name = asciiLowercaseName(path.name(node));
		const negation = name === "not";
		if (
			(!negation && name !== "lang") ||
			(S._targetAllows &
				(negation ? ALLOWS_NOT_SELECTOR_LIST : ALLOWS_LANG_ARGUMENT_LIST)) !==
				0
		) {
			continue;
		}
		const inner = path.children(node);
		if (inner.every((one) => path.type(one) !== NodeType.Comma)) continue;
		const colon = makeToken(writer, NodeType.Colon, ":", node);
		if (negation) {
			nodes[i] = makeSelectorCall(writer, node, "not", [
				colon,
				makeSelectorCall(writer, node, "is", inner)
			]);
			continue;
		}
		/** @type {Node[]} */
		const list = [];
		/** @type {Node[]} */
		let argument = [];
		for (let j = 0; j <= inner.length; j++) {
			if (j !== inner.length && path.type(inner[j]) !== NodeType.Comma) {
				argument.push(inner[j]);
				continue;
			}
			list.push(colon, makeSelectorCall(writer, node, "lang", argument));
			if (j !== inner.length) list.push(inner[j]);
			argument = [];
		}
		nodes[i] = makeSelectorCall(writer, node, "is", list);
	}
};

/**
 * Write `:dir()` a target does not read as the `[dir]` attribute selector, which
 * reads the attribute itself and no directionality an element inherits: that is
 * why this is off unless asked for.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes a selector list's nodes
 * @returns {Node[]} the nodes to write
 */
const lowerDirSelector = (path, writer, nodes) => {
	/** @type {Node[]} */
	const out = [];
	for (const node of nodes) {
		const colon = out[out.length - 1];
		const second = out[out.length - 2];
		if (
			path.type(node) === NodeType.Function &&
			asciiCaseInsensitiveMatch(path.name(node), "dir") &&
			colon !== undefined &&
			path.type(colon) === NodeType.Colon &&
			(second === undefined || path.type(second) !== NodeType.Colon)
		) {
			const words = path
				.children(node)
				.filter((one) => path.type(one) !== NodeType.Whitespace);
			if (words.length === 1 && path.type(words[0]) === NodeType.Ident) {
				const value = asciiLowercaseName(writer.get(words[0]));
				const block = copyContainer(node, [
					makeToken(writer, NodeType.Ident, "dir", node),
					makeToken(writer, NodeType.Delim, "=", node),
					makeToken(writer, NodeType.Ident, value, words[0])
				]);
				turnIntoGroup(block, "[");
				writer.printedAs(block, `[dir=${value}]`);
				out[out.length - 1] = block;
				continue;
			}
		}
		out.push(node);
	}
	return out;
};

/**
 * The sides a `(...)` group's comparisons part, and those comparisons, where it
 * holds one or two and no block or call.
 * @param {CssPath} path the accessor
 * @param {Node} node a node of a condition
 * @returns {{ sides: Node[][], comparisons: string[] } | null} them, or null for another node
 */
const readComparisons = (path, node) => {
	if (path.type(node) !== NodeType.SimpleBlock || blockTokenOf(node) !== "(") {
		return null;
	}
	const nodes = path.children(node);
	/** @type {Node[][]} */
	const sides = [[]];
	/** @type {string[]} */
	const comparisons = [];
	for (let i = 0; i < nodes.length; i++) {
		const type = path.type(nodes[i]);
		if (type === NodeType.Function || type === NodeType.SimpleBlock) {
			return null;
		}
		const code = delimCode(nodes[i]);
		if (code !== CC_EQUALS_SIGN && !isStrictComparison(code)) {
			sides[sides.length - 1].push(nodes[i]);
			continue;
		}
		let comparison = String.fromCharCode(code);
		if (
			code !== CC_EQUALS_SIGN &&
			i + 1 < nodes.length &&
			delimCode(nodes[i + 1]) === CC_EQUALS_SIGN
		) {
			comparison += "=";
			i++;
		}
		comparisons.push(comparison);
		sides.push([]);
	}
	if (comparisons.length === 0 || comparisons.length > 2) return null;
	for (let i = 0; i < sides.length; i++) {
		const side = sides[i];
		while (side.length !== 0 && path.type(side[0]) === NodeType.Whitespace) {
			side.shift();
		}
		while (
			side.length !== 0 &&
			path.type(side[side.length - 1]) === NodeType.Whitespace
		) {
			side.pop();
		}
		if (side.length === 0) return null;
	}
	return { sides, comparisons };
};

/** @type {(code: number) => boolean} */
const isStrictComparison = (code) =>
	code === CC_LESS_THAN_SIGN || code === CC_GREATER_THAN_SIGN;

/** @type {(path: CssPath, side: Node[]) => boolean} */
const isFeature = (path, side) =>
	side.length === 1 && path.type(side[0]) === NodeType.Ident;

/** @type {Record<string, string>} */
const MIRRORED_COMPARISONS = { "<=": ">=", ">=": "<=", "=": "=" };

/**
 * The `min-` / `max-` condition one non-strict comparison says: `width>=X` is
 * `(min-width:X)` and `width<=X` is `(max-width:X)`, both of which every engine
 * that reads a media query at all reads. `=` is the plain feature.
 *
 * A strict `>` / `<` has no such equivalent - its negation (`not (max-width:X)`)
 * is itself Media Queries 4, so an engine too old for the range spelling cannot
 * read that either - and is left as written.
 * @param {PrintContext} writer the print context
 * @param {Node} block the group it stands in
 * @param {Node} feature the feature's name
 * @param {string} comparison one of `>=`, `<=`, `=`
 * @param {Node[]} value the bound
 * @returns {Node[]} the group's nodes
 */
const minMaxCondition = (writer, block, feature, comparison, value) => [
	comparison === "="
		? feature
		: makeToken(
				writer,
				NodeType.Ident,
				(comparison === ">=" ? "min-" : "max-") + writer.get(feature),
				feature
			),
	makeToken(writer, NodeType.Colon, ":", block),
	...value
];

/**
 * Rewrite a condition's range spelling back to the `min-` / `max-` prefixes every
 * engine reads - the inverse of `spellRangeFeature` / `collapseRangeInterval`, run
 * for a target that does not read Media Queries 4 range syntax.
 *
 * An interval becomes an `and` of its two bounds, which is a conjunction - so it
 * is parenthesized where the condition joins with `or`, or after a `not`, which
 * would otherwise negate the first bound alone. One that holds an `or` is already
 * Media Queries 4, so the parentheses cost that query nothing.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the condition's nodes
 * @returns {Node[]} the nodes to write, the same list where nothing changed
 */
const useMinMaxSpelling = (path, writer, nodes) => {
	/** @type {(node: Node | undefined, word: string) => boolean} */
	const spells = (node, word) =>
		node !== undefined &&
		path.type(node) === NodeType.Ident &&
		asciiCaseInsensitiveMatch(
			unescapeIdentifier(/** @type {string} */ (path.value(node))),
			word
		);
	/** @type {(block: Node, held: Node[]) => void} */
	const hold = (block, held) => {
		replaceChildren(block, held);
		writer.printedAs(block, getPrinter().minifiedCondition(block, writer));
	};
	/** @type {Node[]} */
	const out = [];
	let changed = false;
	/** @type {Node | undefined} */
	let before;
	for (const node of nodes) {
		out.push(node);
		if (path.type(node) === NodeType.Whitespace) continue;
		const negated = spells(before, "not");
		before = node;
		const read = readComparisons(path, node);
		if (read === null) continue;
		const { sides, comparisons } = read;
		const mirrored = MIRRORED_COMPARISONS[comparisons[0]];
		if (mirrored === undefined) continue;
		if (comparisons.length === 1) {
			if (isFeature(path, sides[0])) {
				hold(
					node,
					minMaxCondition(writer, node, sides[0][0], comparisons[0], sides[1])
				);
			} else if (isFeature(path, sides[1])) {
				// `X>=width` is `width<=X`, so the comparison turns with the sides.
				hold(
					node,
					minMaxCondition(writer, node, sides[1][0], mirrored, sides[0])
				);
			}
			continue;
		}
		// Media Queries 4 §2.4.3 writes both comparisons the same way round, so the
		// first bound is the lower one under `<=` and the upper one under `>=`.
		if (
			comparisons[0] === "=" ||
			comparisons[0] !== comparisons[1] ||
			!isFeature(path, sides[1])
		) {
			continue;
		}
		const feature = sides[1][0];
		const second = copyContainer(
			node,
			minMaxCondition(
				writer,
				node,
				feature,
				comparisons[0] === "<=" ? "<=" : ">=",
				sides[2]
			)
		);
		writer.printedAs(second, getPrinter().minifiedCondition(second, writer));
		const first =
			negated || nodes.some((one) => spells(one, "or"))
				? copyContainer(node, [])
				: node;
		hold(first, minMaxCondition(writer, node, feature, mirrored, sides[0]));
		const pair = [
			first,
			makeToken(writer, NodeType.Whitespace, SEP, node),
			makeToken(writer, NodeType.Ident, "and", node),
			makeToken(writer, NodeType.Whitespace, SEP, node),
			second
		];
		if (first === node) {
			out.pop();
			out.push(...pair);
			changed = true;
		} else {
			hold(node, pair);
		}
	}
	return changed ? out : nodes;
};

/**
 * The declarations a `text-decoration` naming more than its line says, for a
 * target that reads the shorthand as CSS 2.1's line alone. The line stays in the
 * shorthand - which is what resets the rest of the family to its initial values,
 * as the shorthand does - and every other slot becomes its own longhand, each of
 * which every engine with the feature at all reads.
 * @param {string} value the shorthand's value, as printed
 * @param {string} important `!important` where the declaration carries it
 * @returns {string | null} the declarations, or null when there is nothing to lower
 */
const expandTextDecoration = (value, important) => {
	const components = splitPrintedComponents(value);
	// One component is the line alone, which is as old as the property.
	if (components.length < 2) return null;
	const longhands = /** @type {string[]} */ (
		FAMILY_LONGHANDS.get("text-decoration")
	);
	const filled = familySlots(longhands, components);
	if (filled === null) return null;
	const line = filled.get("text-decoration-line");
	// Only where a slot the target cannot read is written: a thickness alone is
	// not the same question as a style or a color.
	let needed = false;
	for (const longhand of filled.keys()) {
		if (longhand === "text-decoration-line") continue;
		if (
			(S._targetAllows &
				(longhand === "text-decoration-thickness"
					? ALLOWS_TEXT_DECORATION_THICKNESS
					: ALLOWS_TEXT_DECORATION_COLOR_STYLE)) ===
			0
		) {
			needed = true;
		}
	}
	if (!needed) return null;
	// The line's own initial, so the shorthand still resets the family.
	let out = `text-decoration:${
		line === undefined ? "none" : line
	}${important};`;
	for (const longhand of longhands) {
		if (longhand === "text-decoration-line") continue;
		const written = filled.get(longhand);
		if (written !== undefined) {
			out += withColorFallback(`${longhand}:${written}${important};`);
		}
	}
	return out;
};

/**
 * One printed declaration with its color fallback written before it, where the
 * target reads no spelling of the color it names. A shorthand lowered into its
 * longhands is several declarations, and each needs its fallback against itself
 * - the shorthand standing between them resets what one written first had said.
 * @param {string} one a printed declaration, ending in `;`
 * @returns {string} the declaration, with any fallback before it
 */
const withColorFallback = (one) => {
	if (!S._colorFallbacksNeeded || !S._transforms.colorFallbacks) return one;
	if (!one.includes("(")) return one;
	// Built from a longhand and its value, so the name before the `:` is there.
	const fallback = colorFallbackDeclaration(one, one.indexOf(":"));
	return fallback === null ? one : fallback + one;
};

// The shorthands whose lowering keeps the shorthand itself, which is the one
// shape a later value can be read off. `inset`, `place-*` and the pair
// shorthands are written as longhands alone, so nothing later writes those.
const LOWERED_SHORTHANDS = new Set(["text-decoration"]);

// The two-longhand and four-side shorthands, and those with `text-decoration`.
const READS_EVERY_PAIR =
	ALLOWS_PLACE_SHORTHAND | ALLOWS_OVERFLOW_TWO_VALUES | ALLOWS_INSET_SHORTHAND;
const READS_EVERY_SHORTHAND =
	READS_EVERY_PAIR |
	ALLOWS_TEXT_DECORATION_COLOR_STYLE |
	ALLOWS_TEXT_DECORATION_THICKNESS;

const TEXT_DECORATION_LENGTH = "text-decoration".length;

/**
 * The longhand declarations a shorthand the target cannot read says, from the
 * shorthand's printed text - the inverse of the merges `mergeBoxLonghands`
 * makes, and refused for the same reasons: a substitution may expand across a
 * slot boundary, and a keyword only some of the longhands take would leave the
 * others alive where the engine drops the shorthand whole.
 * @param {string} text one printed declaration
 * @returns {string | null} the longhands, or null when there is nothing to lower
 */
const expandUnsupportedShorthand = (text) => {
	const reads = S._targetAllows;
	if ((reads & READS_EVERY_SHORTHAND) === READS_EVERY_SHORTHAND) return null;
	const colon = text.indexOf(":");
	// A target reading all but `text-decoration` in full, as Safari 18 is, has
	// one name to lower.
	if (
		(reads & READS_EVERY_PAIR) === READS_EVERY_PAIR &&
		colon !== TEXT_DECORATION_LENGTH
	) {
		return null;
	}
	// A custom property's value is a token stream, not a shorthand's slots, and
	// no name longer than `text-decoration` is one lowered here.
	if (
		colon <= 0 ||
		colon > TEXT_DECORATION_LENGTH ||
		text.charCodeAt(1) === CC_HYPHEN_MINUS
	) {
		return null;
	}
	const property = printedProperty(text, colon);
	const place =
		(S._targetAllows & ALLOWS_PLACE_SHORTHAND) === 0 &&
		PLACE_SHORTHANDS.has(property);
	const pair =
		(S._targetAllows & ALLOWS_OVERFLOW_TWO_VALUES) === 0 &&
		ONE_VALUE_PAIR_SHORTHANDS.has(property);
	const box =
		(S._targetAllows & ALLOWS_INSET_SHORTHAND) === 0 && property === "inset";
	const decoration =
		property === "text-decoration" &&
		((S._targetAllows & ALLOWS_TEXT_DECORATION_COLOR_STYLE) === 0 ||
			(S._targetAllows & ALLOWS_TEXT_DECORATION_THICKNESS) === 0);
	if (!place && !pair && !box && !decoration) return null;
	const end = printedValueEnd(text, colon);
	const value = text.slice(colon + 1, end);
	if (containsSubstitutionFunction(value)) return null;
	if (decoration) {
		return expandTextDecoration(
			value,
			text.startsWith(IMPORTANT, end) ? IMPORTANT : ""
		);
	}
	/** @type {string[] | undefined} */
	let longhands;
	/** @type {string[] | null} */
	let values;
	if (box) {
		longhands = BOX_LONGHANDS.get(property);
		values = expandBox(value, 4);
		// A word no longhand reads drops the shorthand whole, and one longhand alone;
		// a CSS-wide keyword alone is read by every longhand.
		if (
			values !== null &&
			!CSS_WIDE_KEYWORDS.has(toLowerCaseIfNeeded(value)) &&
			slotsUnreadable(property, values)
		) {
			return null;
		}
	} else {
		longhands = PAIR_LONGHANDS.get(property);
		const written = splitPrintedComponents(value);
		// A one-value `overflow` is as old as the property, so only the two-value
		// spelling is one to lower; a `place-*` gives both longhands its one value.
		values =
			written.length === 2
				? written
				: place && written.length === 1
					? [written[0], written[0]]
					: null;
		const unshared = UNSHARED_LONGHAND_KEYWORDS.get(property);
		if (values !== null && unshared !== undefined) {
			for (const slot of values) {
				if (unshared.has(toLowerCaseIfNeeded(slot))) return null;
			}
		}
	}
	if (values === null || longhands === undefined) return null;
	const important = text.startsWith(IMPORTANT, end) ? IMPORTANT : "";
	let out = "";
	for (let i = 0; i < longhands.length; i++) {
		// A longhand's initial has a keyword of its own, as its own print writes it.
		const initial =
			S._transforms.shortenValues &&
			asciiCaseInsensitiveMatch(values[i], "initial")
				? initialKeywordRead(longhands[i])
				: undefined;
		out += withColorFallback(
			`${longhands[i]}:${initial === undefined ? values[i] : initial}${important};`
		);
	}
	return out;
};

// One color function a target may not read, printed with no call of its own
// inside it - a relative color or a `calc()` argument is not one to fold. The
// leading character keeps `--my-lab(1)` from reading as `lab(1)`.
const FALLBACK_COLOR_FUNCTION_RE =
	/(^|[^-\w])(hwb|lab|lch|oklab|oklch|color-mix|color)\(([^()]*)\)/gi;

/**
 * Whether a call named at `at` in a printed value is one of the value's own,
 * rather than text a string, a url, or a name carried on by an escape holds.
 * @param {string} value the declaration's value, as printed
 * @param {number} at where the call's name starts
 * @returns {boolean} true when `at` starts a token of the value
 */
const startsOwnToken = (value, at) => {
	let i = 0;
	while (i < at) {
		const cc = value.charCodeAt(i);
		if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			for (i++; i < value.length && value.charCodeAt(i) !== cc; i++) {
				if (value.charCodeAt(i) === CC_REVERSE_SOLIDUS) i++;
			}
			i++;
		} else if (isIdentCodePoint(cc) || cc === CC_REVERSE_SOLIDUS) {
			const start = i;
			while (i < value.length) {
				const code = value.charCodeAt(i);
				if (code === CC_REVERSE_SOLIDUS) i = skipEscape(value, i);
				else if (isIdentCodePoint(code)) i++;
				else break;
			}
			if (
				value.charCodeAt(i) === CC_LEFT_PARENTHESIS &&
				identNamesUrl(value, start, i)
			) {
				let open = i + 1;
				while (isAsciiWhitespace(value.charCodeAt(open))) open++;
				const quote = value.charCodeAt(open);
				if (quote !== CC_QUOTATION_MARK && quote !== CC_APOSTROPHE) {
					i = consumeTheRemnantsOfABadUrl(value, open);
				}
			}
		} else {
			i++;
		}
	}
	return i === at;
};

// The node each token a color call reads is; any other token it never reads.
/** @type {Map<number, number>} */
const COLOR_TOKEN_TYPES = new Map([
	[TT_IDENTIFIER, NodeType.Ident],
	[TT_HASH, NodeType.Hash],
	[TT_NUMBER, NodeType.Number],
	[TT_PERCENTAGE, NodeType.Percentage],
	[TT_DIMENSION, NodeType.Dimension],
	[TT_COMMA, NodeType.Comma]
]);

/**
 * The components a color call's printed arguments hold.
 * @param {string} text the arguments
 * @returns {ColorPart[]} the components
 */
const readColorParts = (text) => {
	const token = createToken();

	/** @type {ColorPart[]} */
	const whole = [];
	/** @type {ColorPart[][]} */
	const outer = [];
	let parts = whole;
	let spaced = false;
	let pos = 0;
	while (readToken(text, pos, token) !== undefined) {
		const { type, start, end } = token;
		pos = end;
		if (type === TT_WHITESPACE) {
			spaced = true;
			continue;
		}
		if (type === TT_FUNCTION || type === TT_LEFT_PARENTHESIS) {
			/** @type {ColorPart[]} */
			const held = [];
			parts.push(
				type === TT_FUNCTION
					? makeColorPart(
							NodeType.Function,
							text.slice(start, end - 1),
							spaced,
							held
						)
					: makeColorPart(NodeType.SimpleBlock, "(", spaced, held)
			);
			outer.push(parts);
			parts = held;
		} else if (type === TT_RIGHT_PARENTHESIS && outer.length !== 0) {
			parts = /** @type {ColorPart[]} */ (outer.pop());
		} else {
			const known = COLOR_TOKEN_TYPES.get(type);
			parts.push(
				makeColorPart(
					known === undefined ? NodeType.Delim : known,
					text.slice(start, end),
					spaced
				)
			);
		}
		spaced = false;
	}
	return whole;
};

// The name of a call that folds on what it is written over rather than on
// channels of its own, wherever it stands and whatever it holds - the
// arguments are not read here. `color-mix` before `color`, which is its prefix.
const FALLBACK_WHOLE_CALL_RE =
	/(^|[^-\w])(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\(/gi;

// The `from` a relative reference opens with, which is the whole of what makes
// one fold on its origin rather than on channels the author wrote out.
const RELATIVE_ORIGIN_RE = /^\s*from\s/i;

/**
 * A color folded into a fallback, after what stood before the call it replaces.
 * The space a call needed is none a hex needs - the printer writes `0 0#000` -
 * and the fallback has to print as that would.
 * @param {string} before what stood before the call: one character, or none
 * @param {string} color the folded color
 * @returns {string} the two joined
 */
const spliceFallbackColor = (before, color) =>
	color.charCodeAt(0) === CC_NUMBER_SIGN &&
	isAsciiWhitespace(before.charCodeAt(0))
		? color
		: before + color;

/**
 * The same value with every `color-mix()` and relative reference written as the
 * color it names, read over the arguments the author wrote. Substituting each
 * of those for a byte first would round every one into eight bits, and a mix of
 * those bytes is not the color the mix names.
 * @param {string} value the declaration's value, as printed
 * @returns {string | null} the value, or null where none of them folded
 */
const foldWholeColorCalls = (value) => {
	let out = "";
	let from = 0;
	S._wholeCallClipped = false;
	FALLBACK_WHOLE_CALL_RE.lastIndex = 0;
	for (
		let match = FALLBACK_WHOLE_CALL_RE.exec(value);
		match !== null;
		match = FALLBACK_WHOLE_CALL_RE.exec(value)
	) {
		const open = match.index + match[0].length - 1;
		if (!startsOwnToken(value, match.index + match[1].length)) continue;
		const close = closingParenthesis(value, open);
		const inner = value.slice(open + 1, close);
		const fn = asciiLowercaseName(match[2]);
		// Anything else stands as the author wrote it: whether the target reads
		// it is what the pass after this one answers, and this is not here to
		// reopen that.
		if (fn !== "color-mix" && !RELATIVE_ORIGIN_RE.test(inner)) continue;
		const color = minifyPolarColorFunction(
			fn,
			readColorParts(inner),
			(S._targetAllows & ALLOWS_HEX_ALPHA) !== 0,
			true
		);
		if (color === null) continue;
		if (S._fallbackClipped) S._wholeCallClipped = true;
		out +=
			value.slice(from, match.index) +
			parted(
				spliceFallbackColor(match[1], colorText(color)),
				value.slice(close + 1)
			);
		from = close + 1;
		FALLBACK_WHOLE_CALL_RE.lastIndex = from;
	}
	return from === 0 ? null : out + value.slice(from);
};

/**
 * Whether a color function is one some target does not read, so a declaration
 * naming it needs a fallback before it - and a fallback still naming one is no
 * fallback. Only the names `FALLBACK_COLOR_FUNCTION_RE` and
 * `UNREADABLE_COLOR_CALL_RE` match reach here.
 * @param {string} fn the lowercased function name
 * @returns {boolean} true when the target cannot read it
 */
const unreadableColorFunction = (fn) => {
	if (fn === "hwb") return (S._targetAllows & ALLOWS_HWB_COLORS) === 0;
	if (fn === "lab" || fn === "lch") {
		return (S._targetAllows & ALLOWS_LAB_COLORS) === 0;
	}
	if (fn === "oklab" || fn === "oklch") {
		return (S._targetAllows & ALLOWS_OKLAB_COLORS) === 0;
	}
	if (fn === "color") return (S._targetAllows & ALLOWS_COLOR_FUNCTION) === 0;
	if (fn === "color-mix") return (S._targetAllows & ALLOWS_COLOR_MIX) === 0;
	return (S._targetAllows & ALLOWS_LIGHT_DARK) === 0;
};

// The name of any color function a target may not read, wherever it stands -
// the arguments are not read here, so one holding a call of its own still
// matches. `color-mix` before `color`, which is its prefix.
const UNREADABLE_COLOR_CALL_RE =
	/(^|[^-\w])(hwb|lab|lch|oklab|oklch|color-mix|color|light-dark)\(/gi;

/**
 * A box value's fallback with the sides its `{1,4}` notation implies left out,
 * as a pass over the fallback would leave them out. Only where each side is one
 * plain token, which the printer parts with a space.
 * @param {string} head the declaration up to and including its `:`
 * @param {string} value the fallback's value
 * @returns {string} the value, collapsed where it can be
 */
const collapsedBoxFallback = (head, value) => {
	if (!BOX_SHORTHANDS.has(asciiLowercaseName(head.slice(0, -1)))) return value;
	const match = /^([^("'\\/!;]+?)(!important)?(;?)$/i.exec(value);
	if (match === null) return value;
	// The printer writes a hash against what is before it.
	const box = collapseBox(match[1].split(/ |(?=#)/));
	return box === null
		? value
		: `${box.join(" ").replace(/ #/g, "#")}${match[2] || ""}${match[3]}`;
};

/**
 * The declaration to write before one whose value names a color function the
 * target cannot read: the same declaration with every such color written in a
 * spelling it does read. Null where there is none to write.
 *
 * A fallback still naming a function the target cannot read is no fallback - the
 * engine drops it just as it drops the declaration it stands before - so a color
 * this cannot fold whole (a relative color, an argument holding a `calc()`, one
 * nested in a `color-mix()`) leaves the declaration alone rather than adding
 * bytes nothing reads.
 * @param {string} text one printed declaration
 * @param {number} colon where its `:` sits
 * @returns {string | null} the fallback declaration, or null
 */
const colorFallbackDeclaration = (text, colon) => {
	// A custom property's value is handed back as written, and holds no
	// declaration of its own to stand before.
	if (text.charCodeAt(1) === CC_HYPHEN_MINUS) return null;
	// Where a name is read and no color is, the color would be read as a name.
	if (neverReads(printedProperty(text, colon), COLOR_READING_PROPERTIES)) {
		return null;
	}
	const value = text.slice(colon + 1);
	// `list-style` takes a color only inside an image.
	if (
		printedProperty(text, colon) === "list-style" &&
		splitPrintedComponents(value).some(readsColorCall)
	) {
		return null;
	}
	// A value reached through a substitution is invalid at computed-value time
	// when what it substitutes is unreadable - which is `unset`, not the earlier
	// declaration - so a pair standing before one is bytes nothing ever reads.
	if (containsSubstitutionFunction(value)) return null;
	// The calls that fold on what they are written over go first, while their
	// arguments are still the author's: the pass after this one reaches only
	// what holds no call of its own, so it would read bytes this left behind.
	const outer = foldWholeColorCalls(value);
	let folded = outer !== null;
	let clipped = folded && S._wholeCallClipped;
	const written = (outer === null ? value : outer).replace(
		FALLBACK_COLOR_FUNCTION_RE,
		/**
		 * Writes one color call the target can't read as a fallback it can.
		 * @param {string} whole the call and the character before it
		 * @param {string} before the character before the call
		 * @param {string} name the function's name
		 * @param {string} inner the call's arguments
		 * @param {number} at the offset of the match
		 * @param {string} all the value
		 * @returns {string} the value to write in its place
		 */
		(whole, before, name, inner, at, all) => {
			const fn = asciiLowercaseName(name);
			if (!unreadableColorFunction(fn)) return whole;
			if (!startsOwnToken(all, at + before.length)) return whole;
			const color = minifyPolarColorFunction(
				fn,
				readColorParts(inner),
				(S._targetAllows & ALLOWS_HEX_ALPHA) !== 0,
				true
			);
			if (color === null) return whole;
			if (S._fallbackClipped) clipped = true;
			folded = true;
			return parted(
				spliceFallbackColor(before, colorText(color)),
				all.slice(at + whole.length)
			);
		}
	);
	if (!folded) return null;
	UNREADABLE_COLOR_CALL_RE.lastIndex = 0;
	for (
		let match = UNREADABLE_COLOR_CALL_RE.exec(written);
		match !== null;
		match = UNREADABLE_COLOR_CALL_RE.exec(written)
	) {
		if (
			unreadableColorFunction(asciiLowercaseName(match[2])) &&
			startsOwnToken(written, match.index + match[1].length)
		) {
			return null;
		}
	}
	const head = text.slice(0, colon + 1);
	const srgb = head + collapsedBoxFallback(head, written);
	// A color sRGB cannot show was clamped to reach that hex, so where the target
	// reads `color()` the wider gamut goes between the two: the hex for an engine
	// reading neither, this for one without the Lab family, the author's for rest.
	if (!clipped || (S._targetAllows & ALLOWS_COLOR_FUNCTION) === 0) return srgb;
	const wide = wideGamutFallback(value);
	return wide === null ? srgb : `${srgb}${head}${wide}`;
};

/**
 * The same value with every color the target cannot read written as the
 * `color(display-p3 ...)` naming it, or null where any of them is one P3 cannot
 * show either - a partial wide-gamut fallback would paint some channels right
 * and clamp the rest.
 * @param {string} value the declaration's value, as printed
 * @returns {string | null} the value, or null
 */
const wideGamutFallback = (value) => {
	let withinGamut = true;
	const written = value.replace(
		FALLBACK_COLOR_FUNCTION_RE,
		/**
		 * Clamps one wide-gamut color call into sRGB.
		 * @param {string} whole the call and the character before it
		 * @param {string} before the character before the call
		 * @param {string} name the function's name
		 * @param {string} inner the call's arguments
		 * @param {number} at the offset of the match
		 * @returns {string} the value to write in its place
		 */
		(whole, before, name, inner, at) => {
			const fn = asciiLowercaseName(name);
			if (!unreadableColorFunction(fn)) return whole;
			if (!startsOwnToken(value, at + before.length)) return whole;
			const read = minifyPolarColorFunction(
				fn,
				readColorParts(inner),
				(S._targetAllows & ALLOWS_HEX_ALPHA) !== 0,
				true
			);
			/* istanbul ignore if -- @preserve: the sRGB pass above folded every one
			   of these and returned before this where any of them declined, so the
			   same call cannot answer differently here */
			if (read === null) return whole;
			const wide = wideGamutColor(
				/** @type {number[]} */ (S._fallbackChannels),
				S._fallbackAlpha
			);
			if (wide === null) {
				withinGamut = false;
				return whole;
			}
			return before + wide;
		}
	);
	return withinGamut ? written : null;
};

/**
 * Whether a `light-dark()` half may be a color, or an image where the property
 * reads one. An engine drops a declaration holding any other; a `var()` keeps it.
 * @param {CssPath} path the accessor
 * @param {Node[]} half the half's components
 * @param {boolean} images whether the property reads images, `none` among them
 * @returns {boolean} true where it may be
 */
const maybeSchemeValue = (path, half, images) => {
	if (
		half.some((node) => {
			const type = path.type(node);
			return (
				type === NodeType.Function ||
				type === NodeType.Url ||
				type === NodeType.SimpleBlock
			);
		})
	) {
		return true;
	}
	if (half.length !== 1) return false;
	const type = path.type(half[0]);
	if (type !== NodeType.Hash && type !== NodeType.Ident) return false;
	const value = unescapeIdentifier(/** @type {string} */ (path.value(half[0])));
	if (type === NodeType.Hash) return readsColor(`#${value}`);
	// An escaped `#` opens a name, so no hex color is there.
	return (
		(readsColor(value) && value.charCodeAt(0) !== CC_NUMBER_SIGN) ||
		(images && asciiLowercaseName(value) === "none")
	);
};

/**
 * Whether a value names a color function no target reads, wherever it stands.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes the value's nodes
 * @returns {boolean} true when one of them is there
 */
const namesUnreadableColor = (path, nodes) =>
	nodes.some((node) => {
		const type = path.type(node);
		if (type !== NodeType.Function) {
			return (
				type === NodeType.SimpleBlock &&
				namesUnreadableColor(path, path.children(node))
			);
		}
		const name = asciiLowercaseName(unescapeIdentifier(path.name(node)));
		return (
			(TARGETED_COLOR_FUNCTIONS.has(name) && unreadableColorFunction(name)) ||
			namesUnreadableColor(path, path.children(node))
		);
	});

// The color functions `unreadableColorFunction` answers for.
const TARGETED_COLOR_FUNCTIONS = new Set([
	"hwb",
	"lab",
	"lch",
	"oklab",
	"oklch",
	"color-mix",
	"color",
	"light-dark"
]);

// The two orders `lightDarkToggle` writes the pair in, which is what tells a
// block this wrote from one an author happened to name the same property in.
const LIGHT_DARK_WRITTEN = `${LIGHT_PROPERTY}:initial;${DARK_PROPERTY}:`;
const LIGHT_DARK_WRITTEN_DARK = `${LIGHT_PROPERTY}:;${DARK_PROPERTY}:initial`;

/**
 * The two toggle declarations one `color-scheme` value says, or null where this
 * cannot tell which scheme it names - a substitution, or a keyword the spec has
 * not given yet. `only` narrows how the scheme is chosen, not which one.
 * @param {string} value the `color-scheme` value, as printed
 * @returns {{ toggle: string, flip: boolean } | null} the declarations and whether the scheme follows the user's preference, or null
 */
const lightDarkToggle = (value) => {
	let light = false;
	let dark = false;
	for (const one of splitTopLevelSpaces(value)) {
		const word = toLowerCaseIfNeeded(one);
		// `only` narrows how the scheme is chosen, not which one it is; `normal` is
		// the scheme an element with no other answer uses, which is the light one -
		// and stating it is how a descendant takes back an ancestor's.
		if (word === "only" || word === "normal") continue;
		if (word === "light") light = true;
		else if (word === "dark") dark = true;
		else return null;
	}
	const toggle =
		dark && !light
			? `${LIGHT_PROPERTY}:;${DARK_PROPERTY}:initial;`
			: `${LIGHT_PROPERTY}:initial;${DARK_PROPERTY}:;`;
	// Naming both is what hands the choice to the user's own preference, which is
	// the one case a second rule has to answer.
	return { toggle, flip: light && dark };
};

/**
 * Where a block's printed declarations take the `light-dark()` toggle: in front
 * of the first ranked one where they stand in rank order, which is where
 * `_declarationOrder` moves a custom property, and else at the end.
 * @param {string} body the block's printed declarations
 * @returns {number} the offset to write the toggle at, or -1 for the end
 */
const toggleOffset = (body) => {
	const ranks = getDeclarationRanks();
	let first = -1;
	let previous = -1;
	let start = 0;
	let depth = 0;
	let quote = 0;
	for (let i = 0; i <= body.length; i++) {
		const code = body.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
			continue;
		}
		if (quote !== 0) {
			if (code === quote) quote = 0;
			continue;
		}
		if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (
			code === CC_LEFT_PARENTHESIS ||
			code === CC_LEFT_SQUARE ||
			code === CC_LEFT_CURLY
		) {
			depth++;
		} else if (
			code === CC_RIGHT_PARENTHESIS ||
			code === CC_RIGHT_SQUARE ||
			code === CC_RIGHT_CURLY
		) {
			depth--;
		} else if (i === body.length || (code === CC_SEMICOLON && depth === 0)) {
			const colon = body.indexOf(":", start);
			if (colon <= start || colon >= i) return -1;
			const property = toLowerCaseIfNeeded(body.slice(start, colon));
			const rank = property.startsWith("--") ? -1 : ranks.get(property);
			if (rank === undefined || rank < previous) return -1;
			if (rank !== -1 && first === -1) first = start;
			previous = rank;
			start = i + 1;
		}
	}
	return first;
};

/**
 * Whether a block's printed body ends in a rule, which no `;` parts from what
 * follows, rather than in a declaration.
 * @param {string} body the block's printed body
 * @returns {boolean} true when it does
 */
const endsInRule = (body) => {
	if (body.charCodeAt(body.length - 1) !== CC_RIGHT_CURLY) return false;
	let start = 0;
	let depth = 0;
	let quote = 0;
	for (let i = 0; i < body.length; i++) {
		const code = body.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (quote !== 0) {
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (
			code === CC_LEFT_PARENTHESIS ||
			code === CC_LEFT_SQUARE ||
			code === CC_LEFT_CURLY
		) {
			depth++;
		} else if (
			code === CC_RIGHT_PARENTHESIS ||
			code === CC_RIGHT_SQUARE ||
			code === CC_RIGHT_CURLY
		) {
			depth--;
			// A custom property's value may be a block, and its `;` ends it.
			if (
				depth === 0 &&
				code === CC_RIGHT_CURLY &&
				!body.startsWith("--", start)
			) {
				start = i + 1;
			}
		} else if (code === CC_SEMICOLON && depth === 0) {
			start = i + 1;
		}
	}
	return start === body.length;
};

// The `color-scheme` a block sets, wherever it stands in it. Read from the
// composed text: what a rule sets is what it wrote, and the value is one
// component list.
const COLOR_SCHEME_RE = /(?:^|[;{}])color-scheme:([^;{}]*)/i;

// A vendor's pseudo-element, which an engine of that vendor may read whatever
// the data says.
const VENDOR_PSEUDO_RE = /^::?-(?:webkit|moz|ms|o)-./;

// The pseudo-elements CSS 2 spelled with one colon, which engines still read so.
const LEGACY_PSEUDO_ELEMENT_NAMES_RE =
	/^:(?:before|after|first-line|first-letter)$/;

/**
 * Whether a selector list names a pseudo the data knows no engine to parse,
 * outside a forgiving selector list.
 * @param {string} list a printed selector list
 * @returns {boolean} true when it does
 */
const namesUnknownPseudo = (list) => {
	let unknown = false;
	let invalidElement = false;
	let depth = 0;
	let selectorDepth = 0;
	let selectorArguments = false;
	let quote = 0;
	for (let i = 0; i < list.length; i++) {
		const code = list.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (quote !== 0) {
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (code === CC_LEFT_PARENTHESIS || code === CC_LEFT_SQUARE) {
			if (depth !== 0 || !selectorArguments || code === CC_LEFT_SQUARE) {
				depth++;
			} else {
				selectorDepth++;
			}
			selectorArguments = false;
		} else if (code === CC_RIGHT_PARENTHESIS || code === CC_RIGHT_SQUARE) {
			if (depth !== 0) {
				depth--;
			} else if (code === CC_RIGHT_PARENTHESIS && selectorDepth > 0) {
				selectorDepth--;
			}
		} else if (code === CC_COLON && depth === 0) {
			const element = list.charCodeAt(i + 1) === CC_COLON;
			let end = i + (element ? 2 : 1);
			while (end < list.length && isIdentCodePoint(list.charCodeAt(end))) end++;
			const name = list.slice(i, end).toLowerCase();
			const spelling =
				list.charCodeAt(end) === CC_LEFT_PARENTHESIS ? `${name}(` : name;
			const table = getSelectorSupportedFrom();
			const known =
				table.has(spelling) ||
				(LEGACY_PSEUDO_ELEMENT_NAMES_RE.test(name) &&
					table.has(`:${spelling}`));
			// A single colon does not spell a modern pseudo-element.
			if (!element && !known && table.has(`:${spelling}`)) {
				invalidElement = true;
			}
			if (
				selectorDepth !== 0 &&
				(element || LEGACY_PSEUDO_ELEMENT_NAMES_RE.test(name))
			) {
				invalidElement = true;
			}
			if (!known && !(element && VENDOR_PSEUDO_RE.test(name))) unknown = true;
			selectorArguments =
				spelling === ":not(" ||
				spelling === ":has(" ||
				spelling === ":nth-child(" ||
				spelling === ":nth-last-child(";
			i = end - 1;
		}
	}
	return invalidElement || unknown;
};

// What a print reports where lowering nested rules would outgrow the bound
// `spendExpansion` keeps: each `&` writes the whole parent out again.
const NESTING_LEFT_NESTED =
	"CSS minification: writing every nested rule out would grow the stylesheet past its size bound, so some are left nested";

// The group rules a style rule may hold whose blocks read the same with the
// style rule inside them. `@scope` gives `&` a meaning of its own.
const HOISTED_AT_RULES = new Set([
	"container",
	"layer",
	"media",
	"starting-style",
	"supports"
]);

// The at-rule whose rules are keyframes, which nest nothing.
const KEYFRAMES_RE = /^(?:-\w+-)?keyframes$/;

/**
 * One selector of a rule's list, as its nodes in the prelude.
 * @typedef {object} NestedSelector
 * @property {Node[]} nodes its nodes, no whitespace around them
 * @property {number} named how often it names the parent, as `&` at any depth
 * @property {boolean} relative whether it opens on a combinator
 */

/**
 * A rule's selector list, as the rules written in it read their parent.
 * @typedef {object} NestingParent
 * @property {number} listStart where the list starts in the flat buffer
 * @property {number} listLength how many nodes it holds
 * @property {number} length how much text the list is, at most
 * @property {number} nodesLength how much text `nodes` is, at most
 * @property {Node[]} nodes the parent as one complex selector, or its list
 * @property {boolean} single whether `nodes` is one complex selector `&` may stand for
 * @property {boolean} compound whether `nodes` is one compound
 * @property {boolean} typed whether `nodes` opens on a type selector
 * @property {boolean} unknown whether it names a pseudo no engine is known to read
 * @property {boolean} prefixed whether it names a pseudo a target reads under a vendor's name
 * @property {boolean} invalid whether a selector of it is invalid, and with it what it holds
 */

/**
 * @param {number} code a delim's character
 * @returns {boolean} whether it is a combinator
 */
const isCombinator = (code) =>
	code === CC_GREATER_THAN_SIGN || code === CC_PLUS_SIGN || code === CC_TILDE;

/**
 * How often a selector's nodes name the parent, inside a function or block too.
 * @param {Node[]} nodes the nodes
 * @returns {number} how many are `&`
 */
const countAmpersands = (nodes) => {
	let count = 0;
	for (const node of nodes) {
		const type = T._types[node];
		if (type === NodeType.Delim) {
			if (delimCode(node) === CC_AMPERSAND) count++;
		} else if (type === NodeType.Function || type === NodeType.SimpleBlock) {
			count += countAmpersands(materializeList(node));
		}
	}
	return count;
};

/**
 * Whether a test holds for a pseudo a selector list names, by its source.
 * @param {Node[]} nodes the list's nodes
 * @param {(pseudo: string) => boolean} test the test
 * @returns {boolean} true when it holds for one
 */
const somePseudo = (nodes, test) => {
	for (let i = 0; i < nodes.length; i++) {
		if (T._types[nodes[i]] !== NodeType.Colon) continue;
		const start = T._starts[nodes[i]];
		if (T._types[nodes[i + 1]] === NodeType.Colon) i++;
		i++;
		if (test(S._input.slice(start, T._ends[nodes[i]]))) return true;
	}
	return false;
};

/**
 * @param {Node[]} nodes a selector's nodes
 * @returns {boolean} whether an attribute selector in it takes the `s` flag, which some engine reads as invalid
 */
const readsCaseSensitively = (nodes) =>
	nodes.some((node) => {
		if (T._types[node] !== NodeType.SimpleBlock) return false;
		const held = materializeList(node).filter(
			(one) =>
				T._types[one] !== NodeType.Whitespace &&
				T._types[one] !== NodeType.Comment
		);
		const flag = held[held.length - 1];
		// `[a=b s]`, where `[s]`, `[a=s]` and `[n|s]` hold no value before it.
		return (
			held.length > 2 &&
			T._types[flag] === NodeType.Ident &&
			(T._types[held[held.length - 2]] === NodeType.String ||
				T._types[held[held.length - 2]] === NodeType.Ident) &&
			/^s$/i.test(S._input.slice(T._starts[flag], T._ends[flag]))
		);
	});

/**
 * Whether a selector names a pseudo-element, which `&` never stands for.
 * @param {string} pseudo a pseudo's source, its colons included
 * @returns {boolean} true when it is one
 */
const isPseudoElement = (pseudo) =>
	pseudo.startsWith("::") ||
	LEGACY_PSEUDO_ELEMENTS.has(pseudo.slice(1).toLowerCase());

/**
 * @param {Node} node a node
 * @returns {boolean} whether it is a number, with or without a unit
 */
const isNumeric = (node) => {
	const type = T._types[node];
	return (
		type === NodeType.Number ||
		type === NodeType.Percentage ||
		type === NodeType.Dimension
	);
};

/**
 * What a `[...]` in a selector holds, no whitespace around its matcher.
 * @param {Node[]} nodes the nodes in it
 * @returns {string} the text
 */
const attributeText = (nodes) => {
	let text = "";
	for (let i = 0; i < nodes.length; i++) {
		if (T._types[nodes[i]] !== NodeType.Whitespace) {
			text += printedSource(nodes[i]);
		} else if (
			i !== 0 &&
			i + 1 !== nodes.length &&
			T._types[nodes[i - 1]] !== NodeType.Delim &&
			T._types[nodes[i + 1]] !== NodeType.Delim
		) {
			text += " ";
		}
	}
	return text;
};

/**
 * Whether a node may stand at `at` in a selector: the name a `.`, `:` or `#`
 * needs follows it, and no type selector follows another simple selector.
 * @param {Node[]} nodes the selector's nodes
 * @param {number} at the node's index
 * @returns {boolean} false where it makes the selector invalid
 */
const isValidSelectorNode = (nodes, at) => {
	const node = nodes[at];
	const next = at + 1 < nodes.length ? nodes[at + 1] : 0;
	const nextType = next === 0 ? 0 : T._types[next];
	let closes = false;
	switch (T._types[node]) {
		case NodeType.Delim: {
			const code = delimCode(node);
			if (code === CC_FULL_STOP) return nextType === NodeType.Ident;
			if (isCombinator(code)) {
				// No combinator follows another.
				const after = at + (nextType === NodeType.Whitespace ? 2 : 1);
				return after >= nodes.length || !isCombinator(delimCode(nodes[after]));
			}
			if (code === CC_ASTERISK || code === CC_VERTICAL_LINE) return true;
			if (code !== CC_AMPERSAND) return false;
			closes = true;
			break;
		}
		case NodeType.Colon:
			return (
				nextType === NodeType.Ident ||
				nextType === NodeType.Function ||
				(nextType === NodeType.Colon &&
					(at === 0 || T._types[nodes[at - 1]] !== NodeType.Colon))
			);
		case NodeType.Hash:
			return A.flag(Flag.id, node);
		case NodeType.SimpleBlock: {
			if (S._input.charCodeAt(T._starts[node]) !== CC_LEFT_SQUARE) return false;
			const held = materializeList(node);
			if (held.some(isNumeric) || !isAttributeSelector(attributeText(held))) {
				return false;
			}
			closes = true;
			break;
		}
		case NodeType.Function:
			// Only a pseudo's name opens one.
			if (at === 0 || T._types[nodes[at - 1]] !== NodeType.Colon) return false;
			closes = true;
			break;
		case NodeType.Number:
		case NodeType.Percentage:
		case NodeType.Dimension:
		case NodeType.AtKeyword:
		case NodeType.CDO:
		case NodeType.CDC:
		case NodeType.BadString:
		case NodeType.BadUrl:
		case NodeType.String:
		case NodeType.Url:
		case NodeType.Semicolon:
		case NodeType.RightParenthesis:
		case NodeType.RightSquareBracket:
		case NodeType.RightCurlyBracket:
			return false;
	}
	if (!closes || nextType === NodeType.Ident) return !closes;
	const code = delimCode(next);
	return (
		code !== CC_ASTERISK &&
		// `||` is a combinator, a lone `|` opens a type.
		(code !== CC_VERTICAL_LINE || delimCode(nodes[at + 2]) === CC_VERTICAL_LINE)
	);
};

/**
 * Leaves out the selectors that match only through a class or an id
 * `unusedSymbols` names, unless every one does.
 * @param {NestedSelector[]} selectors a rule's selectors
 * @returns {NestedSelector[]} those that may match
 */
const usedSelectors = (selectors) => {
	const unused = /** @type {Set<string>} */ (S._unusedSymbols);
	const used = selectors.filter(
		({ nodes }) =>
			!nodes.some((node, i) => {
				const type = T._types[node];
				const named =
					type === NodeType.Hash ||
					(type === NodeType.Ident &&
						i !== 0 &&
						delimCode(nodes[i - 1]) === CC_FULL_STOP);
				return (
					named &&
					unused.has(
						unescapeIdentifier(
							printedSource(node).slice(type === NodeType.Hash ? 1 : 0)
						)
					)
				);
			})
	);
	return used.length === 0 ? selectors : used;
};

/**
 * Reads a rule's prelude as a selector list.
 * @param {Node} rule the rule
 * @returns {NestedSelector[] | null} its selectors, null where one is invalid
 */
const readSelectors = (rule) => {
	const list = materializeList(rule);
	/** @type {NestedSelector[]} */
	const selectors = [];
	let from = 0;
	for (let i = 0; i <= list.length; i++) {
		if (i !== list.length && T._types[list[i]] !== NodeType.Comma) continue;
		let to = i;
		while (from < to && T._types[list[from]] === NodeType.Whitespace) from++;
		while (from < to && T._types[list[to - 1]] === NodeType.Whitespace) to--;
		if (from === to || isCombinator(delimCode(list[to - 1]))) return null;
		const nodes = list.slice(from, to);
		for (let k = 0; k < nodes.length; k++) {
			if (!isValidSelectorNode(nodes, k)) return null;
		}
		selectors.push({
			nodes,
			named: countAmpersands(nodes),
			relative: isCombinator(delimCode(nodes[0]))
		});
		from = i + 1;
	}
	return S._unusedSymbols === null ? selectors : usedSelectors(selectors);
};

/**
 * Whether a selector is one compound: no combinator parts it.
 * @param {Node[]} nodes the selector's nodes
 * @returns {boolean} true when it is
 */
const isCompound = (nodes) => {
	for (const node of nodes) {
		if (
			T._types[node] === NodeType.Whitespace ||
			isCombinator(delimCode(node))
		) {
			return false;
		}
	}
	return true;
};

/**
 * @param {Node[]} nodes a selector's nodes
 * @returns {boolean} whether it opens on a type selector or `*`
 */
const opensOnType = (nodes) => {
	if (T._types[nodes[0]] === NodeType.Ident) return true;
	const code = delimCode(nodes[0]);
	return code === CC_ASTERISK || code === CC_VERTICAL_LINE;
};

// What writing the parent once adds around it, at most: `:not(:not())` and a space.
const REFERENCE_LENGTH = 16;

// How much text a nested rule's selectors may take written out.
const LONGEST_LOWERED = 1 << 16;

/**
 * @param {NestingParent} parent a parent
 * @returns {Node[]} it as one simple selector, which forgives what its list may hold
 */
const wrapParent = (parent) =>
	parent.unknown
		? makePseudo("not", makePseudo("not", parent.nodes))
		: makePseudo("is", parent.nodes);

/**
 * @param {Node[]} nodes a selector's nodes, or a function's
 * @param {number} at a node's index
 * @returns {boolean} whether the node is the first of its compound
 */
const opensCompound = (nodes, at) => {
	if (at === 0) return true;
	const type = T._types[nodes[at - 1]];
	return (
		type === NodeType.Whitespace ||
		type === NodeType.Comma ||
		isCombinator(delimCode(nodes[at - 1]))
	);
};

/**
 * Whether the parent may stand for an `&` as it is, not in `:is()`.
 * @param {Node[]} nodes the nodes around the `&`
 * @param {number} at the index of the `&`
 * @param {NestingParent} parent the parent
 * @param {boolean} leads whether the `&` may open the whole selector
 * @returns {boolean} true when it reads the same bare
 */
const standsBare = (nodes, at, parent, leads) => {
	if (!parent.single || !(parent.compound || (leads && at === 0))) return false;
	if (parent.typed && !opensCompound(nodes, at)) return false;
	// `&` and what follows it part by themselves, but for a name or a `(`.
	if (at + 1 === nodes.length) return true;
	const next = nodes[at + 1];
	switch (T._types[next]) {
		case NodeType.Whitespace:
		case NodeType.Comma:
		case NodeType.Colon:
		case NodeType.Hash:
			return true;
		case NodeType.SimpleBlock:
			return S._input.charCodeAt(T._starts[next]) === CC_LEFT_SQUARE;
		case NodeType.Delim: {
			const code = delimCode(next);
			return (
				isCombinator(code) ||
				code === CC_FULL_STOP ||
				(code === CC_AMPERSAND && !parent.typed)
			);
		}
		default:
			return false;
	}
};

/**
 * Writes the parent for each `&` in nodes.
 * @param {Node[]} nodes a selector's nodes, or a function's
 * @param {NestingParent} parent the parent
 * @param {boolean} leads whether the first node opens the whole selector
 * @returns {Node[]} the nodes, each function naming the parent copied
 */
const substituteParent = (nodes, parent, leads) => {
	/** @type {Node[]} */
	const out = [];
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		const type = T._types[node];
		if (delimCode(node) === CC_AMPERSAND) {
			// `*&` of a type selector is that selector, unless it names a namespace.
			const universal =
				i !== 0 &&
				delimCode(nodes[i - 1]) === CC_ASTERISK &&
				parent.typed &&
				parent.compound &&
				S._transforms.shortenSelectors &&
				delimCode(parent.nodes[0]) !== CC_VERTICAL_LINE &&
				(parent.nodes.length === 1 ||
					delimCode(parent.nodes[1]) !== CC_VERTICAL_LINE) &&
				opensCompound(nodes, i - 1);
			if (universal) out.pop();
			const written =
				universal || standsBare(nodes, i, parent, leads)
					? parent.nodes
					: wrapParent(parent);
			for (const one of written) out.push(one);
		} else if (type === NodeType.Function || type === NodeType.SimpleBlock) {
			const held = materializeList(node);
			if (countAmpersands(held) === 0) {
				out.push(node);
				continue;
			}
			out.push(copyContainer(node, substituteParent(held, parent, false)));
		} else {
			out.push(node);
		}
	}
	return out;
};

/**
 * How much text a rule's prelude is.
 * @param {Node} rule the rule
 * @returns {number} its length
 */
const preludeLength = (rule) => {
	const length = T._listLengths[rule];
	if (length === 0) return 0;
	const start = T._listStarts[rule];
	return (
		T._ends[T._listItems[start + length - 1]] - T._starts[T._listItems[start]]
	);
};

/**
 * @param {Node[]} nodes nodes
 * @param {NestedSelector[]} selectors the selectors to add, parted by commas
 * @returns {void}
 */
const pushSelectors = (nodes, selectors) => {
	for (let i = 0; i < selectors.length; i++) {
		if (i !== 0) nodes.push(makeAdded(NodeType.Comma, ","));
		for (const node of selectors[i].nodes) nodes.push(node);
	}
};

/**
 * Whether a target reads a pseudo only under a vendor's name.
 * @param {string} pseudo the pseudo's source, its colons included
 * @returns {boolean} true when one does
 */
const needsPrefix = (pseudo) =>
	neededPrefixes(
		PREFIXED_SELECTORS,
		pseudo.replace(/^::?/, "").toLowerCase()
	) !== null;

/**
 * Collects the vendor names the pseudos in the functions a lowering made need,
 * which a prefix copy reads past.
 * @param {Node[]} nodes the nodes of a written list
 * @param {boolean} made whether they stand in such a function
 * @param {Set<string>} vendors the vendors, as `-webkit-`, added to
 * @returns {void}
 */
const collectVendors = (nodes, made, vendors) => {
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		const type = T._types[node];
		if (type === NodeType.Function) {
			collectVendors(
				materializeList(node),
				made || T._starts[node] >= S._addedSource,
				vendors
			);
		} else if (
			made &&
			type === NodeType.Ident &&
			i !== 0 &&
			T._types[nodes[i - 1]] === NodeType.Colon
		) {
			const needed = neededPrefixes(
				PREFIXED_SELECTORS,
				printedSource(node).toLowerCase()
			);
			if (needed === null) continue;
			for (const spelling of needed) {
				vendors.add(spelling.slice(0, spelling.indexOf("-", 1) + 1));
			}
		}
	}
};

/**
 * Copies a written list with each pseudo a vendor names under that name.
 * @param {Node[]} nodes the nodes
 * @param {string} vendor the vendor, as `-webkit-`
 * @returns {Node[]} the copy
 */
const respellVendor = (nodes, vendor) =>
	nodes.map((node, i) => {
		const type = T._types[node];
		if (type === NodeType.Function) {
			return copyContainer(node, respellVendor(materializeList(node), vendor));
		}
		if (
			type !== NodeType.Ident ||
			i === 0 ||
			T._types[nodes[i - 1]] !== NodeType.Colon
		) {
			return node;
		}
		const needed = neededPrefixes(
			PREFIXED_SELECTORS,
			printedSource(node).toLowerCase()
		);
		if (needed === null) return node;
		for (const spelling of needed) {
			if (!spelling.startsWith(vendor)) continue;
			const text = `${spelling}\n`;
			const held = S._input.indexOf(text, S._addedSource);
			const start = held === -1 ? appendSource(text) : held;
			return makeLeaf(NodeType.Ident, start, start + spelling.length);
		}
		return node;
	});

/**
 * Reads a rule's own selector list as the parent of the rules in it.
 * @param {Node} rule the rule
 * @param {NestedSelector[] | null} selectors its selectors, null where one is invalid
 * @returns {NestingParent} the parent
 */
const ownParent = (rule, selectors) => {
	const listStart = T._listStarts[rule];
	const listLength = T._listLengths[rule];
	const length = preludeLength(rule);
	// A rule no other holds relates to nothing, so its combinator leads nowhere.
	if (selectors === null || selectors.some((one) => one.relative)) {
		return {
			listStart,
			listLength,
			length,
			nodesLength: 0,
			nodes: [],
			single: false,
			compound: false,
			typed: false,
			unknown: false,
			prefixed: false,
			invalid: true
		};
	}
	/** @type {Node[]} */
	const nodes = [];
	pushSelectors(nodes, selectors);
	const single = selectors.length === 1 && !somePseudo(nodes, isPseudoElement);
	return {
		listStart,
		listLength,
		length,
		nodesLength: length,
		nodes,
		single,
		compound: single && isCompound(nodes),
		typed: single && opensOnType(nodes),
		unknown:
			somePseudo(nodes, namesUnknownPseudo) || readsCaseSensitively(nodes),
		prefixed: S._prefixing !== null && somePseudo(nodes, needsPrefix),
		invalid: false
	};
};

/**
 * Writes a nested rule's selector list out against its parent's.
 * @param {Node} rule the nested rule
 * @param {NestedSelector[]} selectors its selectors
 * @param {NestingParent} parent the parent
 * @returns {NestingParent} the list, as the rules in the nested one read it
 */
const resolveParent = (rule, selectors, parent) => {
	/** @type {Node[]} */
	const list = [];
	for (let i = 0; i < selectors.length; i++) {
		if (i !== 0) list.push(makeAdded(NodeType.Comma, ","));
		const { nodes, named, relative } = selectors[i];
		if (named === 0 || relative) {
			for (const node of parent.single ? parent.nodes : wrapParent(parent)) {
				list.push(node);
			}
			if (!relative) list.push(makeAdded(NodeType.Whitespace, " "));
		}
		for (const node of named !== 0
			? substituteParent(nodes, parent, true)
			: nodes) {
			list.push(node);
		}
	}
	const unknown =
		parent.unknown || somePseudo(materializeList(rule), namesUnknownPseudo);
	const listStart = appendList(list);
	const length = textLength(list);
	let nodesLength = length;
	let single = selectors.length === 1 && !somePseudo(list, isPseudoElement);
	let nodes = list;
	// A list each selector of which the parent leads is one complex selector to
	// the rules in it, so the parent does not double with every level.
	if (
		selectors.length !== 1 &&
		!unknown &&
		selectors.every(
			(one) => one.named === 0 && !one.relative && isCompound(one.nodes)
		)
	) {
		single = true;
		nodes = [...(parent.single ? parent.nodes : wrapParent(parent))];
		nodes.push(makeAdded(NodeType.Whitespace, " "));
		/** @type {Node[]} */
		const own = [];
		pushSelectors(own, selectors);
		nodes.push(...makePseudo("is", own));
		nodesLength = textLength(nodes);
	}
	return {
		listStart,
		listLength: list.length,
		length,
		nodesLength,
		nodes,
		single,
		compound: single && isCompound(nodes),
		typed: single && opensOnType(nodes),
		unknown,
		prefixed:
			parent.prefixed ||
			(S._prefixing !== null && somePseudo(materializeList(rule), needsPrefix)),
		invalid: false
	};
};

/**
 * Copies an at-rule around other rules.
 * @param {Node} atRule the at-rule
 * @param {Node[]} declarations its declarations
 * @param {Node[]} rules its rules
 * @returns {Node} the copy
 */
const copyAtRule = (atRule, declarations, rules) => {
	const copy = makeContainer(
		NodeType.AtRule,
		T._starts[atRule],
		T._ends[atRule]
	);
	T._flags[copy] = T._flags[atRule];
	T._aux0[copy] = T._aux0[atRule];
	T._aux1[copy] = T._aux1[atRule];
	T._listStarts[copy] = T._listStarts[atRule];
	T._listLengths[copy] = T._listLengths[atRule];
	T._bodyIdx[copy] = appendBody(declarations, rules);
	return copy;
};

/**
 * Writes a style rule under selectors, after a copy for each vendor a pseudo in
 * a `:is()` the lowering made needs.
 * @param {number} start where the rule starts
 * @param {number} end where it ends
 * @param {number} blockStart where its block starts
 * @param {number} body its block, as `_bodyIdx` holds it
 * @param {NestingParent} selectors its selectors
 * @param {Node[]} out the rules, added to
 * @returns {void}
 */
const writeRule = (start, end, blockStart, body, selectors, out) => {
	/**
	 * @param {number} listStart where its prelude starts in the flat buffer
	 * @param {number} listLength how many nodes that holds
	 * @returns {void}
	 */
	const write = (listStart, listLength) => {
		const rule = makeContainer(NodeType.QualifiedRule, start, end);
		T._aux1[rule] = blockStart;
		T._bodyIdx[rule] = body;
		T._listStarts[rule] = listStart;
		T._listLengths[rule] = listLength;
		out.push(rule);
	};
	const { listStart, listLength } = selectors;
	if (selectors.prefixed && S._addedSource !== -1) {
		/** @type {Node[]} */
		const list = [];
		for (let i = 0; i < listLength; i++) {
			list.push(T._listItems[listStart + i]);
		}
		/** @type {Set<string>} */
		const vendors = new Set();
		collectVendors(list, false, vendors);
		for (const vendor of vendors) {
			if (
				!spendExpansion(selectors.length + end - start, NESTING_LEFT_NESTED)
			) {
				break;
			}
			write(appendList(respellVendor(list, vendor)), listLength);
		}
	}
	write(listStart, listLength);
};

/**
 * Whether an at-rule may stand around the rule it is written in.
 * @param {Node} rule a rule
 * @returns {boolean} true when it is a group rule with a block
 */
const isHoistedAtRule = (rule) =>
	T._types[rule] === NodeType.AtRule &&
	T._bodyIdx[rule] !== 0 &&
	HOISTED_AT_RULES.has(atKeywordOf(rule));

/**
 * Writes a block's items out as rules of their own, in source order: each run
 * of what stays in the rule under its own selectors, what it nests between.
 * @param {Node} block the style rule, or the group rule in it, whose block it is
 * @param {NestingParent} parent the style rule's selectors
 * @returns {Node[]} the rules
 */
const expandBlock = (block, parent) => {
	const declarations = /** @type {Node[]} */ (declarationsOf(block));
	const rules = /** @type {Node[]} */ (rulesOf(block));
	/** @type {Node[]} */
	const out = [];
	/** @type {Node[]} */
	let keptDeclarations = [];
	/** @type {Node[]} */
	let keptRules = [];
	let start = -1;
	let end = 0;
	const flush = () => {
		if (start === -1) return;
		const body = appendBody(keptDeclarations, keptRules);
		if (out.length !== 0) spendExpansion(parent.length, NESTING_LEFT_NESTED);
		// The first run opens where the rule itself does.
		if (out.length === 0 && T._types[block] === NodeType.QualifiedRule) {
			writeRule(T._starts[block], end, T._aux1[block], body, parent, out);
		} else {
			writeRule(start, end, start - 1, body, parent, out);
		}
		keptDeclarations = [];
		keptRules = [];
		start = -1;
	};
	let d = 0;
	let r = 0;
	while (d < declarations.length || r < rules.length) {
		const isDeclaration =
			r === rules.length ||
			(d < declarations.length &&
				T._starts[declarations[d]] < T._starts[rules[r]]);
		const item = isDeclaration ? declarations[d++] : rules[r++];
		const expanded = isDeclaration ? null : expandNested(item, parent);
		if (expanded === null) {
			if (start === -1) start = T._starts[item];
			end = T._ends[item];
			(isDeclaration ? keptDeclarations : keptRules).push(item);
		} else if (expanded.length !== 0) {
			flush();
			for (const rule of expanded) out.push(rule);
		}
	}
	flush();
	return out;
};

/**
 * Writes a rule nested in a style rule out as rules that stand beside it.
 * @param {Node} rule the nested rule
 * @param {NestingParent} parent the style rule's selectors
 * @returns {Node[] | null} the rules, none where no engine reads it, null where it stays nested
 */
const expandNested = (rule, parent) => {
	if (T._types[rule] === NodeType.AtRule) {
		if (!isHoistedAtRule(rule)) return null;
		if (parent.invalid) return [];
		// The style rule's selectors stand in the at-rule, and may again after it.
		const cost = 2 * (parent.length + REFERENCE_LENGTH);
		if (!spendExpansion(cost, NESTING_LEFT_NESTED)) return null;
		const rules = expandBlock(rule, parent);
		return [copyAtRule(rule, [], rules)];
	}
	if (T._types[rule] !== NodeType.QualifiedRule) return null;
	if (parent.invalid) return [];
	const selectors = readSelectors(rule);
	if (selectors === null) return [];
	let length = preludeLength(rule);
	for (const { named, relative } of selectors) {
		const references = named + (named === 0 || relative ? 1 : 0);
		length += references * (parent.nodesLength + REFERENCE_LENGTH);
	}
	// A selector doubling with every level stops where a second print would too.
	if (length > LONGEST_LOWERED) {
		spendExpansion(Infinity, NESTING_LEFT_NESTED);
		return null;
	}
	if (!spendExpansion(length, NESTING_LEFT_NESTED)) return null;
	const own = resolveParent(rule, selectors, parent);
	const rules = /** @type {Rule[]} */ (rulesOf(rule));
	if (rules.length !== 0) {
		return readsGoneEngine(rule) ? [] : expandBlock(rule, own);
	}
	/** @type {Node[]} */
	const out = [];
	writeRule(
		T._starts[rule],
		T._ends[rule],
		T._aux1[rule],
		T._bodyIdx[rule],
		own,
		out
	);
	return out;
};

/**
 * Whether a rule holding others names a pseudo of an engine no target is: every
 * target drops the list, and with it the rules `:is()` around it would forgive.
 * @param {Node} rule the rule
 * @returns {boolean} true when the rule and what it holds may go
 */
const readsGoneEngine = (rule) =>
	S._transforms.removeDeadRules &&
	somePseudo(materializeList(rule), needsGoneEnginePseudo);

/**
 * Whether a style rule in a rule, or the rule itself, nests others.
 * @param {Node} rule a rule no style rule holds
 * @returns {boolean} true when one does
 */
const nestsRules = (rule) => {
	const type = T._types[rule];
	if (type !== NodeType.QualifiedRule && type !== NodeType.AtRule) return false;
	const body = T._bodyIdx[rule];
	// A block's rule count stands in front of it, see `rewriteBody`.
	if (body === 0 || T._listItems[body - 1] === 0) return false;
	if (type === NodeType.QualifiedRule) return true;
	const from = body + 1 + T._listItems[body];
	const to = from + T._listItems[body - 1];
	for (let i = from; i < to; i++) {
		if (nestsRules(T._listItems[i])) return true;
	}
	return false;
};

/**
 * Writes the rules nested in a rule out of it, wherever in it they stand.
 * @param {Node} rule a rule no style rule holds
 * @param {boolean} scoped whether an `@scope` holds it
 * @returns {Node[] | null} the rules to put in its place, null where it keeps those it nests
 */
const expandRule = (rule, scoped) => {
	if (!nestsRules(rule)) return null;
	if (T._types[rule] === NodeType.QualifiedRule) {
		if (readsGoneEngine(rule)) return [];
		const selectors = readSelectors(rule);
		// Its combinator starts from the scope's root, which `&` would have to name.
		if (scoped && selectors !== null && selectors.some((one) => one.relative)) {
			return null;
		}
		return expandBlock(rule, ownParent(rule, selectors));
	}
	const name = atKeywordOf(rule);
	if (KEYFRAMES_RE.test(name)) return null;
	const scopes = scoped || name === "scope";
	const rules = /** @type {Rule[]} */ (rulesOf(rule));
	/** @type {Node[] | undefined} */
	let out;
	for (let i = 0; i < rules.length; i++) {
		const expanded = expandRule(rules[i], scopes);
		if (expanded === null) {
			if (out !== undefined) out.push(rules[i]);
			continue;
		}
		if (out === undefined) out = rules.slice(0, i);
		for (const one of expanded) out.push(one);
	}
	if (out === undefined) return null;
	const written = copyAtRule(
		rule,
		/** @type {Node[]} */ (declarationsOf(rule)),
		out
	);
	return [written];
};

/**
 * @returns {boolean} whether a target reads no nested rule, and may have them written out
 */
const lowersNesting = () =>
	S._transforms.lowerUnsupported && !targetSupports("nesting");

// Each family `system-ui` stands for after itself, as its words.
const SYSTEM_UI_FAMILIES = SYSTEM_UI_STACK.split(",")
	.slice(1)
	.map((family) => family.split(" "));

/**
 * Whether a list names every family `system-ui` stands for, one after another:
 * it was lowered before.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes the list's components
 * @returns {boolean} true when it does
 */
const holdsSystemUiStack = (path, nodes) => {
	/** @type {string[]} */
	const families = [""];
	for (const node of nodes) {
		const type = path.type(node);
		const last = families.length - 1;
		if (type === NodeType.Comma) {
			families.push("");
		} else {
			const word = decodedValue(node);
			families[last] += families[last] === "" ? word : ` ${word}`;
		}
	}
	return families.some((_, at) =>
		SYSTEM_UI_FAMILIES.every(
			(family, i) => families[at + i + 1] === family.join(" ")
		)
	);
};

/** @type {typeof import("./syntax-printer") | undefined} */
let printerModule;

/**
 * @returns {typeof import("./syntax-printer")} the printer, loaded on first use
 */
const getPrinter = () => {
	if (printerModule === undefined) printerModule = require("./syntax-printer");
	return printerModule;
};

/**
 * Writes what a print's target browsers cannot read in a spelling they can.
 * The run in `syntax-core.js` loads it for a print with a browser selection, and
 * it and the compression plugin reach it through `SyntaxParser#_lowering`.
 */
class LoweringPlugin {
	/**
	 * Resolve, once per print that lowers nothing else, whether nesting is lowered.
	 * @returns {void}
	 */
	resolveNesting() {
		S._loweringNesting =
			readsAllStated(SUPPORTED_FROM.get("isSelector")) && lowersNesting();
	}

	/**
	 * Resolve, once per print, what every target browser reads.
	 * @param {PrintContext | undefined} writer the print's context, if printing
	 * @param {(number[] | undefined)[]} selected the selection's versions by `SUPPORT_BROWSERS` slot
	 * @returns {void}
	 */
	resolveTargets(writer, selected) {
		S._targetAllows = 0;
		if (targetSupports("colorHexAlpha")) S._targetAllows |= ALLOWS_HEX_ALPHA;
		if (targetSupports("gradientDoublePosition")) {
			S._targetAllows |= ALLOWS_DOUBLE_POSITION;
		}
		if (targetSupports("displayTwoValues")) {
			S._targetAllows |= ALLOWS_DISPLAY_TWO_VALUES;
		}
		if (targetSupports("systemUiFont")) S._targetAllows |= ALLOWS_SYSTEM_UI;
		if (targetSupports("textDecorationColorStyle")) {
			S._targetAllows |= ALLOWS_TEXT_DECORATION_COLOR_STYLE;
		}
		if (targetSupports("textDecorationThickness")) {
			S._targetAllows |= ALLOWS_TEXT_DECORATION_THICKNESS;
		}
		// WHY: an engine reading custom properties tokenizes by CSS Syntax 3, which
		// parts `.2em.4em`, `0-2px` and `)x`; IE, Presto and pre-Chromium Android
		// read none, and none of them is verifiable here, so their values keep spaces.
		S._oldTokenizer =
			S._someBrowserUnanswered || !readsAll(valueSupportedFrom("var"));
		// WHY: IE 10 and 11 read an omitted `flex` basis as `0px` where the spec
		// says `0%`, and a lone basis by the 2012 draft, so `flex` keeps its parts.
		S._tridentTarget =
			S._someBrowserUnanswered ||
			TRIDENT_BROWSERS.some((at) => selected[at] !== undefined);
		if (targetSupports("colorFunction")) {
			S._targetAllows |= ALLOWS_COLOR_FUNCTION;
		}
		if (targetSupports("colorMix")) S._targetAllows |= ALLOWS_COLOR_MIX;
		if (targetSupports("hwbColors")) S._targetAllows |= ALLOWS_HWB_COLORS;
		if (targetSupports("labColors")) S._targetAllows |= ALLOWS_LAB_COLORS;
		if (targetSupports("lightDark")) S._targetAllows |= ALLOWS_LIGHT_DARK;
		// Both carry only a lowering, which leaves a browser nothing states no worse.
		if (readsAllStated(SUPPORTED_FROM.get("whereSelector"))) {
			S._targetAllows |= ALLOWS_WHERE_SELECTOR;
		}
		if (targetSupports("dirSelector")) S._targetAllows |= ALLOWS_DIR_SELECTOR;
		if (targetSupports("nesting")) S._targetAllows |= ALLOWS_NESTING;
		if (targetSupports("customMedia")) S._targetAllows |= ALLOWS_CUSTOM_MEDIA;
		// `&` is the parent selector list, which only `:is()` writes out - so a target
		// reading no `:is()` keeps the nesting the author wrote.
		if (readsAllStated(SUPPORTED_FROM.get("isSelector"))) {
			S._targetAllows |= ALLOWS_IS_SELECTOR;
		}
		S._loweringNesting =
			writer !== undefined &&
			writer.options.mode === "minify" &&
			(S._targetAllows & ALLOWS_IS_SELECTOR) !== 0 &&
			lowersNesting();
		if (targetSupports("langArgumentList")) {
			S._targetAllows |= ALLOWS_LANG_ARGUMENT_LIST;
		}
		if (targetSupports("notSelectorList")) {
			S._targetAllows |= ALLOWS_NOT_SELECTOR_LIST;
		}
		// The pair needs a rule of no specificity to default them, so a target that
		// reads no `:where()` is one this leaves the function alone for.
		S._loweringLightDark =
			(S._targetAllows & ALLOWS_LIGHT_DARK) === 0 &&
			(S._targetAllows & ALLOWS_WHERE_SELECTOR) !== 0 &&
			S._transforms.lowerUnsupported &&
			writer !== undefined &&
			writer.options.mode === "minify";
		// Which half of a `light-dark()` prints depends on a `color-scheme` that may
		// print long before the first call, so the source answers rather than the walk.

		// The function, not a name ending in it: `.scheme-light-dark` and
		// `my-light-dark()` both hold the text, and reading either as a call lowers
		// a sheet that has none. A function name is matched case-insensitively.
		S._sourceNamesLightDark =
			S._loweringLightDark && LIGHT_DARK_CALL_RE.test(S._input);
		S._lightDarkUsed = false;
		if (targetSupports("oklabColors")) S._targetAllows |= ALLOWS_OKLAB_COLORS;
		S._colorFallbacksNeeded =
			(S._targetAllows & ALLOWS_HWB_COLORS) === 0 ||
			(S._targetAllows & ALLOWS_LAB_COLORS) === 0 ||
			(S._targetAllows & ALLOWS_OKLAB_COLORS) === 0 ||
			(S._targetAllows & ALLOWS_COLOR_FUNCTION) === 0 ||
			(S._targetAllows & ALLOWS_COLOR_MIX) === 0;
		if (targetSupports("insetShorthand")) {
			S._targetAllows |= ALLOWS_INSET_SHORTHAND;
		}
		if (targetSupports("mediaQueryRange")) {
			S._targetAllows |= ALLOWS_RANGE_SPELLING;
		}
		if (targetSupports("placeShorthand")) {
			S._targetAllows |= ALLOWS_PLACE_SHORTHAND;
		}
		if (targetSupports("overflowTwoValues")) {
			S._targetAllows |= ALLOWS_OVERFLOW_TWO_VALUES;
		}
		if (targetSupports("fontStretchPercentage")) {
			S._targetAllows |= ALLOWS_FONT_STRETCH_PERCENTAGE;
		}
	}

	/**
	 * A hex color with an alpha, for a target that does not read the notation.
	 * @param {string} digits a hash token's value
	 * @returns {ColorCall | "transparent" | null} the color it names, or null to keep it
	 */
	hexColor(digits) {
		return (S._targetAllows & ALLOWS_HEX_ALPHA) !== 0 ||
			!S._transforms.lowerUnsupported
			? null
			: hexAlphaFallback(digits);
	}

	/**
	 * A gradient's double-position stops, for a target that does not read them.
	 * @param {CssPath} path the accessor
	 * @param {PrintContext} writer the print context
	 * @param {Set<string>} implied the last positions an omitted one means
	 * @param {Node[][]} args the components of each argument, rewritten in place
	 * @returns {boolean} true when one was split
	 */
	gradientStops(path, writer, implied, args) {
		return (
			(S._targetAllows & ALLOWS_DOUBLE_POSITION) === 0 &&
			S._transforms.lowerUnsupported &&
			splitDoublePositionStops(path, writer, implied, args)
		);
	}

	/**
	 * The font names `system-ui` stands for, after it in its list, for a target
	 * that does not read it.
	 * @param {CssPath} path the accessor
	 * @param {PrintContext} writer the print context
	 * @param {Node[]} nodes a font family list's components
	 * @returns {Node[]} the components to write, the same list where nothing changed
	 */
	systemUiFont(path, writer, nodes) {
		if (
			(S._targetAllows & ALLOWS_SYSTEM_UI) !== 0 ||
			!S._transforms.lowerUnsupported
		) {
			return nodes;
		}
		/** @type {(node: Node) => boolean} */
		const names = (node) =>
			path.type(node) === NodeType.Ident &&
			asciiCaseInsensitiveMatch(
				unescapeIdentifier(/** @type {string} */ (path.value(node))),
				"system-ui"
			);
		if (!nodes.some(names) || holdsSystemUiStack(path, nodes)) return nodes;
		/** @type {Node[]} */
		const out = [];
		for (const node of nodes) {
			out.push(node);
			if (!names(node)) continue;
			for (const family of SYSTEM_UI_FAMILIES) {
				out.push(makeToken(writer, NodeType.Comma, ",", node));
				for (const word of family) {
					out.push(makeToken(writer, NodeType.Ident, word, node));
				}
			}
		}
		return out;
	}

	/**
	 * Rewrite the selectors a target does not read.
	 * @param {CssPath} path the accessor
	 * @param {PrintContext} writer the print context
	 * @param {Node[]} nodes a qualified rule's prelude nodes
	 * @returns {Node[]} the nodes to write
	 */
	selectorNodes(path, writer, nodes) {
		let out = nodes;
		if (
			(S._targetAllows & ALLOWS_IS_SELECTOR) !== 0 &&
			((S._targetAllows & ALLOWS_NOT_SELECTOR_LIST) === 0 ||
				(S._targetAllows & ALLOWS_LANG_ARGUMENT_LIST) === 0) &&
			S._transforms.lowerUnsupported
		) {
			out = [...out];
			lowerSelectorLists(path, writer, out);
		}
		return (S._targetAllows & ALLOWS_DIR_SELECTOR) === 0 &&
			S._transforms.rewriteDirSelector
			? lowerDirSelector(path, writer, out)
			: out;
	}

	/**
	 * Rewrite a condition's range spelling, for a target that does not read it.
	 * @param {CssPath} path the accessor
	 * @param {PrintContext} writer the print context
	 * @param {Node[]} nodes the condition's nodes
	 * @returns {Node[]} the nodes to write, the same list where nothing changed
	 */
	conditionNodes(path, writer, nodes) {
		return (S._targetAllows & ALLOWS_RANGE_SPELLING) === 0 &&
			S._transforms.lowerUnsupported
			? useMinMaxSpelling(path, writer, nodes)
			: nodes;
	}

	/**
	 * The longhands a shorthand the target cannot read says.
	 * @param {string} text one printed declaration
	 * @returns {string | null} the longhands, or null when there is nothing to lower
	 */
	shorthand(text) {
		return S._transforms.lowerUnsupported
			? expandUnsupportedShorthand(text)
			: null;
	}

	/**
	 * The value a later declaration is read for, where lowering writes it as
	 * something else; see `writtenValue` in `syntax-core.js`.
	 * @param {string} text the declaration, as printed
	 * @param {string} property its lowercased property name
	 * @returns {string | null} the value to read it by, or null for its own
	 */
	writtenValue(text, property) {
		// Decided before the expansion is built: only these are ever written as
		// something else, and every other property pays one lookup.
		if (!LOWERED_SHORTHANDS.has(property) || !S._transforms.lowerUnsupported) {
			return null;
		}
		const expanded = expandUnsupportedShorthand(text);
		if (expanded === null) return null;
		// The shorthand stands in front of the longhands written beside it, which is
		// what `LOWERED_SHORTHANDS` names the shorthands this may be asked about by.
		// Every expansion is declarations, each written `name:value;`.
		const at = expanded.indexOf(":");
		return expanded.slice(at + 1, expanded.indexOf(";", at));
	}

	/**
	 * The declaration written before one naming a color the target cannot read,
	 * in a spelling it can.
	 * @param {string} text one printed declaration
	 * @param {number} colon where its `:` stands
	 * @returns {string | null} the fallback declaration, or null when none is needed
	 */
	colorFallback(text, colon) {
		return colorFallbackDeclaration(text, colon);
	}

	/**
	 * A `light-dark()` call as the pair of substitutions the scheme toggle switches.
	 * @param {CssPath} path the accessor
	 * @param {PrintContext} writer the print context
	 * @param {Node} node the call
	 * @param {Node[][]} halves the components of each of its arguments
	 * @param {boolean} images whether the property reads images
	 * @returns {Node[] | null} the substitutions, or null to keep the call
	 */
	lightDark(path, writer, node, halves, images) {
		// A half the target cannot read would substitute into a `var()` and make
		// the declaration invalid at computed-value time, where nothing before it
		// is read; an empty half leaves no such call to lower, so both are skipped.
		if (
			halves.length !== 2 ||
			halves.some(
				(half) => half.length === 0 || !maybeSchemeValue(path, half, images)
			) ||
			namesUnreadableColor(path, path.children(node))
		) {
			return null;
		}
		S._lightDarkUsed = true;
		return [LIGHT_PROPERTY, DARK_PROPERTY].map((property, i) => {
			/** @type {Node[]} */
			const held = [
				makeToken(writer, NodeType.Ident, property, node),
				makeToken(writer, NodeType.Comma, ",", node)
			];
			for (const component of halves[i]) {
				if (held.length !== 2) {
					held.push(makeToken(writer, NodeType.Whitespace, SEP, node));
				}
				held.push(component);
			}
			return makeCall(writer, node, "var", held);
		});
	}

	/**
	 * A block's declarations with the toggle pair its `color-scheme` says.
	 * @param {string} body the block's printed declarations
	 * @returns {{ body: string, flip: boolean } | null} the body and whether the scheme follows the user's preference, or null to keep it
	 */
	colorSchemeToggle(body) {
		if (
			// The pair as this writes it, not either name on its own: a
			// block carrying that is one a lowering pass wrote. An authored
			// `--webpack-light` is a declaration of the author's.
			body.includes(LIGHT_DARK_WRITTEN) ||
			body.includes(LIGHT_DARK_WRITTEN_DARK)
		) {
			return null;
		}
		const written = COLOR_SCHEME_RE.exec(body);
		const toggle =
			written === null
				? null
				: lightDarkToggle(written[1].replace(IMPORTANT, "").trim());
		if (toggle === null) return null;
		const at = toggleOffset(body);
		// The body's own closing `;` went with the minified print, and the
		// toggle's last is the one this block now ends on.
		return {
			body:
				at === -1
					? `${body}${endsInRule(body) ? "" : ";"}${toggle.toggle.slice(0, -1)}`
					: `${body.slice(0, at)}${toggle.toggle}${body.slice(at)}`,
			flip: toggle.flip
		};
	}

	/**
	 * Whether a top-level rule holds a style rule that nests others.
	 * @param {Node} rule the rule
	 * @returns {boolean} true when it does
	 */
	nestsRules(rule) {
		return nestsRules(rule);
	}

	/**
	 * Write the rules nested in a top-level rule out of it, on the tree.
	 * @param {Node} rule the rule
	 * @returns {Node[] | null} the rules to print in its place, null where it nests none
	 */
	nestedRules(rule) {
		const rules = expandRule(rule, false);
		if (rules === null || rules.length !== 0) return rules;
		// It stays, empty: an `@import` or `@namespace` after it is too late.
		const kept = makeContainer(
			NodeType.QualifiedRule,
			T._starts[rule],
			T._ends[rule]
		);
		T._aux1[kept] = T._aux1[rule];
		T._bodyIdx[kept] = appendBody([], []);
		T._listStarts[kept] = T._listStarts[rule];
		T._listLengths[kept] = T._listLengths[rule];
		return [kept];
	}

	/**
	 * A rule that says which color scheme it is in says it again as the pair a
	 * lowered `light-dark()` reads, and - where it hands the choice to the
	 * user's own preference - once more under the query that asks for it.
	 * @param {CssPath} path the walk's accessors, at the rule
	 * @param {string} body the block's printed body
	 * @param {string} prelude the rule's printed prelude
	 * @returns {{ scheme: string, schemeCopy: string } | null} the body with its toggles and the dark-scheme copy, or null to leave the rule
	 */
	schemeRule(path, body, prelude) {
		if (
			!S._loweringLightDark ||
			!S._sourceNamesLightDark ||
			path.type() !== NodeType.QualifiedRule ||
			!body.includes("color-scheme:") ||
			// An engine drops the rule, which no copy may bring back to life.
			holdsInvalidSelector(prelude)
		) {
			return null;
		}
		const toggle = this.colorSchemeToggle(body);
		if (toggle === null) return null;
		return {
			scheme: toggle.body,
			schemeCopy: toggle.flip
				? `${PREFERS_DARK}{${OWN_PRELUDE}{${LIGHT_PROPERTY}:;${DARK_PROPERTY}:initial}}`
				: ""
		};
	}

	/**
	 * A color the target cannot read gets the declaration it names written again
	 * before it, in a spelling it does.
	 * @param {CssPath} path the walk's accessors, at the block's owner
	 * @param {Node[]} items the block's children
	 * @param {string[]} texts each child's printed text
	 * @param {Set<number> | null} superseded the children a later one supersedes
	 * @param {Set<number> | null} droppedPrefix the prefixed children dropped
	 * @param {boolean} dropDead whether a fallback a later write replaces goes
	 * @param {boolean} keyframe whether the block is a keyframe's
	 * @returns {Map<number, string> | null} each child's fallback, by index
	 */
	colorFallbacks(
		path,
		items,
		texts,
		superseded,
		droppedPrefix,
		dropDead,
		keyframe
	) {
		// Only a call names a color that needs one, and most blocks hold none.
		let last = texts.length - 1;
		while (last >= 0 && !texts[last].includes("(")) last--;
		if (last === -1) return null;
		/** @type {Map<number, string> | null} */
		let addedFallback = null;
		/** @type {Set<string>} */
		const alreadyWritten = new Set();
		for (let i = 0; i <= last; i++) {
			const text = texts[i];
			if (path.type(items[i]) !== NODE_TYPE_DECLARATION || text.length === 0) {
				continue;
			}
			// One the body never writes is no fallback the author left.
			if (superseded !== null && superseded.has(i)) continue;
			if (droppedPrefix !== null && droppedPrefix.has(i)) continue;
			const colon = text.indexOf(":");
			const property = printedProperty(text, colon);
			// An earlier declaration of the same property is already the fallback the
			// author wrote. A shorthand the target cannot read is lowered below into
			// longhands carrying their own, spelled as this one would not be.
			if (
				!alreadyWritten.has(property) &&
				text.includes("(") &&
				this.shorthand(text) === null
			) {
				const prior =
					property === "text-decoration-color" &&
					i > 0 &&
					path.type(items[i - 1]) === NODE_TYPE_DECLARATION &&
					(superseded === null || !superseded.has(i - 1)) &&
					(droppedPrefix === null || !droppedPrefix.has(i - 1))
						? this.shorthand(texts[i - 1])
						: null;
				// A different color lowered from the preceding shorthand is the
				// author's fallback, not an invitation to generate another one.
				const authored =
					prior !== null &&
					prior.includes("text-decoration-color:") &&
					!prior.includes(text);
				const fallback = authored ? null : this.colorFallback(text, colon);
				if (fallback !== null) {
					const fallbackColon = fallback.indexOf(":");
					const fallbackValue = printedValue(fallback, fallbackColon);
					let replacedLater = false;
					if (dropDead) {
						for (let later = i + 1; later < texts.length; later++) {
							// One folded into a shorthand is not there to stand over it.
							if (superseded !== null && superseded.has(later)) continue;
							const laterText = texts[later];
							const laterColon = laterText.indexOf(":");
							if (
								laterColon > 0 &&
								printedProperty(laterText, laterColon) === property &&
								laterWriteWins(
									path,
									items[later],
									printedValue(laterText, laterColon),
									items[i],
									fallbackValue,
									property,
									false,
									keyframe
								)
							) {
								replacedLater = true;
								break;
							}
						}
					}
					if (!replacedLater) {
						if (addedFallback === null) addedFallback = new Map();
						addedFallback.set(i, fallback);
					}
				}
			}
			alreadyWritten.add(property);
		}
		return addedFallback;
	}

	/**
	 * A shorthand no target reads, written as its longhands: those a later write
	 * makes dead go, and each carries the vendor copies and fallbacks it needs.
	 * @param {CssPath} path the walk's accessors, at the block's owner
	 * @param {number} i the declaration's index in the block
	 * @param {string} expanded the longhands the shorthand expands to
	 * @param {Node[]} items the block's children
	 * @param {string[]} texts each child's printed text
	 * @param {Set<number> | null} superseded the children a later one supersedes
	 * @param {Set<number> | null} droppedPrefix the prefixed children dropped
	 * @param {Map<number, string> | null} addedFallback each child's color fallback
	 * @param {boolean} dropDead whether a longhand a later write replaces goes
	 * @param {boolean} keyframe whether the block is a keyframe's
	 * @returns {string} the declarations to write in the shorthand's place
	 */
	expandedShorthand(
		path,
		i,
		expanded,
		items,
		texts,
		superseded,
		droppedPrefix,
		addedFallback,
		dropDead,
		keyframe
	) {
		let text = expanded;
		const textDecoration = expanded.startsWith("text-decoration:");
		if (textDecoration && dropDead) {
			const declarations = expanded
				.split(";")
				.filter((declaration) => declaration.length !== 0);
			let kept = `${declarations[0]};`;
			for (let part = 1; part < declarations.length; part++) {
				const declaration = declarations[part];
				const colon = declaration.indexOf(":");
				const property = printedProperty(declaration, colon);
				const value = printedValue(declaration, colon);
				let dead = false;
				const prefixes = neededPrefixes(getPrefixedProperties(), property);
				let prefixedEarlier = false;
				if (prefixes !== null) {
					for (let earlier = 0; earlier < i; earlier++) {
						const earlierText = texts[earlier];
						const earlierColon = earlierText.indexOf(":");
						if (
							earlierColon > 0 &&
							prefixes.has(printedProperty(earlierText, earlierColon))
						) {
							prefixedEarlier = true;
							break;
						}
					}
				}
				for (let later = i + 1; later < texts.length; later++) {
					const laterText = texts[later];
					const laterColon = laterText.indexOf(":");
					if (
						laterColon <= 0 ||
						printedProperty(laterText, laterColon) !== property
					) {
						continue;
					}
					const laterValue = printedValue(laterText, laterColon);
					const laterFallback =
						addedFallback === null ? undefined : addedFallback.get(later);
					const fallbackColon =
						laterFallback === undefined ? -1 : laterFallback.indexOf(":");
					if (
						(laterValue === value && !prefixedEarlier) ||
						(fallbackColon > 0 &&
							laterFallback !== undefined &&
							printedProperty(laterFallback, fallbackColon) === property &&
							laterWriteWins(
								path,
								items[later],
								printedValue(laterFallback, fallbackColon),
								items[i],
								value,
								property,
								false,
								keyframe
							)) ||
						(laterValue !== value &&
							laterWriteWins(
								path,
								items[later],
								laterValue,
								items[i],
								value,
								property,
								false,
								keyframe
							))
					) {
						dead = true;
						break;
					}
				}
				if (!dead) kept += `${declaration};`;
			}
			text = kept;
		}
		let nextIndex = i + 1;
		while (nextIndex < texts.length) {
			if (
				texts[nextIndex].length !== 0 &&
				(superseded === null || !superseded.has(nextIndex)) &&
				(droppedPrefix === null || !droppedPrefix.has(nextIndex))
			) {
				break;
			}
			nextIndex++;
		}
		const next = texts[nextIndex];
		const colon = next === undefined ? -1 : next.indexOf(":");
		const prefixes =
			S._prefixing !== null && colon > 0
				? neededPrefixes(getPrefixedProperties(), printedProperty(next, colon))
				: null;
		const explicitPrefix =
			prefixes !== null &&
			texts.some((item) => {
				const at = item.indexOf(":");
				return at > 0 && prefixes.has(printedProperty(item, at));
			});
		// A later identical longhand writes the same value after any
		// generated prefix and fallback.
		if (
			!textDecoration &&
			dropDead &&
			next !== undefined &&
			next.length !== 0 &&
			path.type(items[nextIndex]) === NODE_TYPE_DECLARATION &&
			!explicitPrefix &&
			expanded.endsWith(next) &&
			expanded.charCodeAt(expanded.length - next.length - 1) === CC_SEMICOLON
		) {
			text = expanded.slice(0, -next.length);
			const fallback =
				addedFallback === null ? undefined : addedFallback.get(nextIndex);
			if (fallback !== undefined && text.endsWith(fallback)) {
				text = text.slice(0, -fallback.length);
			}
		} else if (
			!textDecoration &&
			next !== undefined &&
			colon > 0 &&
			dropDead &&
			S._prefixBrowsers !== null &&
			!explicitPrefix &&
			path.type(items[nextIndex]) === NODE_TYPE_DECLARATION &&
			(addedFallback === null || !addedFallback.has(nextIndex)) &&
			(!isImportant(items[i]) || isImportant(items[nextIndex]))
		) {
			const start = expanded.lastIndexOf(";", expanded.length - 2) + 1;
			const last = expanded.slice(start);
			const property = printedProperty(next, colon);
			if (
				printedProperty(last, last.indexOf(":")) === property &&
				laterWriteWins(
					path,
					items[nextIndex],
					printedValue(next, colon),
					items[i],
					printedValue(last, last.indexOf(":")),
					property,
					false,
					keyframe
				)
			) {
				text = expanded.slice(0, start);
			}
		}
		if (S._prefixing !== null && textDecoration) {
			const declarations = text
				.split(";")
				.filter((declaration) => declaration.length !== 0);
			const first = `${declarations.shift()};`;
			/** @type {string[]} */
			const prefixed = [];
			/** @type {boolean[]} */
			const omitted = [];
			for (const declaration of declarations) {
				let copies = "";
				const colon = declaration.indexOf(":");
				const property = printedProperty(declaration, colon);
				const value = printedValue(declaration, colon);
				let omit = false;
				if (dropDead) {
					for (let later = i + 1; later < texts.length; later++) {
						const laterText = texts[later];
						const laterColon = laterText.indexOf(":");
						if (
							laterColon > 0 &&
							printedProperty(laterText, laterColon) === property &&
							printedValue(laterText, laterColon) === value &&
							(!isImportant(items[i]) || isImportant(items[later]))
						) {
							omit = true;
							break;
						}
					}
				}
				const needed = neededPrefixes(getPrefixedProperties(), property);
				if (needed !== null) {
					for (const spelling of needed) {
						const copy = prefixedDeclaration(
							spelling,
							`${declaration};`,
							colon
						);
						if (copy.length === 0) continue;
						const prefixedProperty = printedProperty(copy, copy.indexOf(":"));
						const copyValue = printedValue(copy, copy.indexOf(":"));
						let prefixBeforeShorthand = false;
						for (let earlier = 0; earlier < i; earlier++) {
							const earlierText = texts[earlier];
							const earlierColon = earlierText.indexOf(":");
							if (
								earlierColon > 0 &&
								printedProperty(earlierText, earlierColon) === prefixedProperty
							) {
								prefixBeforeShorthand = true;
								break;
							}
						}
						let overridden = false;
						if (dropDead) {
							for (let later = i + 1; later < texts.length; later++) {
								const laterText = texts[later];
								const laterColon = laterText.indexOf(":");
								if (laterColon <= 0) {
									continue;
								}
								const laterProperty = printedProperty(laterText, laterColon);
								if (
									laterProperty === prefixedProperty &&
									laterWriteWins(
										path,
										items[later],
										printedValue(laterText, laterColon),
										items[i],
										copyValue,
										prefixedProperty,
										false,
										keyframe
									)
								) {
									overridden = true;
									break;
								}
								if (
									!prefixBeforeShorthand &&
									laterProperty === property &&
									(!isImportant(items[i]) || isImportant(items[later]))
								) {
									const original = printedValue(laterText, laterColon);
									const fallback =
										addedFallback === null
											? undefined
											: addedFallback.get(later);
									const prefixedOriginal = prefixedDeclaration(
										spelling,
										laterText,
										laterColon
									);
									const prefixedFallback =
										fallback === undefined
											? ""
											: prefixedDeclaration(spelling, fallback, laterColon);
									if (
										original === printedValue(declaration, colon) ||
										prefixedOriginal === copy ||
										prefixedFallback === copy
									) {
										overridden = true;
										break;
									}
								}
							}
						}
						if (!overridden) copies += copy;
					}
				}
				prefixed.push(copies);
				omitted.push(omit);
			}
			text = first;
			for (let index = 0; index < declarations.length; index++) {
				const declaration = declarations[index];
				const next = declarations[index + 1];
				if (next !== undefined) {
					const colon = next.indexOf(":");
					if (
						printedProperty(next, colon) ===
							printedProperty(declaration, declaration.indexOf(":")) &&
						this.colorFallback(next, colon) === `${declaration};`
					) {
						text += `${declaration};${prefixed[index]}${
							prefixed[index + 1]
						}${omitted[index + 1] ? "" : `${next};`}`;
						index++;
						continue;
					}
				}
				if (!omitted[index]) {
					text += `${prefixed[index]}${declaration};`;
				} else {
					text += prefixed[index];
				}
			}
		}
		return text;
	}
}

module.exports = LoweringPlugin;
