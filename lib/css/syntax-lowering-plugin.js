/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CustomMediaAlternative, PrintContext } from "./syntax-parser.js" */

const {
	BOX_LONGHANDS,
	BOX_SHORTHANDS,
	COLOR_KEYWORDS,
	CSS_WIDE_KEYWORDS,
	FAMILY_LONGHANDS,
	GRADIENT_LAST_POSITIONS,
	ONE_VALUE_PAIR_SHORTHANDS,
	PAIR_LONGHANDS,
	PLACE_SHORTHANDS,
	SUPPORTED_FROM,
	SUPPORT_BROWSERS,
	SYSTEM_UI_STACK,
	UNSHARED_LONGHAND_KEYWORDS,
	getDeclarationRanks
} = require("./data");
const {
	DARK_PROPERTY,
	IMPORTANT,
	LIGHT_PROPERTY,
	NESTED_CUSTOM_MEDIA_REFERENCE_RE,
	S,
	SEP,
	alphaByteText,
	asciiLowercaseName,
	boxSlotsUnreadable,
	closingParenthesis,
	collapseBox,
	containsSubstitutionFunction,
	expandBox,
	familySlots,
	isIdentCodePoint,
	minifyPolarColorFunction,
	parted,
	printedProperty,
	printedValueEnd,
	queryKeyword,
	readsAll,
	readsAllStated,
	skipEscape,
	spendCustomExpansion,
	splitPrintedComponents,
	splitSelectorList,
	splitTopLevelArguments,
	splitTopLevelSpaces,
	targetSupports,
	toLowerCaseIfNeeded,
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
	CC_HYPHEN_MINUS,
	CC_LEFT_CURLY,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_NUMBER_SIGN,
	CC_QUOTATION_MARK,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_CURLY,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SEMICOLON,
	CC_SPACE,
	asciiCaseInsensitiveMatch,
	consumeTheRemnantsOfABadUrl,
	identNamesUrl,
	isAsciiWhitespace,
	isHexDigit
} = require("./syntax-tokenizer");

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
		const found = SELECTOR_LIST_PSEUDO_RE.exec(parts[i]);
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
	if (
		(S._targetAllows & ALLOWS_PLACE_SHORTHAND) !== 0 &&
		(S._targetAllows & ALLOWS_OVERFLOW_TWO_VALUES) !== 0 &&
		(S._targetAllows & ALLOWS_INSET_SHORTHAND) !== 0 &&
		(S._targetAllows & ALLOWS_TEXT_DECORATION_COLOR_STYLE) !== 0 &&
		(S._targetAllows & ALLOWS_TEXT_DECORATION_THICKNESS) !== 0
	) {
		return null;
	}
	const colon = text.indexOf(":");
	// A custom property's value is a token stream, not a shorthand's slots.
	if (colon <= 0 || text.charCodeAt(1) === CC_HYPHEN_MINUS) return null;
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
			boxSlotsUnreadable(property, values)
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

// One condition asking for a `@custom-media` name, as printed.
const CUSTOM_MEDIA_REFERENCE_RE = /^\(\s*(--[^\s()]+)\s*\)$/;

// A media type: an identifier, which no keyword between conditions is.
const MEDIA_TYPE_RE = /^-?[a-zA-Z_\u0080-\uFFFF][\w\u0080-\uFFFF-]*$/;

/**
 * @param {string} token a printed query token
 * @returns {boolean} true where it is `and`, `or`, `not` or `only`
 */
const isQueryKeyword = (token) => {
	const keyword = queryKeyword(token);
	return (
		keyword === "and" ||
		keyword === "or" ||
		keyword === "not" ||
		keyword === "only"
	);
};

/**
 * Split a printed media query into its top-level tokens: a `(...)` group is one,
 * and a keyword whose comment was kept is one apart from the `(` it precedes.
 * @param {string} query one printed media query
 * @returns {string[]} its tokens
 */
const queryTokens = (query) => {
	/** @type {string[]} */
	const tokens = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i <= query.length; i++) {
		const code = i === query.length ? CC_SPACE : query.charCodeAt(i);
		if (code === CC_LEFT_PARENTHESIS) {
			if (depth === 0 && i > start && query.endsWith("/**/", i)) {
				tokens.push(query.slice(start, i));
				start = i;
			}
			depth++;
		} else if (code === CC_RIGHT_PARENTHESIS) {
			depth--;
		} else if (depth <= 0 && isAsciiWhitespace(code)) {
			if (i > start) tokens.push(query.slice(start, i));
			start = i + 1;
		}
	}
	return tokens;
};

