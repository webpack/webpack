/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { PrintContext } from "./syntax-parser.js" */

const {
	BOX_LONGHANDS,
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
	UNSHARED_LONGHAND_KEYWORDS
} = require("./data");
const {
	IMPORTANT,
	S,
	SEP,
	alphaByteText,
	asciiLowercaseName,
	boxSlotsUnreadable,
	colorFallbackDeclaration,
	containsSubstitutionFunction,
	expandBox,
	familySlots,
	printedProperty,
	printedValueEnd,
	queryKeyword,
	readsAll,
	readsAllStated,
	splitPrintedComponents,
	splitSelectorList,
	splitTopLevelArguments,
	splitTopLevelSpaces,
	targetSupports,
	toLowerCaseIfNeeded,
	valueSupportedFrom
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
	CC_HYPHEN_MINUS,
	CC_NUMBER_SIGN,
	asciiCaseInsensitiveMatch,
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
}

module.exports = LoweringPlugin;
