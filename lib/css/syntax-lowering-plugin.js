/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CssPath, Node, PrintContext, Rule } from "./syntax-parser.js" */
/** @import { RuleEntry } from "./syntax-core.js" */

const {
	BOX_LONGHANDS,
	BOX_SHORTHANDS,
	COLOR_KEYWORDS,
	COMPOUND_CONTINUATIONS,
	CSS_WIDE_KEYWORDS,
	FAMILY_LONGHANDS,
	FEATURELESS_PSEUDO_CLASSES,
	GRADIENT_LAST_POSITIONS,
	ONE_VALUE_PAIR_SHORTHANDS,
	PAIR_LONGHANDS,
	PLACE_SHORTHANDS,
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
	IMPORTANT,
	LIGHT_PROPERTY,
	LIST_KIND_SELECTOR,
	LIST_UNKNOWN,
	NODE_TYPE_DECLARATION,
	NodeType,
	OWN_PRELUDE,
	PREFERS_DARK,
	S,
	SEP,
	TRIM_COMBINATORS,
	alphaByteText,
	asciiLowercaseName,
	atKeywordOf,
	canonicalSelectorList,
	closingParenthesis,
	collapseBox,
	containsSubstitutionFunction,
	declarationsOf,
	expandBox,
	familySlots,
	holdsInvalidSelector,
	isIdentCodePoint,
	isImportant,
	join,
	junctionText,
	laterWriteWins,
	minifyPolarColorFunction,
	neededPrefixes,
	needsGoneEnginePseudo,
	parted,
	prefixedDeclaration,
	printedProperty,
	printedSource,
	printedValue,
	printedValueEnd,
	queryKeyword,
	readsAll,
	readsAllStated,
	rulesOf,
	setRuleEntry,
	skipEscape,
	slotsUnreadable,
	spendExpansion,
	splitPrintedComponents,
	splitSelectorList,
	splitTopLevelArguments,
	splitTopLevelSpaces,
	targetSupports,
	toLowerCaseIfNeeded,
	trimCssWhiteSpace,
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
	CC_COMMA,
	CC_GREATER_THAN_SIGN,
	CC_HYPHEN_MINUS,
	CC_LEFT_CURLY,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_NUMBER_SIGN,
	CC_PLUS_SIGN,
	CC_QUOTATION_MARK,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_CURLY,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SEMICOLON,
	CC_SPACE,
	CC_TILDE,
	CC_VERTICAL_LINE,
	asciiCaseInsensitiveMatch,
	consumeTheRemnantsOfABadUrl,
	identNamesUrl,
	isAsciiWhitespace,
	isHexDigit,
	isIdentStartCodePoint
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
 * than what it replaces. Null when the text is no hex alpha to lower.
 * @param {string} text a printed hash token
 * @returns {string | null} the `rgba()`, or null
 */
const hexAlphaFallback = (text) => {
	const body = text.slice(1);
	const n = body.length;
	if (text.charCodeAt(0) !== CC_NUMBER_SIGN || (n !== 4 && n !== 8)) {
		return null;
	}
	for (let i = 0; i < n; i++) {
		if (!isHexDigit(body.charCodeAt(i))) return null;
	}
	const wide = n === 8;
	/** @type {number[]} */
	const parts = [];
	for (let i = 0; i < 4; i++) {
		const digits = wide ? body.slice(i * 2, i * 2 + 2) : body[i] + body[i];
		parts.push(Number.parseInt(digits, 16));
	}
	// An opaque alpha is no alpha to spell, and `minifyHash` has already written
	// that color without one.
	if (parts[3] === 255) return null;
	// Transparent black is the keyword, which is shorter and as old as CSS 2.
	if (parts[0] === 0 && parts[1] === 0 && parts[2] === 0 && parts[3] === 0) {
		return "transparent";
	}
	return `rgba(${parts[0]},${parts[1]},${parts[2]},${alphaByteText(parts[3])})`;
};

// One `<length-percentage>` or `<angle>` written as a plain number, which is
// what a color stop's position is when it carries no substitution.
const STOP_POSITION_RE = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[a-z]+|%)?$/i;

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
 * @param {string} fn the function name, lowercased
 * @param {string} inner the argument text
 * @returns {string | null} the rewritten arguments, or null when nothing changed
 */
const splitDoublePositionStops = (fn, inner) => {
	if (!GRADIENT_LAST_POSITIONS.has(fn)) return null;
	const args = splitTopLevelArguments(inner);
	let changed = false;
	for (let i = args.length - 1; i >= 0; i--) {
		const one = splitTopLevelSpaces(args[i]);
		if (
			one.length !== 3 ||
			!STOP_POSITION_RE.test(one[1]) ||
			!STOP_POSITION_RE.test(one[2])
		) {
			continue;
		}
		if (
			i === 0 &&
			one[0].charCodeAt(0) !== CC_NUMBER_SIGN &&
			!COLOR_KEYWORDS.has(toLowerCaseIfNeeded(one[0]))
		) {
			continue;
		}
		args.splice(i, 1, `${one[0]} ${one[1]}`, `${one[0]} ${one[2]}`);
		changed = true;
	}
	return changed ? args.join(",") : null;
};

// One functional pseudo whose argument is a list the target may not take, as
// printed: the name and everything between its parentheses.
const SELECTOR_LIST_PSEUDO_RE = /^(not|lang)\((.*)\)$/i;

/**
 * Write a selector list an older engine does not take inside the pseudo that
 * holds it as the `:is()` it means, in the printed parts, in place.
 *
 * `:not(a, b)` matches what neither matches, which is what `:not(:is(a, b))`
 * says - and `:is()` takes the specificity of its most specific argument, which
 * is the specificity `:not()`'s list has. `:lang(a, b)` matches either, which is
 * `:is(:lang(a), :lang(b))`. Both need `:is()` itself, so a target reading
 * neither keeps what the author wrote.
 * @param {string[]} parts the prelude's printed parts
 * @returns {void}
 */
const lowerSelectorLists = (parts) => {
	for (let i = 0; i < parts.length; i++) {
		const part = parts[i];
		if (part.charCodeAt(part.length - 1) !== CC_RIGHT_PARENTHESIS) continue;
		const found = SELECTOR_LIST_PSEUDO_RE.exec(part);
		if (found === null) continue;
		const negation = asciiLowercaseName(found[1]) === "not";
		if (
			(S._targetAllows &
				(negation ? ALLOWS_NOT_SELECTOR_LIST : ALLOWS_LANG_ARGUMENT_LIST)) !==
			0
		) {
			continue;
		}
		const written = splitSelectorList(found[2]);
		if (written.length < 2) continue;
		parts[i] = negation
			? `not(:is(${found[2]}))`
			: `is(${written.map((one) => `:lang(${one})`).join(",")})`;
	}
};