/**
 * @param {string[]} tokens a query's tokens
 * @returns {string} them printed, spaced but where a kept comment parts them
 */
const joinQueryTokens = (tokens) => {
	let out = tokens[0];
	for (let i = 1; i < tokens.length; i++) {
		out += tokens[i - 1].endsWith("/**/") ? tokens[i] : ` ${tokens[i]}`;
	}
	return out;
};

/**
 * @param {string} text one alternative of a printed `@custom-media` query
 * @returns {CustomMediaAlternative} it, read
 */
const customMediaAlternative = (text) => {
	const tokens = queryTokens(text);
	/** @type {CustomMediaAlternative} */
	const read = {
		kind: "other",
		prefix: [],
		type: "",
		tokens: [],
		written: tokens
	};
	if (tokens.length === 0) return read;
	const first = queryKeyword(tokens[0]);
	if (tokens.length === 1 && (first === "true" || first === "false")) {
		read.kind = first;
		return read;
	}
	if (
		tokens[0].charCodeAt(0) === CC_LEFT_PARENTHESIS ||
		(first === "not" &&
			tokens.length > 1 &&
			tokens[1].charCodeAt(0) === CC_LEFT_PARENTHESIS)
	) {
		read.kind = "condition";
		read.tokens = tokens;
		return read;
	}
	let at = 0;
	if (first === "only" || first === "not") {
		read.prefix = [tokens[0]];
		at = 1;
	}
	const type = tokens[at];
	if (
		type === undefined ||
		!MEDIA_TYPE_RE.test(type) ||
		isQueryKeyword(type) ||
		(at + 1 < tokens.length && queryKeyword(tokens[at + 1]) !== "and")
	) {
		return read;
	}
	read.kind = first === "not" ? "negated" : "typed";
	read.type = type;
	read.tokens = tokens.slice(at + 2);
	return read;
};

/**
 * A condition's tokens as a `(...)` group, the one form every place in a
 * condition reads.
 * @param {string[]} tokens the condition's tokens
 * @returns {string} it as one group
 */
const conditionGroup = (tokens) =>
	tokens.length === 1 ? tokens[0] : `(${joinQueryTokens(tokens)})`;

/**
 * A condition's tokens as they may stand in a chain of `and`: as written where
 * each is joined by `and` alone, else as one group.
 * @param {string[]} tokens the condition's tokens
 * @returns {string[]} what to write in the chain
 */
const andChainTokens = (tokens) => {
	for (const token of tokens) {
		const keyword = queryKeyword(token);
		if (keyword === "or" || keyword === "not") {
			return [conditionGroup(tokens)];
		}
	}
	return tokens;
};

/**
 * What a `@custom-media` name stands for as one condition, which only a query of
 * bare conditions has: alternatives are one `or`.
 * @param {CustomMediaAlternative[]} alternatives the query's alternatives
 * @returns {string | null} the condition as one group, or null
 */
const customMediaCondition = (alternatives) => {
	for (const alternative of alternatives) {
		if (alternative.kind !== "condition") return null;
	}
	if (alternatives.length === 1) {
		return conditionGroup(alternatives[0].tokens);
	}
	return `(${alternatives
		.map((alternative) => conditionGroup(alternative.tokens))
		.join(" or ")})`;
};

/**
 * @param {string} name a `@custom-media` name
 * @returns {CustomMediaAlternative[] | undefined} the query it stands for, read
 */
const customMediaQuery = (name) => {
	const query = S._customMedia.get(name);
	if (query === undefined || !spendCustomExpansion(query.length)) {
		return undefined;
	}
	return splitTopLevelArguments(query).map(customMediaAlternative);
};

/**
 * A media query's tokens with one of them dropped, and the `and` joining it.
 * @param {string[]} tokens the query's tokens
 * @param {number} at the one to drop
 * @returns {string[] | null} what is left, or null where no `and` joins it
 */
const withoutQueryToken = (tokens, at) => {
	const from = at > 0 ? at - 1 : at;
	const joint = tokens[at > 0 ? at - 1 : at + 1];
	if (joint === undefined || queryKeyword(joint) !== "and") return null;
	return [...tokens.slice(0, from), ...tokens.slice(from + 2)];
};

/**
 * Write one media query's `@custom-media` names as the queries they stand for.
 * A name standing for alternatives beside anything else is written as one query
 * per alternative, where each can be; else the query is left as written.
 * @param {string[]} tokens the query's tokens
 * @param {number} from the first token not written out already, so what a name
 * stands for is never read for names again
 * @returns {string[][] | null} the queries it is written as, or null for as written
 */
const writeCustomMediaQuery = (tokens, from) => {
	let changed = false;
	// A name inside a group can only be one condition there.
	for (let i = from; i < tokens.length; i++) {
		if (CUSTOM_MEDIA_REFERENCE_RE.test(tokens[i])) continue;
		const written = tokens[i].replace(
			NESTED_CUSTOM_MEDIA_REFERENCE_RE,
			/**
			 * Writes one nested custom media reference as its condition.
			 * @param {string} reference the reference
			 * @param {string} name the custom media's name
			 * @returns {string} the condition, or the reference when it has none
			 */
			(reference, name) => {
				const alternatives = customMediaQuery(name);
				const condition =
					alternatives === undefined
						? null
						: customMediaCondition(alternatives);
				return condition === null ? reference : condition;
			}
		);
		if (written !== tokens[i]) {
			tokens = [...tokens];
			tokens[i] = written;
			changed = true;
		}
	}
	/** @type {CustomMediaAlternative[] | undefined} */
	let alternatives;
	let at = from;
	for (; at < tokens.length; at++) {
		const found = CUSTOM_MEDIA_REFERENCE_RE.exec(tokens[at]);
		if (found === null) continue;
		alternatives = customMediaQuery(found[1]);
		if (alternatives !== undefined) break;
	}
	if (alternatives === undefined) return changed ? [tokens] : null;
	/** @type {string[][]} */
	const queries = [];
	if (tokens.length === 1) {
		for (const alternative of alternatives) {
			if (alternative.kind === "true") {
				queries.push(["all"]);
			} else if (alternative.kind !== "false") {
				queries.push(alternative.written);
			}
		}
		return queries;
	}
	// In a chain of `and` that no `not` turns, each alternative is a query of its
	// own, which every target reads; elsewhere they can only be one condition.
	if (
		queryKeyword(tokens[0]) === "not" ||
		(at > 0 && queryKeyword(tokens[at - 1]) === "not") ||
		tokens.some((token) => queryKeyword(token) === "or")
	) {
		const condition = customMediaCondition(alternatives);
		if (condition === null) return changed ? [tokens] : null;
		const written = [...tokens];
		written[at] = condition;
		return writeCustomMediaQuery(written, at + 1) || [written];
	}
	const typed =
		queryKeyword(tokens[0]) === "only" ||
		!(
			tokens[0].charCodeAt(0) === CC_LEFT_PARENTHESIS ||
			CUSTOM_MEDIA_REFERENCE_RE.test(tokens[0])
		);
	// Each alternative past the first copies the rest of the query.
	let copies = -1;
	for (const alternative of alternatives) {
		if (alternative.kind !== "false") copies++;
	}
	if (copies > 0) {
		let rest = 0;
		for (let i = 0; i < tokens.length; i++) {
			if (i !== at) rest += tokens[i].length + 1;
		}
		if (!spendCustomExpansion(copies * rest)) return changed ? [tokens] : null;
	}
	for (const alternative of alternatives) {
		/** @type {string[]} */
		let written;
		let next = at;
		if (alternative.kind === "false") continue;
		if (alternative.kind === "condition") {
			const inserted = andChainTokens(alternative.tokens);
			written = [...tokens.slice(0, at), ...inserted, ...tokens.slice(at + 1)];
			next = at + inserted.length;
		} else if (alternative.kind === "true" || alternative.kind === "typed") {
			const all =
				alternative.kind === "true" ||
				(alternative.prefix.length === 0 &&
					asciiLowercaseName(alternative.type) === "all");
			if (typed && !all) return changed ? [tokens] : null;
			const inserted = andChainTokens(alternative.tokens);
			const rest =
				inserted.length === 0
					? withoutQueryToken(tokens, at)
					: [...tokens.slice(0, at), ...inserted, ...tokens.slice(at + 1)];
			// Nothing left is a query that was never valid, as is no `and` beside it.
			if (rest === null || rest.length === 0) {
				return changed ? [tokens] : null;
			}
			next = inserted.length === 0 ? Math.max(at - 1, 0) : at + inserted.length;
			if (typed || all) {
				written = rest;
			} else {
				written = [...alternative.prefix, alternative.type, "and", ...rest];
				next += alternative.prefix.length + 2;
			}
		} else {
			return changed ? [tokens] : null;
		}
		const more = writeCustomMediaQuery(written, next);
		if (more === null) queries.push(written);
		else for (const one of more) queries.push(one);
	}
	return queries;
};