// `:dir(ltr)` / `:dir(rtl)`, as printed: the name and its one argument.
const DIR_PSEUDO_RE = /^dir\(\s*([a-zA-Z-]+)\s*\)$/i;

/**
 * Write `:dir()` a target does not read as the `[dir]` attribute selector, in
 * the printed parts, in place.
 *
 * The two are not the same question: `:dir()` reads the directionality an
 * element resolves to, which it may inherit, while `[dir=rtl]` reads the
 * attribute itself - so an element inside a `dir="rtl"` ancestor matches the
 * first and not the second. That is why this is off unless asked for.
 * @param {string[]} parts the prelude's printed parts
 * @returns {void}
 */
const lowerDirSelector = (parts) => {
	// The two non-empty parts before the current one: the `:` a pseudo is written
	// after, and whether a second `:` made it a pseudo-element, which this never is.
	let first = -1;
	let second = -1;
	for (let i = 0; i < parts.length; i++) {
		if (parts[i].length === 0) continue;
		const found = DIR_PSEUDO_RE.exec(parts[i]);
		if (
			found !== null &&
			second !== -1 &&
			parts[second] === ":" &&
			(first === -1 || parts[first] !== ":")
		) {
			parts[second] = "";
			parts[i] = `[dir=${asciiLowercaseName(found[1])}]`;
		}
		first = second;
		second = i;
	}
};

// The range spelling's `(<feature><comparison><value>)`, its mirror and the interval.
// A feature is an identifier, so `600px` is never one; a bound holds no comparison,
// so the greedy runs stop at the next one; nor opens a nested group.
const RANGE_FEATURE_RE = /^\((-?[a-zA-Z_][-\w]*)(>=|<=|=)([^<>=]+)\)$/;

const RANGE_VALUE_FIRST_RE =
	/^\(([^<>=(][^<>=]*)(>=|<=|=)(-?[a-zA-Z_][-\w]*)\)$/;

const RANGE_INTERVAL_RE =
	/^\(([^<>=(][^<>=]*)(<=|>=)([-\w]+)(<=|>=)([^<>=]+)\)$/;

/**
 * The `min-` / `max-` condition one non-strict comparison says: `width>=X` is
 * `(min-width:X)` and `width<=X` is `(max-width:X)`, both of which every engine
 * that reads a media query at all reads. `=` is the plain feature.
 *
 * A strict `>` / `<` has no such equivalent - its negation (`not (max-width:X)`)
 * is itself Media Queries 4, so an engine too old for the range spelling cannot
 * read that either - and is left as written.
 * @param {string} feature the feature name
 * @param {string} comparison one of `>=`, `<=`, `=`
 * @param {string} value the bound
 * @returns {string} the condition, parentheses included
 */
const minMaxCondition = (feature, comparison, value) =>
	`(${
		comparison === "=" ? "" : comparison === ">=" ? "min-" : "max-"
	}${feature}:${value})`;

/**
 * Rewrite the range spelling back to the `min-` / `max-` prefixes every engine
 * reads, in the prelude's printed parts, in place - the inverse of
 * `_useRangeSpelling` / `collapseRangeInterval`, run for a target that does not
 * read Media Queries 4 range syntax.
 *
 * An interval becomes an `and` of its two bounds, which is a conjunction - so it
 * is parenthesized where the prelude joins with `or`, or after a `not`, which
 * would otherwise negate the first bound alone. A prelude that holds an `or` is already Media
 * Queries 4, so the parentheses cost that query nothing.
 * @param {string[]} parts the prelude's printed parts
 * @returns {void}
 */
const useMinMaxSpelling = (parts) => {
	/** @type {number[]} */
	const filled = [];
	let disjunction = false;
	for (let i = 0; i < parts.length; i++) {
		if (parts[i].length === 0 || parts[i] === SEP) continue;
		if (queryKeyword(parts[i]) === "or") disjunction = true;
		filled.push(i);
	}
	for (let index = 0; index < filled.length; index++) {
		const at = filled[index];
		const one = RANGE_FEATURE_RE.exec(parts[at]);
		if (one !== null) {
			parts[at] = minMaxCondition(one[1], one[2], one[3]);
			continue;
		}
		const mirrored = RANGE_VALUE_FIRST_RE.exec(parts[at]);
		if (mirrored !== null) {
			// `X>=width` is `width<=X`, so the comparison turns with the sides.
			const comparison =
				mirrored[2] === ">=" ? "<=" : mirrored[2] === "<=" ? ">=" : "=";
			parts[at] = minMaxCondition(mirrored[3], comparison, mirrored[1]);
			continue;
		}
		const interval = RANGE_INTERVAL_RE.exec(parts[at]);
		if (interval === null) continue;
		// Media Queries 4 §2.4.3 writes both comparisons the same way round, so the
		// first bound is the lower one under `<=` and the upper one under `>=`.
		const rising = interval[2] === "<=";
		if (rising !== (interval[4] === "<=")) continue;
		const low = minMaxCondition(interval[3], rising ? ">=" : "<=", interval[1]);
		const high = minMaxCondition(
			interval[3],
			rising ? "<=" : ">=",
			interval[5]
		);
		const pair = `${low} and ${high}`;
		const negated =
			index > 0 && queryKeyword(parts[filled[index - 1]]) === "not";
		parts[at] = disjunction || negated ? `(${pair})` : pair;
	}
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
		out += withColorFallback(`${longhands[i]}:${values[i]}${important};`);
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
			inner,
			(S._targetAllows & ALLOWS_HEX_ALPHA) !== 0,
			true
		);
		if (color === null) continue;
		if (S._fallbackClipped) S._wholeCallClipped = true;
		out +=
			value.slice(from, match.index) +
			parted(spliceFallbackColor(match[1], color), value.slice(close + 1));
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
	const value = text.slice(colon + 1);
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
				inner,
				(S._targetAllows & ALLOWS_HEX_ALPHA) !== 0,
				true
			);
			if (color === null) return whole;
			if (S._fallbackClipped) clipped = true;
			folded = true;
			return parted(
				spliceFallbackColor(before, color),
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
				inner,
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
 * Whether a value names a color function no target reads, wherever it stands.
 * @param {string} value the value, as printed
 * @returns {boolean} true when one of them is there
 */
const namesUnreadableColor = (value) => {
	UNREADABLE_COLOR_CALL_RE.lastIndex = 0;
	for (
		let match = UNREADABLE_COLOR_CALL_RE.exec(value);
		match !== null;
		match = UNREADABLE_COLOR_CALL_RE.exec(value)
	) {
		if (unreadableColorFunction(asciiLowercaseName(match[2]))) return true;
	}
	return false;
};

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

// The `color-scheme` a block sets, wherever it stands in it. Read from the
// composed text: what a rule sets is what it wrote, and the value is one
// component list.
const COLOR_SCHEME_RE = /(?:^|[;{}])color-scheme:([^;{}]*)/i;

// What separates one compound from the next, printed: the three combinators and
// the space a descendant is written with.
const COMBINATOR_CODES = new Set([
	CC_SPACE,
	CC_GREATER_THAN_SIGN,
	CC_PLUS_SIGN,
	CC_TILDE
]);

/**
 * Whether a printed selector is one compound - no combinator and no comma, so
 * standing it where `&` was says what `:is()` around it would.
 * @param {string} selector one printed selector
 * @returns {boolean} true when it is a single compound selector
 */
const isCompoundSelector = (selector) => {
	let depth = 0;
	let quote = 0;
	for (let i = 0; i < selector.length; i++) {
		const code = selector.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (quote !== 0) {
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (code === CC_LEFT_PARENTHESIS || code === CC_LEFT_SQUARE) {
			depth++;
		} else if (code === CC_RIGHT_PARENTHESIS || code === CC_RIGHT_SQUARE) {
			depth--;
		} else if (
			depth === 0 &&
			(code === CC_COMMA || COMBINATOR_CODES.has(code))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Whether two printed selector pieces read back as other tokens written side by
 * side: `/` before `*` opens a comment, `b` before `a` is the one name `ba`.
 * @param {string} before the text written first
 * @param {string} after the text written after it
 * @returns {boolean} true when the junction fuses
 */
const fusesAtJunction = (before, after) =>
	join([before, after], false, TRIM_COMBINATORS).length !==
	before.length + after.length;

/**
 * Where an identifier starting at `at` in printed text ends.
 * @param {string} text printed text
 * @param {number} at the offset to read from
 * @returns {number} the offset past the identifier, `at` itself where none starts
 */
const identifierEnd = (text, at) => {
	let i = at;
	if (text.charCodeAt(i) === CC_HYPHEN_MINUS) i++;
	const first = text.charCodeAt(i);
	if (
		first !== CC_REVERSE_SOLIDUS &&
		!(i > at && first === CC_HYPHEN_MINUS) &&
		!isIdentStartCodePoint(first)
	) {
		return at;
	}
	while (i < text.length) {
		const code = text.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) i = skipEscape(text, i);
		else if (isIdentCodePoint(code)) i++;
		else break;
	}
	return i;
};

/**
 * Where a type selector (`div`, `*`, `ns|div`, `*|*`, `|div`) starting at `at`
 * in a printed selector ends; a name a `(` follows is a function, not one.
 * @param {string} text a printed selector
 * @param {number} at the offset to read from
 * @returns {number} the offset past it, `at` itself where none starts
 */
const typeSelectorEnd = (text, at) => {
	/**
	 * @param {number} from the offset a name or `*` would start at
	 * @returns {number} the offset past it, or `from`
	 */
	const name = (from) =>
		text.charCodeAt(from) === CC_ASTERISK
			? from + 1
			: identifierEnd(text, from);
	let end = name(at);
	if (
		text.charCodeAt(end) === CC_VERTICAL_LINE &&
		text.charCodeAt(end + 1) !== CC_VERTICAL_LINE
	) {
		const local = name(end + 1);
		if (local !== end + 1) end = local;
	}
	return end === at || text.charCodeAt(end) === CC_LEFT_PARENTHESIS ? at : end;
};

/**
 * Whether a parent opens on a type selector naming a namespace, `ns|a`, `*|a`
 * or `|a`. The `*` it drops keeps to the default namespace, as a compound with
 * no type selector does, so the parent then goes in `:is()` rather than bare.
 * @param {string} reference what the parent selector is written as
 * @returns {boolean} true when its leading type selector holds a `|`
 */
const namesNamespace = (reference) =>
	reference.slice(0, typeSelectorEnd(reference, 0)).includes("|");

// A `:host` pseudo-class anywhere in a selector, though not a `::host` element.
const NAMES_HOST_RE = /(?:^|[^:]):host/i;

/**
 * Whether a written parent already implies the universal selector before it,
 * as `dropImpliedUniversalSelector` reads it: any non-empty one but a
 * pseudo-class that may match a featureless element, which no `*` matches.
 * @param {string} reference what the parent selector is written as
 * @returns {boolean} true when `*` in front of it says nothing
 */
const impliesUniversal = (reference) => {
	if (!S._transforms.shortenSelectors || reference.length === 0) return false;
	if (reference.charAt(0) === ":") {
		const name = reference.slice(1, identifierEnd(reference, 1));
		if (FEATURELESS_PSEUDO_CLASSES.has(name.toLowerCase())) return false;
		// `:is(:host)` matches the host as its argument does, and an escape could
		// spell `:host`: the parent is read conservatively, as the parser does.
		return !NAMES_HOST_RE.test(reference) && !reference.includes("\\");
	}
	return (
		COMPOUND_CONTINUATIONS.has(reference.charAt(0)) ||
		typeSelectorEnd(reference, 0) !== 0
	);
};

/**
 * Write each `&` in one printed selector as the parent it stands for, as
 * `:is()` of it where it would fuse with the text on either side.
 * @param {string} selector one printed selector
 * @param {string} reference what the parent selector is written as
 * @returns {string} the selector with every `&` written out
 */
const substituteAmpersand = (selector, reference) => {
	// Kept in pieces, and read back only at the junction: reading a string `+=`
	// built flattens it, once an `&`, over text that doubles a nesting level.
	/** @type {string[]} */
	const parts = [];
	let length = 0;
	/**
	 * @param {string} piece the text to write next
	 */
	const write = (piece) => {
		if (piece.length === 0) return;
		parts.push(piece);
		length += piece.length;
	};
	const wrapped = `:is(${reference})`;
	let at = 0;
	let quote = 0;
	for (let i = 0; i < selector.length; i++) {
		const code = selector.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (quote !== 0) {
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (code === CC_AMPERSAND) {
			write(selector.slice(at, i));
			const rest = i + 1;
			// No selector is `&div`, nor what the parent written before it leaves.
			const typed = typeSelectorEnd(selector, rest) !== rest;
			// `&.c` of a `*` parent is `.c`, the `*` a second pass would drop.
			if (
				reference === "*" &&
				!typed &&
				impliesUniversal(selector.slice(rest))
			) {
				at = rest;
				continue;
			}
			let dropsUniversal = false;
			// `*&` is the parent alone too, where that `*` opens the compound.
			let tail = junctionText(parts);
			const star = tail.length - 1;
			if (
				tail.charCodeAt(star) === CC_ASTERISK &&
				(length === 1 ||
					COMBINATOR_CODES.has(tail.charCodeAt(star - 1)) ||
					tail.charCodeAt(star - 1) === CC_LEFT_PARENTHESIS) &&
				impliesUniversal(reference)
			) {
				const last = /** @type {string} */ (parts.pop());
				if (last.length > 1) parts.push(last.slice(0, -1));
				length--;
				tail = junctionText(parts);
				dropsUniversal = true;
			}
			// A type selector only leads a compound, so after `[x]` or `:not(...)` the
			// parent it opens has to stand inside `:is()`.
			const last = tail.charCodeAt(tail.length - 1);
			write(
				(length !== 0 &&
					!COMBINATOR_CODES.has(last) &&
					last !== CC_LEFT_PARENTHESIS &&
					last !== CC_COMMA &&
					typeSelectorEnd(reference, 0) !== 0) ||
					(dropsUniversal && namesNamespace(reference)) ||
					fusesAtJunction(tail, reference) ||
					fusesAtJunction(reference, selector.slice(rest))
					? wrapped
					: reference
			);
			at = rest;
		}
	}
	write(selector.slice(at));
	return parts.join("");
};

/**
 * Whether one printed selector names the parent itself, anywhere `&` may stand
 * - inside a pseudo's argument included, which is still the parent it means.
 * @param {string} selector one printed selector
 * @returns {boolean} true when it holds an `&`
 */
const namesParent = (selector) => {
	let quote = 0;
	for (let i = 0; i < selector.length; i++) {
		const code = selector.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (quote !== 0) {
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (code === CC_AMPERSAND) {
			return true;
		}
	}
	return false;
};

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

/**
 * The prelude a rule nested in one written `parent` says on its own, with every
 * `&` written out and a selector naming none made the descendant it means.
 * @param {string} prelude the nested rule's printed prelude
 * @param {string} parent the enclosing rule's printed prelude
 * @returns {string} the prelude the rule says standing on its own
 */
const resolveNestedPrelude = (prelude, parent) => {
	// `&` is the parent selector list, which is what `:is()` of it matches - and
	// one compound stands for itself, `:is()` around it saying no more. A list
	// naming an unreadable pseudo goes in `:not(:not())`, which forgives it too.
	const reference = isCompoundSelector(parent)
		? parent
		: namesUnknownPseudo(parent)
			? `:not(:not(${parent}))`
			: `:is(${parent})`;
	// A `;` no `\` escapes ends a parent whose space a second pass takes off.
	let escapes = 0;
	while (
		reference.charCodeAt(reference.length - 2 - escapes) === CC_REVERSE_SOLIDUS
	) {
		escapes++;
	}
	const endsOnSemicolon =
		reference.charCodeAt(reference.length - 1) === CC_SEMICOLON &&
		escapes % 2 === 0;
	const written = splitSelectorList(prelude);
	for (let i = 0; i < written.length; i++) {
		const raw = written[i];
		let one = trimCssWhiteSpace(raw);
		// An odd run of `\` ends on a lone one, which escaped the space the trim
		// took, or stood before a newline, which is no escape: that character is
		// kept either way, so the `\` escapes nothing that follows.
		let slashes = 0;
		while (one.charCodeAt(one.length - 1 - slashes) === CC_REVERSE_SOLIDUS) {
			slashes++;
		}
		if (slashes % 2 === 1) one += raw.charAt(raw.indexOf(one) + one.length);
		if (namesParent(one)) {
			written[i] = substituteAmpersand(one, reference);
			continue;
		}
		// A selector opening on a combinator is parted from the parent by that
		// combinator, and the printer writes those tight - so a space in front of
		// one is a space a second pass takes off. `||` is not one of them.
		const combinator = COMBINATOR_CODES.has(one.charCodeAt(0));
		// An empty selector - an invalid list the printer keeps - has no descendant
		// to part from the parent, nor one an empty parent or one ending on `;`
		// does: then no space.
		written[i] =
			combinator ||
			one.length === 0 ||
			reference.length === 0 ||
			endsOnSemicolon
				? reference + one
				: `${reference} ${one}`;
	}
	const list = written.join(",");
	// Ordered on what is written, not on what was: the list was canonical as the
	// nested rule spelled it, and writing the parent in front of each decides
	// the order. One selector is already the order it reads in.
	return written.length === 1 ? list : canonicalSelectorList(list);
};

// What a print reports where lowering nested rules would outgrow the bound
// `spendExpansion` keeps: each `&` writes the whole parent out again.
const NESTING_LEFT_NESTED =
	"CSS minification: writing every nested rule out would grow the stylesheet past its size bound, so some are left nested";

/**
 * {@link resolveNestedPrelude}, where what it writes fits in what the print may
 * still add. The bound is read before any of it is written.
 * @param {string} prelude the nested rule's printed prelude
 * @param {string} parent the enclosing rule's printed prelude
 * @returns {string | null} the prelude, or null where it does not fit
 */
const resolveNestedPreludeWithin = (prelude, parent) => {
	// Each `&`, and each selector naming none, writes the parent once, in
	// `:not(:not())` and `:is()` at most.
	let references = 1;
	for (let i = 0; i < prelude.length; i++) {
		const code = prelude.charCodeAt(i);
		if (code === CC_AMPERSAND || code === CC_COMMA) references++;
	}
	const bound = prelude.length + references * (parent.length + 16);
	if (bound > S._expansionLeft) {
		spendExpansion(bound, NESTING_LEFT_NESTED);
		return null;
	}
	const resolved = resolveNestedPrelude(prelude, parent);
	return spendExpansion(resolved.length, NESTING_LEFT_NESTED) ? resolved : null;
};

/**
 * A nested rule's prelude with its parent written as `&` in every selector, where
 * one opens on a combinator or only some name `&`: either way `:is()` of the list
 * would lose the parent the others imply.
 * @param {string} prelude the nested rule's printed prelude
 * @param {boolean=} always true to name the parent where no selector needs it by itself
 * @returns {string} the prelude naming `&` for every selector, or as it was
 */
const parentNamed = (prelude, always = false) => {
	const written = splitSelectorList(prelude);
	let relative = false;
	let naming = 0;
	for (let i = 0; i < written.length; i++) {
		written[i] = trimCssWhiteSpace(written[i]);
		if (COMBINATOR_CODES.has(written[i].charCodeAt(0))) relative = true;
		if (namesParent(written[i])) naming++;
	}
	if (!relative && (naming === written.length || (naming === 0 && !always))) {
		return prelude;
	}
	// One `&` for the list: one per selector would double the parent every level.
	// `:is()` holds compounds alone, and forgives a pseudo no engine is known to read.
	if (
		naming === 0 &&
		written.length > 1 &&
		written.every(isCompoundSelector) &&
		!namesUnknownPseudo(prelude)
	) {
		return `& :is(${written.join(",")})`;
	}
	for (let i = 0; i < written.length; i++) {
		const one = written[i];
		if (namesParent(one)) continue;
		written[i] = COMBINATOR_CODES.has(one.charCodeAt(0))
			? `&${one}`
			: `& ${one}`;
	}
	return written.join(",");
};

/**
 * Whether every `&` in a printed selector list stands first in its selector, so
 * what the parent leaves out may still be written in front: the `.dark &` of a
 * `.title` in `.card` is `.dark :is(.card .title)`, not `.card .dark .title`.
 * @param {string} prelude the nested rule's printed prelude
 * @returns {boolean} true when no `&` stands anywhere else
 */
const parentLeads = (prelude) =>
	splitSelectorList(prelude).every((one) => {
		const selector = trimCssWhiteSpace(one);
		return !namesParent(
			selector.charCodeAt(0) === CC_AMPERSAND ? selector.slice(1) : selector
		);
	});

/**
 * `declarationsPrecedeRules` read off the block.
 * @param {CssPath} path the walk's accessors
 * @param {Node} rule the enclosing rule
 * @returns {boolean} true when no declaration follows a rule
 */
const readDeclarationsPrecedeRules = (path, rule) => {
	const decls = declarationsOf(rule);
	if (decls === null || decls.length === 0) return true;
	// The rule asking holds this one, so the list it is in is never empty.
	const rules = /** @type {Rule[]} */ (rulesOf(rule));
	// The parser's list, in source order: the last declaration starts last.
	const lastDecl = path.start(decls[decls.length - 1]);
	let before = false;
	for (let i = 0; i < rules.length && !before; i++) {
		before = path.start(rules[i]) <= lastDecl;
	}
	if (!before) return true;
	// A rule an identical later sibling restates is dropped as dead, so it parts
	// nothing: judged on the source, as the drop itself is decided after this.
	if (!S._transforms.removeDeadRules) return false;
	const writer = S._stream.writer;
	if (writer !== undefined) {
		let empty = true;
		for (let i = 0; i < rules.length; i++) {
			if (path.start(rules[i]) <= lastDecl && writer.lookup(rules[i]) !== "") {
				empty = false;
				break;
			}
		}
		if (empty) return true;
	}
	/** @type {Set<string>} */
	const later = new Set();
	for (let i = 0; i < rules.length; i++) {
		if (path.start(rules[i]) > lastDecl) later.add(printedSource(rules[i]));
	}
	for (let i = 0; i < rules.length; i++) {
		if (
			path.start(rules[i]) <= lastDecl &&
			!later.has(printedSource(rules[i]))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Whether a block's declarations all stand before its rules, so taking the
 * rules out of it leaves the cascade as it was.
 *
 * A declaration written after a nested rule is read after it, and a rule the
 * parent's own selector matches would win against it once hoisted - so a block
 * that interleaves them keeps the nesting it was written with.
 * @param {CssPath} path the walk's accessors
 * @param {Node} rule the enclosing rule
 * @returns {boolean} true when no declaration follows a rule
 */
const declarationsPrecedeRules = (path, rule) => {
	// Recheck after the last declaration, once preceding rules have printed.
	// A recycled node is distinguished by its start.
	const start = path.start(rule);
	if (S._rulesPrecede === null) S._rulesPrecede = new Map();
	const decls = declarationsOf(rule);
	const afterDeclarations =
		decls !== null &&
		decls.length !== 0 &&
		path.start(path.node) > path.start(decls[decls.length - 1]);
	const known = S._rulesPrecede.get(rule);
	if (known !== undefined && Math.floor(known / 3) === start) {
		const answer = known % 3;
		if (answer !== 0 || !afterDeclarations) return answer === 2;
	}
	const precede = readDeclarationsPrecedeRules(path, rule);
	S._rulesPrecede.set(
		rule,
		start * 3 + (precede ? 2 : afterDeclarations ? 1 : 0)
	);
	return precede;
};

/**
 * Whether a block holds a declaration at any depth, so an at-rule styles something.
 * @param {Node} rule the rule whose block is read
 * @returns {boolean} true when one is written in it
 */
const holdsDeclaration = (rule) => {
	const decls = declarationsOf(rule);
	if (decls !== null && decls.length !== 0) return true;
	const rules = rulesOf(rule);
	return rules !== null && rules.some(holdsDeclaration);
};

/**
 * @param {Node} rule a rule
 * @returns {boolean} true when it is a `@layer`
 */
const isLayer = (rule) =>
	A.type(rule) === NodeType.AtRule && atKeywordOf(rule) === "layer";

/**
 * @param {Node} rule a rule
 * @returns {boolean} true when its order against the rules before it decides what wins
 */
const isOrderedAtRule = (rule) =>
	A.type(rule) === NodeType.AtRule && !isLayer(rule) && holdsDeclaration(rule);

/**
 * @param {Node} rule a rule
 * @returns {boolean} true when it is a `@layer` or holds one at any depth
 */
const opensLayer = (rule) => {
	if (isLayer(rule)) return true;
	const rules = rulesOf(rule);
	return rules !== null && rules.some(opensLayer);
};

/**
 * Whether a rule the enclosing one holds after this one answers `matches`.
 * @param {CssPath} path the walk's accessors
 * @param {Node} rule the enclosing rule
 * @param {Map<Node, number>} known where the last such rule starts in each rule asked about, or that rule's own start
 * @param {(rule: Node) => boolean} matches what is looked for
 * @returns {boolean} true when one follows
 */
const isFollowedBy = (path, rule, known, matches) => {
	const start = path.start(rule);
	const own = path.start(path.node);
	let last = known.get(rule);
	// A recycled node's answer lies before the rule that now holds its id.
	if (last === undefined || last < start) {
		last = start;
		const rules = /** @type {Rule[]} */ (rulesOf(rule));
		// Only what is still to print is read, so nothing here is recycled.
		for (let i = rules.length - 1; i >= 0; i--) {
			const at = path.start(rules[i]);
			if (at <= own) break;
			if (matches(rules[i])) {
				last = at;
				break;
			}
		}
		known.set(rule, last);
	}
	return own < last;
};

/**
 * Whether hoisting this rule past the at-rules after it, which stay in the
 * enclosing rule, would change what wins. A `@layer` wins or loses by its layer
 * wherever it stands, so only a rule opening one itself is ordered against it.
 * @param {CssPath} path the walk's accessors
 * @param {Node} rule the enclosing rule
 * @returns {boolean} true when it has to stay
 */
const staysBeforeAtRule = (path, rule) => {
	if (S._lastAtRules === null) S._lastAtRules = new Map();
	if (S._lastLayers === null) S._lastLayers = new Map();
	return (
		isFollowedBy(path, rule, S._lastAtRules, isOrderedAtRule) ||
		(isFollowedBy(path, rule, S._lastLayers, isLayer) && opensLayer(path.node))
	);
};

/**
 * Whether a rule's nested rules are taken out of it and written on their own.
 * @param {CssPath} path the walk's accessors
 * @param {Node | null} parent the rule this one is written in, if any
 * @returns {boolean} true when this rule is one of them
 */
const hoistedOutOf = (path, parent) =>
	S._loweringNesting &&
	parent !== null &&
	// An at-rule is what the rules in it are written under, so taking it out of
	// the rule it stands in would take them out of its query as well.
	path.type() === NodeType.QualifiedRule &&
	path.type(parent) === NodeType.QualifiedRule &&
	declarationsPrecedeRules(path, parent) &&
	!staysBeforeAtRule(path, parent);

/**
 * Whether a rule holds rules of its own still waiting to be written.
 * @param {Node} node the rule
 * @returns {boolean} true when a rule is still waiting to be written in it
 */
const holdsNested = (node) => {
	for (let i = 0; i < S._pendingNested.length; i++) {
		if (S._pendingNested[i].owner === node) return true;
	}
	return false;
};

/**
 * A joined run's selector list, canonical. A run that joined nothing is written
 * as it stands, so a rule the hoist only moved pays no read of its own list.
 * @param {{ prelude: string, rest: string, joined: boolean }} run what the join left
 * @returns {string} the list to write
 */
const settledPrelude = (run) =>
	run.joined ? canonicalSelectorList(run.prelude) : run.prelude;

/**
 * @param {Node} node a rule whose text is several rules
 * @param {RuleEntry[]} runs an entry per rule, in the order the text holds them
 * @returns {void}
 */
const setHoistedRuns = (node, runs) => {
	const i = node;
	// A rule records its runs once as it prints, and lowering nesting streams no
	// block, so no id is reused before the entries clear.
	S._hoistedRunNodes[S._hoistedRunCount++] = i;
	S._hoistedRuns[i] = runs;
};

/**
 * A rule a hoist wrote, as an entry the merge can join others onto.
 * @param {string} text the rule
 * @param {number} prelude its prelude's length
 * @returns {RuleEntry} its entry
 */
const hoistedEntry = (text, prelude) => ({
	text,
	prelude,
	atRule: false,
	// A block holding an at-rule the hoist left in place is not one another's
	// declarations may follow without crossing it.
	plain: !text.includes("{", prelude + 1),
	listable: LIST_UNKNOWN,
	listKind: LIST_KIND_SELECTOR,
	children: null,
	head: "",
	unordered: false,
	list: null,
	block: null,
	declarations: null
});

/**
 * Write one run out, counting it and taking down where the first one's block
 * begins.
 * @param {{ prelude: string, rest: string, joined: boolean }} run what the join left
 * @returns {string} the rule
 */
const flushRun = (run) => {
	const prelude = settledPrelude(run);
	const at = run.rest.indexOf(OWN_PRELUDE);
	const text =
		prelude +
		(at === -1
			? run.rest
			: run.rest.slice(0, at) +
				prelude +
				run.rest.slice(at + OWN_PRELUDE.length));
	S._nestedRuns.push({ text, prelude: prelude.length });
	return text;
};

/**
 * The rules written in one rule, taken out of it: each drained entry's prelude
 * is written against `prelude`, and where the rule is itself one written in
 * another they go back on the list for that one to write instead.
 * @param {CssPath} path the walk's accessors
 * @param {Node} node the rule itself, which is what its own entries name
 * @param {string} prelude the rule's printed prelude
 * @param {string | null} rest the rule's own block, or null where it writes none
 * @param {boolean} hoistable false where the rule is several rules with preludes of their own, which stay where they were written
 * @param {readonly string[]=} copies the preludes a prefix copy wrote it as
 * @param {string=} copyRest the block each of those carries, as a prefix copy writes it
 * @param {Set<Node> | null=} dead the rules in it a twin made dead, which are not written
 * @returns {string | null} the text to write after the rule, or null when the rule goes on the list itself
 */
const writeNested = (
	path,
	node,
	prelude,
	rest,
	hoistable,
	copies,
	copyRest,
	dead
) => {
	// Only what was written in this rule: the walk is post-order, so an earlier
	// sibling's rules are on the list too, waiting for the parent they share.
	/** @type {{ prelude: string, rest: string, owner: Node | null, apart?: boolean, source?: Node }[]} */
	const taken = [];
	// A rule written in another names its own parent where its list opens on a
	// combinator, so that parent stays an `&` the next level out writes in.
	// Read only once a rule written in this one asks.
	/** @type {string | undefined} */
	let against;
	// Whether each selector is one compound: a complex one goes in `:is()`, which
	// a parent left in front of it would no longer reach into.
	/** @type {boolean | undefined} */
	let compounds;
	// An invalid selector makes a list invalid, and with it every rule written in
	// it, which no hoisted copy may bring back to life. A stylesheet's own rule
	// relates to nothing, so a selector of it opening on a combinator is one.
	/** @type {boolean | undefined} */
	let invalid;
	// The runs of neighbors the bound leaves nested, each written in one copy of
	// the parent; read back to front, so each run's rules are too.
	/** @type {{ one: { prelude: string, rest: string }, parts: string[] }[]} */
	const left = [];
	for (let i = S._pendingNested.length - 1; i >= 0; i--) {
		if (S._pendingNested[i].owner !== node) continue;
		if (invalid === undefined) {
			invalid =
				holdsInvalidSelector(prelude) ||
				((path.parent === null ||
					path.type(path.parent) === NodeType.Stylesheet) &&
					splitSelectorList(prelude).some((one) =>
						COMBINATOR_CODES.has(trimCssWhiteSpace(one).charCodeAt(0))
					));
		}
		if (invalid || holdsInvalidSelector(S._pendingNested[i].prelude)) {
			S._pendingNested.splice(i, 1);
			continue;
		}
		if (against === undefined) {
			against =
				path.parent !== null && path.type(path.parent) !== NodeType.Stylesheet
					? parentNamed(prelude)
					: prelude;
		}
		const one = S._pendingNested[i];
		S._pendingNested.splice(i, 1);
		if (dead && one.source !== undefined && dead.has(one.source)) continue;
		const written = one.prelude;
		const block = one.rest;
		if (compounds === undefined) {
			compounds = splitSelectorList(prelude).every(isCompoundSelector);
		}
		// Only a rule written in another has a parent to name.
		const named =
			path.within(NodeType.QualifiedRule) &&
			!(compounds && parentLeads(written));
		const resolved = resolveNestedPreludeWithin(
			written,
			named ? parentNamed(prelude, true) : against
		);
		const group = left.length === 0 ? undefined : left[left.length - 1];
		if (resolved !== null) {
			one.prelude = resolved;
			taken.unshift(one);
		} else {
			// Past the bound the rule stays nested in its parent, as written, and so
			// does the dark-scheme rule naming it.
			const part = written + block.replace(OWN_PRELUDE, () => written);
			if (one.apart === true) {
				// A prefix copy keeps a copy of its own, so a second print lowers
				// nothing it left nested.
				one.rest = `{${part}}`;
				one.prelude = against;
				taken.unshift(one);
			} else if (group !== undefined && taken[0] === group.one) {
				// The rule after it stays nested too, so the two share one copy of the
				// parent: what the bound refuses never writes the parent again per rule.
				group.parts.push(part);
			} else {
				one.prelude = against;
				left.push({ one, parts: [part] });
				taken.unshift(one);
			}
		}
		// A prefix copy carries this rule's nested rules too: each is resolved
		// against the copy's prelude, and stands apart, as the copy does.
		if (copies !== undefined) {
			for (let j = copies.length - 1; j >= 0; j--) {
				const copied = resolveNestedPreludeWithin(
					written,
					named || against !== prelude
						? parentNamed(copies[j], named)
						: copies[j]
				);
				if (copied === null) continue;
				taken.unshift({
					prelude: copied,
					rest: block,
					owner: one.owner,
					apart: true
				});
			}
		}
	}
	for (const group of left) {
		group.one.rest = `{${group.parts.reverse().join("")}}`;
	}
	const hoisted = hoistable && hoistedOutOf(path, path.parent);
	const owner = hoisted ? path.parent : null;
	if (hoisted) {
		// A prefix copy wrote this rule under a prelude of its own, carrying the
		// same block - so each goes out against the parent, in the order they were
		// written, rather than the whole group staying nested.
		if (rest !== null && copies !== undefined) {
			for (const copy of copies) {
				S._pendingNested.push({
					prelude: copy,
					rest: /** @type {string} */ (copyRest),
					owner,
					apart: true,
					source: node
				});
			}
		}
		if (rest !== null) {
			S._pendingNested.push({
				prelude,
				rest,
				owner,
				apart: copies !== undefined,
				source: node
			});
		}
		for (let i = 0; i < taken.length; i++) {
			taken[i].owner = owner;
			S._pendingNested.push(taken[i]);
		}
		return null;
	}
	// Hoisting writes these out as text, so the sibling merge never reads them -
	// two nested rules printing one block would stay two until a second pass.
	// They are neighbors here and nowhere else, so the run is joined here.
	let out = "";
	S._nestedRuns = [];
	/** @type {{ prelude: string, rest: string, joined: boolean } | null} */
	let held = null;
	// The dark-scheme rules of the copies written so far, waiting for one query.
	let dark = "";
	// The rule the hoist emptied stands right in front of the run and may print
	// the same block, so it is offered the join first - never a prefix copy's
	// rule, which stands apart. Read out of band, by the caller writing it.
	S._nestedTookParent =
		rest !== null &&
		taken.length !== 0 &&
		taken[0].apart !== true &&
		taken[0].rest === rest;
	if (rest !== null && S._nestedTookParent) {
		held = { prelude, rest, joined: false };
	}
	for (let i = 0; i < taken.length; i++) {
		const one = taken[i];
		// A prefix copy is written as a rule of its own, since one selector an
		// engine cannot read takes the whole list with it - so a list is not what
		// these may be joined into.
		if (one.apart === true) {
			if (held !== null) out += flushRun(held);
			held = null;
			const own = one.rest.indexOf(OWN_PRELUDE);
			if (own === -1) {
				out += flushRun({
					prelude: one.prelude,
					rest: one.rest,
					joined: false
				});
				continue;
			}
			// WHY: a copy and its rule each carry a dark-scheme rule, which only
			// sets the toggles every one of them sets alike, so one query after
			// them all holds the lot, as a second pass would join them.
			const query = one.rest.lastIndexOf(PREFERS_DARK, own);
			const written = flushRun({
				prelude: one.prelude,
				rest: one.rest.slice(0, query),
				joined: false
			});
			out += written;
			dark +=
				written.slice(0, S._nestedRuns[S._nestedRuns.length - 1].prelude) +
				one.rest.slice(own + OWN_PRELUDE.length, -1);
			const next = i + 1 < taken.length ? taken[i + 1] : undefined;
			if (
				next === undefined ||
				next.apart !== true ||
				next.rest.slice(next.rest.lastIndexOf(PREFERS_DARK)) !==
					one.rest.slice(query)
			) {
				const joined = `${one.rest.slice(query, own)}${dark}}`;
				S._nestedRuns[S._nestedRuns.length - 1].text += joined;
				out += joined;
				dark = "";
			}
			continue;
		}
		if (held !== null && held.rest === one.rest) {
			// Concatenated, like every other join: the list is ordered once, below,
			// where the run that grew it ends.
			held.prelude += `,${one.prelude}`;
			held.joined = true;
			continue;
		}
		if (held !== null) out += flushRun(held);
		held = { prelude: one.prelude, rest: one.rest, joined: false };
	}
	if (held !== null) out += flushRun(held);
	return out;
};

/**
 * Record what a hoisted run wrote: one rule is an entry of its own, and several
 * are an entry each, so the rules around them may join onto any of them.
 * @param {string} text what the run wrote
 * @param {string | null} parent the emptied rule's own text written in front of it, if any
 * @param {number} parentPrelude that rule's prelude length
 * @returns {void}
 */
const recordHoistedRule = (text, parent, parentPrelude) => {
	const node = S._walkNode;
	if (parent === null && S._nestedRuns.length === 1) {
		setRuleEntry(node, hoistedEntry(text, S._nestedRuns[0].prelude));
		return;
	}
	/** @type {RuleEntry[]} */
	const runs = [];
	if (parent !== null) runs.push(hoistedEntry(parent, parentPrelude));
	for (let i = 0; i < S._nestedRuns.length; i++) {
		runs.push(hoistedEntry(S._nestedRuns[i].text, S._nestedRuns[i].prelude));
	}
	setHoistedRuns(node, runs);
};

/**
 * Whether a rule whose nested rules a lowering writes out holds a selector no
 * target can read: every target drops the list over it, and the rules nested
 * in it with it, which `:is()` around the list would forgive.
 * @param {Node} rule the rule
 * @param {string} list its printed selector list
 * @returns {boolean} true when the rule and its nested rules may go
 */
const lowersThroughGoneEngine = (rule, list) => {
	if (!S._transforms.removeDeadRules || !list.includes(":-")) return false;
	const nested = rulesOf(rule);
	if (nested === null || nested.length === 0) return false;
	const selectors = splitSelectorList(list);
	for (let i = 0; i < selectors.length; i++) {
		if (needsGoneEnginePseudo(selectors[i])) return true;
	}
	return false;
};

/**
 * Writes what a print's target browsers cannot read in a spelling they can.
 * The run in `syntax-core.js` loads it for a print with a browser selection, and
 * it and the compression plugin reach it through `SyntaxParser#_lowering`.
 */
class LoweringPlugin {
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
			(S._targetAllows & ALLOWS_NESTING) === 0 &&
			(S._targetAllows & ALLOWS_IS_SELECTOR) !== 0 &&
			S._transforms.lowerUnsupported &&
			writer !== undefined &&
			writer.options.mode === "minify";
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
	}

	/**
	 * A hex color with an alpha, for a target that does not read the notation.
	 * @param {string} text a printed hash token
	 * @returns {string | null} the color it names, or null to keep the text
	 */
	hexColor(text) {
		if (
			(S._targetAllows & ALLOWS_HEX_ALPHA) !== 0 ||
			!S._transforms.lowerUnsupported
		) {
			return null;
		}
		return hexAlphaFallback(text);
	}

	/**
	 * A gradient's double-position stops, for a target that does not read them.
	 * @param {string} fn the function name, lowercased
	 * @param {string} inner the argument text
	 * @returns {string | null} the rewritten arguments, or null when nothing changed
	 */
	gradientStops(fn, inner) {
		if (
			(S._targetAllows & ALLOWS_DOUBLE_POSITION) !== 0 ||
			!S._transforms.lowerUnsupported
		) {
			return null;
		}
		return splitDoublePositionStops(fn, inner);
	}

	/**
	 * The font names `system-ui` stands for, for a target that does not read it.
	 * @param {string} name an identifier in a font family list
	 * @returns {string | null} the font names, or null to keep the identifier
	 */
	systemUiFont(name) {
		return (S._targetAllows & ALLOWS_SYSTEM_UI) === 0 &&
			S._transforms.lowerUnsupported &&
			asciiCaseInsensitiveMatch(name, "system-ui")
			? SYSTEM_UI_STACK
			: null;
	}

	/**
	 * Rewrite the selectors a target does not read, in the printed parts, in place.
	 * @param {string[]} parts a qualified rule's printed prelude parts
	 * @returns {void}
	 */
	selectorParts(parts) {
		if ((S._targetAllows & ALLOWS_IS_SELECTOR) === 0) {
			// Nothing to write it as.
		} else if (
			((S._targetAllows & ALLOWS_NOT_SELECTOR_LIST) === 0 ||
				(S._targetAllows & ALLOWS_LANG_ARGUMENT_LIST) === 0) &&
			S._transforms.lowerUnsupported
		) {
			lowerSelectorLists(parts);
		}
		if (
			(S._targetAllows & ALLOWS_DIR_SELECTOR) === 0 &&
			S._transforms.rewriteDirSelector
		) {
			lowerDirSelector(parts);
		}
	}

	/**
	 * Rewrite a media query's range spelling, for a target that does not read it.
	 * @param {string[]} parts a media query's printed parts
	 * @returns {void}
	 */
	mediaQueryParts(parts) {
		if (S._transforms.lowerUnsupported) useMinMaxSpelling(parts);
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
	 * @param {string} inner the call's argument text
	 * @returns {string | null} the substitutions, or null to keep the call
	 */
	lightDark(inner) {
		const halves = splitTopLevelArguments(inner);
		// A half the target cannot read would substitute into a `var()` and make
		// the declaration invalid at computed-value time, where nothing before it
		// is read; an empty half leaves no such call to lower, so both are skipped.
		if (
			halves.length !== 2 ||
			halves[0].trim().length === 0 ||
			halves[1].trim().length === 0 ||
			namesUnreadableColor(inner)
		) {
			return null;
		}
		S._lightDarkUsed = true;
		return `var(${LIGHT_PROPERTY},${halves[0].trim()})var(${DARK_PROPERTY},${halves[1].trim()})`;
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
					? `${body};${toggle.toggle.slice(0, -1)}`
					: `${body.slice(0, at)}${toggle.toggle}${body.slice(at)}`,
			flip: toggle.flip
		};
	}

	/**
	 * Whether a rule holds nested rules still waiting to be written out.
	 * @param {Node} node the rule
	 * @returns {boolean} true when a rule is still waiting to be written in it
	 */
	holdsNested(node) {
		return holdsNested(node);
	}

	/**
	 * Take a rule's nested rules out of it, see `writeNested`.
	 * @param {CssPath} path the walk's accessors
	 * @param {Node} node the rule itself, which is what its own entries name
	 * @param {string} prelude the rule's printed prelude
	 * @param {string | null} rest the rule's own block, or null where it writes none
	 * @param {boolean} hoistable false where the rule is several rules with preludes of their own
	 * @param {readonly string[]=} copies the preludes a prefix copy wrote it as
	 * @param {string=} copyRest the block each of those carries
	 * @param {Set<Node> | null=} dead the rules in it a twin made dead
	 * @returns {string | null} the text to write after the rule, or null when the rule goes on the list itself
	 */
	nested(path, node, prelude, rest, hoistable, copies, copyRest, dead) {
		return writeNested(
			path,
			node,
			prelude,
			rest,
			hoistable,
			copies,
			copyRest,
			dead
		);
	}

	/**
	 * Drop the nested rules waiting in a rule whose whole block is dropped.
	 * @param {Node} node the rule
	 * @returns {void}
	 */
	dropNested(node) {
		for (let i = S._pendingNested.length - 1; i >= 0; i--) {
			if (S._pendingNested[i].owner === node) S._pendingNested.splice(i, 1);
		}
	}

	/**
	 * Record what a hoisted run wrote, see `recordHoistedRule`.
	 * @param {string} text what the run wrote
	 * @param {string | null} parent the emptied rule's own text written in front of it, if any
	 * @param {number} parentPrelude that rule's prelude length
	 * @returns {void}
	 */
	recordHoistedRule(text, parent, parentPrelude) {
		recordHoistedRule(text, parent, parentPrelude);
	}

	/**
	 * Whether a rule whose nested rules are written out holds a selector no
	 * target reads, see `lowersThroughGoneEngine`.
	 * @param {Node} rule the rule
	 * @param {string} list its printed selector list
	 * @returns {boolean} true when the rule and its nested rules may go
	 */
	nestedGoneEngine(rule, list) {
		return lowersThroughGoneEngine(rule, list);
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