/**
 * Write each condition naming a `@custom-media` as the query it stands for, in
 * the printed parts, in place; a query left with no alternative is `not all`.
 * @param {string[]} parts the prelude's printed parts
 * @returns {void}
 */
const writeCustomMedia = (parts) => {
	/** @type {string[][]} */
	const queries = [[]];
	for (let i = 1; i < parts.length; i++) {
		if (parts[i] === ",") queries.push([]);
		else queries[queries.length - 1].push(parts[i]);
	}
	/** @type {string[][]} */
	const written = [];
	let changed = false;
	for (const query of queries) {
		const tokens = query.filter((part) => part.trim().length !== 0);
		const resolved =
			tokens.length === 0 ? null : writeCustomMediaQuery(tokens, 0);
		if (resolved === null) {
			written.push(query);
			continue;
		}
		changed = true;
		let lead = 0;
		while (lead < query.length && query[lead].trim().length === 0) lead++;
		for (let i = 0; i < resolved.length; i++) {
			/** @type {string[]} */
			const one = i === 0 ? query.slice(0, lead) : [];
			const each = resolved[i];
			for (let j = 0; j < each.length; j++) {
				if (j > 0 && !each[j - 1].endsWith("/**/")) one.push(" ");
				one.push(each[j]);
			}
			written.push(one);
		}
	}
	if (!changed) return;
	const lead = queries[0].length > 0 && queries[0][0].trim().length === 0;
	parts.length = 1;
	if (written.length === 0) {
		if (lead) parts.push(" ");
		parts.push("not", " ", "all");
		return;
	}
	for (let i = 0; i < written.length; i++) {
		if (i > 0) parts.push(",");
		for (const part of written[i]) parts.push(part);
	}
};

// `@custom-media --name <query>`, as printed: the name it states and the query.
const CUSTOM_MEDIA_RE = /^@[^\s]+\s+(--[^\s]+)\s+([^]+)$/;

/**
 * Take down what a `@custom-media` prelude names, so a condition asking for it
 * is written as the query instead. False where the prelude states no query.
 * @param {string} prelude the rule's printed prelude
 * @returns {boolean} true when the name was taken down
 */
const takeCustomMedia = (prelude) => {
	const found = CUSTOM_MEDIA_RE.exec(prelude);
	if (found === null) return false;
	if (!S._customAtRulesFixed) S._customMedia.set(found[1], found[2]);
	return true;
};

/**
 * Writes what a print's target browsers cannot read in a spelling they can.
 * The parser loads it for a print with a browser selection, so a print with
 * none never does; the printer reaches it through `SyntaxParser#_lowering`.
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
	 * Write the query each `@custom-media` name a media query asks for stands for,
	 * in the printed parts, in place.
	 * @param {string[]} parts a media query's printed parts
	 * @returns {void}
	 */
	customMedia(parts) {
		writeCustomMedia(parts);
	}

	/**
	 * Record what a `@custom-media` rule names, and whether the rule can go.
	 * @param {string} prelude the rule's printed prelude
	 * @returns {boolean} true when no target reads the rule, so it is dropped
	 */
	customMediaRule(prelude) {
		return (
			takeCustomMedia(prelude) && (S._targetAllows & ALLOWS_CUSTOM_MEDIA) === 0
		);
	}
}

module.exports = LoweringPlugin;
