/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CssPath, PrintVisitor, PrintVisitorMap, Declaration, Node, PrintContext } from "./syntax-parser.js" */
/** @import { ColorCall, ColorPart, DeclarationTable, BlockSpans, HeldTopLevel, PrintedDeclaration, PriorTopLevel, RuleEntry, RuleSpan, SeenLayer, ShadowPriors } from "./syntax-core.js" */

const { CSS_TYPE } = require("../module/ModuleSourceTypeConstants");
const { SourceProcessor } = require("../util/SourceProcessor");
const { buildDataURI, readEmbeddedDataURI } = require("../util/dataURL");
const {
	ABSOLUTE_UNIT_SCALE,
	ALPHA_VALUE_PROPERTIES,
	ANGLE_DEGREES,
	ANGLE_UNITS,
	ANIMATION_KEYWORD_SLOTS,
	AUTO_SECOND_VALUE_PROPERTIES,
	BOX_FAMILY_PREFIX,
	BOX_LONGHANDS,
	BOX_SHORTHANDS,
	CALC_CONSTANTS,
	CALC_REJECTING_PROPERTIES,
	CANONICAL_NAMES,
	CLAMPED_VALUE_RANGES,
	COLOR_ARGUMENT_FUNCTIONS,
	COLOR_FUNCTIONS,
	COLOR_KEYWORDS,
	COLOR_ONLY_PROPERTIES,
	COLOR_READING_PROPERTIES,
	CSS_WIDE_KEYWORDS,
	CUBIC_BEZIER_KEYWORDS,
	CUSTOM_IDENT_LIST_PROPERTIES,
	DEFAULT_GRADIENT_DIRECTIONS,
	DEFAULT_GRADIENT_POSITIONS,
	DISPLAY_SHORT_FORMS,
	DROPPABLE_WHEN_EMPTY_AT_RULES,
	EASING_KEYWORDS,
	EASING_READING_PROPERTIES,
	FAMILY_LONGHANDS,
	FAMILY_SLOT_CLASSES,
	FAMILY_SLOT_INITIALS,
	FAMILY_SLOT_KEYWORDS,
	FEATURELESS_PSEUDO_CLASSES,
	FILTER_FUNCTION_OMITTED,
	FLEX_KEYWORDS,
	FONT_SIZE_KEYWORDS,
	FONT_STRETCH_PERCENTAGES,
	FONT_WEIGHT_NUMBERS,
	GENERIC_FONT_FAMILIES,
	GRADIENT_LAST_POSITIONS,
	GRADIENT_SIDE_ANGLES,
	INTEGER_PROPERTIES,
	LATER_COLOR_NAMES,
	LAYER_INITIALS,
	LEGACY_PSEUDO_ELEMENTS,
	LENGTH_ONLY_FUNCTIONS,
	LINEAR_GRADIENTS,
	MATH_FUNCTIONS,
	MATH_FUNCTION_ARITY,
	MATH_FUNCTION_FOLD,
	MATH_FUNCTION_KEYWORDS,
	MATH_FUNCTION_SUM_ARGUMENTS,
	MERGEABLE_AT_RULES,
	MERGE_LONGHANDS,
	NAME_READING_PROPERTIES,
	NEGATIVE_ACCEPTING_FUNCTIONS,
	NEGATIVE_ACCEPTING_PROPERTIES,
	NTH_NAMED_EQUIVALENTS,
	NTH_PSEUDO_FUNCTIONS,
	NUMBER_ARGUMENT_FUNCTIONS,
	NUMBER_ONLY_OUTSIDE_CALC_PROPERTIES,
	NUMBER_ZERO_PROPERTIES,
	OMITTABLE_INITIAL_KEYWORDS,
	ONE_VALUE_PAIR_SHORTHANDS,
	ORDERED_LONGHANDS,
	PAIR_LONGHANDS,
	PLACE_SHORTHANDS,
	POSITION_PROPERTIES,
	POSITION_X_KEYWORDS,
	POSITION_Y_KEYWORDS,
	RATIO_PROPERTIES,
	REPEAT_STYLE_KEYWORDS,
	REPEAT_STYLE_PROPERTIES,
	REVERSED_GRADIENT_DIRECTIONS,
	SELECTOR_FUNCTIONS,
	SHADOW_PROPERTIES,
	SLASH_BOX_SHORTHANDS,
	SLASH_LONGHANDS,
	STEPPED_FUNCTIONS,
	STEP_POSITION_MINIMUM_COUNTS,
	SUBSTITUTION_FUNCTIONS,
	SVG_USER_UNIT_PROPERTIES,
	TRANSITION_BEHAVIORS,
	UNIT_CONVERSION_TARGETS,
	UNIT_GROUP_BASE,
	UNSHARED_LONGHAND_KEYWORDS,
	X_AXIS_TRANSFORMS,
	ZERO_ANGLE_FUNCTIONS,
	ZERO_UNIT_KEEPING_PROPERTIES,
	getColorNameToRgb,
	getColorNameToShortest,
	getDeclarationRanks,
	getPrefixedValues,
	getShorthandInitialKeywords,
	getShorthandLonghands
} = require("./data");
const {
	A,
	COMPONENT_OTHER,
	DARK_PROPERTY,
	EXPONENT_LIKE_UNIT_RE,
	FLAG_MEMO_PRINTED,
	FLAG_NAME_ESCAPED,
	FLAG_PROPERTY_ID_READ,
	FLAG_SINGLE_VALUE,
	GRID_TEMPLATE_LONGHANDS,
	IMPORTANT,
	KEYFRAMES_AT_RULE_RE,
	LENGTH_UNIT_NAMES,
	LENGTH_UNIT_RE,
	LIGHT_PROPERTY,
	LIST_KIND_KEYFRAME,
	LIST_KIND_NESTED,
	LIST_KIND_SELECTOR,
	LIST_NO,
	LIST_UNKNOWN,
	LIST_YES,
	LONE_HEX_RE,
	LONE_NUMBER_RE,
	NAMED_LAYER_OPENER_HEAD,
	NODE_TYPE_AT_RULE,
	NODE_TYPE_QUALIFIED_RULE,
	NO_RULE_SPANS,
	NUMERIC_RE,
	NodeType,
	OWN_PRELUDE,
	PAIRWISE_ITEMS,
	PRINTED_IMPORTANT_RE,
	PrintedBlock,
	S,
	SEP,
	T,
	TRIM_COMBINATORS,
	TRIM_NOTHING,
	TakenPiece,
	UNKEYED,
	VENDOR_ITEM_PREFIX_RE,
	VENDOR_PREFIX,
	WHOLE_TEXT_SPANS,
	ZERO_LENGTH_RE,
	ZERO_NUMBER_RE,
	anyUnordered,
	asciiLowercaseName,
	atKeyword,
	atKeywordOf,
	atRuleDeclaredProperties,
	atRuleName,
	blockDeclarations,
	blockProperties,
	blockTokenOf,
	blocksMerge,
	canonicalProperty,
	canonicalSelectorList,
	canonicalizeJoined,
	collapseBox,
	colorText,
	compareSelectors,
	componentKind,
	composeBlockBody,
	computeOrderMatters,
	containsSubstitutionFunction,
	coveredByLater,
	customMediaStart,
	cutSpan,
	declarationsOf,
	delimCode,
	dropFamilyInitials,
	dropZeroLengthUnit,
	eachPropertyName,
	enclosingRuleScope,
	entryListable,
	entryPrelude,
	entrySubjectTypes,
	escapeIdentifier,
	escapeName,
	evaluateCalcSum,
	expandBox,
	familySlotOf,
	familySlots,
	foldPreludeCase,
	foldPseudoNames,
	foldsAtKeyword,
	forgetLayersWritten,
	getCustomMediaPlugin,
	getCustomSelectorPlugin,
	getRenamePlugin,
	growSpanList,
	hasSpelling,
	hasSubstitutionInSpan,
	heldSubstitutions,
	importMediaStart,
	importantIn,
	inFontFamily,
	inIntegerProperty,
	initialKeywordRead,
	isAnonymousLayerPrelude,
	isClosedString,
	isCombinator,
	isIdentCodePoint,
	isJoinablePrelude,
	isKeyframeRule,
	isLoneFamilyName,
	isNamedLayerAtRule,
	isOpaqueValue,
	isUnterminatedUrl,
	join,
	joinMinifiedPrelude,
	joinRuleEntries,
	joinSlots,
	keepKeywordComments,
	keyDeferredSpan,
	keywordUnread,
	laterWriteWins,
	lendSelectorsTo,
	makeColorPart,
	makeToken,
	mayBeMergeableName,
	memoizeBlockBody,
	memoizedBlockBody,
	memoizedComposition,
	minifyColorFunction,
	minifyPolarColorFunction,
	mixesBareNumberWithLength,
	nameHoldsEscape,
	namedLayerOpener,
	namesColorCall,
	namesPositionalAtRule,
	nearByteHalf,
	neededVendorCopies,
	neverReads,
	normalizeNumber,
	noteLayerBlock,
	numberEnd,
	opaqueEntry,
	openerKey,
	opensNestedLayer,
	orderJoinedBody,
	orderMatters,
	orderRuleList,
	outlineColorStartsCurrent,
	prefixIsLive,
	prefixRemovable,
	prefixedPropertyName,
	prefixedPropertyRemovable,
	prefixedValueKeyword,
	printedAtKeywordEnd,
	printedChildren,
	printedProperty,
	printedSource,
	printedValue,
	printedValueEnd,
	quotedTextEnd,
	rangesEqual,
	rawName,
	rawValue,
	readableCondition,
	readsAll,
	readsColor,
	readsColorCall,
	readsPseudo,
	rekeyShrunkSpan,
	rekeySpan,
	releaseInserts,
	renameFunction,
	replaceChildren,
	rewriteSpan,
	roundSignificant,
	ruleEntryOf,
	rulesOf,
	sameVocabulary,
	setNameSpelling,
	setRuleEntry,
	setSpelling,
	settleJoinedSeams,
	settledBody,
	shadowPriorsOf,
	shortestColor,
	shorthandSlotsReadable,
	slotsUnreadable,
	spaceForOldTokenizer,
	spanEntry,
	splitPrintedComponents,
	splitSelectorList,
	splitTopLevelArguments,
	splitTopLevelSpaces,
	standardSpelling,
	startsName,
	takeUnusedRule,
	terminate,
	toLowerCaseIfNeeded,
	trimCssWhiteSpace,
	turnIntoGroup,
	turnIntoToken,
	urlValue,
	valueClasses,
	valueComponents,
	valueItems,
	valueReadByTarget,
	valueSupportedFrom,
	vendorCopyDrops,
	withPrintVisitors,
	wouldFuseTokens
} = require("./syntax-core");
const {
	ALLOWS_DISPLAY_TWO_VALUES,
	ALLOWS_DOUBLE_POSITION,
	ALLOWS_FONT_STRETCH_PERCENTAGE,
	ALLOWS_HEX_ALPHA,
	ALLOWS_INSET_SHORTHAND,
	ALLOWS_OVERFLOW_TWO_VALUES,
	ALLOWS_PLACE_SHORTHAND,
	ALLOWS_RANGE_SPELLING
} = require("./syntax-targets");
const {
	CC_0,
	CC_APOSTROPHE,
	CC_ASTERISK,
	CC_AT_SIGN,
	CC_COLON,
	CC_EQUALS_SIGN,
	CC_FULL_STOP,
	CC_GREATER_THAN_SIGN,
	CC_HYPHEN_MINUS,
	CC_LEFT_CURLY,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_LESS_THAN_SIGN,
	CC_LOWER_D,
	CC_LOW_LINE,
	CC_NUMBER_SIGN,
	CC_PLUS_SIGN,
	CC_QUOTATION_MARK,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_CURLY,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SEMICOLON,
	CC_SOLIDUS,
	CC_SPACE,
	CC_UPPER_A,
	CC_UPPER_Z,
	CC_VERTICAL_LINE,
	asciiCaseInsensitiveMatch,
	consumeExtraNewline,
	isAsciiIdentCodePoint,
	isAsciiWhitespace,
	isDigit,
	isHexDigit,
	isLetter,
	unescapeIdentifier
} = require("./syntax-tokenizer");

/** @import { DeferredEmbeddedSource, ParsedDataURI } from "../util/dataURL.js" */

const { deferredWrite } = SourceProcessor;
const CC_AMPERSAND = "&".charCodeAt(0);
const CC_PERCENTAGE = "%".charCodeAt(0);
const NODE_TYPE_DECLARATION = NodeType.Declaration;

/**
 * @param {Node} node a function
 * @returns {string} its lowercased name, escapes read
 */
const functionNameOf = (node) => {
	const name = rawName(node);
	return asciiLowercaseName(
		name.includes("\\") ? unescapeIdentifier(name) : name
	);
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {Node} node a function or block
 * @returns {Node[]} its children, whitespace left out
 */
const componentsOf = (path, node) => {
	/** @type {Node[]} */
	const components = [];
	const count = path.childCount(node);
	for (let i = 0; i < count; i++) {
		const child = path.child(i, node);
		if (path.type(child) !== NodeType.Whitespace) components.push(child);
	}
	return components;
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {Node} node a function
 * @returns {Node[][]} the components of each of its arguments
 */
const argumentsOf = (path, node) => {
	/** @type {Node[][]} */
	const list = [[]];
	for (const component of componentsOf(path, node)) {
		if (path.type(component) === NodeType.Comma) list.push([]);
		else list[list.length - 1].push(component);
	}
	return list;
};

/**
 * Give a function other arguments.
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {Node[][]} list the components of each argument
 * @param {boolean=} spaced whether its components keep the whitespace between them
 * @returns {void}
 */
const replaceArguments = (writer, node, list, spaced = true) => {
	/** @type {Node[]} */
	const children = [];
	for (let i = 0; i < list.length; i++) {
		if (i !== 0) children.push(makeToken(writer, NodeType.Comma, ",", node));
		const components = list[i];
		for (let j = 0; j < components.length; j++) {
			if (
				j !== 0 &&
				spaced &&
				T._ends[components[j - 1]] !== T._starts[components[j]]
			) {
				children.push(makeToken(writer, NodeType.Whitespace, SEP, node));
			}
			children.push(components[j]);
		}
	}
	replaceChildren(node, children);
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} a one list of nodes
 * @param {Node[]} b another list of nodes
 * @param {boolean=} anyCase whether ASCII case tells no two apart
 * @returns {boolean} whether they hold the same values in the same order
 */
const sameNodes = (path, writer, a, b, anyCase = false) => {
	if (a.length !== b.length) return false;
	for (let i = 0; i < a.length; i++) {
		const type = path.type(a[i]);
		if (type !== path.type(b[i])) return false;
		if (type === NodeType.Function || type === NodeType.SimpleBlock) {
			if (
				// Each `random()` draws its own value (CSS Values 5 §9.4).
				(type === NodeType.Function && functionNameOf(a[i]) === "random") ||
				(type === NodeType.Function
					? functionNameOf(a[i]) !== functionNameOf(b[i])
					: blockTokenOf(a[i]) !== blockTokenOf(b[i])) ||
				!sameNodes(
					path,
					writer,
					path.children(a[i]),
					path.children(b[i]),
					anyCase
				)
			) {
				return false;
			}
			continue;
		}
		const one = writer.get(a[i]);
		const other = writer.get(b[i]);
		if (
			one !== other &&
			(!anyCase || asciiLowercaseName(one) !== asciiLowercaseName(other))
		) {
			return false;
		}
	}
	return true;
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {Node} node a function or block
 * @param {(name: string) => boolean} test asked of a function's lowercased name
 * @returns {boolean} whether a function it holds, however deep, passes
 */
const holdsFunction = (path, node, test) => {
	const count = path.childCount(node);
	for (let i = 0; i < count; i++) {
		const child = path.child(i, node);
		const type = path.type(child);
		if (type === NodeType.Function) {
			if (test(functionNameOf(child)) || holdsFunction(path, child, test)) {
				return true;
			}
		} else if (
			type === NodeType.SimpleBlock &&
			holdsFunction(path, child, test)
		) {
			return true;
		}
	}
	return false;
};

/** @type {(name: string) => boolean} */
const isSubstitution = (name) =>
	SUBSTITUTION_FUNCTIONS.has(name) || name.startsWith("--");

/**
 * @param {string} text a number, percentage or dimension
 * @returns {number} the `NodeType` of the token it is
 */
const numericTypeOf = (text) =>
	numberEnd(text) === text.length
		? NodeType.Number
		: text.charCodeAt(text.length - 1) === CC_PERCENTAGE
			? NodeType.Percentage
			: NodeType.Dimension;

/**
 * @param {PrintContext} writer the print context
 * @param {string} text a number, percentage or dimension
 * @param {Node} from the node it stands for
 * @returns {Node} the token
 */
const makeNumeric = (writer, text, from) =>
	makeToken(writer, numericTypeOf(text), text, from);

/**
 * The one value an argument is, where it is a single token.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} argument an argument's components
 * @returns {string} the token's value, or "" where it is none or several
 */
const loneToken = (path, writer, argument) => {
	if (argument.length !== 1) return "";
	const type = path.type(argument[0]);
	return type === NodeType.Function || type === NodeType.SimpleBlock
		? ""
		: writer.get(argument[0]);
};

// A zero angle, whatever its unit.
const ZERO_ANGLE_RE = /^0(?:deg|grad|rad|turn)$/i;

/**
 * Drop the unit of each argument that is a zero angle, which a grammar naming
 * `<zero>` beside `<angle>` reads the same.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[][]} list the arguments, changed in place
 * @returns {boolean} whether one lost its unit
 */
const dropZeroAngleUnits = (path, writer, list) => {
	let changed = false;
	for (let i = 0; i < list.length; i++) {
		if (!ZERO_ANGLE_RE.test(loneToken(path, writer, list[i]))) continue;
		list[i] = [makeToken(writer, NodeType.Number, "0", list[i][0])];
		changed = true;
	}
	return changed;
};

/**
 * Drop the unit a zero argument does not need, for a call whose own grammar
 * makes it droppable: a `<zero>` beside `<angle>`, or a length.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} fn the lowercased function name
 * @param {Node[][]} list the arguments, changed in place
 * @returns {boolean} whether one lost its unit
 */
const dropCallZeroUnit = (path, writer, fn, list) => {
	if (ZERO_ANGLE_FUNCTIONS.has(fn)) {
		return dropZeroAngleUnits(path, writer, list);
	}
	if (!LENGTH_ONLY_FUNCTIONS.has(fn) || list.length !== 1) return false;
	const written = loneToken(path, writer, list[0]);
	const bare = dropZeroLengthUnit(written);
	if (bare === written) return false;
	list[0] = [makeToken(writer, NodeType.Number, bare, list[0][0])];
	return true;
};

/**
 * Drop the unit of each zero length a call standing in a declaration's value
 * takes, where its grammar reads every number as a length.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {string} fn its lowercased name
 * @returns {void}
 */
const dropArgumentZeroUnits = (path, writer, node, fn) => {
	if (
		!LENGTH_ONLY_FUNCTIONS.has(fn) ||
		!S._transforms.shortenNumbers ||
		S._valueDeclaration === null ||
		path.parent !== S._valueDeclaration ||
		S._inCustomProperty ||
		ZERO_UNIT_KEEPING_PROPERTIES.has(
			standardSpelling(toLowerCaseIfNeeded(path.name(S._valueDeclaration)))
		) ||
		holdsFunction(path, node, isSubstitution)
	) {
		return;
	}
	const children = path.children(node);
	let changed = false;
	for (let i = 0; i < children.length; i++) {
		if (
			path.type(children[i]) !== NodeType.Dimension ||
			!isZeroLengthNode(path, writer, children[i])
		) {
			continue;
		}
		children[i] = makeToken(writer, NodeType.Number, "0", children[i]);
		changed = true;
	}
	if (changed) replaceChildren(node, children);
};

/**
 * Write a number spelled with an exponent the shortest exact way: plainly where
 * that is no longer (`0.2e2`->`20`), else on an integer mantissa (`10E3`->`1e4`).
 * An exponent makes a `<number>`, never an `<integer>` (§4.3.12), so where that
 * is read `keepNumberType` keeps a spelling that is still not an integer.
 * @param {string} num numeric text with an exponent (may carry a sign)
 * @param {boolean} keepNumberType whether an integer spelling is ruled out
 * @returns {string} the normalized number
 */
const normalizeExponent = (num, keepNumberType) => {
	let sign = "";
	let s = num;
	const c0 = s.charCodeAt(0);
	if (c0 === CC_PLUS_SIGN || c0 === CC_HYPHEN_MINUS) {
		if (c0 === CC_HYPHEN_MINUS) sign = "-";
		s = s.slice(1);
	}
	let e = s.indexOf("e");
	if (e === -1) e = s.indexOf("E");
	const mantissa = s.slice(0, e);
	const dot = mantissa.indexOf(".");
	let digits =
		dot === -1 ? mantissa : mantissa.slice(0, dot) + mantissa.slice(dot + 1);
	// Where the decimal point falls in `digits` once the exponent has moved it.
	let point = (dot === -1 ? mantissa.length : dot) + Number(s.slice(e + 1));
	let start = 0;
	while (start < digits.length && digits.charCodeAt(start) === CC_0) start++;
	let end = digits.length;
	while (end > start && digits.charCodeAt(end - 1) === CC_0) end--;
	if (start === end) return keepNumberType ? `${sign}0e0` : `${sign}0`;
	point -= start;
	digits = digits.slice(start, end);
	const scale = point - digits.length;
	const exponent = `${digits}e${scale}`;
	// Built only when it could win, so `1e999` never writes a thousand zeros.
	const plainLength =
		point <= 0
			? 1 - point + digits.length
			: scale >= 0
				? point
				: digits.length + 1;
	if (
		plainLength > exponent.length ||
		(keepNumberType && point >= digits.length)
	) {
		return sign + exponent;
	}
	const plain =
		point <= 0
			? `.${"0".repeat(-point)}${digits}`
			: scale >= 0
				? digits + "0".repeat(scale)
				: `${digits.slice(0, point)}.${digits.slice(point)}`;
	return sign + plain;
};

/**
 * Whether every target reads a `<position>` property's lone edge keyword, which
 * an older engine took only as one of a pair. No selection reads everything.
 * @param {string} property the declaration's lowercased property name
 * @param {string} keyword the edge keyword
 * @returns {boolean} true when the keyword alone may stand for the position
 */
const edgeKeywordRead = (property, keyword) =>
	S._prefixBrowsers === null ||
	(!S._someBrowserUnanswered &&
		readsAll(
			valueSupportedFrom(`${property.replace(VENDOR_PREFIX, "")} ${keyword}`)
		));

/**
 * Move a number's decimal point, which is exact where dividing a double is not:
 * `416.667` thousandths are `.416667`, not `0.41666700000000003`.
 * @param {string} num a plain number, no exponent
 * @param {number} places how far right, negative for left
 * @returns {string} the shifted number, normalized
 */
const shiftDecimal = (num, places) => {
	const unsigned = num.replace(/^[+-]/, "");
	const dot = unsigned.indexOf(".");
	let digits =
		dot === -1 ? unsigned : unsigned.slice(0, dot) + unsigned.slice(dot + 1);
	// A zero has no sign to keep: `-0ms` is `0s`, as the double path wrote it.
	const sign =
		num.charCodeAt(0) === CC_HYPHEN_MINUS && /[1-9]/.test(digits) ? "-" : "";
	let point = (dot === -1 ? unsigned.length : dot) + places;
	if (point < 0) {
		digits = "0".repeat(-point) + digits;
		point = 0;
	}
	if (point > digits.length) digits += "0".repeat(point - digits.length);
	return normalizeNumber(
		`${sign}${digits.slice(0, point) || "0"}.${digits.slice(point) || "0"}`
	);
};

/**
 * Rewrite a dimension into the shortest unit it is exactly equal in. Only the
 * units CSS Values 4 fixes against each other, and only when the conversion
 * round-trips exactly in doubles - which is what keeps `cm` / `mm` / `q`, none
 * of them binary-exact in `px`, mostly where they were.
 * @param {string} num the normalized numeric text
 * @param {string} unit the token's unit, as written
 * @param {string | null} written the token as written, where it is `num + unit` already
 * @returns {string} the shortest equal dimension
 */
const convertUnit = (num, unit, written) => {
	// The table this parse converts through. Without `convertLengthUnits` the
	// length units are absent, so a `px`, the commonest dimension a stylesheet
	// writes, costs a missing lookup rather than a parse thrown away.
	const from = S._unitScale.get(toLowerCaseIfNeeded(unit));
	if (from === undefined) return written !== null ? written : num + unit;
	const value = Number(num);
	if (!Number.isFinite(value)) return num + unit;
	// A zero length drops its unit outright, so rewriting it says nothing - but a
	// zero time keeps one, and `s` is the shorter of the two it can carry.
	if (value === 0 && from[0] !== "time") return num + unit;
	const base = value * from[1];
	let best = num + unit;
	for (const [candidate, to] of S._unitScale) {
		if (to[0] !== from[0] || to === from) continue;
		if (!UNIT_CONVERSION_TARGETS.has(candidate)) continue;
		// A power-of-ten ratio moves the decimal point, which no double rounds.
		const places = Math.log10(from[1] / to[1]);
		let text;
		if (Number.isInteger(places) && !/e/i.test(num)) {
			text = shiftDecimal(num, places);
		} else {
			const converted = base / to[1];
			if (converted * to[1] !== base) continue;
			text = String(converted);
			if (text.includes("e") || text.includes("E")) continue;
		}
		const dimension = normalizeNumber(text) + candidate;
		if (dimension.length < best.length) best = dimension;
	}
	return best;
};

/**
 * Rewrite a `grad` or `turn` angle into `deg` where that is shorter and exact:
 * `.25turn` is `90deg`. Never rounded, since trig amplifies a dropped digit, and
 * `rad` never converts, a degree being no exact multiple of one.
 * @param {string} num the normalized numeric text
 * @param {string} lowered the lowercased unit
 * @param {string} authored the angle as it prints unconverted
 * @returns {string} the shorter equal angle, or `authored`
 */
const convertAngle = (num, lowered, authored) => {
	if (
		!S._transforms.shortenValues ||
		(lowered !== "grad" && lowered !== "turn")
	) {
		return authored;
	}
	const value = Number(num);
	if (value === 0 || !Number.isFinite(value)) return authored;
	const scale = /** @type {number} */ (ANGLE_DEGREES.get(lowered));
	const degrees = value * scale;
	const text = String(degrees);
	if (/e/i.test(text) || Number(text) / scale !== value) return authored;
	const converted = `${normalizeNumber(text)}deg`;
	return converted.length < authored.length ? converted : authored;
};

/**
 * Whether the declaration being printed is one an engine takes no `calc()` in,
 * so a folded term keeps the `calc()` it was written with.
 * @returns {boolean} true inside such a declaration
 */
const inCalcRejectingProperty = () =>
	S._valueDeclaration !== null &&
	CALC_REJECTING_PROPERTIES.has(
		toLowerCaseIfNeeded(A.name(S._valueDeclaration))
	);

/**
 * Whether the declaration being printed reads a bare number as a length of its
 * own, where the engine refuses that number inside a `calc()` - so a term that
 * would be written bare keeps the `calc()` it was written with.
 * @returns {boolean} true inside such a declaration
 */
const inNumberOnlyOutsideCalcProperty = () =>
	S._valueDeclaration !== null &&
	NUMBER_ONLY_OUTSIDE_CALC_PROPERTIES.has(
		toLowerCaseIfNeeded(A.name(S._valueDeclaration))
	);

// A folded term, as a number and its unit.
const TERM_VALUE_RE = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/i;

/**
 * Whether writing a value bare would lose the clamp the spec puts on a `calc()`
 * in this property - the literal is thrown out where the `calc()` computes the
 * bound. A unit the range is not stated in loses it too: Chrome takes
 * `oblique 100grad` off and `oblique 2rad` at face value, while clamping either
 * inside a `calc()`.
 * @param {string} property the lower-cased property name
 * @param {string} number the value
 * @param {string} unit its unit, "" when it carries none
 * @returns {boolean} true when the `calc()` has to stay
 */
const losesClamp = (property, number, unit) => {
	const clamped = CLAMPED_VALUE_RANGES.get(property);
	if (clamped === undefined) return false;
	if (!asciiCaseInsensitiveMatch(unit, clamped[0])) return true;
	const value = Number(number);
	return value < clamped[1] || value > clamped[2];
};

/**
 * The same, for a term the math fold is about to write in place of its
 * `calc()`.
 * @param {string} term the folded term
 * @returns {boolean} true when writing it bare would change the declaration
 */
const foldLosesClamp = (term) => {
	if (S._valueDeclaration === null) return false;
	const property = toLowerCaseIfNeeded(A.name(S._valueDeclaration));
	if (!CLAMPED_VALUE_RANGES.has(property)) return false;
	const match = TERM_VALUE_RE.exec(term);
	return match === null || losesClamp(property, match[1], match[2]);
};

// A folded term that is a plain count, which is the only shape a step count
// takes - anything else is not the argument this guard judges.
const INTEGER_TERM_RE = /^\d+$/;

/**
 * Whether writing a folded term bare would take `steps()` under the count its
 * `<step-position>` needs. CSS Easing 2 puts that at two under `jump-none` and
 * one under every other position, and a count below it rejects the function
 * where the `calc()` around the same value is clamped instead.
 * @param {string} term the folded term
 * @param {CssPath} path the accessor positioned on the math function
 * @returns {boolean} true when the `calc()` has to stay
 */
const foldBelowStepCount = (term, path) => {
	// WHY: Folding `steps(calc(1), jump-none)` to `steps(1,jump-none)` printed a
	// function the source did not name. Measured over three engines: WebKit reads
	// the source and drops the printed form, while Blink rejects both - which is
	// why one engine alone could not see it.
	const parent = path.parent;
	if (
		parent === null ||
		path.type(parent) !== NodeType.Function ||
		!INTEGER_TERM_RE.test(term) ||
		asciiLowercaseName(unescapeIdentifier(rawName(parent))) !== "steps"
	) {
		return false;
	}
	// An omitted position is `end`, which takes one. A position this cannot read
	// - an unknown spelling, or a substitution where the keyword goes - reads as
	// the largest, so the fold declines rather than guess what it resolves to.
	let minimum = 1;
	let afterComma = false;
	const count = path.childCount(parent);
	for (let at = 0; at < count; at++) {
		const child = path.child(at, parent);
		const type = path.type(child);
		if (type === NodeType.Comma) {
			afterComma = true;
			continue;
		}
		// Before the comma stands the count itself, and either side may carry
		// whitespace or a comment between the arguments.
		if (
			!afterComma ||
			type === NodeType.Whitespace ||
			type === NodeType.Comment
		) {
			continue;
		}
		const named =
			type === NodeType.Ident
				? STEP_POSITION_MINIMUM_COUNTS.get(
						asciiLowercaseName(unescapeIdentifier(rawValue(child)))
					)
				: undefined;
		minimum = named === undefined ? 2 : named;
		break;
	}
	return Number(term) < minimum;
};

/**
 * Put back the fraction that keeps a number a `<number>` token, in the spelling
 * the rest of the printer uses - one fractional digit, and no leading zero.
 * @param {string} num a normalized number with no fraction left
 * @returns {string} the same value, still spelled as a `<number>`
 */
const keepFraction = (num) => {
	const out = `${num}.0`;
	if (out.charCodeAt(0) === CC_0) return out.slice(1);
	return out.charCodeAt(0) === CC_HYPHEN_MINUS && out.charCodeAt(1) === CC_0
		? `-${out.slice(2)}`
		: out;
};

/**
 * Whether a percentage read as a color channel lands on a byte's half, past the
 * digits rounding keeps. Engines disagree on which byte that is - `66.862745098%`
 * paints 171 in Chromium and `66.8627%` paints 170 - so its digits are its own.
 * @param {string} num the normalized number, without its `%`
 * @returns {boolean} true when the written digits are what pick the byte
 */
const onByteHalf = (num) =>
	num.length > 6 && nearByteHalf((Number(num) * 255) / 100);

/**
 * Whether the token printed is a percentage `rgb()` reads as one of its bytes.
 * @param {CssPath} path the accessor, at the token
 * @returns {boolean} true for a percentage argument of `rgb()` or `rgba()`
 */
const isRgbChannel = (path) => {
	if (path.type() !== NodeType.Percentage) return false;
	const parent = path.parent;
	if (parent === null || path.type(parent) !== NodeType.Function) return false;
	const name = asciiLowercaseName(unescapeIdentifier(rawName(parent)));
	return name === "rgb" || name === "rgba";
};

/**
 * Normalize a number / dimension / percentage token: normalize the numeric part,
 * then round it and reach for a shorter equal unit. A `@supports` test gets the
 * spelling alone and keeps a written fraction, since `z-index:1.0` is no integer.
 * @param {string} text the token's source text
 * @param {boolean} channel whether it is a percentage `rgb()` reads as a byte
 * @returns {string} the normalized token
 */
const normalizeNumericToken = (text, channel) => {
	const end = numberEnd(text);
	// The printer folded the unit's case already; `lowered` only says what kind
	// of unit it is, since `Hz` and `Q` keep a capital.
	const unit = text.slice(end);
	const lowered = unit.toLowerCase();
	if (!S._transforms.shortenNumbers) return text;
	// The token as written is the answer 9 times in 10, so it is handed back
	// itself wherever nothing below changed a part of it.
	const numText = end === text.length ? text : text.slice(0, end);
	let num = normalizeNumber(numText);
	// A negative zero is zero outside a math function, where only a division by
	// it (`1/-0`) tells the two apart.
	if (
		num === "-0" &&
		S._mathFunctionDepth === 0 &&
		!S._inSupportsPrelude &&
		!S._inCustomProperty
	) {
		num = "0";
	}
	// A tested `calc(1px+2px)` holds `+2px`: dropping its sign would part it into
	// two terms, a different token stream under test.
	if (S._inSupportsPrelude && text.charCodeAt(0) === CC_PLUS_SIGN) {
		num = `+${num}`;
	}
	// `normalizeNumber` hands an exponent back as written; a tested or
	// substituted one stays so, and elsewhere an unknown context may read `<integer>`.
	// A unit like `e3` would read as the exponent of a number written plainly.
	if (
		num === numText &&
		(num.includes("e") || num.includes("E")) &&
		!EXPONENT_LIKE_UNIT_RE.test(unit) &&
		!S._inSupportsPrelude &&
		!S._inCustomProperty &&
		S._steppedFunctionDepth === 0
	) {
		num = normalizeExponent(
			num,
			unit === "" && (S._valueDeclaration === null || inIntegerProperty())
		);
		if (
			S._mathFunctionDepth === 0 &&
			num.charCodeAt(0) === CC_HYPHEN_MINUS &&
			num.charCodeAt(1) === CC_0
		) {
			num = num.slice(1);
		}
	}
	const same = num === numText;
	// An all-zero fraction still makes this a `<number>`, not an `<integer>`
	// (`grid-row:1.0` computes `auto`). Property read last, it is the costlier one.
	const dot = text.indexOf(".");
	if (
		dot !== -1 &&
		dot < end &&
		!num.includes(".") &&
		!num.includes("e") &&
		(S._inSupportsPrelude || (unit === "" && inIntegerProperty()))
	) {
		return keepFraction(num) + unit;
	}
	// WHY: `round()`, `mod()` and `rem()` are step functions of their arguments,
	// so a rewrite holding everywhere else does not hold inside one. `4.5cm` and
	// `45mm` are the same length, yet headless Chromium reads
	// `round(down,4.5cm,1.5cm)` as `3cm` and `round(down,45mm,15mm)` as `4.5cm`.
	if (
		S._inSupportsPrelude ||
		S._inCustomProperty ||
		S._steppedFunctionDepth !== 0
	) {
		return same ? text : num + unit;
	}
	if (ANGLE_UNITS.has(lowered)) {
		const authored = same ? text : num + unit;
		return S._mathFunctionDepth === 0
			? convertAngle(num, lowered, authored)
			: authored;
	}
	// Inside a math function the engine does its own arithmetic on the number,
	// which no layout step models, so it keeps every digit there.
	const rounded =
		(channel && lowered === "%" && onByteHalf(num)) ||
		S._mathFunctionDepth !== 0
			? num
			: roundSignificant(num, lowered);
	// A bare number has no unit to convert.
	if (unit === "") return rounded;
	const converted = convertUnit(
		rounded,
		unit,
		same && rounded === num ? text : null
	);
	// A token moved into another unit is a spelling a second pass would round
	// and convert from there, so it goes through once more; each move is shorter.
	return toLowerCaseIfNeeded(converted.slice(numberEnd(converted))) === lowered
		? converted
		: normalizeNumericToken(converted, false);
};

/**
 * The length a `calc()` adding or subtracting a zero percentage to one says.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} argument an argument's components
 * @returns {Node | null} the length, or null where it is no such sum
 */
const dropZeroPercentTerm = (path, writer, argument) => {
	const call = argument[0];
	if (
		argument.length !== 1 ||
		path.type(call) !== NodeType.Function ||
		functionNameOf(call) !== "calc"
	) {
		return null;
	}
	const terms = componentsOf(path, call);
	if (terms.length !== 3 || path.type(terms[1]) !== NodeType.Delim) return null;
	const operator = writer.get(terms[1]);
	if (operator !== "+" && operator !== "-") return null;
	/** @type {(node: Node) => boolean} */
	const isZeroPercent = (node) =>
		path.type(node) === NodeType.Percentage && writer.get(node) === "0%";
	if (isZeroPercent(terms[2]) && path.type(terms[0]) === NodeType.Dimension) {
		return terms[0];
	}
	if (!isZeroPercent(terms[0]) || path.type(terms[2]) !== NodeType.Dimension) {
		return null;
	}
	if (operator === "+") return terms[2];
	const length = writer.get(terms[2]);
	const sign = length.charCodeAt(0);
	return makeToken(
		writer,
		NodeType.Dimension,
		sign === CC_HYPHEN_MINUS
			? length.slice(1)
			: `-${sign === CC_PLUS_SIGN ? length.slice(1) : length}`,
		terms[2]
	);
};

/**
 * The units an expression was written with, which a gated length collapse may
 * still print back into.
 * @param {{ type: string, value: number, unit: string }[]} tokens the tokens
 * @returns {Set<string>} the lowercased units
 */
const writtenUnits = (tokens) => {
	/** @type {Set<string>} */
	const units = new Set();
	for (const token of tokens) {
		if (token.unit !== "") units.add(toLowerCaseIfNeeded(token.unit));
	}
	return units;
};

// The significant digits a double holds exactly, past which a fold's answer is
// its arithmetic's noise: `6 / 10 - 0.375` is `.22499999999999998`.
const EXACT_DIGITS = 15;

/**
 * Round a folded result the way an authored number is rounded - the fold prints
 * a double back in full, and `6 / 10 - 0.375` is `.22499999999999998`. The
 * exclusions are the token printer's own: a `@supports` prelude and a custom
 * property keep what was written, and a stepped function is a step of its
 * argument.
 * @param {string} text the printed numeric text
 * @param {string} unit the unit it carries, empty or `%` for none
 * @param {boolean} inSum whether it stays a term of a `calc()` sum, which the engine adds up itself
 * @returns {string} the rounded text, or `text`
 */
const roundCalcResult = (text, unit, inSum) => {
	if (
		S._inSupportsPrelude ||
		S._inCustomProperty ||
		S._steppedFunctionDepth !== 0 ||
		// A nested fold is a term the expression around it still has to reduce, so
		// it keeps every digit it has: rounding here and again outside would land
		// the answer a rounding away from the one number it names.
		S._mathFunctionDepth > 1
	) {
		return text;
	}
	// The double's own last bits go first: no engine lays them out apart.
	const exact = normalizeNumber(Number(text).toPrecision(EXACT_DIGITS));
	const kept = exact.length < text.length && !/e/i.test(exact) ? exact : text;
	// A term the engine still adds to another is placed by the sum, so it keeps
	// its digits rather than land alike on its own.
	if (inSum) return kept;
	if (S._foldingColorChannel) return roundSignificant(kept);
	const lowered = toLowerCaseIfNeeded(unit);
	// Noise past a short answer, as `.225` above, is measured on what is kept.
	if (Number(Number(text).toPrecision(EXACT_DIGITS - 1)) === Number(kept)) {
		return roundSignificant(kept, lowered);
	}
	// WHY: anything else against the whole double: WebKit divides 344px by
	// `calc(16 / 9)` to 193.5px, where `1.77777777777778` floors below it.
	return roundSignificant(text, lowered);
};

/**
 * A collapsed term's unit, spelled as `foldUnit` spells one: `Q`, `Hz` and
 * `kHz` take their capital only where case folds.
 * @param {string} unit the lowercase unit
 * @returns {string} the unit to print
 */
const spellCalcUnit = (unit) =>
	(S._transforms.foldCase && CANONICAL_NAMES.get(unit)) || unit;

/**
 * Print one collapsed term back, its unit spelled as the printer folds one.
 * @param {string} key the sum's one key
 * @param {number} coefficient its value, in the key's base unit
 * @param {Set<string>} written the units the expression was written with
 * @param {boolean=} inSum whether it stays a term of a `calc()` sum
 * @returns {string | null} the printed value, or `null` when it does not print back exactly
 */
const printCalcTerm = (key, coefficient, written, inSum = false) => {
	const base = UNIT_GROUP_BASE.get(key);
	// A number, a percentage or a unit outside the conversion table counts in
	// itself, so the coefficient is already what it prints as.
	if (base === undefined) {
		const text = normalizeNumber(String(coefficient).replace("e+", "e"));
		return Number(text) === coefficient
			? roundCalcResult(text, key, inSum) + spellCalcUnit(key)
			: null;
	}
	// Counted in the group's base unit, so every unit of the group is a candidate
	// and each is divided into directly: `1cm + 1mm` is exactly `11mm`, and
	// reaching it through `px` first would lose it - no `px` count equals it.
	/** @type {string | null} */
	let best = null;
	const lengthGated = key === "length" && !S._convertLengthUnits;
	for (const [candidate, to] of ABSOLUTE_UNIT_SCALE) {
		if (to[0] !== key) continue;
		// Gated, a sum may still collapse into a unit it was written with - that
		// introduces none - but not into one reached only to save bytes.
		if (lengthGated && candidate !== base[0] && !written.has(candidate)) {
			continue;
		}
		// A unit the expression was written in is always one it may stay in.
		if (
			candidate !== base[0] &&
			!UNIT_CONVERSION_TARGETS.has(candidate) &&
			!written.has(candidate)
		) {
			continue;
		}
		// Every scale counts at least one of the group's smallest step, so the
		// quotient is no larger than the finite coefficient.
		const value = coefficient / to[1];
		const text = normalizeNumber(String(value));
		if (Number(text) !== value || text.includes("e") || text.includes("E")) {
			continue;
		}
		const dimension =
			roundCalcResult(text, candidate, inSum) + spellCalcUnit(candidate);
		if (best === null || dimension.length < best.length) best = dimension;
	}
	return best;
};

/**
 * Read a whole reduced sum back as a `calc()` body. A sum still holding two
 * keys is one an engine resolves against layout (a percentage against a length,
 * an `em` against a `px`), and the terms of it are printed in the order they
 * were first written. A zero term is kept rather than dropped: which keys may be
 * added to which is a type rule, and dropping one can make an expression an
 * engine rejects into one it accepts (`calc(1px + 1deg - 1deg)`).
 * @param {Map<string, number>} sum the reduced sum
 * @param {Set<string>} written the units the expression was written with
 * @returns {string[] | null} its terms, a `+` or `-` between them, or `null` when one does not print exactly
 */
const calcSumTerms = (sum, written) => {
	if (sum.size > 1) {
		// Every term an angle: they add as degrees, the one unit all of them convert to.
		let degrees = 0;
		for (const [key, coefficient] of sum) {
			const scale = ANGLE_DEGREES.get(key);
			if (scale === undefined) {
				degrees = Number.NaN;
				break;
			}
			degrees += coefficient * scale;
		}
		if (Number.isFinite(degrees)) {
			const term = printCalcTerm("deg", degrees, written);
			return term === null ? null : [term];
		}
	}
	/** @type {string[]} */
	const terms = [];
	for (const [key, coefficient] of sum) {
		const term = printCalcTerm(
			key,
			terms.length === 0 ? coefficient : Math.abs(coefficient),
			written,
			sum.size > 1
		);
		if (term === null) return null;
		if (terms.length !== 0) terms.push(coefficient < 0 ? "-" : "+");
		terms.push(term);
	}
	// A lone angle folds to what the same angle written bare prints as.
	if (sum.size === 1) {
		const [key] = sum.keys();
		if (key === "grad" || key === "turn") {
			const [term] = terms;
			return [convertAngle(term.slice(0, -key.length), key, term)];
		}
	}
	return terms;
};

// A unit a calculation reads, an escaped or custom one being none it folds.
const CALC_UNIT_RE = /^(?:[a-z]+|%)?$/i;

/**
 * Read the nodes of a calculation as the tokens its sum is evaluated from. A
 * nested `calc()` is the parentheses it stands for.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the nodes
 * @param {{ type: string, value: number, unit: string }[]} tokens the tokens, added to
 * @returns {boolean} whether all of them are ones a calculation holds
 */
const readCalcTokens = (path, writer, nodes, tokens) => {
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		const type = path.type(node);
		switch (type) {
			case NodeType.Whitespace:
				break;
			case NodeType.Delim: {
				const operator = writer.get(node);
				// CSS Values 4 §10.1: `+` and `-` take whitespace on both sides.
				if (
					operator !== "*" &&
					operator !== "/" &&
					((operator !== "+" && operator !== "-") ||
						i === 0 ||
						i + 1 === nodes.length ||
						path.type(nodes[i - 1]) !== NodeType.Whitespace ||
						path.type(nodes[i + 1]) !== NodeType.Whitespace)
				) {
					return false;
				}
				tokens.push({ type: operator, value: 0, unit: "" });
				break;
			}
			case NodeType.Number:
			case NodeType.Percentage:
			case NodeType.Dimension: {
				const text = writer.get(node);
				const end = numberEnd(text);
				const unit = text.slice(end);
				const value = Number(text.slice(0, end));
				if (!CALC_UNIT_RE.test(unit) || !Number.isFinite(value)) return false;
				tokens.push({ type: "value", value, unit });
				break;
			}
			case NodeType.Ident: {
				// A numeric constant (CSS Values 4 §10.7); `infinity` and `NaN` are in
				// the table with no value, since no printed number spells either.
				const name = asciiLowercaseName(writer.get(node));
				const negative = name.charCodeAt(0) === CC_HYPHEN_MINUS;
				const value = CALC_CONSTANTS.get(negative ? name.slice(1) : name);
				if (!value) return false;
				tokens.push({
					type: "value",
					value: negative ? -value : value,
					unit: ""
				});
				break;
			}
			case NodeType.SimpleBlock:
			case NodeType.Function:
				if (
					type === NodeType.Function
						? functionNameOf(node) !== "calc"
						: blockTokenOf(node) !== "("
				) {
					return false;
				}
				tokens.push({ type: "(", value: 0, unit: "" });
				if (!readCalcTokens(path, writer, path.children(node), tokens)) {
					return false;
				}
				tokens.push({ type: ")", value: 0, unit: "" });
				break;
			default:
				return false;
		}
	}
	return true;
};

/**
 * A math function's arguments, each as the nodes between its commas.
 * @param {CssPath} path the walk's accessors
 * @param {Node} node the function
 * @returns {Node[][]} the arguments, whitespace included
 */
const mathArgumentsOf = (path, node) => {
	/** @type {Node[][]} */
	const list = [[]];
	for (const child of path.children(node)) {
		if (path.type(child) === NodeType.Comma) list.push([]);
		else list[list.length - 1].push(child);
	}
	return list;
};

/**
 * Put a reduced sum's terms in the tree, as the nodes they are.
 * @param {PrintContext} writer the print context
 * @param {string[]} terms the terms, a `+` or `-` between them
 * @param {Node} from the node they stand for
 * @returns {Node[]} the nodes
 */
const makeCalcTerms = (writer, terms, from) =>
	terms.map((term, i) =>
		i % 2 === 0
			? makeNumeric(writer, term, from)
			: makeToken(writer, NodeType.Delim, term, from)
	);

/**
 * Reduce the `<calc-sum>` arguments of a call the whole-call fold cannot read,
 * leaving every other argument as written. `calc-size(auto, 10px + 5px)` is
 * `calc-size(auto,15px)`: the basis is not an expression, so only the size is
 * touched.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {string} fn its lowercased name
 * @returns {boolean} whether an argument was reduced
 */
const reduceMathArguments = (path, writer, node, fn) => {
	if (!S._transforms.reduceFunctions) return false;
	const positions = MATH_FUNCTION_SUM_ARGUMENTS.get(fn);
	// The same rewrite a stepped function's arguments refuse.
	if (positions === undefined || S._steppedFunctionDepth > 0) return false;
	const written = mathArgumentsOf(path, node);
	const list = argumentsOf(path, node);
	let changed = false;
	for (const position of positions) {
		if (position >= list.length) return false;
		/** @type {{ type: string, value: number, unit: string }[]} */
		const tokens = [];
		if (!readCalcTokens(path, writer, written[position], tokens)) return false;
		const cursor = { at: 0 };
		const sum = evaluateCalcSum(tokens, cursor);
		if (sum === null || cursor.at !== tokens.length) return false;
		const terms = calcSumTerms(sum, writtenUnits(tokens));
		if (terms === null) return false;
		const nodes = makeCalcTerms(writer, terms, node);
		if (sameNodes(path, writer, nodes, list[position])) continue;
		changed = true;
		list[position] = nodes;
	}
	if (changed) replaceArguments(writer, node, list);
	return changed;
};

/**
 * Fold a math function to the one value it is equal to. Only a
 * fully collapsed result is returned: an expression still holding two units (a
 * percentage against a length, an `em` against a `px`) resolves against layout
 * and has to stay written out.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {string} fn its lowercased name
 * @returns {string[] | null} the value's terms, a `+` or `-` between them, or `null` to leave the expression as it is
 */
const foldMathFunction = (path, writer, node, fn) => {
	if (!S._transforms.reduceFunctions) return null;
	const arity = MATH_FUNCTION_ARITY.get(fn);
	if (arity === undefined) return null;
	// WHY: a fold standing in a stepped function's argument prints in whichever
	// unit is shortest, which is the rewrite that function's own arguments refuse
	// - Chromium reads `round(down,4.5cm,1.5cm)` and `round(down,45mm,15mm)` as
	// different lengths. Its own result is not an argument of one, so the deciding
	// depth is the one above this call.
	if (S._steppedFunctionDepth > (STEPPED_FUNCTIONS.has(fn) ? 1 : 0)) {
		return null;
	}
	const args = mathArgumentsOf(path, node);
	// A leading keyword the grammar offers (`round(down, ...)`) is not an
	// expression, so it comes off before the arguments are read.
	let keyword = "";
	const choices = MATH_FUNCTION_KEYWORDS.get(fn);
	if (choices !== undefined && args.length > 1) {
		const head = asciiLowercaseName(
			loneToken(
				path,
				writer,
				args[0].filter((one) => path.type(one) !== NodeType.Whitespace)
			)
		);
		if (choices.includes(head)) {
			keyword = head;
			args.shift();
		}
	}
	if (args.length < arity[0] || args.length > arity[1]) return null;
	/** @type {Map<string, number>[]} */
	const sums = [];
	/** @type {Set<string>} */
	const written = new Set();
	for (const argument of args) {
		/** @type {{ type: string, value: number, unit: string }[]} */
		const tokens = [];
		if (!readCalcTokens(path, writer, argument, tokens)) return null;
		const cursor = { at: 0 };
		const sum = evaluateCalcSum(tokens, cursor);
		if (sum === null || cursor.at !== tokens.length) return null;
		sums.push(sum);
		for (const unit of writtenUnits(tokens)) written.add(unit);
	}
	// `calc()` is the one that is not a single value: it is whatever sum its
	// argument reduced to, which may still hold two units.
	if (fn === "calc") return calcSumTerms(sums[0], written);
	// Every function with an arity but `calc()` has a fold (pinned by a test).
	const fold =
		/** @type {NonNullable<ReturnType<typeof MATH_FUNCTION_FOLD.get>>} */ (
			MATH_FUNCTION_FOLD.get(fn)
		);
	const argument = fold.read(sums);
	if (argument === null) return null;
	const value = fold.apply(argument[1], keyword, fold.table);
	if (value === null) return null;
	const term = printCalcTerm(
		fold.result === "same" ? argument[0] : fold.result,
		value,
		written
	);
	return term === null ? null : [term];
};

/**
 * Minify a hash token (`#...`) when it is a hex color: opaque (3/6 digits, and
 * 4/8 whose alpha is opaque) -> the shortest color; with a real alpha (4/8
 * digits) -> lowercase + collapse pairs (kept hex). Returns null when it is not a
 * hex color - e.g. a selector id - so it is
 * left verbatim.
 * @param {string} text the hash token text
 * @returns {string | null} the minified hex/name, or null
 */
const minifyHash = (text) => {
	if (!S._transforms.shortenColors) return null;
	const body = text.slice(1);
	const n = body.length;
	if (n !== 3 && n !== 4 && n !== 6 && n !== 8) return null;
	for (let i = 0; i < n; i++) {
		if (!isHexDigit(body.charCodeAt(i))) return null;
	}
	const low = body.toLowerCase();
	if (n === 3) {
		return shortestColor(
			Number.parseInt(low[0] + low[0], 16),
			Number.parseInt(low[1] + low[1], 16),
			Number.parseInt(low[2] + low[2], 16)
		);
	}
	if (n === 6) {
		return shortestColor(
			Number.parseInt(low.slice(0, 2), 16),
			Number.parseInt(low.slice(2, 4), 16),
			Number.parseInt(low.slice(4, 6), 16)
		);
	}
	// A fully opaque alpha says nothing, and the form without it asks nothing of
	// the target's hex-alpha support either.
	if (n === 4) {
		if (low[3] !== "f") return `#${low}`;
		return shortestColor(
			Number.parseInt(low[0] + low[0], 16),
			Number.parseInt(low[1] + low[1], 16),
			Number.parseInt(low[2] + low[2], 16)
		);
	}
	if (low[6] === "f" && low[7] === "f") {
		return shortestColor(
			Number.parseInt(low.slice(0, 2), 16),
			Number.parseInt(low.slice(2, 4), 16),
			Number.parseInt(low.slice(4, 6), 16)
		);
	}
	return low[0] === low[1] &&
		low[2] === low[3] &&
		low[4] === low[5] &&
		low[6] === low[7]
		? `#${low[0]}${low[2]}${low[4]}${low[6]}`
		: `#${low}`;
};

// Some mobile WebKit builds honor `-webkit-tap-highlight-color:rgba(0,0,0,0)`
// but ignore the equivalent `transparent`, so that one property keeps the
// function form (cssnano guards the same property).
/**
 * @returns {boolean} whether the value being printed belongs to `-webkit-tap-highlight-color`
 */
const inTapHighlightColor = () =>
	S._valueDeclaration !== null &&
	A.name(S._valueDeclaration).toLowerCase() === "-webkit-tap-highlight-color";

/**
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes nodes
 * @returns {Node[]} them without the whitespace around them
 */
const trimWhitespace = (path, nodes) => {
	let from = 0;
	let to = nodes.length;
	while (from < to && path.type(nodes[from]) === NodeType.Whitespace) from++;
	while (from < to && path.type(nodes[to - 1]) === NodeType.Whitespace) to--;
	return from === 0 && to === nodes.length ? nodes : nodes.slice(from, to);
};

// The `n` of an `An+B`, with the sign before it and what its token holds after:
// `n-1` and `2n-1` are one token each.
const NTH_STEP_RE = /^(-?)n(-\d*)?$/i;

/**
 * An `An+B`'s step and offset (CSS Syntax 3 §9), read from its tokens.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes the argument's nodes, without the whitespace around them
 * @returns {[number, number] | null} the two, or null for anything else
 */
const readAnPlusB = (path, nodes) => {
	if (nodes.length === 0) return null;
	// A `+` no whitespace follows is the sign of the `n` after it.
	const signed = delimCode(nodes[0]) === CC_PLUS_SIGN && nodes.length > 1;
	const first = nodes[signed ? 1 : 0];
	const type = path.type(first);
	const text = printedSource(first);
	let step = 1;
	/** @type {RegExpExecArray | null} */
	let found = null;
	if (type === NodeType.Ident) {
		const name = asciiLowercaseName(identName(path, first));
		if (nodes.length === 1 && name === "even") return [2, 0];
		if (nodes.length === 1 && name === "odd") return [2, 1];
		found = NTH_STEP_RE.exec(name);
		if (found === null || (signed && found[1] !== "")) return null;
		if (found[1] !== "") step = -1;
	} else if (signed) {
		return null;
	} else if (type === NodeType.Number) {
		return nodes.length === 1 && INTEGER_NUMBER_RE.test(text)
			? [0, Number(text)]
			: null;
	} else if (type === NodeType.Dimension) {
		const end = numberEnd(text);
		found = NTH_STEP_RE.exec(unescapeIdentifier(text.slice(end)));
		if (
			found === null ||
			found[1] !== "" ||
			!INTEGER_NUMBER_RE.test(text.slice(0, end))
		) {
			return null;
		}
		step = Number(text.slice(0, end));
	} else {
		return null;
	}
	const rest = nodes
		.slice(signed ? 2 : 1)
		.filter((node) => path.type(node) !== NodeType.Whitespace);
	const held = found[2] === undefined ? "" : found[2];
	if (held.length > 1) return rest.length === 0 ? [step, Number(held)] : null;
	let sign = held === "-" ? -1 : 0;
	if (sign === 0) {
		if (rest.length === 0) return [step, 0];
		const code = delimCode(rest[0]);
		if (code === CC_PLUS_SIGN || code === CC_HYPHEN_MINUS) {
			sign = code === CC_PLUS_SIGN ? 1 : -1;
			rest.shift();
		}
	}
	if (rest.length !== 1 || path.type(rest[0]) !== NodeType.Number) return null;
	const offset = printedSource(rest[0]);
	// The sign stands once, before the offset or in its token.
	return INTEGER_NUMBER_RE.test(offset) &&
		isDigit(offset.charCodeAt(0)) === (sign !== 0)
		? [step, (sign || 1) * Number(offset)]
		: null;
};

/**
 * The shortest tokens selecting the elements an `An+B` does.
 * @param {PrintContext} writer the print context
 * @param {number} a the step
 * @param {number} b the offset
 * @param {Node} from the node the tokens are made from
 * @returns {Node[] | null} the tokens, or null past the integers a number holds
 */
const shortestAnPlusB = (writer, a, b, from) => {
	// Past the safe range a rewrite would print a different integer than it read.
	if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) return null;
	if (a === 0) return [makeToken(writer, NodeType.Number, `${b || 0}`, from)];
	// A step forward only ever reaches `B` again from below, and an index under 1
	// matches nothing - so those terms are dropped by naming the first real one.
	// Landing on the step itself is the bare `An`, which starts there anyway.
	if (a > 0) {
		if (b < 1) b = ((((b - 1) % a) + a) % a) + 1;
		if (b === a) b = 0;
	}
	// The one An+B a keyword names in fewer bytes.
	if (a === 2 && b === 1) {
		return [makeToken(writer, NodeType.Ident, "odd", from)];
	}
	const plain = a === 1 || a === -1;
	const step = `${a === 1 ? "" : a === -1 ? "-" : a}n`;
	const type = plain ? NodeType.Ident : NodeType.Dimension;
	// `2n-1` is one token, `2n+1` a dimension and a number.
	if (b <= 0) {
		return [makeToken(writer, type, b === 0 ? step : `${step}${b}`, from)];
	}
	return [
		makeToken(writer, type, step, from),
		makeToken(writer, NodeType.Number, `+${b}`, from)
	];
};

/**
 * Write an `An+B` its shortest way: `2n+1` is `odd`, and the first element's has
 * a name of its own. `An+B of S` selects among S, which no plain spelling names.
 * @param {CssPath} path the accessor positioned on the function
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {string} fn its lowercased name
 * @returns {boolean} whether it changed
 */
const shortenAnPlusB = (path, writer, node, fn) => {
	if (!S._transforms.shortenSelectors) return false;
	const nth = readAnPlusB(path, trimWhitespace(path, path.children(node)));
	if (nth === null) return false;
	const tokens = shortestAnPlusB(writer, nth[0], nth[1], node);
	if (tokens === null) return false;
	const named = NTH_NAMED_EQUIVALENTS.get(fn);
	if (nth[0] === 0 && nth[1] === 1 && named !== undefined) {
		turnIntoToken(node, NodeType.Ident, named);
	} else {
		replaceChildren(node, tokens);
	}
	return true;
};

/**
 * Whether a string is the whole first family of a `font` shorthand: the size or
 * line height before it, and nothing but a comma or the end after. A later
 * family is `isLoneFamilyName`'s.
 * @param {CssPath} path the accessor positioned on the string token
 * @returns {boolean} true when the string fills the first family slot alone
 */
const isLoneFontFamily = (path) => {
	const parent = path.parent;
	if (
		parent === null ||
		parent !== S._valueDeclaration ||
		asciiLowercaseName(A.name(parent)) !== "font"
	) {
		return false;
	}
	const self = path.start();
	const count = path.childCount(parent);
	let previous = -1;
	let seenSelf = false;
	for (let at = 0; at < count; at++) {
		const child = path.child(at, parent);
		const type = path.type(child);
		if (type === NodeType.Whitespace || type === NodeType.Comment) continue;
		if (seenSelf) return type === NodeType.Comma;
		if (path.start(child) === self) {
			// An identifier before it may be a word of the same family, which a
			// string beside it makes invalid and unquoting would make valid.
			seenSelf =
				previous === NodeType.Dimension ||
				previous === NodeType.Percentage ||
				previous === NodeType.Number;
			if (!seenSelf) return false;
		}
		previous = type;
	}
	return seenSelf;
};

// One identifier, and a family name is a run of them parted by whitespace. The
// escapes a quoted name may carry are not identifier text, so one declines.
const PLAIN_IDENT_RE = /^-?[A-Za-z_-\uFFFF][\w-\uFFFF-]*$/;

/**
 * Unquote a font family whose text is already a run of identifiers, which is
 * the other spelling `<family-name>` names. Returns null wherever the quotes
 * carry something: a generic family's own keyword, a CSS-wide keyword or the
 * reserved `default`, or text no identifier could spell.
 * @param {string} raw the string token as written, quotes included and closed
 * @returns {string | null} the unquoted name, or null to keep the string
 */
const unquoteFontFamily = (raw) => {
	if (!S._transforms.normalizeQuotes) return null;
	// The caller hands a whole string token, its closing quote written back.
	const text = raw.slice(1, -1);
	if (text.includes("\\")) return null;
	const words = text.split(" ");
	for (const word of words) {
		if (!PLAIN_IDENT_RE.test(word)) return null;
		const lowered = toLowerCaseIfNeeded(word);
		// Unquoted, either would read as the grammar's keyword instead of a name,
		// and `default` is reserved: no `<custom-ident>` may spell it.
		if (CSS_WIDE_KEYWORDS.has(lowered) || lowered === "default") return null;
		// A generic family is one identifier, so only a lone word can be read as
		// one - `Apple Color Emoji` is three, whatever the last of them spells.
		if (words.length === 1 && GENERIC_FONT_FAMILIES.has(lowered)) return null;
	}
	return text;
};

/**
 * Whether the declaration being printed takes a color and never an identifier
 * of the author's own, so a named color in it is unambiguously that color.
 * @returns {boolean} true inside such a declaration
 */
const inColorOnlyProperty = () =>
	S._valueDeclaration !== null &&
	COLOR_ONLY_PROPERTIES.has(toLowerCaseIfNeeded(A.name(S._valueDeclaration)));

const LIST_STYLE = new Set(["list-style"]);

/**
 * Whether the declaration being printed is one of a set, in any vendor spelling.
 * @param {Set<string>} properties the unprefixed properties
 * @returns {boolean} true inside one of them
 */
const inPropertyOf = (properties) =>
	S._valueDeclaration !== null &&
	properties.has(
		canonicalProperty(toLowerCaseIfNeeded(A.name(S._valueDeclaration))).replace(
			VENDOR_ITEM_PREFIX_RE,
			""
		)
	);

// The properties taking an `<image>`, whose `light-dark()` may name `none`.
const IMAGE_READING_PROPERTIES = new Set([
	"background",
	"background-image",
	"border-image",
	"border-image-source",
	"content",
	"list-style",
	"list-style-image",
	"mask",
	"mask-border",
	"mask-border-source",
	"mask-box-image",
	"mask-box-image-source",
	"mask-image",
	"shape-outside"
]);

/**
 * Whether the declaration being printed never reads a production.
 * @param {Set<string>} reading the properties that may reach it
 * @returns {boolean} true inside one of the others
 */
const inPropertyWithout = (reading) =>
	S._valueDeclaration !== null &&
	neverReads(toLowerCaseIfNeeded(A.name(S._valueDeclaration)), reading);

/**
 * Whether a color's spelling would be the author's own name where it stands,
 * and a color written as a call or a hash no value at all.
 * @param {CssPath} path the accessor positioned on the node
 * @returns {boolean} true in such a slot
 */
const inNameSlot = (path) =>
	(inPropertyOf(NAME_READING_PROPERTIES) &&
		inPropertyWithout(COLOR_READING_PROPERTIES)) ||
	// Standing alone it names a counter style, whose image may hold the color.
	(path.parent === S._valueDeclaration && inPropertyOf(LIST_STYLE));

/**
 * Whether the declaration being printed names keyframes: `animation` or
 * `animation-name`, in any vendor spelling.
 * @returns {boolean} true inside such a declaration
 */
const inAnimationName = () => {
	const property = toLowerCaseIfNeeded(
		A.name(/** @type {Node} */ (S._valueDeclaration))
	);
	const unprefixed =
		property.charCodeAt(0) === CC_HYPHEN_MINUS
			? property.slice(property.indexOf("-", 1) + 1)
			: property;
	return unprefixed === "animation" || unprefixed === "animation-name";
};

// A plain (non-scientific, unitless) number - the only argument form these
// equivalences are proven for; anything else (a `var()`, a dimension) keeps the
// function, since rewriting an invalid declaration would activate it.
const PLAIN_NUMBER_RE = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;

/**
 * Minify an easing function to its shorter, value-identical form:
 * `cubic-bezier()` to the keyword defining the same curve, `steps()` to
 * `step-start` / `step-end`, and the default `end` position away.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {string} fn its lowercased name
 * @returns {string | null} the keyword it turned into, "" where its arguments changed, or null where it stays
 */
const minifyEasingFunction = (path, writer, node, fn) => {
	if (!S._transforms.reduceFunctions) return null;
	if (fn !== "cubic-bezier" && fn !== "steps") return null;
	const args = argumentsOf(path, node);
	if (fn === "cubic-bezier") {
		if (args.length !== 4) return null;
		let key = "";
		for (let i = 0; i < 4; i++) {
			const number = loneToken(path, writer, args[i]);
			if (!PLAIN_NUMBER_RE.test(number)) return null;
			key += (i === 0 ? "" : ",") + Number.parseFloat(number);
		}
		const keyword = CUBIC_BEZIER_KEYWORDS.get(key);
		if (keyword === undefined) return null;
		turnIntoToken(node, NodeType.Ident, keyword);
		return keyword;
	}
	if (args.length !== 2) return null;
	const count = loneToken(path, writer, args[0]);
	if (!/^\d+$/.test(count)) return null;
	const position = asciiLowercaseName(loneToken(path, writer, args[1]));
	// `start` is `jump-start`'s alias, and `end`, `jump-end`'s, is the default.
	const atStart = position === "start" || position === "jump-start";
	if (!atStart && position !== "end" && position !== "jump-end") return null;
	if (count === "1") {
		const keyword = atStart ? "step-start" : "step-end";
		turnIntoToken(node, NodeType.Ident, keyword);
		return keyword;
	}
	replaceArguments(
		writer,
		node,
		atStart
			? [args[0], [makeToken(writer, NodeType.Ident, "start", args[1][0])]]
			: [args[0]]
	);
	return "";
};

// Code points a url-token cannot carry unescaped, so a `url("...")` string only
// drops its quotes without them.
// eslint-disable-next-line no-control-regex -- a control code point is exactly what a url-token may not carry
const UNQUOTABLE_URL_RE = /[\s"'()\\\u0000-\u001F\u007F]/;

// ...of those, the ones a backslash alone escapes into a url-token. No other can:
// a control code point takes a hex escape that is never shorter, and a backslash
// already there starts an escape this printer did not write.
const URL_ESCAPABLE = new Set([" ", '"', "'", "(", ")"]);

/**
 * Rewrite a `url()`'s quoted body as the url-token spelling the same URL, or
 * null where none does. Every code point is classified - escaped, kept, or
 * refused - so nothing reaches the output unexamined.
 * @param {string} body the string's content, quotes excluded
 * @returns {string | null} the url-token text, or null to keep the quotes
 */
const escapeUrlBody = (body) => {
	let out = "";
	let escapes = 0;
	for (const character of body) {
		if (URL_ESCAPABLE.has(character)) {
			// Two escapes cost the two bytes the quotes did, so nothing is saved.
			if (++escapes > 1) return null;
			out += `\\${character}`;
			continue;
		}
		const code = /** @type {number} */ (character.codePointAt(0));
		if (character === "\\" || code < 0x20 || code === 0x7f) return null;
		out += character;
	}
	return escapes === 0 ? null : out;
};

const PERCENT_ESCAPE_RE = /%[0-9a-f]{2}/gi;

/**
 * Whether a text ends in a `%` that one or two more hex digits make an escape.
 * @param {string} text the text written so far
 * @returns {boolean} true when it ends in `%` or `%` and one hex digit
 */
const endsOpenPercent = (text) => {
	const end = text.length;
	if (text.charCodeAt(end - 1) === CC_PERCENTAGE) return true;
	return (
		text.charCodeAt(end - 2) === CC_PERCENTAGE &&
		isHexDigit(text.charCodeAt(end - 1))
	);
};

// A `data:` URL up to the comma that ends its metadata. Only past that comma is
// an escape content the URL parser decodes before anything reads it; anywhere
// else it is structure - `%26` in a query is a literal `&`, not a separator.
const DATA_URL_METADATA_RE = /^data:[^,]*,/i;

/**
 * Write each percent-escape a data URI's payload does not need as the byte it
 * names - three bytes for one, over the markup an inline SVG is made of.
 * @param {string} body the url's content, quotes excluded
 * @param {boolean} bare whether it is written as a url-token rather than a string
 * @param {string} quote the quote the body is written in, empty for a url-token
 * @returns {string} the body, its needless escapes decoded
 */
const decodePercentEscapes = (body, bare, quote) => {
	const metadata = DATA_URL_METADATA_RE.exec(body);
	if (metadata === null) return body;
	let out = metadata[0];
	let last = out.length;
	PERCENT_ESCAPE_RE.lastIndex = last;
	for (let match; (match = PERCENT_ESCAPE_RE.exec(body)) !== null;) {
		const escape = match[0];
		out += body.slice(last, match.index);
		last = match.index + 3;
		const code = Number.parseInt(escape.slice(1), 16);
		const one = String.fromCharCode(code);
		const keep =
			// Each escape names one byte, not one code point: `%C3%A9` is two bytes
			// of one character, and writing them apart would re-encode as four.
			code < 0x20 ||
			code >= 0x7f ||
			// `#` would start the fragment and `%` the next escape; the quote and
			// the escape character would end or extend the string, and a url-token
			// carries none of what the quotes were holding.
			one === "#" ||
			one === "%" ||
			one === quote ||
			one === "\\" ||
			(bare && UNQUOTABLE_URL_RE.test(one)) ||
			// After a bare `%` (`%%32%41`), a hex digit would spell a new escape.
			(isHexDigit(code) && endsOpenPercent(out));
		out += keep ? escape : one;
	}
	return out + body.slice(last);
};

/**
 * `url("a.png")` -> `url(a.png)` when the quoted URL is also a valid url-token,
 * and a data URI's payload written as the bytes its escapes name. Nothing else
 * about the URL is rewritten, since webpack passes it through to a server that
 * may read it verbatim.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the `url()` function
 * @returns {string | null} the shorter `url()`, or null to keep the function
 */
const minifyUrlFunction = (path, writer, node) => {
	const nodes = componentsOf(path, node);
	// A `url(` function token is one a string follows (CSS Syntax 3 §4.3.6), and
	// `url("a" "b")` is no url.
	if (nodes.length !== 1 || path.type(nodes[0]) !== NodeType.String) {
		return null;
	}
	const text = writer.get(nodes[0]);
	const written = text.slice(1, -1);
	const mark = text[0];
	// The renderer reads source, so it is offered the decoded payload whatever
	// the switches say - `escapes` decides how the escapes are *printed*, not
	// whether a data URL holds a document.
	const decoded = decodePercentEscapes(written, false, mark);
	// A `data:` payload a renderer rewrites is serialized afresh, so what it hands
	// back is no longer what the quotes were written around; declined, it is
	// printed as an untapped run prints it.
	if (S._deferEmbeddedSource !== undefined) {
		const deferred = deferDataUrl(
			decoded,
			"url(",
			(url) => `url(${serializeUrl(url, mark)})`,
			`url(${plainUrlBody(written, decoded, mark) || text})`
		);
		if (deferred !== null) {
			turnIntoToken(node, NodeType.Url, deferred);
			return deferred;
		}
	}
	const rendered = renderDataUrl(decoded);
	const body =
		rendered === null
			? plainUrlBody(written, decoded, mark)
			: serializeUrl(rendered, mark);
	if (body === null) return null;
	const url = `url(${body})`;
	const first = body.charCodeAt(0);
	if (first === CC_QUOTATION_MARK || first === CC_APOSTROPHE) {
		replaceChildren(node, [makeToken(writer, NodeType.String, body, nodes[0])]);
	} else {
		turnIntoToken(node, NodeType.Url, url);
	}
	return url;
};

/**
 * What a quoted `url()` holds as it prints with nothing rendered: unquoted where
 * it is a url-token without the quotes, its needless percent-escapes decoded.
 * @param {string} written the url as written, quotes excluded
 * @param {string} decoded the url with its needless percent-escapes decoded
 * @param {string} mark the quote it was written in
 * @returns {string | null} the string or the url, or null to keep what is written
 */
const plainUrlBody = (written, decoded, mark) => {
	// Taking the quotes off what is a url-token without them is `normalizeQuotes`;
	// writing a percent-escape as the byte it names is not a switch of its own -
	// an escape and the byte name one string, so nothing reads them apart.
	const body = decoded;
	if (!S._transforms.normalizeQuotes) {
		return body === written ? null : mark + body + mark;
	}
	if (!UNQUOTABLE_URL_RE.test(body)) return body;
	// A code point a url-token cannot carry can still be escaped into one, which
	// costs a byte where the two quotes cost two - so one of them is shorter
	// escaped and two are not.
	const escaped = escapeUrlBody(body);
	if (escaped !== null) return escaped;
	// It keeps its quotes, and with them whatever the escapes gave back.
	return body === written ? null : mark + body + mark;
};

/**
 * Whether `text` re-tokenizes as exactly one `<ident-token>` - no escapes, and
 * no leading digit (`1x` is a dimension, `-1` a number) - so an attribute
 * selector's quoted value can drop its quotes.
 * @param {string} text the string's content, quotes excluded
 * @returns {boolean} true when it is a bare identifier
 */
const isBareIdent = (text) => {
	const n = text.length;
	if (n === 0) return false;
	for (let i = 0; i < n; i++) {
		if (!isIdentCodePoint(text.charCodeAt(i))) return false;
	}
	const first = text.charCodeAt(0);
	if (isDigit(first)) return false;
	// `-` alone is a delim, `-1` a number; `-x` / `--x` are idents.
	if (first === CC_HYPHEN_MINUS) return n > 1 && !isDigit(text.charCodeAt(1));
	return true;
};

/**
 * Whether the code point an escape stands for can be written literally at
 * `index` of an identifier: it must be an ASCII ident code point, and the first
 * one must also be able to *start* an ident (`\31 x` is the class `1x`, but a
 * literal `1x` is a dimension). Non-ASCII stays escaped - writing it literally
 * would make the stylesheet's own encoding load-bearing.
 * @param {number} value the escape's code point
 * @param {number} written how many code units of the identifier precede it
 * @param {boolean} afterDash whether those are exactly a `-`
 * @returns {boolean} true when the literal code point re-tokenizes the same
 */
const canUnescape = (value, written, afterDash) => {
	if (value >= 128 || !isAsciiIdentCodePoint(value)) return false;
	if (written === 0) {
		return isLetter(value) || value === CC_LOW_LINE;
	}
	// `-1` is a number and `--1` a valid ident, so only the second code point of
	// a leading `-` is constrained.
	if (afterDash) return !isDigit(value);
	return true;
};

/**
 * Shorten the escapes in an identifier, two ways that both re-tokenize to the
 * same name: write the code point literally where it needs no escape at all
 * (`\41 bc` -> `Abc`), and otherwise drop the whitespace that terminates a hex
 * escape when the code point after it, *inside this same token*, cannot extend
 * it (`\32 xl` -> `\32xl`). A terminator that ends the token stays: the walk's
 * own separator would take its place and swallow the whitespace that follows
 * (`.\32   x` is the class `2` and a descendant `x`, not the class `2x`).
 * @param {string} text the identifier's source text
 * @returns {string} the identifier, escapes shortened
 */
const minifyIdentEscapes = (text) => {
	if (!text.includes("\\")) return text;
	const n = text.length;
	let out = "";
	// Where the run of text written back unchanged starts: only a rewritten
	// escape cuts it, so most of an identifier is copied in one slice.
	let from = 0;
	// Whether `out` ends in a hex escape written without its terminator, which a
	// hex digit written after it would extend: `\31` then `a` reads as `\31a`.
	let open = false;
	let i = 0;
	while (i < n) {
		const c = text.charCodeAt(i);
		if (c !== CC_REVERSE_SOLIDUS || i + 1 >= n) {
			open = false;
			i++;
			continue;
		}
		let digitEnd = i + 1;
		let value = 0;
		while (
			digitEnd < n &&
			digitEnd - i <= 6 &&
			isHexDigit(text.charCodeAt(digitEnd))
		) {
			value = value * 16 + Number.parseInt(text[digitEnd], 16);
			digitEnd++;
		}
		const digits = digitEnd - i - 1;
		if (digits === 0) {
			// An identity escape (`\:`), which is what makes the code point literal -
			// dropping it would change the token.
			open = false;
			i += 2;
			continue;
		}
		// A hex escape ends at the first non-hex digit, one whitespace there being
		// its terminator rather than part of the name. A CRLF pair is one such
		// whitespace, so dropping the CR alone leaves a raw newline in the name.
		let end = digitEnd;
		if (end < n && isAsciiWhitespace(text.charCodeAt(end))) {
			end = consumeExtraNewline(text.charCodeAt(end), text, end + 1);
		}
		// The `_` webpack escaped to keep text spelling one of its markers from
		// reading as one stays escaped, as a later pass would resolve it.
		if (value === 0x5f && text.startsWith("_WEBPACK_", end)) {
			open = false;
			i = end;
			continue;
		}
		const written = out.length + i - from;
		if (
			canUnescape(
				value,
				written,
				written === 1 && (out.length === 1 ? out : text[from]) === "-"
			)
		) {
			out +=
				text.slice(from, i) +
				(open && isHexDigit(value)
					? ` ${String.fromCharCode(value)}`
					: String.fromCharCode(value));
			from = end;
			open = false;
			i = end;
			continue;
		}
		const keepTerminator =
			end !== digitEnd &&
			(end === n ||
				(digits !== 6 && isHexDigit(text.charCodeAt(end))) ||
				isAsciiWhitespace(text.charCodeAt(end)));
		if (end !== digitEnd) {
			// Any whitespace ends the escape alike, and a space is the shortest one.
			if (!keepTerminator) {
				out += text.slice(from, digitEnd);
				from = end;
			} else if (
				end !== digitEnd + 1 ||
				text.charCodeAt(digitEnd) !== CC_SPACE
			) {
				out += `${text.slice(from, digitEnd)} `;
				from = end;
			}
		}
		if (end !== digitEnd && end === n) {
			// The terminator is also where the identifier stops. Dropping it hands that
			// job to whatever follows - `.a\31 .b` is one compound selector, `.a1 .b` two.
			break;
		}
		open = !keepTerminator && digits !== 6;
		i = end;
	}
	return from === 0 ? text : out + text.slice(from);
};

/**
 * Write each hex escape in a string token that names a code point past U+FFFF
 * as the character itself: four UTF-8 bytes against the escape's six or seven,
 * where a shorter one costs more than it saves once compressed.
 * @param {string} raw the string token as printed, quotes included
 * @returns {string} the string token
 */
const unescapeAstral = (raw) => {
	if (!raw.includes("\\")) return raw;
	let out = "";
	let from = 0;
	for (let i = 1; i < raw.length - 1; i++) {
		if (raw.charCodeAt(i) !== CC_REVERSE_SOLIDUS) continue;
		let end = i + 1;
		while (
			end < raw.length - 1 &&
			end - i <= 6 &&
			isHexDigit(raw.charCodeAt(end))
		) {
			end++;
		}
		const code = end === i + 1 ? 0 : Number.parseInt(raw.slice(i + 1, end), 16);
		if (code <= 0xffff || code > 0x10ffff) {
			// Past the escape, so `\\` and an escaped quote are never read as one.
			i = end === i + 1 ? i + 1 : end - 1;
			continue;
		}
		// The one whitespace after a hex escape ends it and is no character, a
		// CRLF pair being that one (CSS Syntax 3 §4.3.7).
		const after = raw.charCodeAt(end);
		if (isAsciiWhitespace(after)) {
			end = consumeExtraNewline(after, raw, end + 1);
		}
		out += raw.slice(from, i) + String.fromCodePoint(code);
		from = end;
		i = end - 1;
	}
	return from === 0 ? raw : out + raw.slice(from);
};

/**
 * Write a string holding a `'` as `'`-wrapped, with each `'` inside escaped and
 * each `\"` unescaped: a `"` costs a `style=""` six bytes as `&quot;`, a `\'` one.
 * @param {string} raw the string token's source text, quotes included, which
 * the printer has already closed where the input ran out inside it
 * @returns {string} the string token
 */
const minifyAttributeString = (raw) => {
	const n = raw.length;
	let out = "'";
	for (let i = 1; i < n - 1; i++) {
		const c = raw.charCodeAt(i);
		if (c === CC_REVERSE_SOLIDUS) {
			const next = raw.charCodeAt(i + 1);
			out += next === CC_QUOTATION_MARK ? '"' : raw.slice(i, i + 2);
			i++;
		} else {
			out += c === CC_APOSTROPHE ? "\\'" : raw[i];
		}
	}
	return `${out}'`;
};

/**
 * Normalize a string token's quotes, following cssnano's `postcss-normalize-string`:
 * prefer `"`, switch to whichever quote needs fewer escapes, and unescape a quote
 * the chosen wrapper no longer escapes. A string already holding a literal quote
 * keeps its wrapper - the other kind is the cheap one there. Value-identical; a
 * `\`-newline continuation is left alone because dropping it could fuse into a
 * preceding hex escape.
 * A hex escape stays as written: the character it names costs gzip bytes where
 * it saves raw ones (measured in `configCases/css/minimize-values`).
 * @param {string} raw the string token's source text, quotes included and closed
 * (the caller writes back a quote the input ran out before, so no escape here
 * swallows the last one)
 * @returns {string} the normalized string token
 */
const minifyString = (raw) => {
	if (!S._transforms.normalizeQuotes) return raw;
	const quote = raw.charCodeAt(0);
	const n = raw.length;
	if (S._inStyleAttribute) {
		const apostrophe = raw.indexOf("'", 1);
		if (apostrophe !== -1 && apostrophe < n - 1) {
			return minifyAttributeString(raw);
		}
	}
	// The overwhelmingly common string - already `"`-wrapped, no escape and no
	// literal `'` - is unchanged; two native scans beat the counting loop below.
	if (
		quote === CC_QUOTATION_MARK &&
		!raw.includes("\\") &&
		!raw.includes("'")
	) {
		return raw;
	}
	let literalQuotes = 0;
	let escapedDoubleQuotes = 0;
	let escapedSingleQuotes = 0;
	for (let i = 1; i < n - 1; i++) {
		const c = raw.charCodeAt(i);
		if (c === CC_REVERSE_SOLIDUS) {
			const next = raw.charCodeAt(i + 1);
			if (next === CC_QUOTATION_MARK) escapedDoubleQuotes++;
			else if (next === CC_APOSTROPHE) escapedSingleQuotes++;
			i++;
		} else if (c === CC_QUOTATION_MARK || c === CC_APOSTROPHE) {
			literalQuotes++;
		}
	}
	if (literalQuotes !== 0) return raw;
	if (escapedDoubleQuotes === 0 && escapedSingleQuotes === 0) {
		return quote === CC_QUOTATION_MARK ? raw : `"${raw.slice(1, -1)}"`;
	}
	let want = quote;
	if (quote === CC_APOSTROPHE && escapedDoubleQuotes === 0) {
		want = CC_QUOTATION_MARK;
	} else if (quote === CC_QUOTATION_MARK && escapedSingleQuotes === 0) {
		want = CC_APOSTROPHE;
	}
	const wrapper = String.fromCharCode(want);
	let out = wrapper;
	for (let i = 1; i < n - 1; i++) {
		const c = raw.charCodeAt(i);
		if (c !== CC_REVERSE_SOLIDUS) {
			out += raw[i];
			continue;
		}
		const next = raw.charCodeAt(i + 1);
		out +=
			(next === CC_QUOTATION_MARK || next === CC_APOSTROPHE) && next !== want
				? raw[i + 1]
				: raw[i] + raw[i + 1];
		i++;
	}
	return out + wrapper;
};

// One `urange` (CSS Syntax 3 §11.2): `U+` then hex digits, then either a `-`
// and a second run or trailing `?` wildcards. Case is insignificant.
const URANGE_RE =
	/^u\+(?:([\da-f]{0,6})(\?{1,6})|([\da-f]{1,6})(?:-([\da-f]{1,6}))?)$/i;

/**
 * Write one `urange` in its shortest equal spelling: leading zeros carry
 * nothing, and a range whose start is a prefix followed by zeros and whose end
 * is that prefix followed by `f`s is what the `?` wildcard says.
 * @param {string} range one urange token
 * @returns {string} the shortest spelling, or `range` when nothing is shorter
 */
const minifyUnicodeRange = (range) => {
	if (!S._transforms.shortenNumbers) return range;
	const parts = URANGE_RE.exec(range);
	if (parts === null) return range;
	/** @type {(hex: string) => string} */
	const strip = (hex) => hex.replace(/^0+(?=.)/, "");
	// `U+00??` covers what `U+??` does - the zeros are as leading as any other.
	if (parts[2] !== undefined) {
		const head = parts[1].replace(/^0+/, "");
		const out = `U+${head}${parts[2]}`;
		return out.length < range.length ? out : range;
	}
	const start = strip(parts[3]);
	if (parts[4] === undefined) {
		const out = `U+${start}`;
		return out.length < range.length ? out : range;
	}
	const end = strip(parts[4]);
	let best = `U+${start}-${end}`;
	// The wildcard needs both bounds the same width to compare digit by digit.
	if (start.length <= end.length) {
		const padded = start.padStart(end.length, "0");
		let wild = 0;
		while (
			wild < padded.length &&
			padded.charAt(padded.length - 1 - wild) === "0" &&
			end.charAt(end.length - 1 - wild).toLowerCase() === "f"
		) {
			wild++;
		}
		while (wild > 0) {
			const head = padded.slice(0, padded.length - wild);
			// `asciiCaseInsensitiveMatch` lowercases only its first argument.
			if (
				asciiCaseInsensitiveMatch(
					head,
					end.slice(0, end.length - wild).toLowerCase()
				)
			) {
				// Never longer: each `?` stands for a digit of the end it replaces.
				best = `U+${head.replace(/^0+/, "")}${"?".repeat(wild)}`;
				break;
			}
			wild--;
		}
	}
	return best.length < range.length ? best : range;
};

// Media Queries 4 §2.4: `min-`/`max-` prefixes exist only on range-type media
// features, and `min-X: Y` is exactly `X >= Y`. The range spelling is the newer
// one, so it is only reached for where the target reads it.
const RANGE_PREFIX_RE = /^(min|max)-(.+)$/i;

/**
 * An identifier's case folded as the printer folds it; escapes being rewritten
 * anyway, the fold reads what they spell.
 * @param {CssPath} path the accessor positioned on the identifier
 * @param {string} source its source text
 * @returns {string} its spelling, folded
 */
const foldedIdent = (path, source) => {
	if (!S._transforms.rewriteEscapes || !source.includes("\\")) {
		return getPrinter().foldIdent(path, source, true);
	}
	const folded = getPrinter().foldIdentText(path, source, true, true);
	return folded === null ? source : escapeIdentifier(folded);
};

/**
 * Lower the range spelling of each feature a group of a media query holds, as
 * the lowering does for the ones the query holds itself.
 * @param {Node} block the `(...)` block
 * @param {PrintContext} writer the print context holding its children's texts
 * @returns {void}
 */
const lowerHeldRanges = (block, writer) => {
	const from = T._listStarts[block];
	const to = from + T._listLengths[block];
	let at = from;
	while (at < to && T._types[T._listItems[at]] !== NodeType.SimpleBlock) at++;
	if (at === to) return;
	const parts = printedChildren(block, writer, 0);
	const written = [...parts];
	/** @type {import("./syntax-lowering-plugin")} */
	(S._lowering).mediaQueryParts(parts);
	for (let i = 0; i < parts.length; i++) {
		if (parts[i] !== written[i]) {
			writer.printedAs(T._listItems[from + i], parts[i]);
		}
	}
};

/**
 * Put a media feature's `min-` / `max-` prefix in range syntax: the name loses
 * it and the `:` after it becomes `>=` or `<=`. Only a whole `(<feature>:<value>)`,
 * read as its children printed, so a visitor's edit to the name is seen.
 * @param {CssPath} path the accessor positioned on the `(...)` block
 * @param {PrintContext} writer the print context holding its children's texts
 * @returns {void}
 */
const spellRangeFeature = (path, writer) => {
	if (!S._inMediaConditionPrelude || S._within[NodeType.Declaration] !== 0) {
		return;
	}
	const block = path.node;
	if ((S._targetAllows & ALLOWS_RANGE_SPELLING) === 0) {
		// A `@container` query is newer than the range spelling.
		if (S._lowering !== null && S._beautifyHeaderName !== "container") {
			lowerHeldRanges(block, writer);
		}
		return;
	}
	if (!S._transforms.shortenMediaQueries) return;
	if (blockTokenOf(block) !== "(") return;
	let name = -1;
	let colon = -1;
	let filled = 0;
	const count = path.childCount(block);
	for (let i = 0; i < count && filled < 3; i++) {
		const child = path.child(i, block);
		const type = path.type(child);
		if (type === NodeType.Whitespace) continue;
		if (filled === 0) {
			if (type !== NodeType.Ident) return;
			name = child;
		} else if (filled === 1) {
			if (type !== NodeType.Colon) return;
			colon = child;
		}
		filled++;
	}
	if (filled < 3) return;
	const feature = RANGE_PREFIX_RE.exec(writer.get(name));
	if (feature === null) return;
	const nodes = path
		.children(block)
		.filter((node) => path.type(node) !== NodeType.Whitespace);
	// `(min-width:1px)` has the one colon and no space a token needs beside it.
	nodes.splice(
		0,
		2,
		makeToken(writer, NodeType.Ident, feature[2], name),
		makeToken(
			writer,
			NodeType.Delim,
			feature[1].toLowerCase() === "min" ? ">" : "<",
			colon
		),
		makeToken(writer, NodeType.Delim, "=", colon)
	);
	replaceChildren(block, nodes);
};

/**
 * Split top-level components into the layers a comma parts. A comma is no
 * separator of its own, so it rides on the component it follows and a layer's
 * last component has to be cut back out of it.
 * @param {string[]} components the value's top-level components
 * @returns {string[][]} one entry per layer, each its own component list
 */
const valueLayers = (components) => {
	/** @type {string[][]} */
	const layers = [];
	/** @type {string[]} */
	let current = [];
	for (const component of components) {
		let depth = 0;
		let start = 0;
		for (let i = 0; i < component.length; i++) {
			const character = component[i];
			if (character === "(") {
				depth++;
			} else if (character === ")") {
				depth--;
			} else if (character === "," && depth === 0) {
				if (i > start) current.push(component.slice(start, i));
				layers.push(current);
				current = [];
				start = i + 1;
			}
		}
		if (start < component.length) current.push(component.slice(start));
	}
	layers.push(current);
	return layers;
};

// The slots of one `<single-transition>`, told apart by what each can spell.
const TRANSITION_TIME_RE = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:s|ms)$/i;

// The keyword each `animation` slot starts as, where no name can be it: a
// layer's keywords fill their slots before its name does.
const ANIMATION_SLOT_INITIALS = new Map([
	["animation-timing-function", "ease"],
	["animation-direction", "normal"],
	["animation-play-state", "running"]
]);

/**
 * Drop an `animation` layer's keyword that is its slot's initial, where it is
 * the one word filling that slot. Two would make the second the name.
 * @param {string[]} layer one layer's components
 * @returns {string[] | null} the kept components, or null when nothing went
 */
const dropAnimationKeywordInitials = (layer) => {
	if (layer.length < 2) return null;
	const lowered = layer.map((one) => toLowerCaseIfNeeded(one));
	/** @type {Set<number>} */
	const dropped = new Set();
	for (const [slot, initial] of ANIMATION_SLOT_INITIALS) {
		const keywords = /** @type {string[]} */ (
			ANIMATION_KEYWORD_SLOTS.get(slot)
		);
		const calls = slot === "animation-timing-function";
		const filling = lowered.filter(
			(one) => keywords.includes(one) || (calls && one.includes("("))
		);
		if (filling.length === 1 && filling[0] === initial) {
			dropped.add(lowered.indexOf(initial));
		}
	}
	if (dropped.size === 0 || dropped.size === layer.length) return null;
	return layer.filter((_, i) => !dropped.has(i));
};

/**
 * Shorten every `<single-animation>` in an `animation`, the way a transition's
 * layers are shortened - the same two `<time>` slots and the same per-layer
 * reading. The slots are not reordered: which of them a keyword fills is a
 * question the order answers, `none` naming both an animation and a fill mode.
 * @param {string[]} components the value's top-level components
 * @returns {string[] | null} the fragments to join, or `null` to keep the value
 */
const collapseAnimationLayers = (components) => {
	// A quoted string could carry a comma the layer split would part; an
	// animation's name is one a stylesheet may write.
	for (const component of components) {
		if (component.includes('"') || component.includes("'")) return null;
	}
	const layers = valueLayers(components);
	/** @type {string[]} */
	const out = [];
	let changed = false;
	for (let i = 0; i < layers.length; i++) {
		let layer = layers[i];
		if (layer.length === 0) return null;
		for (const drop of [
			dropInitialKeywordsInText,
			dropAnimationKeywordInitials,
			dropZeroTimesInText,
			dropSingleCountInText
		]) {
			const kept =
				drop === dropInitialKeywordsInText
					? dropInitialKeywordsInText("animation", layer)
					: /** @type {(one: string[]) => string[] | null} */ (drop)(layer);
			if (kept !== null) {
				layer = kept;
				changed = true;
			}
		}
		const last = layers.length - 1;
		for (let j = 0; j < layer.length; j++) {
			out.push(
				j === layer.length - 1 && i !== last ? `${layer[j]},` : layer[j]
			);
		}
	}
	return changed ? out : null;
};

// A component that is exactly zero, whatever unit the zero-unit drop left it in.
const ZERO_COMPONENT_RE = /^[+-]?0(?:\.0*)?$/;

// Zero written bare or as a percentage - a percentage of any size is nothing.
const ZERO_OR_PERCENTAGE_RE = /^[+-]?0(?:\.0*)?%?$/;

const ONE_COMPONENT_RE = /^\+?1(?:\.0*)?$/;

/**
 * Reduce a transform function until it stops getting shorter: one reduction
 * uncovers the next, `translate3d(x,0,0)` leaving the `translate(x,0)` that is
 * `translate(x)`.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {string} fn its lowercased name
 * @returns {string | null} the name it took, or null where it stays
 */
const reduceTransformFunctionDeep = (path, writer, node, fn) => {
	// Asked before the arguments are read: a function naming no shorter one is
	// most of what a stylesheet calls.
	if (!S._transforms.reduceFunctions || !TRANSFORM_REDUCERS.has(fn)) {
		return null;
	}
	/** @type {TransformContext} */
	const context = { path, writer, node };
	/** @type {[string, Node[][]]} */
	let out = [fn, argumentsOf(path, node)];
	let changed = false;
	for (;;) {
		const reduce = TRANSFORM_REDUCERS.get(toLowerCaseIfNeeded(out[0]));
		if (reduce === undefined || out[1].some((one) => one.length === 0)) break;
		const next = reduce(out[1], context);
		if (next === null) break;
		out = next;
		changed = true;
	}
	if (!changed) return null;
	const [name, args] = out;
	// Written the way the same call written by hand is: the shorter name may
	// carry a zero its own grammar lets go bare.
	if (S._transforms.shortenNumbers) {
		dropCallZeroUnit(path, writer, toLowerCaseIfNeeded(name), args);
	}
	replaceArguments(writer, node, args);
	renameFunction(node, name);
	return name;
};

/** @typedef {{ path: CssPath, writer: PrintContext, node: Node }} TransformContext */

/**
 * @param {RegExp} pattern what the value of a token must match
 * @returns {(argument: Node[], context: TransformContext) => boolean} whether an argument is one such token
 */
const isTokenLike =
	(pattern) =>
	(argument, { path, writer }) =>
		pattern.test(loneToken(path, writer, argument));

// A component that is zero however it is spelled.
const isZeroComponent = isTokenLike(ZERO_COMPONENT_RE);

// A component that is one, which scales nothing along its axis.
const isOneComponent = isTokenLike(ONE_COMPONENT_RE);

/** @type {(value: string) => boolean} */
const isZeroOffsetValue = (value) =>
	ZERO_OR_PERCENTAGE_RE.test(value) || ZERO_LENGTH_RE.test(value);

/** @type {(value: string) => boolean} */
const isZeroLengthValue = (value) =>
	ZERO_COMPONENT_RE.test(value) || ZERO_LENGTH_RE.test(value);

// A translation's components are `<length-percentage>`, where a zero of either
// kind is the same no-op - a percentage resolves against the element's own size.
/** @type {(argument: Node[], context: TransformContext) => boolean} */
const isZeroOffset = (argument, { path, writer }) =>
	isZeroOffsetValue(loneToken(path, writer, argument));

// A translation's z is a `<length>` alone, so a percentage is invalid there and
// dropping it would revive a declaration the engine throws away.
/** @type {(argument: Node[], context: TransformContext) => boolean} */
const isZeroLength = (argument, { path, writer }) =>
	isZeroLengthValue(loneToken(path, writer, argument));

// The slots a 3D matrix holds to be the 2D one it names, as slot and value.
const MATRIX3D_IDENTITY_2D = [
	2, 0, 3, 0, 6, 0, 7, 0, 8, 0, 9, 0, 11, 0, 14, 0, 10, 1, 15, 1
];

// The slots a 3D matrix that is only a translation or a scale leaves empty:
// everything off the diagonal and off the fourth column, as slot and value.
const MATRIX3D_DIAGONAL_ONLY = [
	1, 0, 2, 0, 3, 0, 4, 0, 6, 0, 7, 0, 8, 0, 9, 0, 11, 0, 15, 1
];

// A `matrix()` / `matrix3d()` argument is a `<number>` (CSS Transforms 2 §8), so
// anything carrying a unit is no matrix to read.
const MATRIX_NUMBER_RE = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

/**
 * A matrix's arguments as numbers, or null when they are not `count` numbers.
 * @param {Node[][]} args the arguments
 * @param {TransformContext} context where they stand
 * @param {number} count how many the function takes
 * @returns {number[] | null} the numbers, or null
 */
const matrixNumbers = (args, { path, writer }, count) => {
	if (args.length !== count) return null;
	/** @type {number[]} */
	const out = [];
	for (const one of args) {
		const number = loneToken(path, writer, one);
		if (!MATRIX_NUMBER_RE.test(number)) return null;
		out.push(Number(number));
	}
	return out;
};

/**
 * Whether every named slot of a matrix holds the value the pattern gives it.
 * @param {number[]} matrix the matrix's numbers
 * @param {number[]} pattern slot and value, in pairs
 * @returns {boolean} true when all of them match
 */
const matrixSlotsAre = (matrix, pattern) => {
	for (let i = 0; i < pattern.length; i += 2) {
		if (matrix[pattern[i]] !== pattern[i + 1]) return false;
	}
	return true;
};

/**
 * A matrix's translation slot as the length it means: the numbers a matrix
 * carries are `px`, and a zero needs no unit.
 * @param {Node[]} slot the slot
 * @param {number} value its value
 * @param {TransformContext} context where it stands
 * @returns {Node[]} the length
 */
const matrixOffset = (slot, value, { writer }) => [
	makeNumeric(writer, value === 0 ? "0" : `${writer.get(slot[0])}px`, slot[0])
];

// Each transform function that names a shorter one, and how. A name absent here
// reduces to nothing, which is what lets the caller ask before reading arguments.
/** @type {Map<string, (args: Node[][], context: TransformContext) => [string, Node[][]] | null>} */
const TRANSFORM_REDUCERS = new Map([
	[
		// A matrix says in six numbers what a named function says in one or two,
		// and every shape read here is exact - a rotation is only rational at a
		// quarter turn, so no other angle is taken back out of one.
		"matrix",
		(args, context) => {
			const matrix = matrixNumbers(args, context, 6);
			if (matrix === null) return null;
			if (matrixSlotsAre(matrix, [1, 0, 2, 0, 4, 0, 5, 0])) {
				return ["scale", [args[0], args[3]]];
			}
			if (matrixSlotsAre(matrix, [0, 1, 1, 0, 2, 0, 3, 1])) {
				return [
					"translate",
					[
						matrixOffset(args[4], matrix[4], context),
						matrixOffset(args[5], matrix[5], context)
					]
				];
			}
			if (matrixSlotsAre(matrix, [0, 0, 3, 0, 4, 0, 5, 0])) {
				if (matrix[1] === 1 && matrix[2] === -1) {
					return [
						"rotate",
						[[makeNumeric(context.writer, "90deg", context.node)]]
					];
				}
				if (matrix[1] === -1 && matrix[2] === 1) {
					return [
						"rotate",
						[[makeNumeric(context.writer, "270deg", context.node)]]
					];
				}
			}
			return null;
		}
	],
	[
		"translate",
		(args, context) => {
			if (args.length !== 2) return null;
			if (isZeroOffset(args[1], context)) return ["translate", [args[0]]];
			if (isZeroOffset(args[0], context)) return ["translateY", [args[1]]];
			return null;
		}
	],
	[
		"translate3d",
		(args, context) => {
			if (args.length !== 3) return null;
			if (isZeroOffset(args[0], context) && isZeroOffset(args[1], context)) {
				return ["translateZ", [args[2]]];
			}
			if (isZeroLength(args[2], context)) {
				return ["translate", [args[0], args[1]]];
			}
			return null;
		}
	],
	[
		// `scale(x, x)` is `scale(x)` - the second factor defaults to the first.
		"scale",
		(args, context) => {
			if (args.length !== 2) return null;
			if (sameNodes(context.path, context.writer, args[0], args[1])) {
				return ["scale", [args[0]]];
			}
			// A factor of 1 scales nothing along its axis, leaving the other axis's
			// own function.
			if (isOneComponent(args[1], context)) return ["scaleX", [args[0]]];
			if (isOneComponent(args[0], context)) return ["scaleY", [args[1]]];
			return null;
		}
	],
	[
		"scale3d",
		(args, context) => {
			if (args.length !== 3) return null;
			// A z factor of 1 scales nothing along it, leaving the 2D scale.
			if (isOneComponent(args[2], context)) {
				return ["scale", [args[0], args[1]]];
			}
			// ...and a 2D pair of 1 leaves the z scale alone.
			if (
				isOneComponent(args[0], context) &&
				isOneComponent(args[1], context)
			) {
				return ["scaleZ", [args[2]]];
			}
			return null;
		}
	],
	[
		"matrix3d",
		(args, context) => {
			const matrix = matrixNumbers(args, context, 16);
			if (matrix === null) return null;
			// CSS Transforms 2 §12: a 3D matrix whose third row and column are the
			// identity's is the 2D matrix of the six values it leaves.
			if (matrixSlotsAre(matrix, MATRIX3D_IDENTITY_2D)) {
				return [
					"matrix",
					[args[0], args[1], args[4], args[5], args[12], args[13]]
				];
			}
			// ...and one that leaves no 2D matrix may still be a translation or a
			// scale alone. Column-major, so the fourth column translates and the
			// diagonal scales - nothing off either is a shear or a rotation.
			if (!matrixSlotsAre(matrix, MATRIX3D_DIAGONAL_ONLY)) return null;
			if (matrixSlotsAre(matrix, [0, 1, 5, 1, 10, 1])) {
				return [
					"translate3d",
					[
						matrixOffset(args[12], matrix[12], context),
						matrixOffset(args[13], matrix[13], context),
						matrixOffset(args[14], matrix[14], context)
					]
				];
			}
			if (matrixSlotsAre(matrix, [12, 0, 13, 0, 14, 0])) {
				return ["scale3d", [args[0], args[5], args[10]]];
			}
			return null;
		}
	],
	[
		// CSS Transforms 2 §13.1: `rotateZ(a)` names the rotation `rotate(a)` does.
		"rotatez",
		(args) => (args.length === 1 ? ["rotate", [args[0]]] : null)
	],
	[
		"rotate3d",
		(args, context) => {
			if (args.length !== 4) return null;
			// The engine normalizes the axis, so a scaled component still names it
			// but a negative one turns the rotation the other way.
			const axis =
				isZeroComponent(args[1], context) &&
				isZeroComponent(args[2], context) &&
				isOneComponent(args[0], context)
					? "rotateX"
					: isZeroComponent(args[0], context) &&
						  isZeroComponent(args[2], context) &&
						  isOneComponent(args[1], context)
						? "rotateY"
						: isZeroComponent(args[0], context) &&
							  isZeroComponent(args[1], context) &&
							  isOneComponent(args[2], context)
							? "rotate"
							: null;
			return axis === null ? null : [axis, [args[3]]];
		}
	]
]);

/**
 * The key a table of keywords and angles holds an argument under.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} argument an argument's components
 * @returns {string} its tokens' lowercased values, a space between them, or "" where it holds a call
 */
const keywordsOf = (path, writer, argument) => {
	// No such table has a key of more than two.
	if (argument.length > 2) return "";
	let key = "";
	for (const one of argument) {
		const type = path.type(one);
		if (type === NodeType.Function || type === NodeType.SimpleBlock) return "";
		key += (key === "" ? "" : " ") + toLowerCaseIfNeeded(writer.get(one));
	}
	return key;
};

/**
 * Drop the direction a linear gradient flows in anyway, or write a side keyword
 * as the shorter angle naming it. CSS Images 3 §3.1: with no `<side-or-corner>`
 * and no angle the gradient runs top to bottom, which `to bottom` names.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[][]} args the gradient's arguments, changed in place
 * @returns {boolean} whether they changed
 */
const reduceGradientDirection = (path, writer, args) => {
	if (args.length < 2) return false;
	const first = keywordsOf(path, writer, args[0]);
	if (DEFAULT_GRADIENT_DIRECTIONS.has(first)) {
		args.shift();
		return true;
	}
	if (REVERSED_GRADIENT_DIRECTIONS.has(first)) {
		// Only bare colors: a position or a hint would have to be mirrored too.
		let bare = true;
		for (let i = 1; i < args.length && bare; i++) {
			bare = args[i].length === 1 && isBareColor(path, writer, args[i][0]);
		}
		if (bare) {
			args.shift();
			args.reverse();
			return true;
		}
	}
	const angle = GRADIENT_SIDE_ANGLES.get(first);
	if (angle === undefined) return false;
	args[0] = [makeNumeric(writer, angle, args[0][0])];
	return true;
};

/**
 * Whether a component is a color and nothing else: a hex color, a color keyword
 * or a color function's call.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} component the component
 * @returns {boolean} true for a color
 */
const isBareColor = (path, writer, component) => {
	const type = path.type(component);
	return (
		type === NodeType.Hash ||
		(type === NodeType.Ident &&
			COLOR_KEYWORDS.has(toLowerCaseIfNeeded(writer.get(component)))) ||
		(type === NodeType.Function &&
			COLOR_FUNCTIONS.has(functionNameOf(component)))
	);
};

/**
 * Drop the `at <position>` a radial or conic gradient is centered on anyway, and
 * with it a first argument it leaves empty.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[][]} args the gradient's arguments, changed in place
 * @returns {boolean} whether they changed
 */
const dropDefaultGradientPosition = (path, writer, args) => {
	if (args.length < 2) return false;
	const first = args[0];
	let at = -1;
	for (let i = 0; i < first.length; i++) {
		const type = path.type(first[i]);
		// A position holding a call is never a default one.
		if (type === NodeType.Function || type === NodeType.SimpleBlock) {
			at = -1;
		} else if (
			at === -1 &&
			type === NodeType.Ident &&
			asciiCaseInsensitiveMatch(writer.get(first[i]), "at")
		) {
			at = i;
		}
	}
	if (
		at === -1 ||
		!DEFAULT_GRADIENT_POSITIONS.has(
			keywordsOf(path, writer, first.slice(at + 1))
		)
	) {
		return false;
	}
	const before = first.slice(0, at);
	// Removing `at` from a color stop would make an invalid gradient valid.
	if (before.some((one) => isBareColor(path, writer, one))) return false;
	if (before.length === 0) args.shift();
	else args[0] = before;
	return true;
};

// The basic shapes `dropDefaultShapeParts` reads, so every other call is
// turned away before its arguments are scanned.
const BASIC_SHAPE_FUNCTIONS = new Set([
	"polygon",
	"path",
	"circle",
	"ellipse",
	"inset",
	"rect",
	"xywh"
]);

/**
 * Drop the box values CSS's `{1,4}` notation already implies: an omitted one is
 * copied from the opposite side.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} values one box's components, none holding a substitution
 * @param {boolean=} typed whether the property reads a bare number beside a length, so `0` is not `0px`
 * @returns {Node[] | null} the kept values, or `null` when the box cannot be collapsed
 */
const collapseBoxNodes = (path, writer, values, typed = false) => {
	const n = values.length;
	if (n === 0 || n > 4) return null;
	for (const value of values) {
		const type = path.type(value);
		if (
			type === NodeType.Function || type === NodeType.SimpleBlock
				? // Each `random()` draws its own value (CSS Values 5 §9.4).
					(type === NodeType.Function && functionNameOf(value) === "random") ||
					holdsFunction(path, value, (name) => name === "random")
				: n > 1 && CSS_WIDE_KEYWORDS.has(toLowerCaseIfNeeded(writer.get(value)))
		) {
			return null;
		}
	}
	/** @type {(a: Node, b: Node) => boolean} */
	const same = (a, b) => {
		if (sameNodes(path, writer, [a], [b])) return true;
		const bare = NodeType.Number;
		return (
			S._transforms.shortenNumbers &&
			(!typed || (path.type(a) !== bare && path.type(b) !== bare)) &&
			isZeroLengthNode(path, writer, a) &&
			isZeroLengthNode(path, writer, b)
		);
	};
	let end = n;
	if (end === 4 && same(values[3], values[1])) end = 3;
	if (end === 3 && same(values[2], values[0])) end = 2;
	if (end === 2 && same(values[1], values[0])) end = 1;
	return values.slice(0, end);
};

/**
 * Drop what a basic shape (CSS Shapes 1 §3) says with its own defaults: a
 * `closest-side` radius, a zero corner `round`, `nonzero`, and the sides an
 * `inset()` repeats. Never the `at` position, which engines read back as written.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {string} fn its lowercased name
 * @returns {boolean} whether its arguments changed
 */
const dropDefaultShapeParts = (path, writer, node, fn) => {
	if (
		!BASIC_SHAPE_FUNCTIONS.has(fn) ||
		!S._transforms.reduceFunctions ||
		holdsFunction(path, node, isSubstitution)
	) {
		return false;
	}
	/** @type {(one: Node, keyword: string) => boolean} */
	const isKeyword = (one, keyword) =>
		path.type(one) === NodeType.Ident &&
		asciiCaseInsensitiveMatch(writer.get(one), keyword);
	if (fn === "polygon" || fn === "path") {
		// Only `clip-path` gives `path()` a fill rule: elsewhere one is a value the
		// engine drops, which taking it out would bring back.
		if (fn === "path") {
			// A shape is rewritten in a declaration's value alone.
			const property = A.name(
				/** @type {Node} */ (S._valueDeclaration)
			).toLowerCase();
			if (property !== "clip-path" && property !== "-webkit-clip-path") {
				return false;
			}
		}
		const args = argumentsOf(path, node);
		if (
			args.length < 2 ||
			args[0].length !== 1 ||
			!isKeyword(args[0][0], "nonzero")
		) {
			return false;
		}
		args.shift();
		replaceArguments(writer, node, args);
		return true;
	}
	const parts = componentsOf(path, node);
	if (fn === "circle" || fn === "ellipse") {
		let at = parts.length;
		for (let i = 0; i < parts.length; i++) {
			if (isKeyword(parts[i], "at")) {
				at = i;
				break;
			}
		}
		// An ellipse names both radii or neither.
		if (at !== (fn === "circle" ? 1 : 2)) return false;
		for (let i = 0; i < at; i++) {
			if (!isKeyword(parts[i], "closest-side")) return false;
		}
		replaceArguments(writer, node, [parts.slice(at)], false);
		return true;
	}
	// What is left of `BASIC_SHAPE_FUNCTIONS`: `inset()`, `rect()` and `xywh()`.
	let round = parts.length;
	for (let i = 0; i < parts.length; i++) {
		if (isKeyword(parts[i], "round")) {
			round = i;
			break;
		}
	}
	// Whitespace alone goes too, where the slots read the same without it.
	let changed = parts.length !== path.childCount();
	let radius = parts.slice(round);
	if (radius.length > 1) {
		const slash = radius.findIndex(
			(one) => path.type(one) === NodeType.Delim && writer.get(one) === "/"
		);
		// A radius is a `<length-percentage>`: `0deg` is no zero it takes.
		if (
			radius.every(
				(one, i) =>
					i === 0 ||
					i === slash ||
					isZeroOffsetValue(loneToken(path, writer, [one]))
			)
		) {
			radius = [];
			changed = true;
		} else {
			// The radii are `border-radius`'s, each side of the `/` a `{1,4}` box.
			const halves =
				slash === -1
					? [radius.slice(1)]
					: [radius.slice(1, slash), radius.slice(slash + 1)];
			/** @type {Node[][]} */
			const boxes = [];
			for (const half of halves) {
				const box = collapseBoxNodes(path, writer, half);
				if (box === null) return false;
				boxes.push(box);
			}
			const kept = [radius[0], ...boxes[0]];
			// A vertical half repeating the horizontal one says nothing.
			if (boxes.length === 2 && !sameNodes(path, writer, boxes[1], boxes[0])) {
				kept.push(radius[slash], ...boxes[1]);
			}
			if (kept.length !== radius.length) changed = true;
			radius = kept;
		}
	}
	// `rect()` and `xywh()` read their four values by position.
	let edges = parts.slice(0, round);
	if (fn === "inset") {
		const collapsed = collapseBoxNodes(path, writer, edges);
		if (collapsed === null) return false;
		if (collapsed.length !== edges.length) changed = true;
		edges = collapsed;
	} else if (edges.length !== 4) {
		return false;
	}
	for (let i = 0; i < edges.length; i++) {
		const written = loneToken(path, writer, [edges[i]]);
		const bare = dropZeroLengthUnit(written);
		if (bare === written) continue;
		edges[i] = makeToken(writer, NodeType.Number, bare, edges[i]);
		changed = true;
	}
	if (!changed) return false;
	replaceArguments(writer, node, [[...edges, ...radius]], false);
	return true;
};

/**
 * Fold what a gradient's own grammar already says about its color stops: the
 * last stop's position where the fix-up puts it there anyway (CSS Images 3
 * §3.4.3), and - where the target reads the two-position syntax - two adjacent
 * stops of one color as the one stop naming both (CSS Images 4 §3.4).
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[][]} args the gradient's arguments, changed in place
 * @param {Set<string>} implied the positions its last stop means anyway
 * @param {boolean} double whether a two-position stop may be emitted
 * @returns {boolean} whether they changed
 */
const foldGradientStops = (path, writer, args, implied, double) => {
	// A one-argument gradient states no stop list to read.
	if (args.length < 2) return false;
	let changed = false;
	// The last argument is always a color stop: the grammar puts one after every
	// color hint. A stop already carrying two positions is not that one value.
	const last = args[args.length - 1];
	if (
		last.length === 2 &&
		implied.has(toLowerCaseIfNeeded(loneToken(path, writer, [last[1]])))
	) {
		args[args.length - 1] = [last[0]];
		changed = true;
	}
	if (double) {
		for (let i = args.length - 1; i > 0; i--) {
			const one = args[i];
			const before = args[i - 1];
			// Two positions on one stop are the two stops they would be written as,
			// so only a pair naming one color folds - and a color hint, which is a
			// position alone, is no stop to fold with.
			if (
				one.length !== 2 ||
				before.length !== 2 ||
				!sameNodes(path, writer, [before[0]], [one[0]], true)
			) {
				continue;
			}
			args[i - 1] = [before[0], before[1], one[1]];
			args.splice(i, 1);
			changed = true;
		}
	}
	return changed;
};

/**
 * How a component would be looked up in a slot's spellings: a call is its name
 * with empty parentheses, anything else is itself.
 * @param {string} component one lowercased top-level component
 * @returns {string} the spelling to look up
 */
const componentSpelling = (component) => {
	const open = component.indexOf("(");
	return open === -1 ? component : `${component.slice(0, open)}()`;
};

// A `<time>` of zero, whichever unit it is spelled in.
const ZERO_TIME_RE = /^[+-]?(?:0+\.?0*|\.0+)m?s$/i;

/**
 * Drop a `<time>` of zero, which is the time a transition or an animation runs
 * with anyway - both the duration and the delay default to it. Only the last one
 * the layer states: the first `<time>` fills the duration slot and the second the
 * delay, so dropping the first hands the delay's value to the duration, while
 * dropping the last leaves what stands before it where it was.
 * @param {string[]} components one layer's top-level components
 * @returns {string[] | null} the fragments to join, or `null` to keep the value
 */
const dropZeroTimesInText = (components) => {
	if (components.length < 2) return null;
	// Two slots take a time - the duration and the delay - so a layer holding a
	// third is one no engine reads, and dropping from it would bring it to life.
	let times = 0;
	for (const one of components) {
		// CSS Animations 2 §3.1: `auto` is a duration, which takes a slot too.
		if (asciiCaseInsensitiveMatch(one, "auto")) return null;
		if (TRANSITION_TIME_RE.test(one)) times++;
	}
	if (times > 2) return null;
	let kept = components;
	for (;;) {
		let at = -1;
		for (let i = 0; i < kept.length; i++) {
			if (TRANSITION_TIME_RE.test(kept[i])) at = i;
		}
		if (at === -1 || kept.length < 2 || !ZERO_TIME_RE.test(kept[at])) break;
		kept = [...kept.slice(0, at), ...kept.slice(at + 1)];
	}
	return kept === components ? null : kept;
};

// The iteration count an animation runs with anyway. A `<number>` is the one
// thing that slot takes, and nothing else in the shorthand takes one.
const ONE_COUNT_RE = /^\+?1(?:\.0*)?$/;

/**
 * Drop an iteration count of one from an animation's layer.
 * @param {string[]} components one layer's top-level components
 * @returns {string[] | null} the fragments to join, or `null` to keep the value
 */
const dropSingleCountInText = (components) => {
	if (components.length < 2) return null;
	// One slot takes it, so a layer naming a second number is one no engine
	// reads, and dropping from it would bring it to life.
	let numbers = 0;
	for (const one of components) {
		const written = LONE_NUMBER_RE.exec(one);
		if (written !== null && written[1] === undefined) numbers++;
	}
	if (numbers > 1) return null;
	const at = components.findIndex((one) => ONE_COUNT_RE.test(one));
	if (at === -1) return null;
	const kept = [...components];
	kept.splice(at, 1);
	return kept;
};

/**
 * Whether a component fills the slot an initial keyword stands in - one of its
 * spellings, or a value of a class it takes. A value this cannot class at all
 * (a call, a nested list) is read as filling any slot that takes more than
 * spellings, since what it is there is not knowable from here.
 * @param {string} written the component, as printed
 * @param {string} lower the same, lowercased
 * @param {{ spellings: Set<string>, classes: Set<string> }} slot what the slot takes
 * @param {boolean=} unclassified what to answer for a value this cannot class
 * @returns {boolean} true when the component may be filling it
 */
const fillsSlotInText = (written, lower, slot, unclassified = true) => {
	if (slot.spellings.has(lower)) return true;
	if (slot.classes.size === 0) return false;
	const classes = valueClasses(written, lower);
	if (classes === null) return unclassified;
	for (const name of classes) {
		if (slot.classes.has(name)) return true;
	}
	return false;
};

/**
 * Drop the shorthand slots holding what they already default to. A sibling out
 * of the same slot's spellings - one of its keywords, or a call to one of its
 * functions - means the value fills that slot twice, which is a declaration the
 * engine drops; dropping one of them would revive it.
 * @param {string} property the declaration's lowercased property name
 * @param {string[]} components the value's top-level components
 * @returns {string[] | null} the fragments to join, or `null` to keep the value
 */
const dropInitialKeywordsInText = (property, components) => {
	const table = getShorthandInitialKeywords().get(property);
	if (table === undefined || components.length < 2) return null;
	// A comma parts two layers and a `/` reaches a slot through another's value;
	// either way the slots are no longer this one flat list.
	for (const component of components) {
		if (component.includes(",") || component === "/") return null;
	}
	const lowered = components.map((one) =>
		componentSpelling(toLowerCaseIfNeeded(one))
	);
	const drop = components.map((_component, i) => {
		const slot = table.get(lowered[i]);
		return (
			slot !== undefined &&
			components.every(
				(other, j) => j === i || !fillsSlotInText(other, lowered[j], slot)
			)
		);
	});
	// CSS Values 4 §2.2: `||` matches each slot's components together, so a run
	// parting two that one slot takes is what leaves `wrap row balance` invalid.
	for (let i = 0; i < components.length; i++) {
		if (!drop[i]) continue;
		let end = i;
		while (end + 1 < components.length && drop[end + 1]) end++;
		if (i > 0 && end + 1 < components.length) {
			for (const slot of table.values()) {
				if (
					fillsSlotInText(components[i - 1], lowered[i - 1], slot, false) &&
					fillsSlotInText(components[end + 1], lowered[end + 1], slot, false)
				) {
					drop.fill(false, i, end + 1);
					break;
				}
			}
		}
		i = end;
	}
	const kept = components.filter((_component, i) => !drop[i]);
	if (kept.length === components.length) return null;
	if (kept.length !== 0) return kept;
	// Every slot held its own initial, so any one of them says all of them.
	let shortest = components[0];
	for (const component of components) {
		if (component.length < shortest.length) shortest = component;
	}
	return [shortest];
};

// A `<box>` a layer's origin and clip are written with.
const BACKGROUND_BOXES = new Set([
	"border-box",
	"padding-box",
	"content-box",
	"text",
	"fill-box",
	"stroke-box",
	"view-box",
	"no-clip"
]);

// The keywords sizing a layer, beside a `<length-percentage>`.
const BACKGROUND_SIZE_KEYWORDS = new Set(["auto", "cover", "contain"]);

// The spellings of the transparent black a `background` color starts as.
const TRANSPARENT_SPELLINGS = new Set(["transparent", "#0000", "#00000000"]);

// WHY: a folded term meaning the same bare as inside `calc()`, whatever the
// property and wherever it stands - positive, and either carrying a unit, so
// never an `<integer>` context, or already a non-zero integer. A unitless
// fraction is left out, the property deciding there and only the declaration
// printer knowing it, as is anything negative. Zero is the one number a length
// also accepts, so `width:calc(0)` is dropped where `width:0` is not.
const BARE_TERM_RE = /^(?:\d*\.\d+|\d+)(?:%|[a-z]+)$|^(?!0+$)\d+$/i;

// WHY: the same, one level in. A folded term standing as an operand of an outer
// math expression is arithmetic rather than a value, so no property judges it
// and a fraction or a zero needs no parentheses. One non-negative term only:
// `calc(1px - calc(0px - 5px))` may not become `calc(1px - -5px)`, nor
// `calc(1px - calc(1em + 1px))` a sum whose second term changed sign.
const NESTED_TERM_RE = /^(?:\d*\.\d+|\d+)(?:%|[a-z]+)?$/i;

// One negative term, which only an argument taking negatives reads bare; not a
// unitless zero, which a length reads bare where it rejects `calc(-0)`.
const NEGATIVE_TERM_RE =
	/^-(?:(?:\d*\.\d+|\d+)(?:%|[a-z]+)|(?!0*\.?0+$)(?:\d*\.\d+|\d+))$/i;

/**
 * @param {CssPath} path the walk's accessors
 * @param {Node} node a component
 * @returns {boolean} whether it is a number, a percentage or a dimension
 */
const isNumeric = (path, node) => {
	const type = path.type(node);
	return (
		type === NodeType.Dimension ||
		type === NodeType.Percentage ||
		type === NodeType.Number
	);
};

/**
 * @param {PrintContext} writer the print context
 * @param {Node} node a number, percentage or dimension
 * @returns {number} its value
 */
const numberOf = (writer, node) => {
	const text = writer.get(node);
	return Number(text.slice(0, numberEnd(text)));
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component
 * @returns {string} a dimension's lowercased unit, or "" where it is none
 */
const unitOf = (path, writer, node) => {
	if (path.type(node) !== NodeType.Dimension) return "";
	const text = writer.get(node);
	return asciiLowercaseName(text.slice(numberEnd(text)));
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component
 * @returns {string} an identifier lowercased, or "" where it is none
 */
const wordOf = (path, writer, node) =>
	path.type(node) === NodeType.Ident
		? toLowerCaseIfNeeded(writer.get(node))
		: "";

/**
 * How a component is looked up among a slot's spellings: a function by its name
 * with empty parentheses, anything else by its lowercased text.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component
 * @returns {string} the spelling to look up
 */
const spellingOf = (path, writer, node) => {
	const type = path.type(node);
	if (type === NodeType.Function) return `${functionNameOf(node)}()`;
	return type === NodeType.Url
		? "url()"
		: toLowerCaseIfNeeded(writer.get(node));
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component
 * @returns {boolean} whether it is the `/` parting two slots
 */
const isSlash = (path, writer, node) =>
	path.type(node) === NodeType.Delim && writer.get(node) === "/";

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component
 * @returns {boolean} whether it is a `<time>`
 */
const isTime = (path, writer, node) => {
	const unit = unitOf(path, writer, node);
	return unit === "s" || unit === "ms";
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component
 * @returns {boolean} whether it is a zero length, its unit dropped or not
 */
const isZeroLengthNode = (path, writer, node) =>
	path.type(node) === NodeType.Number
		? numberOf(writer, node) === 0
		: LENGTH_UNIT_NAMES.has(unitOf(path, writer, node)) &&
			numberOf(writer, node) === 0;

/**
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes components
 * @returns {number} how long they print, a space between each two
 */
const componentsLength = (writer, nodes) => {
	let length = nodes.length - 1;
	for (const node of nodes) length += writer.get(node).length;
	return length;
};

/**
 * @param {Node[]} a one list of components
 * @param {Node[]} b another list of components
 * @returns {boolean} whether they are the same nodes in the same order
 */
const sameList = (a, b) =>
	a.length === b.length && a.every((node, i) => node === b[i]);

/**
 * @param {CssPath} path the walk's accessors
 * @param {Node[]} nodes a value's components
 * @returns {Node[][]} the components of each layer a comma parts
 */
const layersOf = (path, nodes) => {
	/** @type {Node[][]} */
	const layers = [[]];
	for (const node of nodes) {
		if (path.type(node) === NodeType.Comma) layers.push([]);
		else layers[layers.length - 1].push(node);
	}
	return layers;
};

/**
 * Rewrite each layer a comma parts on its own. An empty one makes the value
 * invalid, which no rewrite may make valid.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @param {(layer: Node[]) => Node[] | null} rewrite answers a layer's new components, or null to keep it
 * @returns {Node[] | null} the value's new components, or null where no layer changed
 */
const rewriteLayers = (path, writer, nodes, rewrite) => {
	const layers = layersOf(path, nodes);
	let changed = false;
	for (let i = 0; i < layers.length; i++) {
		if (layers[i].length === 0) return null;
		const layer = rewrite(layers[i]);
		if (layer === null) continue;
		layers[i] = layer;
		changed = true;
	}
	if (!changed) return null;
	/** @type {Node[]} */
	const out = [];
	for (let i = 0; i < layers.length; i++) {
		if (i !== 0) out.push(makeToken(writer, NodeType.Comma, ",", nodes[0]));
		out.push(...layers[i]);
	}
	return out;
};

// The components a shorthand's slots take, each a token or a call of its own.
/** @type {Set<number>} */
const SLOT_TYPES = new Set([
	NodeType.Ident,
	NodeType.Function,
	NodeType.Hash,
	NodeType.String,
	NodeType.Url,
	NodeType.Number,
	NodeType.Percentage,
	NodeType.Dimension,
	NodeType.SimpleBlock,
	NodeType.Comma
]);

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component
 * @returns {boolean} whether its name or unit is still spelled with an escape
 */
const spellsEscape = (path, writer, node) => {
	const type = path.type(node);
	if (type === NodeType.Function) return rawName(node).includes("\\");
	return (
		(type === NodeType.Ident ||
			type === NodeType.Dimension ||
			type === NodeType.Hash) &&
		writer.get(node).includes("\\")
	);
};

const LENGTH_CLASSES = new Set(["length"]);
const PERCENTAGE_CLASSES = new Set(["percentage"]);
const COLOR_CLASSES = new Set(["color"]);
const IMAGE_CLASSES = new Set(["url", "image"]);
const STRING_CLASSES = new Set(["string"]);
const IDENT_CLASSES = new Set(["custom-ident", "ident"]);
const COLOR_IDENT_CLASSES = new Set(["custom-ident", "ident", "color"]);

// A word no slot of a shorthand takes as a name is a dashed or escaped one.
const SLOT_WORD_RE = /^-?[a-z_][-\w]*$/;

/**
 * The value classes a component could be read as, for deciding which slot of an
 * order-free shorthand takes it.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component
 * @returns {Set<string> | null} the classes, or null where it is of none stated
 */
const classesOf = (path, writer, node) => {
	switch (path.type(node)) {
		case NodeType.Percentage:
			return PERCENTAGE_CLASSES;
		case NodeType.Number:
			// CSS Values 4 §5: a zero length may drop its unit. No slot takes any
			// other bare number.
			return numberOf(writer, node) === 0 ? LENGTH_CLASSES : null;
		case NodeType.Dimension:
			return LENGTH_UNIT_NAMES.has(unitOf(path, writer, node))
				? LENGTH_CLASSES
				: null;
		case NodeType.Hash:
			return readsColor(writer.get(node)) ? COLOR_CLASSES : null;
		case NodeType.Url:
			return IMAGE_CLASSES;
		case NodeType.String:
			return STRING_CLASSES;
		case NodeType.Function: {
			const name = functionNameOf(node);
			if (name === "url" || name === "src") return IMAGE_CLASSES;
			// A call that is a color fills a color slot as surely as a hash does.
			return readsColorCall(writer.get(node)) ? COLOR_CLASSES : null;
		}
		case NodeType.Ident: {
			const word = wordOf(path, writer, node);
			if (!SLOT_WORD_RE.test(word) || CSS_WIDE_KEYWORDS.has(word)) return null;
			return COLOR_KEYWORDS.has(word) ? COLOR_IDENT_CLASSES : IDENT_CLASSES;
		}
		default:
			return null;
	}
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string[]} longhands a family's longhands, in grammar order
 * @param {Node} node a component of its shorthand
 * @returns {number} the index of the one slot taking it, or -1 where none or several do
 */
const slotOf = (path, writer, longhands, node) => {
	const classes = classesOf(path, writer, node);
	if (classes === null) return -1;
	const spelling = spellingOf(path, writer, node);
	const negative = isNumeric(path, node) && numberOf(writer, node) < 0;
	let owner = -1;
	for (let i = 0; i < longhands.length; i++) {
		const longhand = longhands[i];
		const keywords = /** @type {string[]} */ (
			FAMILY_SLOT_KEYWORDS.get(longhand)
		);
		if (!keywords.includes(spelling)) {
			if (negative && !NEGATIVE_ACCEPTING_PROPERTIES.has(longhand)) continue;
			const slot = /** @type {string[]} */ (FAMILY_SLOT_CLASSES.get(longhand));
			if (slot.every((name) => !classes.has(name))) continue;
		}
		if (owner !== -1) return -1;
		owner = i;
	}
	return owner;
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string[]} longhands a family's longhands, in grammar order
 * @param {Node[]} nodes its shorthand's components
 * @returns {Map<string, Node> | null} the component each longhand takes, or null where one is ambiguous
 */
const slotsOf = (path, writer, longhands, nodes) => {
	/** @type {Map<string, Node>} */
	const filled = new Map();
	for (const node of nodes) {
		const owner = slotOf(path, writer, longhands, node);
		// A slot written twice is a value the engine drops whole.
		if (owner === -1 || filled.has(longhands[owner])) return null;
		filled.set(longhands[owner], node);
	}
	return filled;
};

/**
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes components
 * @returns {Node} the one printing shortest
 */
const shortestOf = (writer, nodes) => {
	let shortest = nodes[0];
	for (const node of nodes) {
		if (writer.get(node).length < writer.get(shortest).length) shortest = node;
	}
	return shortest;
};

/**
 * Drop each component of a family shorthand that holds its own slot's initial -
 * a slot nothing writes takes that value anyway. Where every slot holds its
 * own, one of them says all of them.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to keep, or null to keep the value
 */
const dropSlotInitials = (path, writer, property, nodes) => {
	const longhands = FAMILY_LONGHANDS.get(property);
	if (longhands === undefined || nodes.length < 2) return null;
	const filled = slotsOf(path, writer, longhands, nodes);
	if (filled === null) return null;
	const style =
		property === "outline" ? filled.get("outline-style") : undefined;
	const startsCurrent =
		style !== undefined &&
		wordOf(path, writer, style) !== "auto" &&
		outlineColorStartsCurrent();
	/** @type {Node[]} */
	const kept = [];
	for (const longhand of longhands) {
		const node = filled.get(longhand);
		if (node === undefined) continue;
		const word = wordOf(path, writer, node);
		if (
			word === FAMILY_SLOT_INITIALS.get(longhand) ||
			(startsCurrent && longhand === "outline-color" && word === "currentcolor")
		) {
			continue;
		}
		kept.push(node);
	}
	if (kept.length === nodes.length) return null;
	return kept.length === 0 ? [shortestOf(writer, nodes)] : kept;
};

/**
 * Collapse a `{1,4}` box value (see `BOX_SHORTHANDS`). `border-radius` carries
 * two boxes, `<horizontal> / <vertical>`, and a vertical one equal to the
 * horizontal is what the form without a `/` means.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to keep, or null to keep the value
 */
const collapseBoxValue = (path, writer, property, nodes) => {
	if (nodes.some((node) => path.type(node) === NodeType.Comma)) return null;
	const slash = nodes.findIndex((node) => isSlash(path, writer, node));
	if (slash === -1) {
		return collapseBoxNodes(
			path,
			writer,
			nodes,
			ZERO_UNIT_KEEPING_PROPERTIES.has(property)
		);
	}
	// Only `border-radius` takes a second box. On the others a `/` is invalid, so
	// the browser already drops the declaration - collapsing it would switch it on.
	if (!SLASH_BOX_SHORTHANDS.has(property)) return null;
	const halves = [nodes.slice(0, slash), nodes.slice(slash + 1)];
	if (halves[1].some((node) => isSlash(path, writer, node))) return null;
	const horizontal = collapseBoxNodes(path, writer, halves[0]);
	const vertical = collapseBoxNodes(path, writer, halves[1]);
	if (horizontal === null || vertical === null) return null;
	return !CSS_WIDE_KEYWORDS.has(wordOf(path, writer, horizontal[0])) &&
		sameNodes(path, writer, horizontal, vertical)
		? horizontal
		: [...horizontal, nodes[slash], ...vertical];
};

/**
 * Read a `flex` as its three slots, where it writes at least one factor: an
 * omitted shrink is `1` and an omitted basis `0%` (CSS Flexbox 1 §7.1.1).
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the grow, shrink and basis, or null where it is not that
 */
const flexSlots = (path, writer, nodes) => {
	if (nodes.length === 1) {
		const word = wordOf(path, writer, nodes[0]);
		for (const [slots, keyword] of FLEX_KEYWORDS) {
			if (keyword !== word) continue;
			const [grow, shrink, basis] = slots.split(" ", 3);
			return [
				makeToken(writer, NodeType.Number, grow, nodes[0]),
				makeToken(writer, NodeType.Number, shrink, nodes[0]),
				makeToken(writer, NodeType.Ident, basis, nodes[0])
			];
		}
	}
	/** @type {Node[]} */
	const factors = [];
	/** @type {Node | null} */
	let basis = null;
	for (const node of nodes) {
		if (path.type(node) === NodeType.Number && factors.length < 2) {
			// The two factors are adjacent: a basis between them parts no pair.
			if (factors.length === 1 && basis !== null && nodes[0] !== basis) {
				return null;
			}
			factors.push(node);
		} else {
			if (basis !== null) return null;
			basis = node;
		}
	}
	if (factors.length === 0) return null;
	return [
		factors[0],
		factors.length === 2
			? factors[1]
			: makeToken(writer, NodeType.Number, "1", nodes[0]),
		basis === null
			? makeToken(writer, NodeType.Percentage, "0%", nodes[0])
			: basis
	];
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes a `flex`'s components
 * @returns {Node[] | null} fewer components for all three slots, or null where there are none
 */
const shortestFlex = (path, writer, nodes) => {
	if (nodes.length !== 3) return null;
	const [grow, shrink, basis] = nodes;
	const keyword = FLEX_KEYWORDS.get(
		nodes.map((node) => spellingOf(path, writer, node)).join(" ")
	);
	if (keyword !== undefined) {
		return [makeToken(writer, NodeType.Ident, keyword, grow)];
	}
	if (S._tridentTarget) return null;
	const single = writer.get(shrink) === "1";
	// §7.1.1 reads an omitted basis as `0%` and an omitted shrink as `1`, so one
	// spelt that way says nothing.
	if (writer.get(basis) === "0%") return single ? [grow] : [grow, shrink];
	// Over a basis not readable as a factor itself: `1 1 0` is not `1 0`.
	return single && path.type(basis) !== NodeType.Number ? [grow, basis] : null;
};

// The keywords `flex` reads alone as its basis.
const FLEX_BASIS_KEYWORDS = new Set([
	"content",
	"min-content",
	"max-content",
	"fit-content"
]);

/**
 * The shortest spelling of a `flex`, its omitted slots read as §7.1.1 fills them.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to write, or null where none is shorter
 */
const shortestFlexOf = (path, writer, nodes) => {
	const slots = flexSlots(path, writer, nodes);
	if (slots === null) return null;
	let shortest = shortestFlex(path, writer, slots) || slots;
	const [grow, shrink, basis] = slots;
	const type = path.type(basis);
	// §7.1.1 reads a lone basis as `1 1 <basis>`, where only a dimension or a
	// sizing keyword is one: a number or a math function could read as a factor.
	if (
		!S._tridentTarget &&
		writer.get(grow) === "1" &&
		writer.get(shrink) === "1" &&
		(type === NodeType.Dimension ||
			type === NodeType.Percentage ||
			FLEX_BASIS_KEYWORDS.has(wordOf(path, writer, basis))) &&
		writer.get(basis).length < componentsLength(writer, shortest)
	) {
		shortest = [basis];
	}
	return componentsLength(writer, shortest) < componentsLength(writer, nodes)
		? shortest
		: null;
};

/**
 * Squeeze a `grid-template-areas` value: each row keeps the cell names it lists
 * and a run of null cells is the one token it already is (CSS Grid 2 §7.3).
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the rows, or null where a component is none
 */
const squeezeGridAreas = (path, writer, nodes) => {
	/** @type {Node[]} */
	const rows = [];
	for (const node of nodes) {
		if (path.type(node) !== NodeType.String) return null;
		const text = writer.get(node);
		// Trimming an escaped space would escape the quote, so a row holding an
		// escape is kept as written.
		if (text.includes("\\")) {
			rows.push(node);
			continue;
		}
		const mark = text[0];
		const cells = text
			.slice(1, -1)
			.trim()
			.replace(/\s+/g, " ")
			.replace(/\.{2,}/g, ".");
		rows.push(
			makeToken(writer, NodeType.String, `${mark}${cells}${mark}`, node)
		);
	}
	return rows;
};

/**
 * Whether a shadow layer has the shape its grammar takes: one run of lengths in
 * range, and at most one color and one `inset` around it.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} layer the layer's components
 * @param {number} start where its last run of lengths starts
 * @param {number} end where that run ends
 * @param {number[]} lengths the fewest and the most lengths a shadow takes
 * @returns {boolean} true when the layer is a valid shadow
 */
const isShadowLayer = (path, writer, layer, start, end, lengths) => {
	if (end - start < lengths[0] || end - start > lengths[1]) return false;
	let colors = 0;
	let insets = 0;
	for (let i = 0; i < layer.length; i++) {
		if (i >= start && i < end) continue;
		if (isNumeric(path, layer[i])) return false;
		if (wordOf(path, writer, layer[i]) === "inset") insets++;
		else colors++;
	}
	return colors <= 1 && insets <= 1;
};

/**
 * Drop what a shadow's notation already implies: lengths past the mandatory
 * count default to zero, and an absent color is `currentcolor` (CSS Backgrounds
 * 3 §7.1). A box shadow's `inset` is written first, as gzip matches one place.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {number[]} lengths the fewest and the most lengths it takes
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to write, or null to keep the value
 */
const dropShadowDefaults = (path, writer, property, lengths, nodes) => {
	let valid = true;
	const out = rewriteLayers(path, writer, nodes, (layer) => {
		let end = layer.length;
		while (end > 0 && !isNumeric(path, layer[end - 1])) end--;
		let start = end;
		while (start > 0 && isNumeric(path, layer[start - 1])) start--;
		// An invalid layer drops the declaration, so one a rewrite could make
		// valid - two colors, lengths parted or out of range - is left as written.
		if (!isShadowLayer(path, writer, layer, start, end, lengths)) {
			valid = false;
			return null;
		}
		let last = end;
		while (
			last - start > lengths[0] &&
			isZeroLengthNode(path, writer, layer[last - 1])
		) {
			last--;
		}
		const kept = layer.filter(
			(node, i) =>
				(i < last || i >= end) && wordOf(path, writer, node) !== "currentcolor"
		);
		const inset = kept.findIndex(
			(node) => wordOf(path, writer, node) === "inset"
		);
		if (inset > 0 && property === "box-shadow") {
			kept.unshift(kept.splice(inset, 1)[0]);
		}
		return sameList(kept, layer) ? null : kept;
	});
	return valid ? out : null;
};

/**
 * Drop a `<time>` of zero, which is the duration and the delay a layer runs with
 * anyway. Only the last it states: the first `<time>` is the duration and the
 * second the delay, so dropping the first would hand one's value to the other.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} layer the layer's components
 * @returns {Node[] | null} the components to keep, or null to keep the layer
 */
const dropZeroTimes = (path, writer, layer) => {
	/** @type {number[]} */
	const times = [];
	for (let i = 0; i < layer.length; i++) {
		// CSS Animations 2 §3.1: `auto` is a duration, which takes a slot too.
		if (wordOf(path, writer, layer[i]) === "auto") return null;
		if (isTime(path, writer, layer[i])) times.push(i);
	}
	// A layer holding a third is one no engine reads, and dropping from it would
	// bring it to life.
	if (times.length > 2) return null;
	const kept = [...layer];
	while (times.length !== 0 && kept.length > 1) {
		const last = /** @type {number} */ (times.pop());
		if (numberOf(writer, layer[last]) !== 0) break;
		kept.splice(last, 1);
	}
	return kept.length === layer.length ? null : kept;
};

/**
 * Drop an iteration count of one from an animation's layer. One slot takes a
 * number, so a layer naming two is one no engine reads.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} layer the layer's components
 * @returns {Node[] | null} the components to keep, or null to keep the layer
 */
const dropSingleCount = (path, writer, layer) => {
	const counts = layer.filter((node) => path.type(node) === NodeType.Number);
	return layer.length < 2 ||
		counts.length !== 1 ||
		numberOf(writer, counts[0]) !== 1
		? null
		: layer.filter((node) => node !== counts[0]);
};

/**
 * Whether a component fills the slot an initial keyword stands in - one of its
 * spellings, or a value of a class it takes. One of no class is read as filling
 * any slot that takes more than spellings.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the component
 * @param {{ spellings: Set<string>, classes: Set<string> }} slot what the slot takes
 * @param {boolean=} unclassified what to answer for a component of no class
 * @returns {boolean} true when the component may be filling it
 */
const fillsSlot = (path, writer, node, slot, unclassified = true) => {
	if (slot.spellings.has(spellingOf(path, writer, node))) return true;
	const classes = classesOf(path, writer, node);
	if (classes === null) {
		return (
			unclassified &&
			(slot.classes.size !== 0 ||
				// A vendor's gradient is one no slot names, and this may take it.
				(path.type(node) === NodeType.Function &&
					functionNameOf(node).charCodeAt(0) === CC_HYPHEN_MINUS &&
					[...slot.spellings].some((spelling) => spelling.endsWith("()"))))
		);
	}
	for (const name of classes) {
		if (slot.classes.has(name)) return true;
	}
	return false;
};

/**
 * Whether a component may be one piece of a layer's `<position>`, which no other
 * slot of a layer takes outside the `<bg-size>` after a `/`.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the component
 * @returns {boolean} true when it may be part of the position
 */
const isPositionPiece = (path, writer, node) => {
	const word = wordOf(path, writer, node);
	return (
		POSITION_X_KEYWORDS.has(word) ||
		POSITION_Y_KEYWORDS.has(word) ||
		isNumeric(path, node)
	);
};

/**
 * Drop the slots holding what they already default to. A sibling out of the same
 * slot's spellings means the value fills that slot twice, which the engine drops
 * whole; dropping one of them would revive it.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to keep, or null to keep the value
 */
const dropInitialKeywords = (path, writer, property, nodes) => {
	const table = getShorthandInitialKeywords().get(property);
	if (table === undefined || nodes.length < 2) return null;
	// A comma parts two layers and a `/` reaches a slot through another's value;
	// either way the slots are no longer this one flat list.
	for (const node of nodes) {
		const type = path.type(node);
		if (type === NodeType.Comma || type === NodeType.Delim) return null;
	}
	const drop = nodes.map((node, i) => {
		const slot = table.get(spellingOf(path, writer, node));
		return (
			slot !== undefined &&
			nodes.every(
				(other, j) => j === i || !fillsSlot(path, writer, other, slot)
			)
		);
	});
	// CSS Values 4 §2.2: `||` matches each slot's components together, so a run
	// parting two that one slot takes is what leaves `wrap row balance` invalid.
	for (let i = 0; i < nodes.length; i++) {
		if (!drop[i]) continue;
		let end = i;
		while (end + 1 < nodes.length && drop[end + 1]) end++;
		if (i > 0 && end + 1 < nodes.length) {
			const before = nodes[i - 1];
			const after = nodes[end + 1];
			// A layer's `<position>` has no initial keyword, so no table slot.
			let parts =
				LAYER_INITIALS.has(property) &&
				isPositionPiece(path, writer, before) &&
				isPositionPiece(path, writer, after);
			for (const slot of table.values()) {
				if (parts) break;
				parts =
					fillsSlot(path, writer, before, slot, false) &&
					fillsSlot(path, writer, after, slot, false);
			}
			if (parts) drop.fill(false, i, end + 1);
		}
		i = end;
	}
	const kept = nodes.filter((_, i) => !drop[i]);
	if (kept.length === nodes.length) return null;
	// Every slot held its own initial, so any one of them says all of them.
	return kept.length === 0 ? [shortestOf(writer, nodes)] : kept;
};

/**
 * The percentage a `<position>` component resolves to. A zero length resolves to
 * none here: an engine computes it as `0px`, an unwritten slot as `0%`.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the component
 * @param {number} axis 0 for the x axis, 1 for the y
 * @returns {string | null} the percentage, or null for an offset or a length
 */
const positionPercentage = (path, writer, node, axis) => {
	if (path.type(node) === NodeType.Percentage) return writer.get(node);
	const named = (axis === 0 ? POSITION_X_KEYWORDS : POSITION_Y_KEYWORDS).get(
		wordOf(path, writer, node)
	);
	return named === undefined ? null : named;
};

/**
 * Whether a component may be one piece of a layer's `<position>`, a call that
 * computes or stands in for one included.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node | undefined} node the component, or undefined where there is none
 * @returns {boolean} whether it may be part of the position
 */
const mayBePositionPiece = (path, writer, node) => {
	if (node === undefined) return false;
	if (path.type(node) !== NodeType.Function) {
		return isPositionPiece(path, writer, node);
	}
	const name = functionNameOf(node);
	return MATH_FUNCTIONS.has(name) || isSubstitution(name);
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node | undefined} node the component, or undefined past the end
 * @returns {boolean} whether it is a `<bg-size>`, which nothing after one is
 */
const isBackgroundSize = (path, writer, node) =>
	node !== undefined &&
	(isNumeric(path, node) ||
		BACKGROUND_SIZE_KEYWORDS.has(wordOf(path, writer, node)));

/**
 * Drop what a layered shorthand's layer says with its slots' own initial values:
 * a `<position>`, with the `<bg-size>` after its `/`, and the `<box>` pair. These
 * slots are not order-free, so a layer that cannot be read in order is left alone.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} layer the layer's components
 * @returns {Node[] | null} the components to keep, or null to keep the layer
 */
const dropLayerInitials = (path, writer, property, layer) => {
	const initials = LAYER_INITIALS.get(property);
	if (initials === undefined || layer.length < 2) return null;
	/** @type {Set<Node>} */
	const drop = new Set();
	const slash = layer.findIndex((node) => isSlash(path, writer, node));
	// The position is what stands before the `/`, or the two components that
	// resolve to one where there is none.
	let end = slash;
	for (let i = 1; end === -1 && i < layer.length; i++) {
		if (
			positionPercentage(path, writer, layer[i - 1], 0) !== null &&
			positionPercentage(path, writer, layer[i], 1) !== null
		) {
			end = i + 1;
		}
	}
	if (
		end >= 2 &&
		positionPercentage(path, writer, layer[end - 2], 0) === initials[0] &&
		positionPercentage(path, writer, layer[end - 1], 1) === initials[1] &&
		// A piece beside the two makes them part of a longer `<position>`, as in
		// `left 0% top`, or of an invalid value, which none of them may leave.
		!mayBePositionPiece(path, writer, layer[end - 3]) &&
		(slash !== -1 || !mayBePositionPiece(path, writer, layer[end]))
	) {
		// A size after the `/` goes with it, and only when it is the initial too:
		// the position cannot be dropped on its own where one is written.
		/** @type {Node[]} */
		const size = [];
		for (let i = slash + 1; size.length < 2; i++) {
			if (slash === -1 || !isBackgroundSize(path, writer, layer[i])) break;
			size.push(layer[i]);
		}
		if (
			slash === -1 ||
			(size.length !== 0 &&
				size.every((node) => wordOf(path, writer, node) === initials[2]))
		) {
			drop.add(layer[end - 2]).add(layer[end - 1]);
			if (slash !== -1) drop.add(layer[slash]);
			for (const node of size) drop.add(node);
		}
	}
	// Two boxes are the origin and the clip in that order, one is both. Either way
	// they go only where each is the value its slot takes when nothing writes it.
	const boxes = layer.filter((node) =>
		BACKGROUND_BOXES.has(wordOf(path, writer, node))
	);
	if (
		(boxes.length === 1 || boxes.length === 2) &&
		wordOf(path, writer, boxes[0]) === initials[3] &&
		wordOf(path, writer, boxes[boxes.length - 1]) === initials[4]
	) {
		for (const node of boxes) drop.add(node);
	}
	if (drop.size === 0) return null;
	const kept = layer.filter((node) => !drop.has(node));
	// A layer writes at least one component, and its own initial image says the
	// least of them.
	return kept.length === 0
		? [makeToken(writer, NodeType.Ident, "none", layer[0])]
		: kept;
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {Node} node a component
 * @returns {boolean} whether it is a call to an easing function
 */
const isEasingCall = (path, node) => {
	if (path.type(node) !== NodeType.Function) return false;
	const name = functionNameOf(node);
	return name === "cubic-bezier" || name === "steps" || name === "linear";
};

/**
 * Write one `transition` in the order its grammar lists the slots. `||` makes
 * them order-free, so one order repeats across a stylesheet; the two `<time>`s
 * keep theirs, the first being the duration and the second the delay.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} layer the layer's components
 * @returns {Node[] | null} the components to write, or null to keep the layer
 */
const orderTransitionSlots = (path, writer, layer) => {
	if (layer.length < 2) return null;
	/** @type {Node[]} */
	const times = [];
	/** @type {Node[]} */
	const easings = [];
	/** @type {Node[]} */
	const behaviors = [];
	/** @type {Node[]} */
	const names = [];
	for (const node of layer) {
		const word = wordOf(path, writer, node);
		if (isTime(path, writer, node)) {
			times.push(node);
		} else if (EASING_KEYWORDS.has(word) || isEasingCall(path, node)) {
			easings.push(node);
		} else if (TRANSITION_BEHAVIORS.has(word)) {
			behaviors.push(node);
		} else if (word !== "") {
			names.push(node);
		} else {
			return null;
		}
	}
	// An easing keyword is a valid property name too, so a value with no name of
	// its own leaves which slot it fills to the engine - that one is left alone.
	if (names.length !== 1 || times.length > 2 || easings.length > 1) return null;
	if (behaviors.length > 1) return null;
	// `all` is the property a layer naming none transitions, and a second
	// component is left beside it.
	if (wordOf(path, writer, names[0]) === "all") names.pop();
	const ordered = [...names, ...times, ...easings, ...behaviors];
	return sameList(ordered, layer) ? null : ordered;
};

/**
 * Shorten one `<single-transition>`.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} layer the layer's components
 * @returns {Node[] | null} the components to write, or null to keep the layer
 */
const shortenTransition = (path, writer, layer) => {
	let out = dropInitialKeywords(path, writer, "transition", layer) || layer;
	out = dropZeroTimes(path, writer, out) || out;
	out = orderTransitionSlots(path, writer, out) || out;
	return out === layer ? null : out;
};

/**
 * Shorten one `<single-animation>`. Its slots are not reordered: which of them a
 * keyword fills is a question the order answers, `none` naming both an animation
 * and a fill mode.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} layer the layer's components
 * @returns {Node[] | null} the components to keep, or null to keep the layer
 */
const shortenAnimation = (path, writer, layer) => {
	let out = dropInitialKeywords(path, writer, "animation", layer) || layer;
	out = dropZeroTimes(path, writer, out) || out;
	out = dropSingleCount(path, writer, out) || out;
	return out === layer ? null : out;
};

/**
 * Write a `font` shorthand's weight as the number naming it. The family only
 * ever follows the size, so a `bold` with a size after it is the weight, while
 * `font: 12px bold` names a family and keeps the word.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to write, or null to keep the value
 */
const numberFontWeight = (path, writer, nodes) => {
	const size = nodes.findIndex(
		(node) =>
			isNumeric(path, node) ||
			path.type(node) === NodeType.Function ||
			FONT_SIZE_KEYWORDS.has(wordOf(path, writer, node))
	);
	let changed = false;
	const out = nodes.map((node, i) => {
		if (i >= size || wordOf(path, writer, node) !== "bold") return node;
		changed = true;
		return makeToken(writer, NodeType.Number, "700", node);
	});
	return changed ? out : null;
};

/**
 * Drop each `normal` before a `font` shorthand's size: the style, variant,
 * weight and stretch it leaves out are set to `normal` all the same.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to keep, or null to keep the value
 */
const dropFontNormals = (path, writer, nodes) => {
	// What only a size can be among what precedes it. An oblique angle reads as
	// one too, too soon.
	const size = nodes.findIndex((node) => {
		const type = path.type(node);
		return (
			type === NodeType.Dimension ||
			type === NodeType.Percentage ||
			type === NodeType.Function
		);
	});
	// The grammar has four slots before it: past them the value is invalid, and
	// dropping a `normal` could make it valid.
	if (size <= 0 || size > 4) return null;
	const kept = nodes.filter(
		(node, i) => i >= size || wordOf(path, writer, node) !== "normal"
	);
	return kept.length === nodes.length ? null : kept;
};

/**
 * Rewrite a `<position>` written as edge keywords into the percentages they
 * resolve to. Keywords only: an offset beside one is the 3/4-value syntax,
 * where the keyword names an edge to measure from rather than a place.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} layer the position's components
 * @returns {Node[] | null} the components to write, or null to keep the position
 */
const collapsePositionKeywords = (path, writer, property, layer) => {
	if (layer.length === 0 || layer.length > 2) return null;
	let x = "";
	let y = "";
	for (let i = 0; i < layer.length; i++) {
		if (path.type(layer[i]) === NodeType.Percentage) {
			// A percentage is read by where it stands, the first across and the
			// second down, so a keyword of the other axis there is no position.
			const other =
				layer.length === 1 ? "" : wordOf(path, writer, layer[1 - i]);
			const [own, across] =
				i === 0
					? [POSITION_X_KEYWORDS, POSITION_Y_KEYWORDS]
					: [POSITION_Y_KEYWORDS, POSITION_X_KEYWORDS];
			if (own.has(other) && !across.has(other)) return null;
			if (i === 0) x = writer.get(layer[i]);
			else y = writer.get(layer[i]);
			continue;
		}
		const word = wordOf(path, writer, layer[i]);
		const onX = POSITION_X_KEYWORDS.get(word);
		const onY = POSITION_Y_KEYWORDS.get(word);
		// `center` is on both axes and is what a free axis already resolves to.
		if (onX !== undefined && onY !== undefined) continue;
		if (onX !== undefined && x === "") x = onX;
		else if (onY !== undefined && y === "") y = onY;
		else return null;
	}
	/** @type {(percentage: string) => Node} */
	const place = (percentage) =>
		makeToken(writer, NodeType.Percentage, percentage, layer[0]);
	const edge = y === "0%" ? "top" : "bottom";
	/** @type {Node[]} */
	let shorter;
	if (
		(x === "" || x === "50%") &&
		(y === "0%" || y === "100%") &&
		edgeKeywordRead(property, edge)
	) {
		shorter = [makeToken(writer, NodeType.Ident, edge, layer[0])];
	} else {
		shorter = [place(x || "50%")];
		// A trailing `50%` is what the omitted second value means.
		if (y !== "" && y !== "50%") shorter.push(place(y));
	}
	return componentsLength(writer, shorter) < componentsLength(writer, layer)
		? shorter
		: null;
};

/**
 * Shorten one `<position>`: its keywords to percentages, and a second value
 * naming the center an omitted one already means.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} layer the position's components
 * @returns {Node[] | null} the components to write, or null to keep the position
 */
const shortenPosition = (path, writer, property, layer) => {
	const collapsed = collapsePositionKeywords(path, writer, property, layer);
	if (collapsed !== null || layer.length !== 2) return collapsed;
	const [across, down] = layer;
	if (positionPercentage(path, writer, down, 1) !== "50%") return null;
	// A `top` / `bottom` first value is no x-position, so that pair is the
	// order-free keyword syntax and dropping half would leave an invalid value.
	if (
		!POSITION_X_KEYWORDS.has(wordOf(path, writer, across)) &&
		!isNumeric(path, across)
	) {
		return null;
	}
	return collapsePositionKeywords(path, writer, property, [across]) || [across];
};

/**
 * Write each px length of an SVG stroke value as the bare number it equals: SVG
 * reads a number there in user units, which are px. A call is left as written.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to write, or null to keep the value
 */
const dropUserUnits = (path, writer, nodes) => {
	let changed = false;
	const out = nodes.map((node) => {
		if (unitOf(path, writer, node) !== "px") return node;
		changed = true;
		return makeToken(
			writer,
			NodeType.Number,
			writer.get(node).slice(0, -2),
			node
		);
	});
	return changed ? out : null;
};

/**
 * Drop the trailing components the individual transform properties already
 * imply (CSS Transforms 2 §4): an omitted `translate` axis is 0, an omitted
 * `scale` y repeats x and an omitted z is 1.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to write, or null to keep the value
 */
const shortenIndividualTransform = (path, writer, property, nodes) => {
	if (property !== "translate" && property !== "scale") return null;
	if (nodes.length > 3) return null;
	if (nodes.some((node) => !isNumeric(path, node))) return null;
	const kept = [...nodes];
	if (property === "translate") {
		// A `0%` is kept: an engine computes it as the percentage it is, not as an
		// omission.
		while (
			kept.length > 1 &&
			path.type(kept[kept.length - 1]) !== NodeType.Percentage &&
			numberOf(writer, kept[kept.length - 1]) === 0
		) {
			kept.pop();
		}
	} else {
		// A percentage scales by a hundredth of itself, which is what the number is.
		for (let i = 0; i < kept.length; i++) {
			if (path.type(kept[i]) !== NodeType.Percentage) continue;
			const text = writer.get(kept[i]);
			const number = roundSignificant(shiftDecimal(text.slice(0, -1), -2), "");
			if (number.length <= text.length) {
				kept[i] = makeToken(writer, NodeType.Number, number, kept[i]);
			}
		}
		if (kept.length === 3 && writer.get(kept[2]) === "1") kept.pop();
		if (kept.length === 2 && writer.get(kept[0]) === writer.get(kept[1])) {
			kept.pop();
		}
	}
	return sameList(kept, nodes) ? null : kept;
};

/**
 * Collapse a pair the property's own grammar already implies: two equal values
 * of a pair shorthand, or two equal `<repeat-style>` keywords.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the one component, or null to keep the value
 */
const collapseRepeatedPair = (path, writer, property, nodes) => {
	if (nodes.length !== 2) return null;
	const word = wordOf(path, writer, nodes[0]);
	// One value of a pair shorthand sets both its sides to it, except a keyword
	// only one side takes: `place-content:baseline baseline` is dropped whole.
	if (PAIR_LONGHANDS.has(property)) {
		const pair = collapseBoxNodes(path, writer, nodes);
		const unshared = UNSHARED_LONGHAND_KEYWORDS.get(property);
		if (
			pair !== null &&
			pair.length === 1 &&
			(unshared === undefined || !unshared.has(word))
		) {
			return pair;
		}
	}
	// Both halves have to be that axis: the production also sits in shorthands
	// where a repeated value is some other slot, and `background: red red` is
	// a declaration the engine drops rather than one to make valid.
	return REPEAT_STYLE_PROPERTIES.has(property) &&
		REPEAT_STYLE_KEYWORDS.has(word) &&
		word === wordOf(path, writer, nodes[1])
		? [nodes[0]]
		: null;
};

/**
 * The one keyword a `display` of two says.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the keyword, or null to keep the value
 */
const shortenDisplay = (path, writer, nodes) => {
	if (nodes.length !== 2) return null;
	const [a, b] = nodes.map((node) => wordOf(path, writer, node));
	// `<display-outside> || <display-inside>` is order-free, so both readings.
	const short =
		DISPLAY_SHORT_FORMS.get(`${a} ${b}`) ||
		DISPLAY_SHORT_FORMS.get(`${b} ${a}`);
	// Where it is no shorter it is written only for a target that reads no
	// multi-keyword `display`.
	return short !== undefined &&
		(short.length < a.length + b.length + 1 ||
			(S._targetAllows & ALLOWS_DISPLAY_TWO_VALUES) === 0)
		? [makeToken(writer, NodeType.Ident, short, nodes[0])]
		: null;
};

/**
 * Drop the group a component spells the property's own initial for, where
 * another group stands beside it. A value naming the group twice is invalid,
 * and dropping the initial would leave a valid one.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to keep, or null to keep the value
 */
const dropOmittableInitial = (path, writer, property, nodes) => {
	const omittable = OMITTABLE_INITIAL_KEYWORDS.get(property);
	if (omittable === undefined || nodes.length < 2) return null;
	const [keyword, slot] = omittable;
	if (nodes.some((node) => path.type(node) !== NodeType.Ident)) return null;
	const filled = nodes.filter((node) =>
		slot.includes(wordOf(path, writer, node))
	);
	return filled.length === 1 && wordOf(path, writer, filled[0]) === keyword
		? nodes.filter((node) => node !== filled[0])
		: null;
};

/**
 * Write a value of one component as a shorter keyword or percentage for the same.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased property name
 * @param {Node} node the component
 * @returns {Node | null} the component to write, or null to keep it
 */
const shortenLoneKeyword = (path, writer, property, node) => {
	let word = spellingOf(path, writer, node);
	// A transparent color alone is every slot at its initial, as `none` is.
	if (property === "background" && TRANSPARENT_SPELLINGS.has(word)) {
		return makeToken(writer, NodeType.Ident, "none", node);
	}
	let out = null;
	if (word === "initial") {
		const keyword = initialKeywordRead(property);
		if (keyword !== undefined) {
			word = keyword;
			out = makeToken(writer, NodeType.Ident, keyword, node);
		}
	}
	if (
		property === "font-stretch" &&
		(S._targetAllows & ALLOWS_FONT_STRETCH_PERCENTAGE) !== 0
	) {
		const percentage = FONT_STRETCH_PERCENTAGES.get(word);
		if (percentage !== undefined && percentage.length < word.length) {
			return makeToken(writer, NodeType.Percentage, percentage, node);
		}
	}
	return out;
};

/**
 * Drop an `auto` second value, which an omitted one already means, from each
 * layer. `cover`, `contain` and a CSS-wide keyword stand alone, so a second
 * value beside one makes a declaration the engine drops.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to keep, or null to keep the value
 */
const dropAutoSecondValue = (path, writer, nodes) =>
	rewriteLayers(path, writer, nodes, (layer) => {
		if (layer.length !== 2 || wordOf(path, writer, layer[1]) !== "auto") {
			return null;
		}
		const first = unescapeIdentifier(wordOf(path, writer, layer[0]));
		return first === "cover" ||
			first === "contain" ||
			CSS_WIDE_KEYWORDS.has(first)
			? null
			: [layer[0]];
	});

/**
 * Drop a `<ratio>`'s denominator where it is the 1 an omitted one means.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to keep, or null to keep the value
 */
const dropRatioDenominator = (path, writer, nodes) => {
	const slash = nodes.findIndex((node) => isSlash(path, writer, node));
	return slash > 0 &&
		path.type(nodes[slash - 1]) === NodeType.Number &&
		numberOf(writer, nodes[slash - 1]) >= 0 &&
		slash + 1 < nodes.length &&
		writer.get(nodes[slash + 1]) === "1"
		? [...nodes.slice(0, slash), ...nodes.slice(slash + 2)]
		: null;
};

/**
 * Write an `<alpha-value>` percentage as the number naming the same quantity:
 * `50%` is `.5`.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the value's one component
 * @returns {Node | null} the number, or null where it is no shorter
 */
const numberAlphaValue = (path, writer, node) => {
	if (path.type(node) !== NodeType.Percentage) return null;
	const text = writer.get(node);
	// A number rounds to fewer digits than the percentage it was printed as.
	const number = roundSignificant(shiftDecimal(text.slice(0, -1), -2), "");
	return number.length < text.length
		? makeToken(writer, NodeType.Number, number, node)
		: null;
};

/**
 * Rewrite a value's components by what the property reads each of its slots as.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {string} property the lowercased, standard-spelled property name
 * @param {Node[]} nodes the value's components
 * @returns {Node[] | null} the components to write, or null to keep the value
 */
const collapseShorthand = (path, writer, property, nodes) => {
	if (BOX_SHORTHANDS.has(property)) {
		return collapseBoxValue(path, writer, property, nodes);
	}
	const only = nodes.length === 1;
	if (property === "font-weight") {
		const number = only
			? FONT_WEIGHT_NUMBERS.get(wordOf(path, writer, nodes[0]))
			: undefined;
		return number === undefined
			? null
			: [makeToken(writer, NodeType.Number, number, nodes[0])];
	}
	if (property === "flex") {
		// IE10's `-ms-flex` follows the 2012 draft, whose omitted factors are not
		// today's, so only a value writing all three is read there.
		return asciiLowercaseName(path.name()) === "-ms-flex"
			? shortestFlex(path, writer, nodes)
			: shortestFlexOf(path, writer, nodes);
	}
	if (property === "grid-template-areas") {
		return squeezeGridAreas(path, writer, nodes);
	}
	// A component still spelled with an escape is one no slot's table reads, and
	// may fill the slot whose initial would go. A family's name fills no other.
	if (
		property !== "font" &&
		nodes.some((node) => spellsEscape(path, writer, node))
	) {
		return null;
	}
	const lengths = SHADOW_PROPERTIES.get(property);
	if (lengths !== undefined) {
		const shadow = dropShadowDefaults(path, writer, property, lengths, nodes);
		if (shadow !== null) return shadow;
	}
	const transition = property === "transition";
	if (transition || property === "animation") {
		// A `/` fills no slot, nor do a string and a number in a transition: each
		// makes the value invalid, which no rewrite may make valid.
		return nodes.some((node) => {
			const type = path.type(node);
			return (
				type === NodeType.Delim ||
				(transition && (type === NodeType.Number || type === NodeType.String))
			);
		})
			? null
			: rewriteLayers(path, writer, nodes, (layer) =>
					transition
						? shortenTransition(path, writer, layer)
						: shortenAnimation(path, writer, layer)
				);
	}
	if (property === "font") {
		const weighted = numberFontWeight(path, writer, nodes);
		return dropFontNormals(path, writer, weighted || nodes) || weighted;
	}
	// A slot holding its own initial goes first, so what follows reads the
	// components that are left rather than the ones the author wrote.
	const layered = LAYER_INITIALS.has(property)
		? rewriteLayers(path, writer, nodes, (layer) =>
				dropLayerInitials(path, writer, property, layer)
			)
		: null;
	let kept = layered || nodes;
	if (shorthandSlotsReadable(property)) {
		kept =
			dropSlotInitials(path, writer, property, nodes) ||
			dropInitialKeywords(path, writer, property, kept) ||
			kept;
	}
	kept = dropOmittableInitial(path, writer, property, kept) || kept;
	if (kept.length === 1) {
		const keyword = shortenLoneKeyword(path, writer, property, kept[0]);
		if (keyword !== null) kept = [keyword];
	}
	const rewritten =
		(property === "display" && shortenDisplay(path, writer, kept)) ||
		(POSITION_PROPERTIES.has(property) &&
			rewriteLayers(path, writer, kept, (layer) =>
				shortenPosition(path, writer, property, layer)
			)) ||
		(SVG_USER_UNIT_PROPERTIES.has(property) &&
			dropUserUnits(path, writer, kept)) ||
		shortenIndividualTransform(path, writer, property, kept) ||
		collapseRepeatedPair(path, writer, property, kept) ||
		kept;
	return rewritten === nodes ? null : rewritten;
};

// A value as written without an exponent, which one past a double would need.
const PLAIN_VALUE_RE = /^-?(?:\d*\.\d+|\d+)(?:%|[a-z]+)?$/i;

// An `<integer>` as written: a fraction or an exponent makes a `<number>`.
const INTEGER_NUMBER_RE = /^[+-]?\d+$/;

/**
 * Whether a value means the same bare as alone in a `calc()`. Shapes where it
 * does not, each measured in headless Chromium:
 *
 * - a negative is clamped inside `calc()` and a parse error outside it on a
 *   property that takes none (`width:calc(-5px)` renders at `0`);
 * - a fraction is rounded where the grammar wants an `<integer>`
 *   (`z-index:calc(1.5)` computes to `2`, `z-index:1.5` is dropped);
 * - a unitless zero is the one number a length accepts, so `width:calc(0)` is
 *   dropped and `width:0` is not;
 * - a value the spec clamps a `calc()` to and rejects bare (`CLAMPED_VALUE_RANGES`).
 * @param {string} term a number, percentage or dimension
 * @param {string} property the lowercased property it belongs to
 * @returns {boolean} true where the parentheses can come off
 */
const readsBare = (term, property) => {
	// Where the engine takes no `calc()`, the bare value is the one it reads -
	// so unwrapping would switch on a declaration it had thrown away.
	if (!PLAIN_VALUE_RE.test(term)) return false;
	if (CALC_REJECTING_PROPERTIES.has(property)) return false;
	const end = numberEnd(term);
	const number = term.slice(0, end);
	const unit = term.slice(end);
	const value = Number(number);
	if (
		number.charCodeAt(0) === CC_HYPHEN_MINUS &&
		!NEGATIVE_ACCEPTING_PROPERTIES.has(property)
	) {
		return false;
	}
	if (losesClamp(property, number, unit)) return false;
	if (unit !== "") return true;
	return (
		(value !== 0 || NUMBER_ZERO_PROPERTIES.has(property)) &&
		// A bare number these read as a length of their own is one the engine
		// refuses inside `calc()`. The prefixed spelling is the one that differs.
		!NUMBER_ONLY_OUTSIDE_CALC_PROPERTIES.has(property) &&
		!inNumberOnlyOutsideCalcProperty() &&
		(!INTEGER_PROPERTIES.has(property) || INTEGER_NUMBER_RE.test(number))
	);
};

/**
 * The component a `calc()` of one constant is the same as.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a component of a declaration's value
 * @param {string} property the lowercased property it belongs to
 * @returns {Node} the constant, or the component itself where it is no such call
 */
const unwrapCalc = (path, writer, node, property) => {
	if (
		path.type(node) !== NodeType.Function ||
		functionNameOf(node) !== "calc"
	) {
		return node;
	}
	const terms = componentsOf(path, node);
	return terms.length === 1 &&
		isNumeric(path, terms[0]) &&
		readsBare(writer.get(terms[0]), property)
		? terms[0]
		: node;
};

/**
 * Give a declaration other components.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the declaration
 * @param {Node[]} nodes its components
 * @returns {void}
 */
const replaceComponents = (path, writer, node, nodes) => {
	/** @type {Node[]} */
	const children = [];
	for (let i = 0; i < nodes.length; i++) {
		if (
			i !== 0 &&
			path.type(nodes[i]) !== NodeType.Comma &&
			path.type(nodes[i - 1]) !== NodeType.Comma
		) {
			children.push(makeToken(writer, NodeType.Whitespace, SEP, node));
		}
		children.push(nodes[i]);
	}
	replaceChildren(node, children);
};

/**
 * Shorten each range of a `unicode-range`. A `U+...` tokenizes as an identifier
 * and numbers (CSS Syntax 3 §7.1), so each range's tokens become one.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node the declaration
 * @returns {void}
 */
const shortenUnicodeRanges = (path, writer, node) => {
	/** @type {Node[]} */
	const children = [];
	let range = "";
	let from = -1;
	let end = -1;
	const finish = () => {
		if (from === -1) return;
		children.push(
			makeToken(writer, NodeType.Ident, minifyUnicodeRange(range.trim()), from)
		);
		range = "";
		from = -1;
	};
	const count = path.childCount(node);
	for (let i = 0; i < count; i++) {
		const child = path.child(i, node);
		const text = printedSource(child);
		if (path.type(child) === NodeType.Comma) {
			finish();
			children.push(child);
		} else {
			// A dropped comment parted these two in source; where they would fuse
			// (`/` + `*` opens a comment), an empty one has to part them still.
			range +=
				from !== -1 && path.start(child) !== end
					? join([range, text], false, TRIM_NOTHING, true).slice(range.length)
					: text;
			if (from === -1) from = child;
		}
		end = path.end(child);
	}
	finish();
	replaceChildren(node, children);
};

/**
 * Shorten a declaration's value: a `calc()` of one constant bare, what the
 * property's notation implies left out, and a zero length without its unit. Not
 * for a custom property's value.
 * @param {CssPath} path the walk's accessors, at the declaration
 * @param {PrintContext} writer the print context
 * @param {string} property the property, lowercased and standard-spelled
 * @returns {void}
 */
const compressDeclarationValue = (path, writer, property) => {
	const { node } = path;
	if (property === "unicode-range") {
		shortenUnicodeRanges(path, writer, node);
		return;
	}
	const authored = componentsOf(path, node);
	let nodes = authored;
	if (S._transforms.reduceFunctions && !S._inSupportsPrelude) {
		for (let i = 0; i < nodes.length; i++) {
			const bare = unwrapCalc(path, writer, nodes[i], property);
			if (bare === nodes[i]) continue;
			if (nodes === authored) nodes = [...authored];
			nodes[i] = bare;
		}
	}
	// A value holding a substitution is the token stream it was written as, so
	// nothing in it collapses. Read off the declaration rather than the walk's
	// flag: this runs as the declaration is printed, once its children are done.
	if (
		!hasSubstitutionInSpan(path.start(), path.end()) &&
		nodes.every(
			(one) => SLOT_TYPES.has(path.type(one)) || isSlash(path, writer, one)
		)
	) {
		if (S._transforms.shortenValues) {
			nodes = collapseShorthand(path, writer, property, nodes) || nodes;
			if (AUTO_SECOND_VALUE_PROPERTIES.has(property)) {
				nodes = dropAutoSecondValue(path, writer, nodes) || nodes;
			}
		}
		if (S._transforms.shortenNumbers) {
			if (RATIO_PROPERTIES.has(property)) {
				nodes = dropRatioDenominator(path, writer, nodes) || nodes;
			} else if (ALPHA_VALUE_PROPERTIES.has(property) && nodes.length === 1) {
				const number = numberAlphaValue(path, writer, nodes[0]);
				if (number !== null) nodes = [number];
			}
		}
	}
	if (
		S._transforms.shortenNumbers &&
		!ZERO_UNIT_KEEPING_PROPERTIES.has(property)
	) {
		for (let i = 0; i < nodes.length; i++) {
			if (
				path.type(nodes[i]) !== NodeType.Dimension ||
				!isZeroLengthNode(path, writer, nodes[i])
			) {
				continue;
			}
			if (nodes === authored) nodes = [...authored];
			nodes[i] = makeToken(writer, NodeType.Number, "0", nodes[i]);
		}
	}
	if (nodes !== authored && !sameList(nodes, authored)) {
		replaceComponents(path, writer, node, nodes);
	}
};

/**
 * Whether a math function stands as an argument of a function taking a number,
 * a percentage or a color channel there, where its folded term reads bare.
 * @param {CssPath} path the accessor positioned on the math function
 * @returns {boolean} true inside such an argument
 */
const inNumberArgument = (path) => {
	const parent = path.parent;
	if (parent === null || path.type(parent) !== NodeType.Function) return false;
	const name = asciiLowercaseName(unescapeIdentifier(rawName(parent)));
	return NUMBER_ARGUMENT_FUNCTIONS.has(name) || COLOR_FUNCTIONS.has(name);
};

/**
 * Whether a node stands directly among a color function's arguments.
 * @param {CssPath} path the accessor positioned on the node
 * @returns {boolean} true inside such a function's argument list
 */
const inColorArgument = (path) => {
	const parent = path.parent;
	return (
		parent !== null &&
		path.type(parent) === NodeType.Function &&
		COLOR_FUNCTIONS.has(asciiLowercaseName(unescapeIdentifier(rawName(parent))))
	);
};

/**
 * Whether a node stands directly in a `background` value, where an identifier
 * is a keyword or a color: the shorthand's author names are inside calls.
 * @param {CssPath} path the accessor positioned on the node
 * @returns {boolean} true at the top level of a `background` value
 */
const atBackgroundTop = (path) =>
	path.parent === S._valueDeclaration &&
	S._valueDeclaration !== null &&
	toLowerCaseIfNeeded(A.name(S._valueDeclaration)) === "background";

/**
 * Whether a node stands directly among the arguments of a transform function
 * a negative one is valid in, so a negative term there needs no `calc()`.
 * @param {CssPath} path the accessor positioned on the node
 * @returns {boolean} true inside such a function's argument list
 */
const inNegativeAcceptingArgument = (path) => {
	const parent = path.parent;
	if (parent === null || path.type(parent) !== NodeType.Function) return false;
	return NEGATIVE_ACCEPTING_FUNCTIONS.has(
		asciiLowercaseName(unescapeIdentifier(rawName(parent)))
	);
};

/**
 * Whether a node stands directly among a gradient's arguments, where a named
 * color can be nothing else: no gradient keyword is also a color's name.
 * @param {CssPath} path the accessor positioned on the node
 * @returns {boolean} true inside a gradient's argument list
 */
const inGradientArgument = (path) => {
	const parent = path.parent;
	if (parent === null || path.type(parent) !== NodeType.Function) return false;
	const name = asciiLowercaseName(unescapeIdentifier(rawName(parent)));
	return GRADIENT_LAST_POSITIONS.has(name);
};

/**
 * Whether a folded `calc()` standing as a whole component of the declaration is
 * shorter than what it replaces once `unwrapCalc` takes its parentheses off.
 * @param {CssPath} path the accessor positioned on the math function
 * @param {string[]} terms what it folds to
 * @param {number} written the length of the call as written
 * @returns {boolean} true when the fold wins after the unwrap
 */
const unwrapsShorter = (path, terms, written) => {
	const parent = path.parent;
	return (
		terms.length === 1 &&
		terms[0].length < written &&
		parent !== null &&
		parent === S._valueDeclaration &&
		readsBare(terms[0], standardSpelling(toLowerCaseIfNeeded(A.name(parent))))
	);
};

/**
 * Settle an attribute selector's nodes: the whitespace goes, which the grammar
 * allows anywhere in `[...]`, and a quoted value that is also a bare identifier
 * loses its quotes.
 * @param {CssPath} path the accessor positioned on the `[...]` block
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const settleAttributeSelector = (path, writer) => {
	const block = path.node;
	if (
		blockTokenOf(block) !== "[" ||
		S._within[NodeType.Declaration] !== 0 ||
		(S._inAtRulePrelude &&
			!S._inSupportsSelector &&
			!S._beautifySelectorPrelude)
	) {
		return;
	}
	const unquotes = S._transforms.normalizeQuotes && !S._inSupportsSelector;
	let afterEquals = false;
	let afterString = false;
	let afterBar = false;
	const written = path.children(block);
	const nodes = written.filter((child) => {
		const type = path.type(child);
		if (type === NodeType.Whitespace) {
			// `[a="b" i]` is what every engine is exercised on. And whitespace after
			// the `|` of a namespace invalidates the selector: in headless Chromium
			// `[| a]` is dropped and `[ |a]` is not.
			return afterString || afterBar;
		}
		afterString = false;
		const code = delimCode(child);
		afterBar = !afterEquals && code === CC_VERTICAL_LINE;
		if (!afterEquals) {
			if (code === CC_EQUALS_SIGN) afterEquals = true;
		} else if (unquotes && type === NodeType.String) {
			const body = /** @type {string} */ (path.value(child));
			if (
				isBareIdent(body) &&
				// An escape in it is spelled out only where escapes are rewritten.
				(S._transforms.rewriteEscapes || !printedSource(child).includes("\\"))
			) {
				turnIntoToken(child, NodeType.Ident, body);
				writer.printedAs(child, body);
			} else {
				afterString = true;
			}
		}
		return true;
	});
	if (nodes.length !== written.length) replaceChildren(block, nodes);
};

const CSS_STRING_ESCAPE_RE = /[\\\n]/g;

/**
 * Spell a rebuilt URL so it parses back to itself: as a url-token when it can
 * be one, otherwise quoted with the delimiter and its escapes written out.
 * @param {string} url the URL to spell
 * @param {string} mark the quote to use when it needs one
 * @returns {string} the `url()` argument
 */
const serializeUrl = (url, mark) => {
	// Both spellings below the quoted one are the unquoting `transforms.quotes`
	// names, so off they are not this printer's to pick: a rendered payload has
	// no authored quoting left to keep, and the quotes carry any of it.
	if (S._transforms.normalizeQuotes) {
		if (!UNQUOTABLE_URL_RE.test(url)) return url;
		const escaped = escapeUrlBody(url);
		if (escaped !== null) return escaped;
	}
	// As a string token the reprint reads it as, so a second pass spells it alike.
	return minifyString(
		mark +
			url.replace(CSS_STRING_ESCAPE_RE, "\\$&").split(mark).join(`\\${mark}`) +
			mark
	);
};

/**
 * Record a url's `data:` payload for an asynchronous caller and print the
 * `url()` holding the marker that stands in for it, or `null` when there is
 * nothing to offer. `build` spells the whole `url()` from the answer, so its
 * quoting is decided by what the payload turns out to be rather than by what
 * it was.
 * @param {string} body the url body, unquoted and unescaped
 * @param {string} opener the `url(` that `build` and `fallback` both open with
 * @param {(url: string) => string} build the `url()` text around a rebuilt URL
 * @param {string} fallback the text to print when the caller declines
 * @returns {string | null} the `url()` to print, or null when nothing is offered
 */
const deferDataUrl = (body, opener, build, fallback) => {
	const read = readDataUrl(body);
	if (read === null) return null;
	const holes = /** @type {DeferredEmbeddedSource[]} */ (
		S._deferEmbeddedSource
	);
	const id = holes.length;
	holes.push({
		type: read.type,
		hostType: CSS_TYPE,
		fragment: read.parsed.fragment,
		source: read.payload,
		build: (rendered) =>
			(typeof rendered !== "string" || rendered === read.payload
				? fallback
				: build(buildDataURI(read.parsed, rendered))
			).slice(opener.length, -1)
	});
	return `${opener}${deferredWrite(id)})`;
};

/**
 * Read a url's `data:` payload out, for a caller that will render it. `null`
 * when there is nothing to offer - not a data URL, a media type naming no
 * language webpack knows, or a payload that would not round-trip.
 * @param {string} url the url body, unquoted and unescaped
 * @returns {{ parsed: ParsedDataURI, type: string, payload: string } | null} what it holds, or null
 */
const readDataUrl = (url) => {
	// Char-code gate so the dominant non-`data:` url costs one read.
	if ((url.charCodeAt(0) | 0x20) !== CC_LOWER_D) return null;
	// A CSS escape is still written here - the quoted form is percent-decoded,
	// not unescaped - so the payload would be read with its backslashes in it.
	if (url.includes("\\")) return null;
	const read = readEmbeddedDataURI(url);
	if (read !== null) {
		S._embeddedOffers++;
		S._declarationMemoKey = "";
	}
	return read;
};

/**
 * Offer a url's `data:` payload to the renderer, and rebuild the URL around
 * what comes back. `null` when nothing should change - not a data URL, a media
 * type naming no language webpack knows, a payload that would not round-trip,
 * or a renderer that declined.
 * @param {string} url the url body, unquoted and unescaped
 * @returns {string | null} the rebuilt URL, or null to emit the original
 */
const renderDataUrl = (url) => {
	if (S._renderEmbeddedSource === undefined) return null;
	const read = readDataUrl(url);
	if (read === null) return null;
	let rendered;
	try {
		rendered = S._renderEmbeddedSource(read.payload, {
			type: read.type,
			hostType: CSS_TYPE,
			fragment: read.parsed.fragment
		});
	} catch (_err) {
		return null;
	}
	// Anything but text is a renderer that did not answer, not a payload to write.
	if (typeof rendered !== "string" || rendered === read.payload) return null;
	return buildDataURI(read.parsed, rendered);
};

/**
 * The minified `url()` token.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {string} raw the node as written
 * @param {boolean} unterminated whether the url-token was closed at EOF
 * @returns {string} the node's minified text
 */
const compressUrl = (path, raw, unterminated) => {
	const open = raw.indexOf("(");
	const percent = raw.includes("%");
	/**
	 * @returns {string} the url-token as it prints with nothing rendered
	 */
	const plainUrl = () => {
		// Padding only exists when the content is whitespace-bounded; checking
		// that costs two char reads, reading the content costs a slice.
		if (
			!percent &&
			!isAsciiWhitespace(raw.charCodeAt(open + 1)) &&
			!isAsciiWhitespace(raw.charCodeAt(raw.length - 2))
		) {
			return raw;
		}
		const name = raw.slice(0, open + 1);
		const value = urlValue(path, unterminated);
		// A url-token already carrying an escape is one this printer did not
		// write, so its `\%` is not read as the start of a percent-escape.
		return `${name}${
			percent && !value.includes("\\")
				? decodePercentEscapes(value, true, "")
				: value
		})`;
	};
	// Ahead of the padding fast path below: a base64 `data:` url is
	// whitespace-free and `%`-free, so it would take it and never be offered.
	if (S._deferEmbeddedSource !== undefined) {
		const opener = raw.slice(0, open + 1);
		const deferred = deferDataUrl(
			urlValue(path, unterminated),
			opener,
			(url) => `${opener}${serializeUrl(url, '"')})`,
			plainUrl()
		);
		if (deferred !== null) return deferred;
	}
	if (S._renderEmbeddedSource !== undefined) {
		const renderedUrl = renderDataUrl(urlValue(path, unterminated));
		if (renderedUrl !== null) {
			const name = raw.slice(0, open + 1);
			return `${name}${serializeUrl(renderedUrl, '"')})`;
		}
	}
	return plainUrl();
};

/**
 * The minified string.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {string} raw the node as written
 * @returns {string} the node's minified text
 */
const compressString = (path, raw) => {
	// `<family-name>` is `<string> | <custom-ident>+`, so a family whose text
	// is a run of identifiers means the same unquoted, two bytes shorter.
	if (
		!S._inSupportsPrelude &&
		!S._inSubstitutedValue &&
		((inFontFamily() && isLoneFamilyName(path)) || isLoneFontFamily(path))
	) {
		const unquoted = unquoteFontFamily(raw);
		if (unquoted !== null) return unquoted;
	}
	const written = minifyString(raw);
	return (S._charsetPiece === -1 && !S._assumeUtf8) ||
		!S._transforms.rewriteEscapes
		? written
		: unescapeAstral(written);
};

/**
 * The minified ident.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {string} raw the node as written
 * @returns {string} the node's minified text
 */
const compressIdent = (path, raw) => {
	// A keyword is matched by what an escape spells, not by how it is written.
	const meaning = raw.includes("\\") ? unescapeIdentifier(raw) : raw;
	if (
		S._keyframeRenames !== null &&
		S._valueDeclaration !== null &&
		path.parent === S._valueDeclaration &&
		!S._inSubstitutedValue &&
		!S._inCustomProperty &&
		inAnimationName()
	) {
		const renamed = S._keyframeRenames.get(meaning);
		if (renamed !== undefined) return renamed;
	}
	// `transparent` is `#0000` where the target reads a hex alpha - the same
	// color, six bytes shorter. The tap-highlight guard still holds: that
	// WebKit bug is about the keyword's *value*, whichever way it is spelled.
	if (
		path.within(NODE_TYPE_DECLARATION) &&
		!S._inSubstitutedValue &&
		(S._targetAllows & ALLOWS_HEX_ALPHA) !== 0 &&
		S._transforms.shortenColors &&
		asciiCaseInsensitiveMatch(meaning, "transparent") &&
		!inTapHighlightColor() &&
		!inNameSlot(path)
	) {
		return "#0000";
	}
	// The keyword names each platform's own UI font, which a target that
	// does not read it reaches only through the platform's own name for it.
	if (S._lowering !== null) {
		const fonts = S._lowering.systemUiFont(meaning);
		if (
			fonts !== null &&
			path.within(NODE_TYPE_DECLARATION) &&
			!S._inCustomProperty &&
			!S._inSubstitutedValue &&
			inFontFamily() &&
			// A list already holding the names was lowered before.
			!A.source(S._valueDeclaration || path.node)
				.replace(/["']/g, "")
				.replace(/,\s+/g, ",")
				.includes(fonts)
		) {
			return fonts;
		}
	}
	if (
		path.within(NODE_TYPE_DECLARATION) &&
		!S._inCustomProperty &&
		!S._inSupportsPrelude &&
		!S._inSubstitutedValue
	) {
		// One fold for both questions below, handing back the string where nothing
		// changes. ASCII only: `pin\212A` ends in a Kelvin sign, not a `k`.
		const lowered = asciiLowercaseName(meaning);
		// A named color where the property takes nothing else an identifier could
		// be: `white` is `#fff`, both computing to `rgb(255, 255, 255)`.
		// Elsewhere an identifier may be the author's own name.
		if (S._transforms.shortenColors) {
			const shorter = getColorNameToShortest().get(lowered);
			if (
				shorter !== undefined &&
				(inColorOnlyProperty() ||
					inGradientArgument(path) ||
					atBackgroundTop(path))
			) {
				return shorter;
			}
		}
	}
	return S._transforms.rewriteEscapes ? minifyIdentEscapes(raw) : raw;
};

/**
 * The minified hash, a hex color in a value.
 * @param {string} raw the node as written
 * @returns {string} the node's minified text
 */
const compressHash = (raw) => {
	const short = minifyHash(raw);
	const text = short === null ? raw : short;
	// A hex alpha the target cannot read is written as the `rgba()` it names.
	if (S._lowering === null) return text;
	const lowered = S._lowering.hexColor(text);
	return lowered === null ? text : lowered;
};

/**
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node} node a color function, or a function or block in one
 * @returns {ColorPart[]} its components, whitespace left out
 */
const colorPartsOf = (path, writer, node) => {
	/** @type {ColorPart[]} */
	const parts = [];
	const count = path.childCount(node);
	let spaced = false;
	for (let i = 0; i < count; i++) {
		const child = path.child(i, node);
		const type = path.type(child);
		if (type === NodeType.Whitespace) {
			spaced = true;
			continue;
		}
		parts.push(
			type === NodeType.Function || type === NodeType.SimpleBlock
				? makeColorPart(
						type,
						type === NodeType.Function ? rawName(child) : blockTokenOf(child),
						spaced,
						colorPartsOf(path, writer, child)
					)
				: makeColorPart(
						type,
						// A hash's print may be the `rgba()` an older target gets.
						type === NodeType.Hash ? printedSource(child) : writer.get(child),
						spaced
					)
		);
		spaced = false;
	}
	return parts;
};

/**
 * Turn a token or a function into the hash or keyword that names a color.
 * @param {Node} node the token or function
 * @param {string} color the color
 * @returns {string} the color
 */
const spellColor = (node, color) => {
	// A custom property's tokens print as written.
	if (!S._inCustomProperty) {
		turnIntoToken(
			node,
			color.charCodeAt(0) === CC_NUMBER_SIGN ? NodeType.Hash : NodeType.Ident,
			color
		);
	}
	return color;
};

/**
 * Give a function the name and arguments of a color.
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {ColorCall} color the color
 * @returns {string} the color's text
 */
const spellColorCall = (writer, node, color) => {
	/** @type {Node[]} */
	const children = [];
	if (color.space !== "") {
		children.push(makeToken(writer, NodeType.Ident, color.space, node));
	}
	for (const channel of color.channels) {
		if (children.length !== 0) {
			children.push(
				color.legacy
					? makeToken(writer, NodeType.Comma, ",", node)
					: makeToken(writer, NodeType.Whitespace, SEP, node)
			);
		}
		children.push(makeNumeric(writer, channel, node));
	}
	if (color.alpha !== "") {
		children.push(
			color.legacy
				? makeToken(writer, NodeType.Comma, ",", node)
				: makeToken(writer, NodeType.Delim, "/", node),
			makeNumeric(writer, color.alpha, node)
		);
	}
	renameFunction(node, color.name);
	replaceChildren(node, children);
	return colorText(color);
};

/**
 * Spell a function whose arguments changed.
 * @param {CssPath} path the accessor positioned on the function
 * @param {PrintContext} writer the print context
 * @param {string} name the name to print
 * @returns {string} its text
 */
const spellCall = (path, writer, name) =>
	`${name}(${getPrinter().minifiedFunctionArguments(path, writer, name)})`;

/**
 * Reduce a gradient's direction, position and color stops.
 * @param {CssPath} path the accessor positioned on the function
 * @param {PrintContext} writer the print context
 * @param {Node} node the function
 * @param {string} fn its lowercased name
 * @param {Set<string>} implied the positions its last stop means anyway
 * @returns {boolean} whether its arguments changed
 */
const reduceGradient = (path, writer, node, fn, implied) => {
	const args = argumentsOf(path, node);
	const linear = LINEAR_GRADIENTS.has(fn);
	const shaped = linear
		? reduceGradientDirection(path, writer, args)
		: dropDefaultGradientPosition(path, writer, args);
	const folded = foldGradientStops(
		path,
		writer,
		args,
		implied,
		(S._targetAllows & ALLOWS_DOUBLE_POSITION) !== 0
	);
	// Dropping a trailing `100%` can leave every stop a bare color, letting
	// `to top` / `0deg` reverse into the default direction in the same pass.
	if (folded && linear) reduceGradientDirection(path, writer, args);
	if (!shaped && !folded) return false;
	replaceArguments(writer, node, args);
	return true;
};

/**
 * Minify a function whose arguments already printed, changing its node, and
 * spell it.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context
 * @param {string} written the function name as written
 * @param {string} name the name with its escapes read
 * @param {string} inner the printed arguments
 * @param {string} shown the name to print, its case folded by the printer
 * @returns {string} the node's minified text
 */
const compressFunction = (path, writer, written, name, inner, shown) => {
	// Function names match ASCII case-insensitively, so one lowercase name
	// is what every table below is keyed by; the printer folded `shown`.
	const fn = asciiLowercaseName(name);
	const { node } = path;
	let out = shown;
	if (written !== name) {
		out = S._transforms.rewriteEscapes ? escapeName(out) : written;
	}
	// An+B in a selector: `2n+1` is what `odd` names, and shorter written so.
	if (!path.within(NODE_TYPE_DECLARATION) && NTH_PSEUDO_FUNCTIONS.has(fn)) {
		return S._inSupportsSelector || !shortenAnPlusB(path, writer, node, fn)
			? `${out}(${inner})`
			: path.type(node) === NodeType.Ident
				? printedSource(node)
				: spellCall(path, writer, out);
	}
	// Every rewrite below is keyed by a name none of these carry, and a custom
	// property's tokens print as written.
	if (
		S._inCustomProperty ||
		SUBSTITUTION_FUNCTIONS.has(fn) ||
		(!path.within(NODE_TYPE_DECLARATION) && SELECTOR_FUNCTIONS.has(fn))
	) {
		return `${out}(${inner})`;
	}
	// WHY: an `rgb()` or `rgba()` collapses to the shortest color and anything
	// else keeps its `name(args)` form. A color inside a `@supports` condition
	// is syntax under test - the engines reading `#0000` are not those reading
	// `rgba(0,0,0,0)` - so rewriting it asks another question, and esbuild,
	// clean-css and lightningcss leave the condition alone too. A color read as
	// numbers, in a gradient stop, a `color-mix()` argument or a relative
	// color's origin, stays as written unless converting it is exact, which the
	// legacy sRGB forms are where their channels are bytes.
	const hexAlpha = (S._targetAllows & ALLOWS_HEX_ALPHA) !== 0;
	if (!S._inSupportsPrelude && namesColorCall(fn) && !inNameSlot(path)) {
		const parts = colorPartsOf(path, writer, node);
		const color =
			minifyColorFunction(fn, parts, hexAlpha, S._inColorOperand) ||
			(S._inColorOperand
				? null
				: minifyPolarColorFunction(fn, parts, hexAlpha));
		if (
			color !== null &&
			(color !== "transparent" || !inTapHighlightColor()) &&
			// A mix no byte holds is written back in the space it was computed in,
			// which can be longer than the call - then the call is the shorter one.
			colorText(color).length <= fn.length + inner.length + 2
		) {
			if (typeof color !== "string") return spellColorCall(writer, node, color);
			return spellColor(
				node,
				hexAlpha && color === "transparent" ? "#0000" : color
			);
		}
	}
	// `light-dark()` names a color per scheme, which the pair above says with
	// a substitution the scheme itself switches. Two arguments only: the
	// grammar takes exactly that many, and anything else is no such call.
	if (
		S._lowering !== null &&
		S._loweringLightDark &&
		fn === "light-dark" &&
		!inPropertyWithout(COLOR_READING_PROPERTIES) &&
		!inNameSlot(path) &&
		path.within(NODE_TYPE_DECLARATION) &&
		!S._inCustomProperty &&
		!S._inSupportsPrelude &&
		!S._inSubstitutedValue
	) {
		const pair = S._lowering.lightDark(
			inner,
			inPropertyOf(IMAGE_READING_PROPERTIES)
		);
		if (pair !== null) return pair;
	}
	if (!S._inSupportsPrelude && !S._inCustomProperty) {
		const previousColorChannel = S._foldingColorChannel;
		S._foldingColorChannel =
			S._mathFunctionDepth === 1 && inColorArgument(path);
		const terms = foldMathFunction(path, writer, node, fn);
		S._foldingColorChannel = previousColorChannel;
		if (terms !== null) {
			const [term] = terms;
			// A term that means the same bare needs no parentheses anywhere, so
			// it is written as itself; the rest keep a `calc()` for the
			// declaration printer to judge against the property.
			const shape =
				S._mathFunctionDepth > 1 || inNumberArgument(path)
					? NESTED_TERM_RE
					: BARE_TERM_RE;
			const bare =
				terms.length === 1 &&
				(shape.test(term) ||
					(S._mathFunctionDepth === 1 &&
						NEGATIVE_TERM_RE.test(term) &&
						inNegativeAcceptingArgument(path))) &&
				!inCalcRejectingProperty() &&
				(numericTypeOf(term) !== NodeType.Number ||
					!inNumberOnlyOutsideCalcProperty()) &&
				!foldLosesClamp(term) &&
				!foldBelowStepCount(term, path);
			const folded = bare ? term : `calc(${terms.join(" ")})`;
			// A division can land on a value needing every digit of a double, which
			// is longer than the expression producing it. Only the outermost call
			// is asked, a nested one being a term still to be reduced.
			if (
				S._mathFunctionDepth > 1 ||
				folded.length < fn.length + inner.length + 2 ||
				unwrapsShorter(path, terms, fn.length + inner.length + 2)
			) {
				if (bare) {
					turnIntoToken(node, numericTypeOf(term), term);
				} else {
					replaceArguments(writer, node, [makeCalcTerms(writer, terms, node)]);
					renameFunction(node, "calc");
				}
				return folded;
			}
		}
		// A `calc()` inside another math function is the parentheses it
		// stands for (CSS Values 4 §10.1), whatever a substitution expands to.
		if (
			fn === "calc" &&
			S._mathFunctionDepth > 1 &&
			path.within(NODE_TYPE_DECLARATION) &&
			S._transforms.reduceFunctions
		) {
			turnIntoGroup(node);
			return `(${inner})`;
		}
		// Not `calc()`, whose argument the whole-call fold above already read.
		if (reduceMathArguments(path, writer, node, fn)) {
			return spellCall(path, writer, fn);
		}
	}
	// An easing function is only ever a value; `url()` is also an at-rule
	// prelude's (`@import url("a.css")`).
	const easing =
		path.within(NODE_TYPE_DECLARATION) &&
		!S._inCustomProperty &&
		!(
			inPropertyOf(NAME_READING_PROPERTIES) &&
			inPropertyWithout(EASING_READING_PROPERTIES)
		)
			? minifyEasingFunction(path, writer, node, fn)
			: null;
	if (easing !== null) {
		return easing === "" ? spellCall(path, writer, fn) : easing;
	}
	// A translation's percentage is of the element's own box, which always
	// has a size, so a `0%` term beside one length adds nothing to it.
	if (
		S._transforms.reduceFunctions &&
		path.within(NODE_TYPE_DECLARATION) &&
		!S._inSubstitutedValue &&
		fn.startsWith("translate")
	) {
		const args = argumentsOf(path, node);
		let changed = false;
		for (let i = 0; i < args.length; i++) {
			// A z slot takes no percentage, so a `0%` there makes the whole
			// declaration invalid, which dropping it would revive.
			if (fn === "translatez" || (fn === "translate3d" && i === 2)) {
				continue;
			}
			const term = dropZeroPercentTerm(path, writer, args[i]);
			if (term !== null) {
				args[i] = [term];
				changed = true;
			}
		}
		// The rewrites below read the arguments as they now stand.
		if (changed) {
			replaceArguments(writer, node, args);
			inner = getPrinter().minifiedFunctionArguments(path, writer, name);
		}
	}
	// `translateX(v)` is `translate(v)` and `skewX(a)` is `skew(a)`, the second
	// component defaulting to 0. Only for one plain component: a substitution
	// could expand to two, reviving a declaration the browser drops.
	const oneAxis = S._transforms.reduceFunctions
		? X_AXIS_TRANSFORMS.get(fn)
		: undefined;
	if (
		oneAxis !== undefined &&
		path.within(NODE_TYPE_DECLARATION) &&
		!S._inSubstitutedValue &&
		argumentsOf(path, node).length === 1 &&
		!holdsFunction(path, node, isSubstitution)
	) {
		renameFunction(node, oneAxis);
		return `${oneAxis}(${inner})`;
	}
	if (path.within(NODE_TYPE_DECLARATION) && !S._inSubstitutedValue) {
		// An argument that is the amount an omitted one means says nothing,
		// whether or not the zero still carries the unit its grammar drops.
		const omitted = S._transforms.reduceFunctions
			? FILTER_FUNCTION_OMITTED.get(fn)
			: undefined;
		if (omitted !== undefined) {
			const args = argumentsOf(path, node);
			dropCallZeroUnit(path, writer, fn, args);
			const amount = args.length === 1 ? loneToken(path, writer, args[0]) : "";
			if (amount === omitted || (omitted === "1" && amount === "100%")) {
				replaceArguments(writer, node, []);
				return `${out}()`;
			}
		}
		const reduced = reduceTransformFunctionDeep(path, writer, node, fn);
		if (reduced !== null) return spellCall(path, writer, reduced);
		// The stops are folded over what dropping the direction leaves, a
		// gradient carrying both otherwise keeping whichever ran second.
		if (dropDefaultShapeParts(path, writer, node, fn)) {
			return spellCall(path, writer, out);
		}
		const implied = GRADIENT_LAST_POSITIONS.get(fn);
		if (implied !== undefined) {
			if (
				S._transforms.reduceFunctions &&
				reduceGradient(path, writer, node, fn, implied)
			) {
				inner = getPrinter().minifiedFunctionArguments(path, writer, name);
			}
			// A double position the target cannot read is written as the two
			// stops it names, over whatever the folds above left.
			const split =
				S._lowering === null ? null : S._lowering.gradientStops(fn, inner);
			return `${out}(${split === null ? inner : split})`;
		}
	}
	// A zero angle needs no unit where the grammar names `<zero>` beside
	// `<angle>` (CSS Transforms 2, Filter Effects 1).
	if (
		path.within(NODE_TYPE_DECLARATION) &&
		!S._inSubstitutedValue &&
		S._transforms.shortenNumbers &&
		ZERO_ANGLE_FUNCTIONS.has(fn)
	) {
		const args = argumentsOf(path, node);
		if (dropZeroAngleUnits(path, writer, args)) {
			replaceArguments(writer, node, args);
			return spellCall(path, writer, out);
		}
	}
	// A name kept escaped keeps its call as written: unquoting it rests on the
	// tokenizer reading `url` through the escape.
	const url =
		fn !== "url" ||
		S._inSubstitutedValue ||
		(written !== name && out === written)
			? null
			: minifyUrlFunction(path, writer, node);
	if (url !== null) return url;
	return `${out}(${inner})`;
};

// What may stand before the `=` of an attribute selector's matcher.
const ATTRIBUTE_MATCHERS = new Set(
	[..."~|^$*"].map((one) => one.charCodeAt(0))
);

/**
 * @param {Node} node a node
 * @returns {boolean} whether it is a combinator's delim
 */
const isCombinatorNode = (node) => isCombinator(delimCode(node));

/**
 * Whether a selector's node stands between two compounds: a combinator, or the
 * comma between two selectors.
 * @param {CssPath} path the accessor
 * @param {Node | undefined} node the node, or undefined past an end
 * @returns {boolean} true where no compound holds it
 */
const partsCompounds = (path, node) => {
	if (node === undefined) return true;
	const type = path.type(node);
	return (
		type === NodeType.Whitespace ||
		type === NodeType.Comma ||
		isCombinatorNode(node)
	);
};

/**
 * The name of an identifier or a call.
 * @param {CssPath} path the accessor
 * @param {Node | undefined} node the node, or undefined past an end
 * @returns {string} its lowercase name, or `""` for no name
 */
const nameOf = (path, node) => {
	if (node === undefined) return "";
	const type = path.type(node);
	if (type === NodeType.Ident) return asciiLowercaseName(identName(path, node));
	return type === NodeType.Function ? functionNameOf(node) : "";
};

/**
 * Whether a `[...]` block is an attribute selector: a name, its namespace before
 * it, and an optional matcher, value and case flag (Selectors 4 §6).
 * @param {CssPath} path the accessor
 * @param {Node} block the block
 * @returns {boolean} true when it is one
 */
const isAttributeBlock = (path, block) => {
	const nodes = path
		.children(block)
		.filter((node) => path.type(node) !== NodeType.Whitespace);
	/** @type {(at: number) => boolean} */
	const isName = (at) =>
		at < nodes.length && path.type(nodes[at]) === NodeType.Ident;
	/** @type {(at: number) => number} */
	const code = (at) => (at < nodes.length ? delimCode(nodes[at]) : 0);
	let at = 0;
	if (code(0) === CC_VERTICAL_LINE) {
		at = 1;
	} else if (
		(isName(0) || code(0) === CC_ASTERISK) &&
		code(1) === CC_VERTICAL_LINE &&
		isName(2)
	) {
		at = 2;
	}
	if (!isName(at)) return false;
	at++;
	if (at === nodes.length) return true;
	if (ATTRIBUTE_MATCHERS.has(code(at))) at++;
	if (code(at) !== CC_EQUALS_SIGN) return false;
	at++;
	if (
		!isName(at) &&
		!(at < nodes.length && path.type(nodes[at]) === NodeType.String)
	) {
		return false;
	}
	at++;
	return (
		at === nodes.length ||
		(at === nodes.length - 1 && ["i", "s"].includes(nameOf(path, nodes[at])))
	);
};

/**
 * Whether nodes are one compound selector, each simple selector in it valid.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes the nodes
 * @returns {boolean} true when they are
 */
const isCompound = (path, nodes) => {
	const count = nodes.length;
	/** @type {(at: number) => boolean} */
	const isType = (at) =>
		at < count &&
		(path.type(nodes[at]) === NodeType.Ident ||
			delimCode(nodes[at]) === CC_ASTERISK);
	let at = isType(0) ? 1 : 0;
	if (
		at < count &&
		delimCode(nodes[at]) === CC_VERTICAL_LINE &&
		isType(at + 1)
	) {
		at += 2;
	}
	while (at < count) {
		const node = nodes[at++];
		const type = path.type(node);
		const code = delimCode(node);
		if (code === CC_AMPERSAND) continue;
		if (code === CC_FULL_STOP) {
			if (at === count || path.type(nodes[at++]) !== NodeType.Ident) {
				return false;
			}
		} else if (type === NodeType.Hash) {
			if (!startsName(printedSource(node), 1)) return false;
		} else if (type === NodeType.SimpleBlock) {
			if (blockTokenOf(node) !== "[" || !isAttributeBlock(path, node)) {
				return false;
			}
		} else if (type === NodeType.Colon) {
			if (at < count && path.type(nodes[at]) === NodeType.Colon) at++;
			if (nameOf(path, nodes[at++]) === "") return false;
		} else {
			return false;
		}
	}
	return count !== 0;
};

/**
 * Whether nodes may stand outside the `:is()` holding them: every pseudo in them
 * is one the targets read, and none is a pseudo-element.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes the nodes
 * @returns {boolean} true when they may
 */
const pseudosReadBare = (path, nodes) => {
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		const type = path.type(node);
		if (type === NodeType.Colon) {
			const named = nodes[i + 1];
			const name = nameOf(path, named);
			const called =
				name !== "" && path.type(named) === NodeType.Function ? "(" : "";
			if (
				name === "" ||
				(called === "" && LEGACY_PSEUDO_ELEMENTS.has(name)) ||
				!readsPseudo(`:${name}${called}`)
			) {
				return false;
			}
		} else if (
			(type === NodeType.Function || type === NodeType.SimpleBlock) &&
			!pseudosReadBare(path, path.children(node))
		) {
			return false;
		}
	}
	return true;
};

/**
 * The compound a lone `:is()` holds, where it means the same bare: `:is()`
 * forgives an argument it cannot parse, and a bare compound does not.
 * @param {CssPath} path the accessor
 * @param {Node | undefined} before the node before the colon
 * @param {Node} call the function after it
 * @param {Node | undefined} after the node after the function
 * @returns {Node[] | null} the compound's nodes, or null to keep the `:is()`
 */
const bareCompoundOf = (path, before, call, after) => {
	const inner = trimWhitespace(path, path.children(call));
	if (!isCompound(path, inner) || !pseudosReadBare(path, inner)) return null;
	const leads = partsCompounds(path, before);
	const first = inner[0];
	const named = path.type(first) === NodeType.Ident;
	if (named || delimCode(first) === CC_ASTERISK) {
		// A type or universal only leads a compound, and its namespace must not
		// replace the default one constraining the outer compound.
		if (!leads || inner.some((node) => delimCode(node) === CC_VERTICAL_LINE)) {
			return null;
		}
		// `--name:` opening a rule is a custom property to the engine.
		if (named && identName(path, first).startsWith("--")) return null;
	} else if (delimCode(first) === CC_VERTICAL_LINE) {
		return null;
	}
	// What follows continues the compound, or the two would read as one token.
	return partsCompounds(path, after) ||
		continuesCompound(path, after) ||
		delimCode(/** @type {Node} */ (after)) === CC_AMPERSAND
		? inner
		: null;
};

/**
 * Whether a node opens a simple selector a compound goes on with.
 * @param {CssPath} path the accessor
 * @param {Node | undefined} node the node
 * @returns {boolean} true for a class, an id, an attribute or a pseudo
 */
const continuesCompound = (path, node) => {
	if (node === undefined) return false;
	const type = path.type(node);
	return (
		type === NodeType.Colon ||
		type === NodeType.Hash ||
		(type === NodeType.SimpleBlock && blockTokenOf(node) === "[") ||
		delimCode(node) === CC_FULL_STOP
	);
};

/**
 * Drop the redundant colon of a CSS2 pseudo-element (`::before` is `:before`),
 * and unwrap each `:is()` holding one compound where `unwraps` is set.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes a selector list's nodes
 * @param {boolean} unwraps whether a lone `:is()` goes too
 * @returns {Node[]} the nodes to write
 */
const shortenPseudos = (path, nodes, unwraps) => {
	/** @type {Node[]} */
	const out = [];
	// Past a pseudo-element a compound takes only a few pseudo-classes, which an
	// `:is()` there may hold and a bare compound may not.
	let pastElement = false;
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		if (path.type(node) !== NodeType.Colon) {
			if (partsCompounds(path, node)) pastElement = false;
			out.push(node);
			continue;
		}
		const before = out[out.length - 1];
		const next = nodes[i + 1];
		const second = before !== undefined && path.type(before) === NodeType.Colon;
		if (next !== undefined && path.type(next) === NodeType.Colon) {
			pastElement = true;
			// `:::before` is no selector, and dropping a colon would make it one.
			if (
				second ||
				!LEGACY_PSEUDO_ELEMENTS.has(nameOf(path, nodes[i + 2])) ||
				path.type(nodes[i + 2]) !== NodeType.Ident
			) {
				out.push(node);
			}
			continue;
		}
		const name = nameOf(path, next);
		if (LEGACY_PSEUDO_ELEMENTS.has(name)) pastElement = true;
		const inner =
			unwraps &&
			!pastElement &&
			!second &&
			name === "is" &&
			path.type(next) === NodeType.Function
				? bareCompoundOf(path, before, next, nodes[i + 2])
				: null;
		if (inner === null) {
			out.push(node);
			continue;
		}
		for (const child of inner) out.push(child);
		i++;
	}
	return out;
};

/**
 * Whether the compound a pseudo continues may select a featureless element, which
 * matches no type or universal selector: the `*` before it has to stay.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes the selector's nodes
 * @param {number} at where the pseudo's colon is
 * @returns {boolean} true when the `*` before it has to stay
 */
const selectsFeatureless = (path, nodes, at) => {
	for (let i = at; i < nodes.length && !partsCompounds(path, nodes[i]); i++) {
		const node = nodes[i];
		if (path.type(node) === NodeType.Function) {
			// `:is(:host)` matches the host as its argument does.
			const inner = path.children(node);
			for (let j = 0; j < inner.length; j++) {
				if (
					path.type(inner[j]) === NodeType.Colon &&
					selectsFeatureless(path, inner, j)
				) {
					return true;
				}
			}
		}
		// Two colons in a row open a pseudo-element, which `::host` only names.
		if (
			FEATURELESS_PSEUDO_CLASSES.has(nameOf(path, node)) &&
			path.type(nodes[i - 1]) === NodeType.Colon &&
			(i < 2 || path.type(nodes[i - 2]) !== NodeType.Colon)
		) {
			return true;
		}
	}
	return false;
};

/**
 * Drop the universal selector a compound already implies (`*:before` is
 * `:before`): `*` carries no specificity and matches every element.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes a selector list's nodes
 * @returns {Node[]} the nodes to write
 */
const dropImpliedUniversals = (path, nodes) => {
	/** @type {(node: Node, at: number) => boolean} */
	const implied = (node, at) => {
		if (delimCode(node) !== CC_ASTERISK) return false;
		const next = nodes[at + 1];
		return (
			continuesCompound(path, next) &&
			partsCompounds(path, nodes[at - 1]) &&
			(path.type(next) !== NodeType.Colon ||
				!selectsFeatureless(path, nodes, at + 1))
		);
	};
	return nodes.some(implied)
		? nodes.filter((node, at) => !implied(node, at))
		: nodes;
};

/**
 * Write each pseudo-class the caller named as the class it gave instead. Nothing
 * after a pseudo-element is replaced: a class cannot stand there.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes a selector list's nodes, rewritten in place
 * @returns {void}
 */
const replacePseudoClasses = (path, writer, nodes) => {
	const named = /** @type {Map<string, string>} */ (S._pseudoClasses);
	let pastElement = false;
	for (let i = 0; i < nodes.length; i++) {
		if (partsCompounds(path, nodes[i])) pastElement = false;
		if (path.type(nodes[i]) !== NodeType.Colon) continue;
		const next = nodes[i + 1];
		if (next !== undefined && path.type(next) === NodeType.Colon) {
			pastElement = true;
			i++;
			continue;
		}
		if (next === undefined || path.type(next) !== NodeType.Ident) continue;
		const name = nameOf(path, next);
		if (LEGACY_PSEUDO_ELEMENTS.has(name)) pastElement = true;
		if (pastElement) continue;
		const written = named.get(name);
		if (written === undefined) continue;
		nodes[i] = makeToken(writer, NodeType.Delim, ".", nodes[i]);
		nodes[i + 1] = makeToken(
			writer,
			NodeType.Ident,
			escapeIdentifier(written),
			next
		);
	}
};

/**
 * Rewrite a selector list's nodes: pseudo-elements and lone `:is()`s shortened,
 * what the target does not read lowered, each named pseudo-class written as its
 * class, and last the universals a compound implies.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the list's nodes
 * @param {boolean} shortens whether the list may be shortened
 * @param {boolean} lowers whether it is a rule's own
 * @returns {Node[]} the nodes to write
 */
const rewriteSelector = (path, writer, nodes, shortens, lowers) => {
	const shorter = shortens && S._transforms.shortenSelectors;
	// Before an `:is()` is read as well as after: `*:is(a)` is `a`, and
	// `:is(*).b` is `.b`.
	let out = shorter ? dropImpliedUniversals(path, nodes) : nodes;
	if (out.some((node) => path.type(node) === NodeType.Colon)) {
		if (shorter) out = shortenPseudos(path, out, true);
		if (lowers) {
			out = /** @type {import("./syntax-lowering-plugin")} */ (
				S._lowering
			).selectorNodes(path, writer, out);
		}
		// `@scope` takes selectors, and no other at-rule header does.
		if (S._pseudoClasses !== null && !S._inAtRulePrelude) {
			out = [...out];
			replacePseudoClasses(path, writer, out);
		}
	}
	return shorter && out !== nodes ? dropImpliedUniversals(path, out) : out;
};
/**
 * The selectors of a list, each as its nodes.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes the list's nodes
 * @returns {Node[][]} the selectors, in order
 */
const selectorsOf = (path, nodes) => {
	/** @type {Node[][]} */
	const list = [[]];
	for (const node of nodes) {
		if (path.type(node) === NodeType.Comma) list.push([]);
		else list[list.length - 1].push(node);
	}
	return list;
};

/**
 * The nodes of a list of selectors, a comma between each two.
 * @param {PrintContext} writer the print context
 * @param {Node[][]} list the selectors
 * @param {Node} from the node a comma is made from
 * @returns {Node[]} the nodes
 */
const listSelectors = (writer, list, from) => {
	/** @type {Node[]} */
	const nodes = [];
	for (let i = 0; i < list.length; i++) {
		if (i !== 0) nodes.push(makeToken(writer, NodeType.Comma, ",", from));
		for (const node of list[i]) nodes.push(node);
	}
	return nodes;
};

/**
 * Order values and drop each one written twice, by a key each has.
 * @template T
 * @param {T[]} values the values
 * @param {string[]} keys each value's key
 * @returns {T[] | null} the values to write, or null where they stand in order
 */
const orderByKey = (values, keys) => {
	// Strictly increasing answers both questions the common case turns on: every
	// selector distinct, and already in order.
	let at = 1;
	while (at < keys.length && compareSelectors(keys[at - 1], keys[at]) < 0) at++;
	if (at >= keys.length) return null;
	return keys
		.map((_, i) => i)
		.sort((a, b) => compareSelectors(keys[a], keys[b]))
		.filter((one, i, order) => i === 0 || keys[one] !== keys[order[i - 1]])
		.map((i) => values[i]);
};

/**
 * Whether nodes name a class or an id `unusedSymbols` names, outside any call.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes a selector's nodes
 * @returns {boolean} true when they do
 */
const namesUnusedSymbol = (path, nodes) => {
	const unused = /** @type {Set<string>} */ (S._unusedSymbols);
	return nodes.some((node, i) => {
		const type = path.type(node);
		return type === NodeType.Hash
			? unused.has(/** @type {string} */ (path.value(node)))
			: type === NodeType.Ident &&
					i !== 0 &&
					delimCode(nodes[i - 1]) === CC_FULL_STOP &&
					unused.has(identName(path, node));
	});
};

/**
 * Whether a selector needs a pseudo only an engine no target is reads. A
 * forgiving `:is()` needs one only where each of its arguments does.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes a selector's nodes
 * @returns {boolean} true when no target reads it
 */
const needsGoneEngine = (path, nodes) => {
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		const type = path.type(node);
		if (type === NodeType.Function) {
			const inner = path.children(node);
			const name = functionNameOf(node);
			const forgives =
				(name === "is" || name === "where") &&
				i !== 0 &&
				path.type(nodes[i - 1]) === NodeType.Colon;
			if (
				forgives
					? selectorsOf(path, inner).every((one) => needsGoneEngine(path, one))
					: needsGoneEngine(path, inner)
			) {
				return true;
			}
		}
		if (type !== NodeType.Colon) continue;
		const prefix = VENDOR_PREFIX.exec(nameOf(path, nodes[i + 1]));
		if (prefix !== null && !prefixIsLive(prefix[1])) return true;
	}
	return false;
};

/**
 * Put a rule's selectors in one order, each written once, and drop the ones
 * `unusedSymbols` names; a list nothing reads marks its rule as unused.
 * @param {CssPath} path the accessor positioned on the rule
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the prelude's nodes
 * @returns {Node[]} the nodes to write
 */
const settleSelectorList = (path, writer, nodes) => {
	let list = selectorsOf(path, nodes);
	let changed = false;
	if (
		S._transforms.shortenSelectors &&
		list.length > 1 &&
		// Moved to the front, it would make the invalid list an at-rule.
		nodes.every((node) => path.type(node) !== NodeType.AtKeyword)
	) {
		// WHY: an order needs something to order by, and sorted selectors compress
		// best as they are written, so each selector's tokens make its key.
		const keys = list.map((selector) => {
			const parts = selector.map((node) => writer.get(node));
			foldPseudoNames(parts);
			return join(parts, false, TRIM_COMBINATORS);
		});
		const ordered = orderByKey(list, keys);
		if (ordered !== null) {
			list = ordered;
			changed = true;
		}
	}
	const unused = /** @type {Set<Node>} */ (S._unusedRules);
	if (
		S._transforms.removeDeadRules &&
		S._prefixBrowsers !== null &&
		list.every((selector) => needsGoneEngine(path, selector))
	) {
		unused.add(path.node);
	} else if (S._unusedSymbols !== null) {
		const kept = list.filter((selector) => !namesUnusedSymbol(path, selector));
		// Marked rather than dropped here: the rule's own printer takes it out, the
		// same way it takes out one whose block ends up empty.
		if (kept.length === 0) {
			unused.add(path.node);
		} else if (kept.length !== list.length) {
			list = kept;
			changed = true;
		}
	}
	return changed ? listSelectors(writer, list, path.node) : nodes;
};

/**
 * Write each `from` and `100%` of a keyframe's selectors as its shorter half:
 * CSS Animations 1 §4 gives `from` and `to` as `0%` and `100%`.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the prelude's nodes, rewritten in place
 * @returns {void}
 */
const shortenKeyframeSelectors = (path, writer, nodes) => {
	/** @type {(at: number, step: number) => boolean} */
	const partsSelectors = (at, step) => {
		while (at in nodes && path.type(nodes[at]) === NodeType.Whitespace) {
			at += step;
		}
		return !(at in nodes) || path.type(nodes[at]) === NodeType.Comma;
	};
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		// Beside another component either is part of an invalid selector.
		if (!partsSelectors(i - 1, -1) || !partsSelectors(i + 1, 1)) continue;
		if (path.type(node) === NodeType.Percentage) {
			if (numberOf(writer, node) === 100) {
				nodes[i] = makeToken(writer, NodeType.Ident, "to", node);
			}
		} else if (nameOf(path, node) === "from") {
			nodes[i] = makeToken(writer, NodeType.Percentage, "0%", node);
		}
	}
};

/**
 * Settle a qualified rule's prelude before it prints.
 * @param {CssPath} path the accessor positioned on the rule
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const settleSelectors = (path, writer) => {
	const node = path.node;
	const written = path.children(node);
	let nodes = written;
	if (isKeyframeRule(path)) {
		if (!S._transforms.shortenSelectors) return;
		nodes = [...written];
		shortenKeyframeSelectors(path, writer, nodes);
	} else {
		nodes = rewriteSelector(path, writer, nodes, true, S._lowering !== null);
		nodes = settleSelectorList(path, writer, nodes);
	}
	if (nodes !== written) replaceChildren(node, nodes);
};

/**
 * Whether a node is a `(...)` group, the one operand a condition's passes read.
 * @param {CssPath} path the accessor
 * @param {Node} node a node
 * @returns {boolean} true for a `(...)` block
 */
const isConditionGroup = (path, node) =>
	path.type(node) === NodeType.SimpleBlock && blockTokenOf(node) === "(";

/**
 * @param {CssPath} path the accessor
 * @param {Node} node an ident
 * @returns {string} what it spells, escapes resolved
 */
const identName = (path, node) => /** @type {string} */ (path.value(node));

/**
 * The word joining two operands of a condition that a node is.
 * @param {CssPath} path the accessor
 * @param {Node} node a node
 * @returns {string} `and` or `or`, or `""` for any other node
 */
const conditionJoiner = (path, node) => {
	if (path.type(node) !== NodeType.Ident) return "";
	const name = asciiLowercaseName(identName(path, node));
	return name === "and" || name === "or" ? name : "";
};

/**
 * The operands of a condition joined by one word throughout, as CSS Conditional 3
 * §3 asks, with the word before each. Null where a node holds anything else, or
 * a comment alone parts a word from its group: `keepKeywordComments` keeps those.
 * @param {CssPath} path the accessor
 * @param {Node} holder the rule or `(...)` block holding the condition
 * @returns {{ joiner: string, groups: Node[], joiners: Node[] } | null} the chain
 */
const conditionChain = (path, holder) => {
	/** @type {Node[]} */
	const groups = [];
	/** @type {Node[]} */
	const joiners = [];
	let joiner = "";
	let joined = 0;
	const count = path.childCount(holder);
	for (let i = 0; i < count; i++) {
		const node = path.child(i, holder);
		if (path.type(node) === NodeType.Whitespace) {
			joined = 0;
			continue;
		}
		if (groups.length === joiners.length) {
			if (joined !== 0 || !isConditionGroup(path, node)) return null;
			groups.push(node);
			continue;
		}
		const word = conditionJoiner(path, node);
		if (word === "" || (joiner !== "" && joiner !== word)) return null;
		joiner = word;
		joined = node;
		joiners.push(node);
	}
	return groups.length === joiners.length + 1
		? { joiner, groups, joiners }
		: null;
};

/**
 * The group a group holds and nothing else: `(X)` in `((X))`.
 * @param {CssPath} path the accessor
 * @param {Node} group a `(...)` block
 * @returns {Node} the group in it, or `0` where it holds anything else
 */
const onlyGroup = (path, group) => {
	let only = 0;
	const count = path.childCount(group);
	for (let i = 0; i < count; i++) {
		const node = path.child(i, group);
		if (path.type(node) === NodeType.Whitespace) {
			continue;
		}
		if (only !== 0 || !isConditionGroup(path, node)) return 0;
		only = node;
	}
	return only;
};

/**
 * The innermost of the groups holding nothing but one another.
 * @param {CssPath} path the accessor
 * @param {Node} group a `(...)` block
 * @returns {Node} the innermost one, `group` itself where it holds more
 */
const innermostGroup = (path, group) => {
	let inner = group;
	for (
		let next = onlyGroup(path, inner);
		next !== 0;
		next = onlyGroup(path, inner)
	) {
		inner = next;
	}
	return inner;
};

/**
 * Whether a `(...)` block holds a condition in turn, not a declaration's tokens:
 * a group or a `not` leads it.
 * @param {CssPath} path the accessor
 * @param {Node} group the `(...)` block
 * @returns {boolean} true when it holds a condition
 */
const holdsCondition = (path, group) => {
	const count = path.childCount(group);
	for (let i = 0; i < count; i++) {
		const node = path.child(i, group);
		if (path.type(node) === NodeType.Whitespace) continue;
		return (
			isConditionGroup(path, node) ||
			(path.type(node) === NodeType.Ident &&
				asciiCaseInsensitiveMatch(identName(path, node), "not"))
		);
	}
	return false;
};

/**
 * What a condition's nodes say, equal for two saying the same: each token's
 * spelling, and the whitespace between two where it is a token of its own.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node} holder the block or function holding the nodes
 * @param {number} from the first child to read
 * @param {boolean} media whether it is a media or container feature, whose names match in any case
 * @returns {string} the key
 */
const conditionKey = (path, writer, holder, from, media) => {
	let key = "";
	let gap = false;
	// The `:` or the comparison of a feature takes whitespace beside it.
	let bare = true;
	let named = !isConditionGroup(path, holder);
	// The words of a condition match in any case, as a feature's name does.
	const folds = media || (!named && holdsCondition(path, holder));
	const count = path.childCount(holder);
	for (let i = from; i < count; i++) {
		const node = path.child(i, holder);
		const type = path.type(node);
		if (type === NodeType.Whitespace) {
			gap = true;
			continue;
		}
		const parts =
			!named && (type === NodeType.Colon || (media && type === NodeType.Delim));
		if (gap && !bare && !parts) key += " ";
		gap = false;
		bare = parts;
		if (type === NodeType.Colon) named = true;
		if (type === NodeType.Function) {
			key += `${asciiLowercaseName(path.name(node))}(${conditionKey(path, writer, node, 0, media)})`;
		} else if (type === NodeType.SimpleBlock) {
			key += `${blockTokenOf(node)}${conditionKey(path, writer, node, 0, media)}\0`;
		} else {
			const text = writer.get(node);
			key += `${
				folds && type === NodeType.Ident && !text.startsWith("--")
					? asciiLowercaseName(text)
					: text
			}\0`;
		}
	}
	return key;
};

/**
 * Drop an operand a condition already states. `(A) and (A)` is `(A)` and so is
 * `(A) or (A)`, whatever `A` is: a chain mixing the two is invalid, and dropping
 * an operand of it could leave a valid one.
 * @param {CssPath} path the accessor positioned on the rule
 * @param {PrintContext} writer the print context
 * @param {boolean} media whether it is a media or container condition
 * @returns {void}
 */
const dropRepeatedConditions = (path, writer, media) => {
	const node = path.node;
	const count = path.childCount(node);
	let joiner = "";
	for (let i = 0; i < count; i++) {
		const child = path.child(i, node);
		const word = conditionJoiner(path, child);
		if (word === "") continue;
		if (joiner !== "" && joiner !== word) return;
		// A comment kept between the two is what WebKit reads the condition by.
		if (i + 1 < count && isConditionGroup(path, path.child(i + 1, node))) {
			return;
		}
		joiner = word;
	}
	if (joiner === "") return;
	/** @type {Set<string>} */
	const stated = new Set();
	/** @type {Set<Node>} */
	const dropped = new Set();
	let word = 0;
	for (let i = 0; i < count; i++) {
		const child = path.child(i, node);
		if (path.type(child) === NodeType.Whitespace) {
			continue;
		}
		if (conditionJoiner(path, child) !== "") {
			word = child;
			continue;
		}
		// Only a group is an operand compared whole; a bare `not` is part of one.
		if (!isConditionGroup(path, child)) break;
		const key = conditionKey(
			path,
			writer,
			innermostGroup(path, child),
			0,
			media
		);
		if (stated.has(key)) dropped.add(word).add(child);
		stated.add(key);
	}
	dropChildren(path, node, dropped);
};

/**
 * What a `(<property>:<value>)` group tests.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node} group the `(...)` block
 * @returns {{ property: string, value: string, keyword: string } | null} the property, its value's key and the value where it is one keyword, all lowercase, or null for no declaration
 */
const testedDeclaration = (path, writer, group) => {
	let property = "";
	let keyword = "";
	let values = 0;
	let from = -1;
	const count = path.childCount(group);
	for (let i = 0; i < count; i++) {
		const node = path.child(i, group);
		const type = path.type(node);
		if (type === NodeType.Whitespace) continue;
		if (property === "") {
			if (type !== NodeType.Ident) return null;
			property = toLowerCaseIfNeeded(identName(path, node));
		} else if (from === -1) {
			if (type !== NodeType.Colon) return null;
			from = i + 1;
		} else {
			values++;
			keyword =
				values === 1 && type === NodeType.Ident
					? toLowerCaseIfNeeded(identName(path, node))
					: "";
		}
	}
	return from === -1
		? null
		: {
				property,
				value: toLowerCaseIfNeeded(
					conditionKey(path, writer, group, from, false)
				),
				keyword
			};
};

/**
 * Drop the tests of an `or` chain asking for a vendor spelling where the same
 * test of the standard spelling stands beside it and no target needs the vendor
 * one: a target reading it either reads the other too or needs it.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node} holder the rule or `(...)` block holding the condition
 * @returns {void}
 */
const dropDeadPrefixedTests = (path, writer, holder) => {
	const chain = conditionChain(path, holder);
	if (chain === null || chain.joiner !== "or") return;
	const { groups, joiners } = chain;
	const tests = groups.map((group) => testedDeclaration(path, writer, group));
	/** @type {Set<string>} */
	const stated = new Set();
	for (const test of tests) {
		if (test !== null) stated.add(`${test.property}:${test.value}`);
	}
	/** @type {Set<Node>} */
	const dropped = new Set();
	let kept = false;
	for (let i = 0; i < groups.length; i++) {
		const test = tests[i];
		if (test !== null) {
			const { property, value, keyword } = test;
			const vendor = VENDOR_PREFIX.exec(property);
			const base = vendor === null ? "" : property.slice(vendor[1].length);
			// A vendor spelling of a value stands beside the keyword it spells.
			const spellings = getPrefixedValues().get(property);
			const spelled =
				spellings === undefined || keyword === ""
					? undefined
					: prefixedValueKeyword(spellings, keyword);
			if (
				(vendor !== null &&
					stated.has(`${base}:${value}`) &&
					prefixedPropertyRemovable(base, property)) ||
				(spelled !== undefined &&
					stated.has(`${property}:${spelled}\0`) &&
					prefixRemovable(
						/** @type {Map<string, [string, number][]>} */ (spellings),
						spelled,
						keyword
					))
			) {
				dropped.add(groups[i]);
				// The word before it goes too, or after it where nothing is before.
				if (i > 0 || joiners.length > 0) dropped.add(joiners[kept ? i - 1 : i]);
				continue;
			}
		}
		kept = true;
	}
	dropChildren(path, holder, dropped);
};

/**
 * Simplify a `(...)` group of a `@supports` condition: its dead vendor tests go,
 * and so does its pair where it holds one group alone.
 * @param {CssPath} path the accessor positioned on the block
 * @param {PrintContext} writer the print context holding its children's texts
 * @returns {void}
 */
const settleSupportsGroup = (path, writer) => {
	if (
		!S._inSupportsPrelude ||
		S._inSupportsSelector ||
		!S._transforms.shortenMediaQueries ||
		S._within[NodeType.Declaration] !== 0
	) {
		return;
	}
	const node = path.node;
	const parent = /** @type {Node} */ (path.parent);
	if (
		!isConditionGroup(path, node) ||
		!holdsCondition(path, node) ||
		(path.type(parent) !== NodeType.AtRule &&
			!(isConditionGroup(path, parent) && holdsCondition(path, parent)))
	) {
		return;
	}
	if (S._prefixBrowsers !== null) dropDeadPrefixedTests(path, writer, node);
	// One settled before this did the same, so its text has no pair of its own.
	const inner = onlyGroup(path, node);
	if (inner !== 0) replaceChildren(node, path.children(inner));
};

/**
 * Drop the pair around a `@supports` condition that is one group of groups. A
 * test of a declaration keeps its own, which the grammar asks for.
 * @param {CssPath} path the accessor positioned on the rule
 * @returns {void}
 */
const dropOuterSupportsParens = (path) => {
	const node = path.node;
	const chain = conditionChain(path, node);
	if (chain === null || chain.groups.length !== 1) return;
	const [group] = chain.groups;
	const inner = innermostGroup(path, group);
	if (conditionChain(path, inner) === null) return;
	/** @type {Node[]} */
	const nodes = [];
	for (const child of path.children(node)) {
		if (child !== group) nodes.push(child);
		else for (const one of path.children(inner)) nodes.push(one);
	}
	replaceChildren(node, nodes);
};

/**
 * @param {CssPath} path the accessor
 * @param {Node} holder the rule or block holding nodes
 * @param {Set<Node>} dropped the ones to take out of it
 * @returns {void}
 */
const dropChildren = (path, holder, dropped) => {
	if (dropped.size === 0) return;
	replaceChildren(
		holder,
		path.children(holder).filter((node) => !dropped.has(node))
	);
};

/**
 * Where the media query of an at-rule's prelude starts: a `@media` one leads it,
 * an `@import`'s follows the URL, `layer` and `supports()`, a `@custom-media`
 * one its name.
 * @param {CssPath} path the accessor
 * @param {Node[]} nodes the prelude's nodes
 * @param {string} name the at-rule's name
 * @returns {number} the query's first node, or -1 for no query
 */
const mediaQueryStart = (path, nodes, name) => {
	if (name === "media") return 0;
	const importing = name === "import";
	if (!importing && name !== "custom-media") return -1;
	// 0: the URL or the name is next, 1: a `layer`, 2: a `supports()`.
	let expecting = 0;
	for (let i = 0; i < nodes.length; i++) {
		const type = path.type(nodes[i]);
		if (type === NodeType.Whitespace) continue;
		const word = nameOf(path, nodes[i]);
		const called = type === NodeType.Function;
		if (expecting === 0) {
			// Without a URL first the import is invalid, and so is its query.
			if (
				importing &&
				type !== NodeType.String &&
				type !== NodeType.Url &&
				!(called && (word === "url" || word === "src"))
			) {
				return -1;
			}
			expecting = importing ? 1 : 3;
		} else if (expecting === 1 && word === "layer") {
			expecting = 2;
		} else if (expecting !== 3 && called && word === "supports") {
			expecting = 3;
		} else {
			return i;
		}
	}
	return -1;
};

/**
 * Drop the media type a query names for nothing: `all and (...)` matches exactly
 * what `(...)` alone does (Media Queries 4 §2.1). A `not` or `only` before it
 * makes another query, and `all` on its own is the whole one.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the query list's nodes
 * @param {Set<Node>} dropped where each node to drop goes
 * @returns {void}
 */
const dropImpliedMediaType = (path, writer, nodes, dropped) => {
	// The start, and again after every comma, opens a query.
	let opening = true;
	for (let i = 0; i < nodes.length; i++) {
		const type = path.type(nodes[i]);
		if (type === NodeType.Whitespace) continue;
		const opened = opening;
		opening = type === NodeType.Comma;
		if (!opened || wordOf(path, writer, nodes[i]) !== "all") continue;
		// The `and` joining the type to a condition; with none, the type is the
		// query. A comment kept right after it is what WebKit reads it by.
		let next = i + 1;
		while (
			next < nodes.length &&
			path.type(nodes[next]) === NodeType.Whitespace
		) {
			next++;
		}
		if (
			next < nodes.length &&
			wordOf(path, writer, nodes[next]) === "and" &&
			(next + 1 === nodes.length || !isConditionGroup(path, nodes[next + 1]))
		) {
			for (let at = i; at <= next; at++) dropped.add(nodes[at]);
		}
	}
};

/**
 * A `(<feature><comparison><value>)` group's three parts, where its comparison
 * is an inequality and its value holds no block, call or other comparison.
 * @param {CssPath} path the accessor
 * @param {Node} node a node of a condition
 * @returns {{ feature: Node, code: number, comparison: Node[], value: Node[] } | null} the parts, or null for another node
 */
const rangeTestOf = (path, node) => {
	if (!isConditionGroup(path, node)) return null;
	const nodes = trimWhitespace(path, path.children(node));
	if (nodes.length === 0 || path.type(nodes[0]) !== NodeType.Ident) return null;
	let at = 1;
	while (at < nodes.length && path.type(nodes[at]) === NodeType.Whitespace) {
		at++;
	}
	const code = at < nodes.length ? delimCode(nodes[at]) : 0;
	if (code !== CC_LESS_THAN_SIGN && code !== CC_GREATER_THAN_SIGN) return null;
	const comparison = [nodes[at++]];
	if (at < nodes.length && delimCode(nodes[at]) === CC_EQUALS_SIGN) {
		comparison.push(nodes[at++]);
	}
	const value = trimWhitespace(path, nodes.slice(at));
	return value.length === 0 ||
		value.some((one) => {
			const type = path.type(one);
			const delim = delimCode(one);
			return (
				type === NodeType.Function ||
				type === NodeType.SimpleBlock ||
				delim === CC_LESS_THAN_SIGN ||
				delim === CC_GREATER_THAN_SIGN
			);
		})
		? null
		: { feature: nodes[0], code, comparison, value };
};

/**
 * Collapse an `and` of two one-sided ranges on one feature into the interval
 * that says the same: `(width>=1px) and (width<=2px)` is `(1px<=width<=2px)`.
 * @param {CssPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {Node[]} nodes the condition's nodes
 * @param {Set<Node>} dropped where each node to drop goes
 * @returns {void}
 */
const collapseRangeInterval = (path, writer, nodes, dropped) => {
	const filled = nodes.filter(
		(node) => path.type(node) !== NodeType.Whitespace && !dropped.has(node)
	);
	for (let i = 0; i + 2 < filled.length; i++) {
		if (conditionJoiner(path, filled[i + 1]) !== "and") continue;
		// A comment kept right after the word is what WebKit reads it by.
		if (nodes[nodes.indexOf(filled[i + 1]) + 1] === filled[i + 2]) continue;
		const left = rangeTestOf(path, filled[i]);
		if (left === null) continue;
		const right = rangeTestOf(path, filled[i + 2]);
		if (
			right === null ||
			// One has to bound it from below and the other from above.
			left.code === right.code ||
			nameOf(path, left.feature) !== nameOf(path, right.feature)
		) {
			continue;
		}
		const lower = left.code === CC_GREATER_THAN_SIGN ? left : right;
		const upper = lower === left ? right : left;
		const turned = [
			makeToken(writer, NodeType.Delim, "<", lower.comparison[0]),
			...lower.comparison.slice(1)
		];
		replaceChildren(filled[i], [
			...lower.value,
			...turned,
			left.feature,
			...upper.comparison,
			...upper.value
		]);
		writer.printedAs(
			filled[i],
			getPrinter().minifiedCondition(filled[i], writer)
		);
		dropped.add(filled[i + 1]).add(filled[i + 2]);
		i += 2;
	}
};

/**
 * Drop what a `@media`, `@container`, `@supports`, `@import` or `@custom-media`
 * condition says for nothing.
 * @param {CssPath} path the accessor positioned on the rule
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const settleCondition = (path, writer) => {
	if (!S._transforms.shortenMediaQueries) return;
	const node = path.node;
	const name = atKeywordOf(node);
	const supports = asciiCaseInsensitiveMatch(name, "supports");
	if (supports || name === "media" || name === "container") {
		dropRepeatedConditions(path, writer, !supports);
	}
	if (supports) {
		if (S._prefixBrowsers !== null) dropDeadPrefixedTests(path, writer, node);
		dropOuterSupportsParens(path);
		return;
	}
	const nodes = path.children(node);
	const start = name === "container" ? 0 : mediaQueryStart(path, nodes, name);
	if (start === -1) return;
	const query = nodes.slice(start);
	/** @type {Set<Node>} */
	const dropped = new Set();
	// A `@container` query leads with a container's name, which is the author's.
	if (name !== "container") dropImpliedMediaType(path, writer, query, dropped);
	if ((S._targetAllows & ALLOWS_RANGE_SPELLING) !== 0) {
		collapseRangeInterval(path, writer, query, dropped);
	}
	dropChildren(path, node, dropped);
};

/**
 * Lower the media queries an at-rule's printed prelude parts hold, in place.
 * @param {CssPath} path the accessor positioned on the at-rule
 * @param {string[]} parts the prelude's printed parts, the at-keyword first
 * @returns {void}
 */
const lowerQueryParts = (path, parts) => {
	// A `@container` query is itself newer than the range spelling, so a target
	// that reads one reads the other and there is nothing to lower.
	if (S._lowering === null || (S._targetAllows & ALLOWS_RANGE_SPELLING) !== 0) {
		return;
	}
	const name = atKeywordOf(path.node);
	const start =
		name === "media"
			? 1
			: name === "import"
				? importMediaStart(parts)
				: name === "custom-media"
					? customMediaStart(parts)
					: -1;
	if (start === -1) return;
	const query = parts.splice(start);
	query.unshift("");
	keepKeywordComments(query);
	S._lowering.mediaQueryParts(query);
	for (let i = 1; i < query.length; i++) parts.push(query[i]);
};

/**
 * Whether a declaration's value is one component, as `valueComponents` splits
 * it, answered off its flags where it printed from the memo.
 * @param {CssPath | PrintedBlock} path the accessor
 * @param {Node} node the declaration
 * @param {PrintContext | PrintedBlock} writer the print context (children's printed text)
 * @returns {boolean} true when it is one component
 */
const isSingleValue = (path, node, writer) => {
	if (path instanceof PrintedBlock || writer instanceof PrintedBlock) {
		const text = writer.get(node);
		const colon = text.indexOf(":");
		return (
			splitPrintedComponents(
				text.slice(colon + 1, printedValueEnd(text, colon))
			).length === 1
		);
	}
	const flags = T._flags[node];
	if ((flags & FLAG_MEMO_PRINTED) !== 0) {
		return (flags & FLAG_SINGLE_VALUE) !== 0;
	}
	return valueComponents(path, node, writer).length === 1;
};

/**
 * Fold a longhand into the shorthand of its own family standing directly before
 * it, where the merged spelling is shorter than the two declarations. Adjacent
 * only: anything between them is read between them, so folding would move what
 * it wrote past it.
 * @param {CssPath | PrintedBlock} path the accessor
 * @param {Node[]} items the block's children
 * @param {string[]} texts their printed text, rewritten in place
 * @param {Set<number>} superseded the indices already dropped, added to here
 * @param {PrintContext | PrintedBlock} writer the print context holding what each item printed
 * @returns {void}
 */
const foldFollowingLonghands = (path, items, texts, superseded, writer) => {
	// A legacy alias the prefix pass drops below prints nothing, so nothing
	// stands where it stood.
	const dropsWithPrefix = vendorCopyDrops(texts, superseded);
	// One a target needs stays its own, as a print of the property would add it.
	const needed = neededVendorCopies(texts, (at) => superseded.has(at));
	// Each declaration's property, read once: the walk back from every longhand
	// asks again of the ones before it, and a fold keeps the property it rewrites.
	/** @type {(string | undefined)[]} */
	const properties = [];
	// The number `declarationTable` gives each, or -1 for one it does not name.
	/** @type {number[]} */
	const ids = [];
	const table = declarationTable();
	/**
	 * The property a declaration sets, read through `canonicalProperty`.
	 * @param {number} at the declaration's index
	 * @returns {string} its property
	 */
	const propertyAt = (at) => {
		let property = properties[at];
		if (property === undefined) {
			const own = ownSpellingId(items[at], texts[at], writer);
			const printed =
				own >= 0
					? table.names[own]
					: printedProperty(texts[at], texts[at].indexOf(":"));
			const id = own >= 0 ? own : table.ids.get(printed);
			if (id === undefined) {
				property = printed;
				ids[at] = -1;
			} else {
				ids[at] = table.canonical[id];
				property = table.names[ids[at]];
			}
			properties[at] = property;
		}
		return property;
	};
	/**
	 * Whether two declarations must keep their order, as `orderMatters` reads it.
	 * @param {number} a a declaration's index, its property already read
	 * @param {number} b another's
	 * @returns {boolean} true when the two must keep their order
	 */
	const orderMattersAt = (a, b) => {
		const property = propertyAt(b);
		return ids[a] !== -1 && ids[b] !== -1
			? orderMattersById(table, ids[a], ids[b])
			: orderMatters(/** @type {string} */ (properties[a]), property);
	};
	// A fold too long to pay may pay once a later one has grown the shorthand, so
	// what declined is asked again after one. Each round folds at least one.
	for (let again = true; again;) {
		again = false;
		let shorthand = -1;
		let declined = false;
		for (let i = 0; i < items.length; i++) {
			// A dropped declaration prints nothing, so nothing stands where it stood.
			if (texts[i].length === 0 || superseded.has(i)) continue;
			if (path.type(items[i]) !== NodeType.Declaration) {
				shorthand = -1;
				continue;
			}
			if (dropsWithPrefix(i)) {
				// For good: a fold below rewrites the write it is dead beside.
				superseded.add(i);
				continue;
			}
			if (
				shorthand !== -1 &&
				!needed.has(i) &&
				foldIntoEarlier(
					path,
					items,
					texts,
					superseded,
					i,
					dropsWithPrefix,
					propertyAt,
					orderMattersAt
				)
			) {
				superseded.add(i);
				if (declined) again = true;
				continue;
			}
			if (shorthand !== -1) declined = true;
			shorthand = i;
		}
	}
};

// Every property some shorthand sets, so a declaration that is none returns
// before walking back for one.
/** @type {Set<string> | null} */
let anyLonghand = null;

/**
 * Fold a longhand into the nearest earlier declaration of its family that takes
 * it, past declarations neither can interact with, so moving its write up past
 * them changes nothing they set.
 * @param {CssPath | PrintedBlock} path the accessor
 * @param {Node[]} items the block's children
 * @param {string[]} texts their printed text, rewritten in place
 * @param {Set<number>} superseded the indices already dropped
 * @param {number} from the longhand's index
 * @param {(at: number) => boolean} drops whether a declaration is dropped later
 * @param {(at: number) => string} propertyAt the property a declaration sets, read through `canonicalProperty`
 * @param {(a: number, b: number) => boolean} orderMattersAt `orderMatters` of two declarations' properties, the first already read
 * @returns {boolean} true when it was folded into one before it
 */
const foldIntoEarlier = (
	path,
	items,
	texts,
	superseded,
	from,
	drops,
	propertyAt,
	orderMattersAt
) => {
	if (anyLonghand === null) {
		anyLonghand = new Set();
		for (const longhands of getShorthandLonghands().values()) {
			for (const longhand of longhands) anyLonghand.add(longhand);
		}
	}
	const property = propertyAt(from);
	const bare =
		property.charCodeAt(0) === CC_HYPHEN_MINUS
			? property.replace(VENDOR_ITEM_PREFIX_RE, "")
			: property;
	if (!anyLonghand.has(bare)) {
		return false;
	}
	for (let at = from - 1; at >= 0; at--) {
		if (texts[at].length === 0 || superseded.has(at)) continue;
		if (path.type(items[at]) !== NodeType.Declaration) return false;
		if (drops(at)) continue;
		if (orderMattersAt(from, at)) {
			return foldInto(path, items, texts, at, from);
		}
	}
	return false;
};

/**
 * @param {CssPath | PrintedBlock} path the accessor
 * @param {Node[]} items the block's children
 * @param {string[]} texts their printed text, rewritten in place
 * @param {number} at the shorthand's index
 * @param {number} from the longhand's index
 * @returns {boolean} true when the two were folded into one
 */
const foldInto = (path, items, texts, at, from) => {
	if (importantIn(path, items[at]) !== importantIn(path, items[from])) {
		return false;
	}
	const shorthandText = texts[at];
	const longhandText = texts[from];
	// Both are printed declarations, `name:` first, the name never empty.
	const shorthandColon = shorthandText.indexOf(":");
	const longhandColon = longhandText.indexOf(":");
	const property = printedProperty(shorthandText, shorthandColon);
	const lines = GRID_PLACEMENT_SLOTS.get(property);
	if (lines !== undefined) {
		const folded = foldGridLine(
			lines,
			// As written: a line's name is the author's, and case-sensitive.
			shorthandText.slice(
				shorthandColon + 1,
				printedValueEnd(shorthandText, shorthandColon)
			),
			printedProperty(longhandText, longhandColon),
			longhandText.slice(
				longhandColon + 1,
				printedValueEnd(longhandText, longhandColon)
			)
		);
		if (folded === null) return false;
		const important = importantIn(path, items[at]) ? IMPORTANT : "";
		const text = `${property}:${folded}${important};`;
		if (text.length >= shorthandText.length + longhandText.length) return false;
		texts[at] = text;
		return true;
	}
	if (
		property === "font" &&
		printedProperty(longhandText, longhandColon) === "line-height"
	) {
		// As written: a family name keeps its case, which engines report back.
		const folded = foldFontLineHeight(
			shorthandText.slice(
				shorthandColon + 1,
				printedValueEnd(shorthandText, shorthandColon)
			),
			printedValue(longhandText, longhandColon)
		);
		if (folded === null) return false;
		const important = importantIn(path, items[at]) ? IMPORTANT : "";
		texts[at] = `font:${folded}${important};`;
		return true;
	}
	const sides = BOX_LONGHANDS.get(property) || PAIR_LONGHANDS.get(property);
	if (sides === undefined) {
		// A lowering wrote each slot the target does not read apart.
		if (
			path instanceof PrintedBlock &&
			!shorthandSlotsReadable(property) &&
			printedProperty(longhandText, longhandColon) !== "text-decoration-line"
		) {
			return false;
		}
		// As written: a value's names keep their case, so it is not lowercased.
		const folded = foldIntoSlots(
			property,
			shorthandText.slice(
				shorthandColon + 1,
				printedValueEnd(shorthandText, shorthandColon)
			),
			printedProperty(longhandText, longhandColon),
			longhandText.slice(
				longhandColon + 1,
				printedValueEnd(longhandText, longhandColon)
			)
		);
		if (folded === null) return false;
		// Never longer: each slot's value is written once, its name no more.
		const important = importantIn(path, items[at]) ? IMPORTANT : "";
		texts[at] = `${property}:${folded}${important};`;
		return true;
	}
	const slot = sides.indexOf(printedProperty(longhandText, longhandColon));
	if (slot === -1) return false;
	const shorthandValue = printedValue(shorthandText, shorthandColon);
	const longhandValue = printedValue(longhandText, longhandColon);
	// A substitution may stand for any number of slots, and a comma list is no
	// box at all - neither reads back as the slots this fills.
	if (
		containsSubstitutionFunction(shorthandValue) ||
		containsSubstitutionFunction(longhandValue)
	) {
		return false;
	}
	if (valueItems(shorthandValue).length !== 1) return false;
	if (splitPrintedComponents(longhandValue).length !== 1) return false;
	// Validity is per property, and a component the property rejects invalidates
	// the whole shorthand, losing the slots that were fine. So the two fold only
	// within one narrow numeric class, which every box slot of the family takes.
	const kind = componentKind(longhandValue);
	if (kind === COMPONENT_OTHER) {
		if (!keywordPairFolds(property, sides, shorthandValue, longhandValue)) {
			return false;
		}
	} else {
		for (const component of splitPrintedComponents(shorthandValue)) {
			if (componentKind(component) !== kind) return false;
		}
	}
	// As written: a unit keeps the case the other passes leave it in.
	const filled = expandBox(
		shorthandText.slice(
			shorthandColon + 1,
			printedValueEnd(shorthandText, shorthandColon)
		),
		sides.length
	);
	// What the shorthand said and a longhand never reads voided it alone.
	if (filled === null || slotsUnreadable(property, filled)) return false;
	filled[slot] = longhandText.slice(
		longhandColon + 1,
		printedValueEnd(longhandText, longhandColon)
	);
	if (slotsUnreadable(property, filled)) return false;
	// Two or four slots, none a substitution or a CSS-wide keyword - a keyword
	// passed above is one the target's value table lists, which names none.
	const collapsed = /** @type {string[]} */ (collapseBox(filled));
	if (
		collapsed.length !== 1 &&
		ONE_VALUE_PAIR_SHORTHANDS.has(property) &&
		(S._targetAllows & ALLOWS_OVERFLOW_TWO_VALUES) === 0
	) {
		return false;
	}
	if (
		collapsed.length !== 1 &&
		PLACE_SHORTHANDS.has(property) &&
		(S._targetAllows & ALLOWS_PLACE_SHORTHAND) === 0
	) {
		return false;
	}
	const important = importantIn(path, items[at]) ? IMPORTANT : "";
	const folded = `${property}:${joinSlots(collapsed)}${important};`;
	if (folded.length >= shorthandText.length + longhandText.length) return false;
	texts[at] = folded;
	return true;
};

/**
 * Whether an `overflow` and a longhand of it fold as keywords: each must be one
 * every target reads on both axes, since one it drops voids the whole shorthand.
 * @param {string} property the shorthand's printed property name
 * @param {string[]} sides the shorthand's longhands
 * @param {string} shorthandValue the shorthand's printed value
 * @param {string} longhandValue the longhand's printed value
 * @returns {boolean} true when the two fold
 */
const keywordPairFolds = (property, sides, shorthandValue, longhandValue) => {
	// No selection names no browser to answer for, so no keyword is known read.
	if (S._prefixBrowsers === null || !ONE_VALUE_PAIR_SHORTHANDS.has(property)) {
		return false;
	}
	for (const one of [
		...splitPrintedComponents(shorthandValue),
		longhandValue
	]) {
		const keyword = toLowerCaseIfNeeded(one);
		for (const side of sides) {
			const since = valueSupportedFrom(`${side} ${keyword}`);
			if (since === undefined || !readsAll(since)) return false;
		}
	}
	return true;
};

/**
 * Whether a `font` component is a `<font-size>` written as a number: a
 * non-negative length or percentage, or a lone zero (a weight is a bare number).
 * @param {string} value one printed component, its line height cut off
 * @returns {boolean} true when it is one
 */
const isFontSize = (value) => {
	const numeric = NUMERIC_RE.exec(value);
	if (numeric === null || value.charCodeAt(0) === CC_HYPHEN_MINUS) return false;
	const unit = numeric[1];
	if (unit === "") return ZERO_NUMBER_RE.test(value);
	return unit === "%" || LENGTH_UNIT_RE.test(unit);
};

/**
 * Whether a value is one the `font` shorthand's line height slot takes:
 * `normal`, or a non-negative number, percentage or length.
 * @param {string} value the `line-height` value as printed
 * @returns {boolean} true when the slot takes it
 */
const isFontLineHeight = (value) => {
	if (value.toLowerCase() === "normal") return true;
	const numeric = NUMERIC_RE.exec(value);
	if (numeric === null || value.charCodeAt(0) === CC_HYPHEN_MINUS) return false;
	const unit = numeric[1];
	return unit === "" || unit === "%" || LENGTH_UNIT_RE.test(unit);
};

/**
 * A `font` value with a later `line-height` written into its `/` slot, which
 * reads the same: the shorthand resets the line height the longhand then sets.
 * @param {string} font the `font` value as printed
 * @param {string} lineHeight the `line-height` value as printed
 * @returns {string | null} the folded value, or null where it cannot be folded
 */
const foldFontLineHeight = (font, lineHeight) => {
	if (
		containsSubstitutionFunction(font) ||
		containsSubstitutionFunction(lineHeight)
	) {
		return null;
	}
	if (!isFontLineHeight(lineHeight)) return null;
	const components = splitTopLevelSpaces(font);
	for (let i = 0; i < components.length - 1; i++) {
		const component = components[i];
		const slash = component.indexOf("/");
		const size = slash === -1 ? component : component.slice(0, slash);
		if (
			isFontSize(size) ||
			FONT_SIZE_KEYWORDS_WITH_MATH.has(size.toLowerCase())
		) {
			// An engine drops an invalid `font` whole, which leaves the longhand
			// the only line height that applies: folding would make it apply.
			if (
				!isFontPrefix(components, i) ||
				(slash !== -1 && !isFontLineHeight(component.slice(slash + 1))) ||
				!isFontFamily(components.slice(i + 1).join(" "))
			) {
				return null;
			}
			// `normal` is the line height the shorthand already sets.
			components[i] =
				lineHeight.toLowerCase() === "normal" ? size : `${size}/${lineHeight}`;
			return joinSlots(components);
		}
	}
	return null;
};

// What each keyword before a `font`'s size sets, `normal` and widths aside.
const FONT_PREFIX_KEYWORDS = new Map([
	["italic", "style"],
	["oblique", "style"],
	["small-caps", "variant"],
	["bold", "weight"],
	["bolder", "weight"],
	["lighter", "weight"]
]);

/**
 * Whether the components before a `font`'s size are a valid prefix: each of
 * style, variant, weight and width at most once, in any order, with `normal`s.
 * @param {string[]} components the `font` value's printed components
 * @param {number} end the index of its size
 * @returns {boolean} true when an engine reads them
 */
const isFontPrefix = (components, end) => {
	let slots = 0;
	/** @type {Set<string>} */
	const seen = new Set();
	for (let i = 0; i < end; i++) {
		const word = components[i].toLowerCase();
		if (++slots > 4) return false;
		if (word === "normal") continue;
		let kind = FONT_STRETCH_PERCENTAGES.has(word)
			? "width"
			: FONT_PREFIX_KEYWORDS.get(word);
		if (kind === undefined) {
			const numeric = NUMERIC_RE.exec(word);
			if (numeric === null) return false;
			const unit = numeric[1];
			if (unit !== "") return false;
			const weight = Number(word);
			if (!(weight >= 1 && weight <= 1000)) return false;
			kind = "weight";
		} else if (word === "oblique" && i + 1 < end) {
			// `oblique <angle>` is one style slot; the angle reads in [-90deg, 90deg].
			const next = components[i + 1].toLowerCase();
			const numeric = NUMERIC_RE.exec(next);
			const scale =
				numeric === null ? undefined : ANGLE_DEGREES.get(numeric[1]);
			if (scale !== undefined) {
				const degrees = Number.parseFloat(next) * scale;
				if (!(degrees >= -90 && degrees <= 90)) return false;
				i++;
			}
		}
		if (seen.has(kind)) return false;
		seen.add(kind);
	}
	return true;
};

/**
 * Whether a value is a `font`'s family list: strings and runs of identifiers,
 * no word of them a CSS-wide keyword or `default`, which void the `font`.
 * @param {string} value the printed list
 * @returns {boolean} true when an engine reads it
 */
const isFontFamily = (value) => {
	for (const piece of splitTopLevelArguments(value)) {
		// Split on ASCII whitespace only: CSS reads U+00A0 as part of a name.
		const words = splitTopLevelSpaces(piece);
		if (words.length === 0) return false;
		const code = words[0].charCodeAt(0);
		if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			if (
				words.length !== 1 ||
				quotedTextEnd(words[0], 0) !== words[0].length - 1
			) {
				return false;
			}
			continue;
		}
		for (const word of words) {
			if (!GRID_IDENT_RE.test(word)) return false;
			const lowered = word.toLowerCase();
			if (CSS_WIDE_KEYWORDS.has(lowered) || lowered === "default") return false;
		}
	}
	return true;
};

// A `<time>`, which a `transition` or an `animation` reads as its duration
// first and its delay second.
const TIME_RE = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?(?:s|ms)$/i;

// An easing function a layer may hold, the keywords aside.
const EASING_CALL_RE = /^(?:cubic-bezier|steps|linear)\(/i;

/**
 * A longhand's value written into the shorthand of its own family standing
 * before it, or null where the shorthand's slots cannot be read apart.
 * @param {string} property the shorthand's printed property name
 * @param {string} shorthandValue its printed value
 * @param {string} longhand the longhand's printed property name
 * @param {string} longhandValue its printed value
 * @returns {string | null} the shorthand's new value, or null
 */
const foldIntoSlots = (property, shorthandValue, longhand, longhandValue) => {
	// A vendor spelling folds only into the shorthand of the same vendor.
	const prefix = /^-[a-z]+-/.exec(property);
	const base = prefix === null ? property : property.slice(prefix[0].length);
	if (prefix !== null && !longhand.startsWith(prefix[0])) return null;
	const slot = prefix === null ? longhand : longhand.slice(prefix[0].length);
	// A substitution may stand for any slot, and a comma list is more than one layer.
	if (
		containsSubstitutionFunction(shorthandValue) ||
		containsSubstitutionFunction(longhandValue)
	) {
		return null;
	}
	const layers = valueItems(shorthandValue);
	const values = valueItems(longhandValue);
	if (layers.length !== 1 || values.length !== 1) {
		// One value per layer folds into each. A shorter list the engine repeats
		// computes as written, so folding it would change what a script reads.
		if (
			(base !== "transition" && base !== "animation") ||
			values.length !== layers.length
		) {
			return null;
		}
		/** @type {string[]} */
		const out = [];
		for (let i = 0; i < layers.length; i++) {
			const layer = foldIntoSlots(property, layers[i], longhand, values[i]);
			if (layer === null) return null;
			out.push(layer);
		}
		return out.join(",");
	}
	const components = splitPrintedComponents(shorthandValue);
	const value = splitPrintedComponents(longhandValue);
	if (value.length !== 1 || components.length === 0) return null;
	for (const one of [...components, value[0]]) {
		if (CSS_WIDE_KEYWORDS.has(toLowerCaseIfNeeded(one))) return null;
	}
	if (base === "flex") {
		// IE10's `-ms-flex` reads omitted factors the 2012 draft's way.
		if (prefix !== null && prefix[0] === "-ms-") return null;
		const factors = flexFactors(components);
		const at = ["flex-grow", "flex-shrink", "flex-basis"].indexOf(slot);
		if (factors === null || at === -1) return null;
		if (BARE_NUMBER_RE.test(value[0]) !== (at !== 2)) return null;
		// What the shorthand said and no slot reads voided it alone.
		if (slotsUnreadable("flex", factors)) return null;
		factors[at] = value[0];
		if (slotsUnreadable("flex", factors)) return null;
		return joinSlots(shortestAuthoredFlex(factors) || factors);
	}
	if (base === "transition") {
		return foldTransitionSlot(components, slot, value[0]);
	}
	if (base === "animation") {
		return foldAnimationSlot(components, slot, value[0]);
	}
	const longhands = FAMILY_LONGHANDS.get(base);
	// `text-wrap` was one keyword before it had longhands, and an engine reading
	// it so drops the whole of a value with two.
	if (
		longhands === undefined ||
		base === "text-wrap" ||
		!shorthandSlotsReadable(base)
	) {
		return null;
	}
	const filled = familySlots(longhands, components);
	const taken = familySlots(longhands, value);
	if (filled === null || taken === null || !taken.has(slot)) return null;
	filled.set(slot, value[0]);
	const order = longhands.filter((name) => filled.has(name));
	return familyValue(
		base,
		order,
		order.map((name) => /** @type {string} */ (filled.get(name)))
	);
};

/**
 * A `transition` longhand written into a one-layer `transition`, its slots
 * then written in the order the printer writes an authored one.
 * @param {string[]} components the layer's components
 * @param {string} slot the longhand's unprefixed name
 * @param {string} value its one component
 * @returns {string | null} the layer's new value, or null
 */
const foldTransitionSlot = (components, slot, value) => {
	/** @type {string[]} */
	const names = [];
	/** @type {string[]} */
	const times = [];
	/** @type {string[]} */
	const easings = [];
	/** @type {string[]} */
	const behaviors = [];
	for (const one of components) {
		const lower = toLowerCaseIfNeeded(one);
		if (TIME_RE.test(one)) {
			times.push(one);
		} else if (EASING_KEYWORDS.has(lower) || EASING_CALL_RE.test(one)) {
			easings.push(one);
		} else if (TRANSITION_BEHAVIORS.has(lower)) {
			behaviors.push(one);
		} else {
			names.push(one);
		}
	}
	// An easing keyword is a property name too, so which slot it fills is the
	// engine's to say where no other name stands beside it.
	if (names.length > 1 || times.length > 2 || easings.length > 1) return null;
	if (behaviors.length > 1) return null;
	const lower = toLowerCaseIfNeeded(value);
	if (slot === "transition-duration" || slot === "transition-delay") {
		if (!TIME_RE.test(value)) return null;
		if (slot === "transition-duration") {
			times[0] = value;
		} else {
			// A delay is the second time, so the first has to be written.
			if (times.length === 0) return null;
			times[1] = value;
		}
	} else if (slot === "transition-timing-function") {
		if (!EASING_KEYWORDS.has(lower) && !EASING_CALL_RE.test(value)) {
			return null;
		}
		easings[0] = value;
	} else if (slot === "transition-behavior") {
		if (!TRANSITION_BEHAVIORS.has(lower)) return null;
		// An engine older than the keyword drops the whole shorthand holding it, and
		// `transition` took it with `transition-behavior`, whose row states when.
		if (
			lower === "allow-discrete" &&
			!readsAll(valueSupportedFrom("transition-behavior allow-discrete"))
		) {
			return null;
		}
		behaviors[0] = value;
	} else if (slot === "transition-property") {
		// A name that is a keyword of another slot reads as that slot.
		if (
			TIME_RE.test(value) ||
			EASING_KEYWORDS.has(lower) ||
			TRANSITION_BEHAVIORS.has(lower) ||
			lower === "none"
		) {
			return null;
		}
		names[0] = value;
	} else {
		return null;
	}
	// What a slot holding its own initial says, it says unwritten too.
	if (times.length === 2 && ZERO_TIME_RE.test(times[1])) times.pop();
	if (times.length === 1 && ZERO_TIME_RE.test(times[0])) times.pop();
	if (easings.length === 1 && asciiCaseInsensitiveMatch(easings[0], "ease")) {
		easings.pop();
	}
	if (
		behaviors.length === 1 &&
		asciiCaseInsensitiveMatch(behaviors[0], "normal")
	) {
		behaviors.pop();
	}
	const rest = [...times, ...easings, ...behaviors];
	const named =
		names.length === 1 &&
		asciiCaseInsensitiveMatch(names[0], "all") &&
		rest.length > 0
			? []
			: names;
	const out = [...named, ...rest];
	return out.length === 0 ? "all" : joinSlots(out);
};

/**
 * An `animation` longhand written into a one-layer `animation` whose every
 * component reads as one slot alone. The new component goes last, where an
 * empty slot takes it; one already filled is replaced where it stands.
 * @param {string[]} components the layer's components
 * @param {string} slot the longhand's unprefixed name
 * @param {string} value its one component
 * @returns {string | null} the layer's new value, or null
 */
const foldAnimationSlot = (components, slot, value) => {
	const lower = toLowerCaseIfNeeded(value);
	/** @type {(one: string, lowered: string) => boolean} */
	let fills;
	if (slot === "animation-duration" || slot === "animation-delay") {
		if (!TIME_RE.test(value)) return null;
		fills = (one) => TIME_RE.test(one);
	} else if (slot === "animation-iteration-count") {
		if (lower !== "infinite" && !BARE_NUMBER_RE.test(value)) return null;
		fills = (one, lowered) =>
			lowered === "infinite" || BARE_NUMBER_RE.test(one);
	} else {
		const keywords = ANIMATION_KEYWORD_SLOTS.get(slot);
		if (keywords === undefined) return null;
		// The easing slot also takes a call, which no other slot does.
		const calls = slot === "animation-timing-function";
		if (!keywords.includes(lower) && !(calls && EASING_CALL_RE.test(value))) {
			return null;
		}
		fills = (one, lowered) =>
			keywords.includes(lowered) || (calls && EASING_CALL_RE.test(one));
	}
	// `none` and `normal` are each a name and a keyword slot's too, so a layer
	// holding one is read by its order, which a fold cannot keep.
	/** @type {string[]} */
	const out = [];
	/** @type {number[]} */
	const at = [];
	for (const one of components) {
		const lowered = toLowerCaseIfNeeded(one);
		if (lowered === "none" || lowered === "normal") return null;
		if (fills(one, lowered)) at.push(out.length);
		out.push(one);
	}
	if (lower === "none" || lower === "normal") return null;
	// A slot's own initial is written as no value at all, which is how the
	// printer spells the shorthand holding it - the fold has to agree.
	const initial =
		slot === "animation-delay" || slot === "animation-duration"
			? ZERO_TIME_RE.test(value)
			: slot === "animation-iteration-count"
				? ONE_COUNT_RE.test(value)
				: lower === "ease" || lower === "running";
	if (slot === "animation-delay") {
		// A delay is the second time; with no duration the first would be it.
		if (at.length === 0) return null;
		if (at.length === 2) {
			if (initial) out.splice(at[1], 1);
			else out[at[1]] = value;
		} else if (!initial) {
			out.push(value);
		}
	} else if (slot === "animation-duration") {
		// Dropped only with no delay after it, which would read as the duration.
		if (initial && at.length < 2) {
			if (at.length === 1) out.splice(at[0], 1);
		} else if (at.length === 0) {
			out.push(value);
		} else {
			out[at[0]] = value;
		}
	} else if (at.length > 1) {
		return null;
	} else if (initial) {
		if (at.length === 1) out.splice(at[0], 1);
	} else if (at.length === 0) {
		out.push(value);
	} else {
		out[at[0]] = value;
	}
	if (out.length === 0) return null;
	// An initial written in the shorthand goes as a print of it would drop it.
	return joinSlots(collapseAnimationLayers(out) || out);
};

// A number with no unit and no percent, which `flex` reads as a factor.
const BARE_NUMBER_RE = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

// A basis `flex` reads alone as one: a dimension, or a sizing keyword.
const FLEX_BASIS_RE =
	/^(?:[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?(?:%|[a-z]+)|content|min-content|max-content|fit-content)$/i;

/**
 * The shortest spelling of a three-factor `flex` value, or `null` when it is
 * already the shortest. Shared with the merge, which arrives at the same three
 * factors from the longhands rather than from an authored shorthand.
 * @param {string[]} components the value's components, in grammar order
 * @returns {string[] | null} the fragments to join, or `null` to keep them as they are
 */
const shortestFlexValue = (components) => {
	if (components.length !== 3) return null;
	const keyword = FLEX_KEYWORDS.get(components.join(" ").toLowerCase());
	if (keyword !== undefined) return [keyword];
	if (S._tridentTarget) return null;
	// CSS Flexbox 1 §7.1.1 reads an omitted basis as `0%`, so one spelt that way
	// says nothing - and an omitted shrink as `1`, so that says nothing either.
	if (components[2] === "0%") {
		return components[1] === "1"
			? [components[0]]
			: [components[0], components[1]];
	}
	// `<'flex-shrink'>` follows the grow factor and defaults to 1, so a `1` there
	// says nothing - over a basis not readable as a factor itself, §7.1.1 reading
	// a unitless zero after fewer than two factors as one, so `1 1 0` is not `1 0`.
	return components[1] === "1" && !BARE_NUMBER_RE.test(components[2])
		? [components[0], components[2]]
		: null;
};

/**
 * An authored `flex` value of one to three components read into its three
 * factors in grammar order (CSS Flexbox 1 §7.1.1): a bare number is a factor
 * unless two precede it, an omitted shrink is `1` and basis `0%`, and a keyword
 * the factors it names.
 * @param {string[]} components the value's components, as written
 * @returns {string[] | null} grow, shrink and basis, or null where it is no such value
 */
const flexFactors = (components) => {
	if (components.length === 1) {
		const lower = toLowerCaseIfNeeded(components[0]);
		for (const [factors, keyword] of FLEX_KEYWORDS) {
			if (keyword === lower) return factors.split(" ");
		}
	}
	/** @type {string[]} */
	const factors = [];
	/** @type {string | null} */
	let basis = null;
	for (const component of components) {
		if (BARE_NUMBER_RE.test(component) && factors.length < 2) {
			// The two factors are adjacent: a basis between them parts no pair.
			if (factors.length === 1 && basis !== null && components[0] !== basis) {
				return null;
			}
			factors.push(component);
		} else {
			if (basis !== null) return null;
			basis = component;
		}
	}
	if (factors.length === 0) return null;
	return [
		factors[0],
		factors.length === 2 ? factors[1] : "1",
		basis === null ? "0%" : basis
	];
};

/**
 * The shortest spelling of an authored `flex` value in whatever order and count
 * its grammar allows, or `null` when what was written is already that short.
 * @param {string[]} components the value's components, as written
 * @returns {string[] | null} the fragments to join, or `null` to keep them as they are
 */
const shortestAuthoredFlex = (components) => {
	const factors = flexFactors(components);
	if (factors === null) return null;
	let shortest = shortestFlexValue(factors) || factors;
	// §7.1.1 reads a lone basis as `1 1 <basis>`, where only a dimension or a
	// sizing keyword is one: a number or a math function could read as a factor.
	if (
		!S._tridentTarget &&
		factors[0] === "1" &&
		factors[1] === "1" &&
		FLEX_BASIS_RE.test(factors[2]) &&
		factors[2].length < shortest.join(" ").length
	) {
		shortest = [factors[2]];
	}
	return shortest.join(" ").length < components.join(" ").length
		? shortest
		: null;
};

/**
 * Join slots with the `/` a slash shorthand writes between them, parted from a
 * slot that would fuse with it: `/` before `*` opens a comment.
 * @param {string[]} slots the values the shorthand spells, in order
 * @returns {string} the value they spell
 */
const joinSlashSlots = (slots) => {
	let out = slots[0];
	for (let i = 1; i < slots.length; i++) {
		const slot = slots[i];
		out += wouldFuseTokens(CC_SOLIDUS, slot, out) ? "/ " : "/";
		out += slot;
	}
	return out;
};

/**
 * The longhands a `margin` or `padding` sets, where an earlier write of one may
 * be dead: only with a target, or `dropOverriddenDeclarations`, to read by.
 * @param {string} property the printed property
 * @returns {Set<string> | undefined} the longhands it sets, if it may override them
 */
const overridableLonghands = (property) =>
	(S._prefixBrowsers === null && !S._dropOverriddenDeclarations) ||
	(property !== "margin" && property !== "padding")
		? undefined
		: getShorthandLonghands().get(property);

/**
 * Whether a later shorthand leaves an earlier declaration of a longhand it sets
 * carrying nothing: every target reads the shorthand's value.
 * @param {CssPath | PrintedBlock} path the walk's accessors
 * @param {Node} earlier the earlier longhand declaration
 * @param {Node} later the later shorthand declaration
 * @param {string} laterValue the shorthand's printed value
 * @param {string} property the shorthand
 * @param {boolean} keyframe whether the block is a keyframe
 * @returns {boolean} true when the earlier one is read for nothing
 */
const shorthandWriteWins = (
	path,
	earlier,
	later,
	laterValue,
	property,
	keyframe
) => {
	const important = importantIn(path, later);
	if (keyframe && important) return false;
	if (!important && importantIn(path, earlier)) return false;
	return valueReadByTarget(property, laterValue);
};

/**
 * A property's first word, what an unnamed property of its family starts with:
 * `margin` for `margin-top`.
 * @param {string} name a property
 * @returns {string} the word before its first `-`
 */
const firstPropertyWord = (name) => {
	const dash = name.indexOf("-");
	return dash === -1 ? name : name.slice(0, dash);
};

/**
 * Merge a box family's four longhands into their shorthand, which sets exactly
 * those four (see `BOX_LONGHANDS`) - so the rule computes the same either way.
 *
 * Every guard here is about *not* reviving something the browser drops, or
 * moving a declaration past one that could overwrite it: the four must be
 * adjacent, each declared once, each a single component, and all agree on
 * `!important`. `collapseBox` refuses a `var()` or a CSS-wide keyword, both of
 * which mean something else in a shorthand.
 * @param {CssPath | PrintedBlock} path the accessor positioned on the rule
 * @param {Declaration[]} decls the rule's declarations, in source order
 * @param {PrintContext | PrintedBlock} writer the print context (children's printed text)
 * @param {[string, string[]][]} table the shorthand-to-longhands entries to merge by
 * @param {number} mode how the table's values are written: `MERGE_BOX` for the
 * `{1,4}` notation, `MERGE_FAMILY` for order-free slots, `MERGE_SLASH` for slots
 * a `/` stands between
 * @param {Map<string, number>} at which declaration wrote each property, by name
 * @param {Set<string>} repeated the properties written more than once
 * @param {Uint32Array | null} rulesBefore how many child rules stand before each
 * declaration, or null where the block holds none
 * @param {Set<Node> | null} deadWrites the declarations a later write leaves dead
 * @returns {Map<Node, string> | null} replacement text per declaration, or null
 */
const mergeBoxLonghands = (
	path,
	decls,
	writer,
	table,
	mode,
	at,
	repeated,
	rulesBefore,
	deadWrites
) => {
	if (!S._transforms.mergeLonghands) return null;
	/** @type {((i: number) => boolean) | null} */
	let drops = null;
	/**
	 * Whether the prefix pass drops a vendor spelling, whatever merges here.
	 * @param {number} i the declaration's index
	 * @returns {boolean} true when it goes
	 */
	const copyDrops = (i) => {
		if (S._prefixing === null) return false;
		if (drops === null) {
			drops = vendorCopyDrops(
				decls.map((decl) => writer.get(decl)),
				null
			);
		}
		return drops(i);
	};
	/** @type {Map<Node, string> | null} */
	let out = null;
	// What an earlier shorthand of this table wrote or blanked. Two can share a
	// longhand, and the second landing on the first's blanked tail would leave that
	// tail uncovered, dropping its declaration.
	/** @type {Set<Node> | null} */
	let claimed = null;
	// Only an entry whose first longhand the block writes can merge, and blocks
	// write few properties against a table of dozens of entries.
	const firsts = mergeTableFirsts(table);
	/** @type {number[]} */
	const candidates = [];
	for (const property of at.keys()) {
		const entries = firsts.get(property);
		if (entries !== undefined) {
			for (const entry of entries) candidates.push(entry);
		}
	}
	if (candidates.length === 0) return null;
	// In table order, as the claims between entries are made.
	if (candidates.length > 1) candidates.sort((a, b) => a - b);
	for (let c = 0; c < candidates.length; c++) {
		const e = candidates[c];
		const shorthand = table[e][0];
		const longhands = table[e][1];
		// A plain loop: this runs for every table entry of every rule, where one
		// closure per entry is the allocation that dominates.
		let missing = false;
		for (let i = 0; i < longhands.length && !missing; i++) {
			missing = !at.has(longhands[i]) || repeated.has(longhands[i]);
		}
		if (missing) continue;
		// The shorthands newer than the longhands they merge.
		if (
			shorthand === "inset" &&
			(S._targetAllows & ALLOWS_INSET_SHORTHAND) === 0
		) {
			continue;
		}
		if (
			(S._targetAllows & ALLOWS_PLACE_SHORTHAND) === 0 &&
			PLACE_SHORTHANDS.has(shorthand)
		) {
			continue;
		}
		/** @type {number[]} */
		const indexes = [];
		for (let i = 0; i < longhands.length; i++) {
			indexes.push(/** @type {number} */ (at.get(longhands[i])));
		}
		if (claimed !== null) {
			let taken = false;
			for (let i = 0; i < indexes.length && !taken; i++) {
				taken = claimed.has(decls[indexes[i]]);
			}
			if (taken) continue;
		}
		const ordered = [...indexes].sort((a, b) => a - b);
		// A child rule between the first and the last is one the merge steps over.
		if (
			rulesBefore !== null &&
			rulesBefore[ordered[ordered.length - 1]] !== rulesBefore[ordered[0]]
		) {
			continue;
		}
		// WHY: the merge moves whatever stands between the slots below the shorthand,
		// so nothing there may be one whose order against a later slot decides what
		// is read - `orderMatters`, which `declarationOrder` moves by, so a block
		// merges the same before and after it is reordered. A pair family states no
		// prefix at all - its longhands are the two names - so a property no dataset
		// names is read by either one's first segment.
		const prefix =
			BOX_FAMILY_PREFIX.get(shorthand) || firstPropertyWord(shorthand);
		const families = [prefix];
		for (let i = 0; i < longhands.length; i++) {
			families.push(firstPropertyWord(longhands[i]));
		}
		let blocked = false;
		for (
			let i = ordered[0] + 1;
			i < ordered[ordered.length - 1] && !blocked;
			i++
		) {
			if (
				indexes.includes(i) ||
				(deadWrites !== null && deadWrites.has(decls[i]))
			) {
				continue;
			}
			const name = asciiLowercaseName(path.name(decls[i]));
			// A legacy alias the prefix pass drops is dropped here already.
			if (name.charCodeAt(0) === CC_HYPHEN_MINUS && copyDrops(i)) {
				continue;
			}
			blocked = blocksMerge(
				name,
				longhands.filter((_, k) => indexes[k] > i),
				families
			);
		}
		if (blocked) continue;
		const important = importantIn(path, decls[indexes[0]]);
		if (indexes.some((i) => importantIn(path, decls[i]) !== important)) {
			continue;
		}
		/** @type {string[]} */
		const values = [];
		for (const i of indexes) {
			if (!isSingleValue(path, decls[i], writer)) break;
			// What the declaration prints, not what its tokens spell: a zero length
			// loses its unit as a declaration is written, and a token knows no property.
			// A single value prints as `name:value`: only a value-less one prints "".
			const text = writer.get(decls[i]);
			const colon = text.indexOf(":");
			values.push(text.slice(colon + 1, printedValueEnd(text, colon)));
		}
		if (values.length !== longhands.length) continue;
		// WHY: a bare number is no length, so one beside a length is a value the
		// property never read - the engine dropped that declaration and kept the
		// others. Merging them writes it into a shorthand the engine drops whole,
		// losing the slots that were fine. Not asked of an ordered grammar, whose
		// slots take different types by position.
		if (mode !== MERGE_ORDERED && mixesBareNumberWithLength(values)) continue;
		// So is any other value the longhand does not read.
		if (slotsUnreadable(shorthand, values)) continue;
		// And a keyword the target reads for no slot takes the others with it.
		if (longhands.some((one, i) => keywordUnread(one, values[i]))) continue;
		/** @type {string | null} */
		let value;
		if (mode === MERGE_FAMILY) {
			value = familyValue(shorthand, longhands, values);
			if (value === null) continue;
		} else if (mode === MERGE_ORDERED) {
			// The same two refusals every other mode makes: a `var()` may expand
			// across a slot boundary, and a CSS-wide keyword beside another value is
			// a shorthand the engine drops whole.
			let refused = false;
			for (const slot of values) {
				if (
					containsSubstitutionFunction(slot) ||
					CSS_WIDE_KEYWORDS.has(toLowerCaseIfNeeded(slot))
				) {
					refused = true;
					break;
				}
			}
			if (refused) continue;
			// Written by position, then shortened the way an authored one would be.
			const shortest = shortestAuthoredFlex(values);
			value = joinSlots(shortest === null ? values : shortest);
		} else if (mode === MERGE_SLASH) {
			// The same two refusals a box makes: a `var()` may expand across the `/`
			// into another slot, and a CSS-wide keyword beside another value is a
			// shorthand the engine drops whole.
			let refused = false;
			for (const slot of values) {
				if (
					containsSubstitutionFunction(slot) ||
					CSS_WIDE_KEYWORDS.has(toLowerCaseIfNeeded(slot))
				) {
					refused = true;
					break;
				}
			}
			if (refused) continue;
			// Every slot written: an omitted one means "the first slot where that is
			// a `<custom-ident>`, else `auto`", which is not "the same value".
			value = joinSlashSlots(values);
		} else {
			// A pair collapses by the same rule as a box, and needs the same refusals:
			// a `var()` may expand to both values, and a CSS-wide keyword alongside
			// another value is a shorthand the engine drops whole.
			const box = collapseBox(values);
			if (box === null) continue;
			// The two-value spelling is the newer one here, so it is written only
			// where the target reads it; the collapse to one value is as old as the
			// longhands and always is.
			if (
				box.length !== 1 &&
				ONE_VALUE_PAIR_SHORTHANDS.has(shorthand) &&
				(S._targetAllows & ALLOWS_OVERFLOW_TWO_VALUES) === 0
			) {
				continue;
			}
			// A keyword only some of the longhands take makes the shorthand invalid,
			// where the declaration writing it stood on its own: `justify-items:left`
			// is read and `place-items:left` is dropped whole.
			const unshared = UNSHARED_LONGHAND_KEYWORDS.get(shorthand);
			if (unshared !== undefined) {
				// Every slot is one component here, so each is a keyword or nothing.
				let refused = false;
				for (const slot of box) {
					if (unshared.has(toLowerCaseIfNeeded(slot))) {
						refused = true;
						break;
					}
				}
				if (refused) continue;
			}
			value = joinSlots(box);
		}
		if (out === null) out = new Map();
		out.set(
			decls[ordered[0]],
			`${shorthand}:${value}${important ? "!important" : ""};`
		);
		for (let i = 1; i < ordered.length; i++) out.set(decls[ordered[i]], "");
		// The shorthand writes each longhand still, but under its own name, so the
		// drop a legacy alias of one is owed is no longer one the prefix pass sees.
		if (S._prefixing !== null) {
			for (let i = 0; i < decls.length; i++) {
				const name = path.name(decls[i]);
				if (name.charCodeAt(0) !== CC_HYPHEN_MINUS) continue;
				const base = prefixedPropertyName(asciiLowercaseName(name));
				if (base === undefined || !longhands.includes(base)) continue;
				if (copyDrops(i)) out.set(decls[i], "");
			}
		}
		if (claimed === null) claimed = new Set();
		for (const i of ordered) claimed.add(decls[i]);
	}
	return out;
};

// A `<custom-ident>` as printed; one the printer keeps escaped fails it.
const GRID_IDENT_RE = /^(?:--|-?[a-zA-Z_\u0080-\uFFFF])[-\w\u0080-\uFFFF]*$/;

const GRID_INTEGER_RE = /^[-+]?\d+$/;

/**
 * Whether a word is a `<custom-ident>` a `<grid-line>` may name.
 * @param {string} word a printed word
 * @returns {boolean} true where it names a line
 */
const isGridIdent = (word) => {
	if (!GRID_IDENT_RE.test(word)) return false;
	const lowered = toLowerCaseIfNeeded(word);
	return (
		lowered !== "auto" &&
		lowered !== "span" &&
		lowered !== "default" &&
		!CSS_WIDE_KEYWORDS.has(lowered)
	);
};

/**
 * What an omitted `<grid-line>` after this one means (CSS Grid 2 §8.4): the
 * same line where this is a lone `<custom-ident>`, else `auto`.
 * @param {string} line a printed line
 * @returns {string | null} the line an omitted one stands for, or null for a
 * shape the fold leaves as written
 */
const omittedGridLine = (line) => {
	const parts = line.split(" ");
	if (parts.length === 1) {
		if (toLowerCaseIfNeeded(line) === "auto") return "auto";
		if (GRID_INTEGER_RE.test(line)) return Number(line) === 0 ? null : "auto";
		return isGridIdent(line) ? line : null;
	}
	if (parts.length !== 2 || toLowerCaseIfNeeded(parts[0]) !== "span") {
		return null;
	}
	const count = parts[1];
	return (GRID_INTEGER_RE.test(count) ? Number(count) > 0 : isGridIdent(count))
		? "auto"
		: null;
};

// The lines each grid placement shorthand sets, in the order its value lists
// them (CSS Grid 2 §8.4).
/** @type {Map<string, string[]>} */
const GRID_PLACEMENT_SLOTS = new Map([
	[
		"grid-area",
		["grid-row-start", "grid-column-start", "grid-row-end", "grid-column-end"]
	],
	["grid-row", ["grid-row-start", "grid-row-end"]],
	["grid-column", ["grid-column-start", "grid-column-end"]]
]);

/**
 * Write a grid placement shorthand with one of its lines set again: every line
 * filled in as its omission means, the one replaced, and the trailing lines the
 * omission still means left out again.
 * @param {string[]} slots the longhands the shorthand sets, in its order
 * @param {string} value the shorthand's printed value
 * @param {string} longhand the longhand written after it
 * @param {string} longhandValue that longhand's printed value
 * @returns {string | null} the shorthand's new value, or null to leave both
 */
const foldGridLine = (slots, value, longhand, longhandValue) => {
	const slot = slots.indexOf(longhand);
	if (
		slot === -1 ||
		containsSubstitutionFunction(value) ||
		containsSubstitutionFunction(longhandValue)
	) {
		return null;
	}
	if (omittedGridLine(longhandValue) === null) return null;
	const lines = value.split("/").map((line) => line.trim());
	if (lines.length > slots.length) return null;
	for (const line of lines) if (omittedGridLine(line) === null) return null;
	// A start line stands for the end line after it; in `grid-area` the column
	// start is read off the row start too.
	const half = slots.length / 2;
	while (lines.length < slots.length) {
		const from = lines.length < half ? 0 : lines.length - half;
		lines.push(/** @type {string} */ (omittedGridLine(lines[from])));
	}
	lines[slot] = longhandValue;
	// Each pass trims the last line or stops, so `i` is always the last one.
	for (let i = slots.length - 1; i > 0; i--) {
		const from = i < half ? 0 : i - half;
		if (lines[i] !== omittedGridLine(lines[from])) break;
		lines.length = i;
	}
	return lines.join("/");
};

// What a `grid-template` written with areas cannot hold (CSS Grid 2 §7.4): a
// repeated or auto-filled list, line names this does not place, a subgrid or
// masonry axis.
const GRID_TEMPLATE_REFUSED_RE = /\[|repeat\(|subgrid|masonry/i;

// One `<string>` of `grid-template-areas`, as printed.
const GRID_AREA_STRING_RE = /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g;

/**
 * Join a block's three `grid-template-*` longhands into the one `grid-template`
 * setting them: each row's size after its area string, then the columns. Only
 * a value every engine reads back into the same three longhands is written.
 * @param {CssPath | PrintedBlock} path the accessor positioned on the rule
 * @param {Declaration[]} decls the rule's declarations, in source order
 * @param {PrintContext | PrintedBlock} writer the print context (children's printed text)
 * @param {Map<string, number>} at which declaration wrote each property, by name
 * @param {Set<string>} repeated the properties written more than once
 * @param {Uint32Array | null} rulesBefore how many child rules stand before each
 * declaration, or null where the block holds none
 * @param {Set<Node> | null} deadWrites the declarations a later write leaves dead
 * @returns {Map<Node, string> | null} replacement text per declaration, or null
 */
const mergeGridTemplate = (
	path,
	decls,
	writer,
	at,
	repeated,
	rulesBefore,
	deadWrites
) => {
	/** @type {number[]} */
	const indices = [];
	for (const name of GRID_TEMPLATE_LONGHANDS) {
		if (repeated.has(name)) return null;
		indices.push(/** @type {number} */ (at.get(name)));
	}
	const first = Math.min(...indices);
	const last = Math.max(...indices);
	if (rulesBefore !== null && rulesBefore[first] !== rulesBefore[last]) {
		return null;
	}
	for (let i = first + 1; i < last; i++) {
		if (
			indices.includes(i) ||
			(deadWrites !== null && deadWrites.has(decls[i]))
		) {
			continue;
		}
		const name = asciiLowercaseName(path.name(decls[i]));
		if (
			blocksMerge(
				name,
				GRID_TEMPLATE_LONGHANDS.filter((_, k) => indices[k] > i),
				["grid"]
			)
		) {
			return null;
		}
	}
	const important = importantIn(path, decls[indices[0]]);
	/** @type {string[]} */
	const values = [];
	for (const i of indices) {
		if (importantIn(path, decls[i]) !== important) return null;
		const text = writer.get(decls[i]);
		// A value-less declaration is dropped, setting nothing a merged value could
		// leave unset - an empty slot would void the whole shorthand.
		if (text.length === 0) return null;
		let value = text.slice(text.indexOf(":") + 1, -1);
		value = value.replace(PRINTED_IMPORTANT_RE, "");
		if (
			containsSubstitutionFunction(value) ||
			CSS_WIDE_KEYWORDS.has(toLowerCaseIfNeeded(value))
		) {
			return null;
		}
		values.push(value);
	}
	const [rows, columns, areas] = values;
	let value;
	if (asciiCaseInsensitiveMatch(areas, "none")) {
		value =
			asciiCaseInsensitiveMatch(rows, "none") &&
			asciiCaseInsensitiveMatch(columns, "none")
				? "none"
				: joinSlashSlots([rows, columns]);
	} else {
		if (
			asciiCaseInsensitiveMatch(rows, "none") ||
			GRID_TEMPLATE_REFUSED_RE.test(rows) ||
			GRID_TEMPLATE_REFUSED_RE.test(columns)
		) {
			return null;
		}
		const strings = areas.match(GRID_AREA_STRING_RE);
		if (strings === null || strings.join("") !== areas) return null;
		const sizes = splitPrintedComponents(rows);
		// An area string with no size after it is an `auto` row, so the rows
		// written have to be one per string.
		if (sizes.length !== strings.length) return null;
		/** @type {string[]} */
		const slots = [];
		for (let i = 0; i < strings.length; i++) {
			slots.push(strings[i]);
			if (!asciiCaseInsensitiveMatch(sizes[i], "auto")) slots.push(sizes[i]);
		}
		value = joinSlots(slots);
		if (!asciiCaseInsensitiveMatch(columns, "none")) {
			value = joinSlashSlots([value, columns]);
		}
	}
	// Never longer than the three: each value is written once, with no name of
	// its own, and a string and a size side by side need no space between.
	const text = `grid-template:${value}${important ? "!important" : ""};`;
	return new Map([
		[decls[first], text],
		...indices
			.filter((i) => i !== first)
			.map((i) => /** @type {[Node, string]} */ ([decls[i], ""]))
	]);
};

/**
 * Join a block's `grid-row` and `grid-column` into the one `grid-area` setting
 * the same four lines, written with every line its omission already means left
 * out. Nothing between the two may write a placement, and both share importance.
 * @param {CssPath | PrintedBlock} path the accessor positioned on the rule
 * @param {Declaration[]} decls the rule's declarations, in source order
 * @param {PrintContext | PrintedBlock} writer the print context (children's printed text)
 * @param {Map<string, number>} at which declaration wrote each property, by name
 * @param {Set<string>} repeated the properties written more than once
 * @param {Uint32Array | null} rulesBefore how many child rules stand before each
 * declaration, or null where the block holds none
 * @param {Set<Node> | null} deadWrites the declarations a later write leaves dead
 * @returns {Map<Node, string> | null} replacement text per declaration, or null
 */
const mergeGridPlacement = (
	path,
	decls,
	writer,
	at,
	repeated,
	rulesBefore,
	deadWrites
) => {
	if (repeated.has("grid-row") || repeated.has("grid-column")) return null;
	const rowAt = /** @type {number} */ (at.get("grid-row"));
	const columnAt = /** @type {number} */ (at.get("grid-column"));
	const first = Math.min(rowAt, columnAt);
	const last = Math.max(rowAt, columnAt);
	if (rulesBefore !== null && rulesBefore[first] !== rulesBefore[last]) {
		return null;
	}
	// Moved past whatever stands between them, which then may set no line.
	for (let i = first + 1; i < last; i++) {
		if (deadWrites !== null && deadWrites.has(decls[i])) continue;
		const name = asciiLowercaseName(path.name(decls[i]));
		if (blocksMerge(name, [rowAt > i ? "grid-row" : "grid-column"], ["grid"])) {
			return null;
		}
	}
	const important = importantIn(path, decls[rowAt]);
	if (importantIn(path, decls[columnAt]) !== important) return null;
	/**
	 * @param {string} text a placement declaration as printed
	 * @returns {string[] | null} its start and end line, or null to leave it
	 */
	const lines = (text) => {
		let value = text.slice(text.indexOf(":") + 1);
		if (value.endsWith(";")) value = value.slice(0, -1);
		value = value.replace(PRINTED_IMPORTANT_RE, "");
		// A substitution may stand for the `/`.
		if (value.includes("(")) return null;
		const parts = value.split("/").map((part) => part.trim());
		if (parts.length > 2) return null;
		const omitted = omittedGridLine(parts[0]);
		if (omitted === null) return null;
		if (parts.length === 1) return [parts[0], omitted];
		return omittedGridLine(parts[1]) === null ? null : parts;
	};
	const rowText = writer.get(decls[rowAt]);
	const columnText = writer.get(decls[columnAt]);
	const row = lines(rowText);
	const column = lines(columnText);
	if (row === null || column === null) return null;
	const area = [row[0], column[0], row[1], column[1]];
	// Only a trailing line may go, and each says what an omitted one means.
	if (area[3] === omittedGridLine(area[1])) {
		area.length = 3;
		if (area[2] === omittedGridLine(area[0])) {
			area.length = 2;
			if (area[1] === omittedGridLine(area[0])) area.length = 1;
		}
	}
	// Never longer: the names it drops outweigh a `/` and an `auto` it may add.
	const text = `grid-area:${area.join("/")}${important ? "!important" : ""};`;
	return new Map([
		[decls[first], text],
		[decls[last], ""]
	]);
};

// How a table's slots are written into the shorthand.
const MERGE_BOX = 0;

const MERGE_FAMILY = 1;

const MERGE_SLASH = 2;

const MERGE_ORDERED = 3;

/** @type {WeakMap<[string, string[]][], Map<string, number[]>>} */
const mergeTableFirstsCache = new WeakMap();

/**
 * A merge table's entries by their first longhand, which a block has to write
 * for the entry to merge.
 * @param {[string, string[]][]} table a merge table
 * @returns {Map<string, number[]>} the indexes of the entries each first longhand leads
 */
const mergeTableFirsts = (table) => {
	let firsts = mergeTableFirstsCache.get(table);
	if (firsts === undefined) {
		firsts = new Map();
		for (let e = 0; e < table.length; e++) {
			const first = table[e][1][0];
			const entries = firsts.get(first);
			if (entries === undefined) firsts.set(first, [e]);
			else entries.push(e);
		}
		mergeTableFirstsCache.set(table, firsts);
	}
	return firsts;
};

// Each table as its entries, read by index: a `for...of` over the map would
// allocate an entry pair per row of every table for every block merged.
/** @type {[[string, string[]][], number][]} */
const MERGE_TABLES = [
	[[...BOX_LONGHANDS], MERGE_BOX],
	[[...PAIR_LONGHANDS], MERGE_BOX],
	[[...FAMILY_LONGHANDS], MERGE_FAMILY],
	[[...ORDERED_LONGHANDS], MERGE_ORDERED],
	[[...SLASH_LONGHANDS], MERGE_SLASH]
];

/**
 * Whether a later declaration of a custom property leaves an earlier one of the
 * same name dead. Any token stream is a valid value, so only importance decides
 * - and a keyframe ignores an `!important` one rather than letting it win.
 * @param {CssPath | PrintedBlock} path the walk's accessors
 * @param {Node} earlier the earlier declaration
 * @param {Node} later the later one
 * @param {boolean} keyframe whether the block is a keyframe
 * @returns {boolean} true when the earlier is read nowhere
 */
const customWriteDead = (path, earlier, later, keyframe) => {
	// The lowering appends its own pair after the body this reads, so an authored
	// write of either name is left for that print to decide, not dropped here.
	if (S._loweringLightDark) {
		const name = path.name(later);
		if (name === LIGHT_PROPERTY || name === DARK_PROPERTY) return false;
	}
	const laterImportant = importantIn(path, later);
	if (keyframe) return !laterImportant && !importantIn(path, earlier);
	return laterImportant || !importantIn(path, earlier);
};

/**
 * The dead-write pass of `composeBlockBody` for a short block, pair by pair
 * rather than through maps; it marks the same items superseded.
 * @param {CssPath | PrintedBlock} path the walk's accessors
 * @param {Node[]} items the block's declarations and rules, in source order
 * @param {string[]} texts each item's printed text
 * @param {Set<number>} superseded where a dead item's index is added
 * @param {boolean} keyframe whether the block is a keyframe
 * @param {PrintContext | PrintedBlock} writer the print context holding what each item printed
 * @returns {void}
 */
const supersedeByPairs = (path, items, texts, superseded, keyframe, writer) => {
	const properties = S._pairProperties;
	const gone = S._pairGone;
	const table = declarationTable();
	// Where the run of declarations since the last nested rule starts: a rule
	// parts the ones either side of it into their own places in the cascade.
	let segment = 0;
	for (let i = 0; i < items.length; i++) {
		const text = texts[i];
		properties[i] = "";
		if (path.type(items[i]) !== NODE_TYPE_DECLARATION) {
			// A rule gone from the output parts nothing: one printing nothing, or
			// one an identical later sibling wins the tie over wherever both are read.
			if (text.length === 0) continue;
			if (!namesPositionalAtRule(text)) {
				let again = false;
				for (let k = i + 1; k < items.length && !again; k++) {
					again =
						texts[k] === text && path.type(items[k]) !== NODE_TYPE_DECLARATION;
				}
				if (again) {
					superseded.add(i);
					continue;
				}
			}
			segment = i + 1;
			continue;
		}
		gone[i] = 0;
		for (let k = segment; k < i; k++) {
			if (texts[k] === text) superseded.add(k);
		}
		const colon = text.indexOf(":");
		if (colon <= 0) continue;
		// A custom property's value is a token stream nothing here reads, but its
		// name is case-sensitive and a later one of it still wins.
		if (text.charCodeAt(1) === CC_HYPHEN_MINUS) {
			const name = text.slice(0, colon);
			properties[i] = name;
			for (let k = i - 1; k >= segment; k--) {
				if (gone[k] !== 0 || properties[k] !== name) continue;
				if (customWriteDead(path, items[k], items[i], keyframe)) {
					superseded.add(k);
					gone[k] = 1;
				}
			}
			continue;
		}
		const own = ownSpellingId(items[i], text, writer);
		const property = own >= 0 ? table.names[own] : printedProperty(text, colon);
		properties[i] = property;
		let value = "";
		let names = false;
		let read = false;
		for (let k = i - 1; k >= segment; k--) {
			if (gone[k] !== 0 || properties[k] !== property) continue;
			if (!read) {
				value = printedValue(text, colon);
				names = CUSTOM_IDENT_LIST_PROPERTIES.has(property);
				read = true;
			}
			const beforeText = texts[k];
			const written = printedValue(beforeText, beforeText.indexOf(":"));
			if (
				laterWriteWins(
					path,
					items[i],
					value,
					items[k],
					written,
					property,
					names,
					keyframe
				)
			) {
				superseded.add(k);
				gone[k] = 1;
			}
		}
		const longhands = overridableLonghands(property);
		if (longhands === undefined) continue;
		if (!read) value = printedValue(text, colon);
		for (let k = i - 1; k >= segment; k--) {
			if (gone[k] !== 0 || !longhands.has(properties[k])) continue;
			if (
				shorthandWriteWins(path, items[k], items[i], value, property, keyframe)
			) {
				superseded.add(k);
				gone[k] = 1;
			}
		}
	}
	properties.length = 0;
};

// How many earlier `<custom-ident>` lists of the same names, told apart by their
// vendor prefixes alone, a later one is asked about.
const PREFIXED_LIST_CANDIDATES = 32;

const HEX_VOCABULARY = "hex";

const HEX_ALPHA_VOCABULARY = "hex alpha";

const COLOR_NAME_VOCABULARY = "name";

const LATER_COLOR_NAME_VOCABULARY = "later name";

const COLOR_VOCABULARIES = [
	HEX_VOCABULARY,
	HEX_ALPHA_VOCABULARY,
	COLOR_NAME_VOCABULARY,
	LATER_COLOR_NAME_VOCABULARY
];

/**
 * What `sameVocabulary` tells an earlier value by: a lone number's sign and
 * unit, or how a color is spelled. It answers alike for every value of one.
 * @param {string} value a printed value
 * @returns {string} its vocabulary, empty where only `inherit` or a value every target reads wins over it
 */
const vocabularyOf = (value) => {
	const number = LONE_NUMBER_RE.exec(value);
	if (number !== null) {
		const sign = value.charCodeAt(0) === CC_HYPHEN_MINUS ? "-" : "+";
		return sign + toLowerCaseIfNeeded(number[1] || "");
	}
	if (LONE_HEX_RE.test(value)) {
		return value.length === 5 || value.length === 9
			? HEX_ALPHA_VOCABULARY
			: HEX_VOCABULARY;
	}
	const name = toLowerCaseIfNeeded(value);
	if (!getColorNameToRgb().has(name)) return "";
	return LATER_COLOR_NAMES.has(name)
		? LATER_COLOR_NAME_VOCABULARY
		: COLOR_NAME_VOCABULARY;
};

/**
 * The names a `<custom-ident>` list writes, vendor prefixes aside, which a later
 * list has to share to cover it (see `coveredByLater`).
 * @param {string} value a printed value
 * @returns {string} the names, sorted
 */
const bareNamesOf = (value) => {
	const names = valueItems(value).map((item) =>
		item.replace(VENDOR_ITEM_PREFIX_RE, "")
	);
	return [...new Set(names)].sort().join(",");
};

/** @typedef {{ values: string[], indices: number[] }} LiveWriteGroup */

/**
 * The writes of one property no later one has left dead, grouped by what a later
 * value wins over together, so none is forgotten and none is asked twice.
 */
class LiveWrites {
	constructor() {
		this.size = 0;
		// The latest write, grouped only once one after it leaves it standing: most
		// properties are written once, or over what they wrote before.
		this._index = -1;
		this._value = "";
		this._names = false;
		this._important = false;
		/** @type {Map<string, LiveWriteGroup> | null} */
		this._plainGroups = null;
		/** @type {Map<string, LiveWriteGroup> | null} */
		this._importantGroups = null;
	}

	/**
	 * Take out every write a later one of the given importance stands over.
	 * @param {boolean} important whether the later one is `!important`
	 * @param {Set<number>} dead where a dead write's index is added
	 * @returns {void}
	 */
	clear(important, dead) {
		if (this._index !== -1 && (important || !this._important)) {
			this._dropLatest(dead);
		}
		if (this._plainGroups !== null) {
			for (const key of this._plainGroups.keys()) {
				this._drop(this._plainGroups, key, dead);
			}
		}
		if (important && this._importantGroups !== null) {
			for (const key of this._importantGroups.keys()) {
				this._drop(this._importantGroups, key, dead);
			}
		}
	}

	/**
	 * Keep a write as one a later write may leave dead.
	 * @param {number} index the write's index
	 * @param {string} value its printed value
	 * @param {boolean} names whether the property takes a `<custom-ident>` list
	 * @param {boolean} important whether it is `!important`
	 * @returns {void}
	 */
	add(index, value, names, important) {
		if (this._index !== -1) this._groupLatest();
		this._index = index;
		this._value = value;
		this._names = names;
		this._important = important;
		this.size++;
	}

	/**
	 * Take out the writes a later one leaves dead, as `laterWriteWins` answers
	 * for each, then keep the later one.
	 * @param {number} index the later write's index
	 * @param {string} property the printed property
	 * @param {string} value its printed value
	 * @param {string} read the value it is read by, see `writtenValue`
	 * @param {boolean} important whether it is `!important`
	 * @param {boolean} keyframe whether the block is a keyframe
	 * @param {Set<number>} dead where a dead write's index is added
	 * @returns {void}
	 */
	write(index, property, value, read, important, keyframe, dead) {
		const names = CUSTOM_IDENT_LIST_PROPERTIES.has(property);
		// An `!important` one a keyframe ignores stands over nothing.
		if (this.size !== 0 && !(keyframe && important)) {
			if (
				this._index !== -1 &&
				(important || !this._important) &&
				(names
					? coveredByLater(read, this._value)
					: sameVocabulary(read, this._value, property))
			) {
				this._dropLatest(dead);
			}
			if (this.size !== 0) {
				if (
					(!names && asciiCaseInsensitiveMatch(read, "inherit")) ||
					valueReadByTarget(property, read)
				) {
					this.clear(important, dead);
				} else {
					this._dropGrouped(this._plainGroups, property, read, names, dead);
					if (important) {
						this._dropGrouped(
							this._importantGroups,
							property,
							read,
							names,
							dead
						);
					}
				}
			}
		}
		this.add(index, value, names, important);
	}

	/**
	 * Take out the latest write.
	 * @param {Set<number>} dead where a dead write's index is added
	 * @returns {void}
	 */
	_dropLatest(dead) {
		dead.add(this._index);
		this._index = -1;
		this.size--;
	}

	/**
	 * Move the latest write into its group.
	 * @returns {void}
	 */
	_groupLatest() {
		let groups = this._important ? this._importantGroups : this._plainGroups;
		if (groups === null) {
			groups = new Map();
			if (this._important) this._importantGroups = groups;
			else this._plainGroups = groups;
		}
		const key = this._names
			? bareNamesOf(this._value)
			: vocabularyOf(this._value);
		const group = groups.get(key);
		if (group === undefined) {
			groups.set(key, { values: [this._value], indices: [this._index] });
		} else {
			group.values.push(this._value);
			group.indices.push(this._index);
		}
	}

	/**
	 * Take out one group whole.
	 * @param {Map<string, LiveWriteGroup>} groups the groups of one importance
	 * @param {string} key the group
	 * @param {Set<number>} dead where a dead write's index is added
	 * @returns {void}
	 */
	_drop(groups, key, dead) {
		const { indices } = /** @type {LiveWriteGroup} */ (groups.get(key));
		for (let i = 0; i < indices.length; i++) dead.add(indices[i]);
		this.size -= indices.length;
		groups.delete(key);
	}

	/**
	 * Take out the grouped writes of one importance the later value wins over.
	 * @param {Map<string, LiveWriteGroup> | null} groups the groups of one importance
	 * @param {string} property the printed property
	 * @param {string} read the later value
	 * @param {boolean} names whether the property takes a `<custom-ident>` list
	 * @param {Set<number>} dead where a dead write's index is added
	 * @returns {void}
	 */
	_dropGrouped(groups, property, read, names, dead) {
		if (groups === null || groups.size === 0) return;
		if (names) {
			this._dropCovered(groups, read, dead);
			return;
		}
		const vocabulary = vocabularyOf(read);
		if (vocabulary === "") return;
		const sign = vocabulary.charCodeAt(0);
		const keys =
			sign === CC_PLUS_SIGN || sign === CC_HYPHEN_MINUS
				? [`+${vocabulary.slice(1)}`, `-${vocabulary.slice(1)}`]
				: COLOR_VOCABULARIES;
		for (const key of keys) {
			const group = groups.get(key);
			// One value answers for its group.
			if (
				group !== undefined &&
				sameVocabulary(read, group.values[0], property)
			) {
				this._drop(groups, key, dead);
			}
		}
	}

	/**
	 * Take out the lists of the same names the later list covers.
	 * @param {Map<string, LiveWriteGroup>} groups the groups of one importance
	 * @param {string} read the later list
	 * @param {Set<number>} dead where a dead write's index is added
	 * @returns {void}
	 */
	_dropCovered(groups, read, dead) {
		const key = bareNamesOf(read);
		const group = groups.get(key);
		if (group === undefined) return;
		const { values, indices } = group;
		const oldest = Math.max(0, values.length - PREFIXED_LIST_CANDIDATES);
		for (let i = values.length - 1; i >= oldest; i--) {
			if (!coveredByLater(read, values[i])) continue;
			dead.add(indices[i]);
			values.splice(i, 1);
			indices.splice(i, 1);
			this.size--;
		}
		if (values.length === 0) groups.delete(key);
	}
}

/**
 * The shorthand value a family merge may emit: every longhand's value, in the
 * grammar's order. Each has to parse back into the longhand it was authored on,
 * so a value a second slot would also take declines the merge - `outline`'s
 * `auto` is both an `outline-style` and an `outline-color`.
 * @param {string} property the shorthand being written
 * @param {string[]} longhands the family's longhands, in grammar order
 * @param {string[]} values one component per longhand, in the same order
 * @returns {string | null} the shorthand value, or `null` when it is ambiguous
 */
const familyValue = (property, longhands, values) => {
	for (let i = 0; i < values.length; i++) {
		// CSS Variables 1 §3.1: a substitution leaves the whole shorthand invalid
		// at computed-value time where its longhand alone would lose one slot.
		if (containsSubstitutionFunction(values[i])) return null;
		if (familySlotOf(longhands, values[i]) !== i) return null;
	}
	// A slot holding its own initial says nothing, exactly as it says nothing
	// in the same value written by hand - where the target reads the slot.
	const dropped = shorthandSlotsReadable(property)
		? dropFamilyInitials(property, values)
		: null;
	return joinSlots(dropped === null ? values : dropped);
};

/**
 * The value a later declaration is read for, which is the one it is written as.
 * A shorthand the target cannot read is lowered into longhands, and the
 * shorthand it keeps carries the line alone - a value every target reads. So an
 * earlier declaration of that property is not the fallback its spelling makes
 * it look like: what is written over it is readable, and it is dead.
 * @param {string} text the declaration, as printed
 * @param {number} colon where its `:` stands
 * @param {string} property its lowercased property name
 * @returns {string} the value to read it by
 */
const writtenValue = (text, colon, property) => {
	const lowered =
		S._lowering === null ? null : S._lowering.writtenValue(text, property);
	return lowered === null ? printedValue(text, colon) : lowered;
};

// Every keyword `font-size` takes, `math` included, which `data.js`'s set leaves out.
const FONT_SIZE_KEYWORDS_WITH_MATH = new Set([
	"xx-small",
	"x-small",
	"small",
	"medium",
	"large",
	"x-large",
	"xx-large",
	"xxx-large",
	"smaller",
	"larger",
	"math"
]);

// FNV-1a over a name's char codes, which `declarationTable` and
// `lookUpSpellingId` must agree on.
const NAME_HASH_SEED = 0x811c9dc5 | 0;

/** @type {(hash: number, cc: number) => number} */
const nameHashStep = (hash, cc) => Math.imul(hash ^ cc, 0x01000193);

/**
 * The `declarationTable` number of the property a declaration's name spells:
 * case folded and escapes resolved; -1 custom, -2 a name it does not know.
 * @param {Node} n declaration
 * @returns {number} the spelling id, looked up on first read
 */
const spellingIdOf = (n) => {
	const i = n;
	if ((T._flags[i] & FLAG_PROPERTY_ID_READ) !== 0) return T._aux1[i];
	const id = S._input.startsWith("--", T._starts[i]) ? -1 : lookUpSpellingId(i);
	T._aux1[i] = id;
	T._flags[i] |= FLAG_PROPERTY_ID_READ;
	return id;
};

/**
 * A declaration's spelling id while `text` is still what it printed as, its
 * name unescaped. Compared by reference: the text is a rope, which reading it
 * by `charCodeAt` walks per call.
 * @param {Node} item a declaration of a block
 * @param {string} text its text as a pass now holds it, not empty
 * @param {PrintContext | PrintedBlock} writer the print context holding what each item printed
 * @returns {number} the spelling id, or -3 where only the text can say
 */
const ownSpellingId = (item, text, writer) => {
	const i = item;
	if (text !== writer.lookup(item)) return -3;
	const id = spellingIdOf(item);
	return (T._flags[i] & FLAG_NAME_ESCAPED) === 0 ? id : -3;
};

/**
 * `spellingIdOf` of a declaration not written `--`, read in place from the
 * input, so a name written without escapes allocates nothing.
 * @param {number} i the declaration's node id
 * @returns {number} the spelling id, -1 custom or -2 unknown
 */
const lookUpSpellingId = (i) => {
	const input = S._input;
	const start = T._starts[i];
	const end = T._aux0[i];
	const table = declarationTable();
	let hash = NAME_HASH_SEED;
	for (let at = start; at < end; at++) {
		const cc = input.charCodeAt(at);
		if (cc === CC_REVERSE_SOLIDUS || cc > 127) {
			const written = input.slice(start, end);
			if (written.includes("\\")) T._flags[i] |= FLAG_NAME_ESCAPED;
			return spellingIdOfName(table, written);
		}
		// `nameHashStep` written out: unoptimized code never inlines the call.
		hash = Math.imul(
			hash ^ (cc >= CC_UPPER_A && cc <= CC_UPPER_Z ? cc | 0x20 : cc),
			0x01000193
		);
	}
	const { slots, names } = table;
	const length = end - start;
	for (let slot = hash & table.mask; ; slot = (slot + 1) & table.mask) {
		const entry = slots[slot];
		if (entry === 0) return -2;
		const name = names[entry - 1];
		if (name.length !== length) continue;
		let at = 0;
		while (at < length) {
			const cc = input.charCodeAt(start + at);
			const folded = cc >= CC_UPPER_A && cc <= CC_UPPER_Z ? cc | 0x20 : cc;
			if (folded !== name.charCodeAt(at)) break;
			at++;
		}
		if (at === length) return entry - 1;
	}
};

/**
 * `lookUpSpellingId` for a name written with an escape or a non-ASCII character.
 * @param {DeclarationTable} table the numbering
 * @param {string} written the name as written
 * @returns {number} the spelling id, -1 custom or -2 unknown
 */
const spellingIdOfName = (table, written) => {
	const name = unescapeIdentifier(written);
	if (name.startsWith("--")) return -1;
	const id = table.ids.get(toLowerCaseIfNeeded(name));
	return id === undefined ? -2 : id;
};

/**
 * @returns {DeclarationTable} the table, built on first use
 */
const declarationTable = () => {
	if (S._declarationTableValue !== undefined) return S._declarationTableValue;
	const rankMap = getDeclarationRanks();
	/** @type {Map<string, number>} */
	const ids = new Map();
	/** @type {string[]} */
	const names = [];
	for (const name of rankMap.keys()) {
		ids.set(name, names.length);
		names.push(name);
	}
	const ranks = new Int32Array(names.length);
	const canonical = new Int32Array(names.length);
	for (let i = 0; i < names.length; i++) {
		ranks[i] = /** @type {number} */ (rankMap.get(names[i]));
		// Every alias the table ranks is of a property it ranks too.
		canonical[i] = /** @type {number} */ (ids.get(canonicalProperty(names[i])));
	}
	let size = 1;
	while (size < names.length * 4) size *= 2;
	const slots = new Int32Array(size);
	for (let i = 0; i < names.length; i++) {
		const name = names[i];
		let hash = NAME_HASH_SEED;
		for (let at = 0; at < name.length; at++) {
			hash = nameHashStep(hash, name.charCodeAt(at));
		}
		let slot = hash & (size - 1);
		while (slots[slot] !== 0) slot = (slot + 1) & (size - 1);
		slots[slot] = i + 1;
	}
	S._declarationTableValue = {
		ids,
		ranks,
		canonical,
		names,
		all: /** @type {number} */ (ids.get("all")),
		matters: Array.from({ length: names.length }, () => undefined),
		slots,
		mask: size - 1
	};
	return S._declarationTableValue;
};

/**
 * `orderMatters` of two numbered properties, -1 for a custom one.
 * @param {DeclarationTable} table the numbering
 * @param {number} a a property's canonical number
 * @param {number} b another
 * @returns {boolean} true when the two must keep their order
 */
const orderMattersById = (table, a, b) => {
	if (a === b || a === table.all || b === table.all) return true;
	// Two custom properties are both -1 yet never trade places: they share a rank.
	if (a === -1 || b === -1) return false;
	let row = table.matters[a];
	// A sheet names few properties, so most rows of the square are never asked of.
	if (row === undefined) {
		row = table.matters[a] = new Uint8Array(table.names.length);
	}
	const known = row[b];
	if (known !== 0) return known === 2;
	const matters = computeOrderMatters(table.names[a], table.names[b]);
	row[b] = matters ? 2 : 1;
	return matters;
};

/**
 * Whether a block writes declarations and nothing else: a nested rule that
 * prints nothing is no rule its order has to keep.
 * @param {CssPath} path the walk's accessors
 * @param {Node[]} items the block's children
 * @param {string[]} texts what each printed
 * @returns {boolean} true when every child written is a declaration
 */
const writesOnlyDeclarations = (path, items, texts) => {
	for (let i = 0; i < items.length; i++) {
		if (texts[i].length !== 0 && path.type(items[i]) !== NodeType.Declaration) {
			return false;
		}
	}
	return true;
};

/**
 * The order to print a block's declarations in: each one no family ranks where
 * it stands, then the ranked ones family by family, so blocks setting the same
 * things read alike. Null keeps the block as written - a property no dataset
 * names, or two declarations whose order can decide what is read, would move.
 * @param {string[]} texts the declarations as printed, or a block's item texts
 * @param {Node[] | null} items the block's items, read by `ownSpellingId`
 * @param {number[]} indices which of `texts` are the declarations
 * @param {PrintContext=} writer the print context, given with `items`
 * @returns {number[] | null} where each comes from, or null to keep them as written
 */
const declarationOrder = (texts, items, indices, writer) => {
	const table = declarationTable();
	/** @type {number[]} */
	const properties = [];
	/** @type {number[]} */
	const rankOf = [];
	let ranked = false;
	for (let k = 0; k < indices.length; k++) {
		const at = indices[k];
		let id =
			items === null
				? -3
				: ownSpellingId(
						items[at],
						texts[at],
						/** @type {PrintContext} */ (writer)
					);
		if (id === -3) {
			const text = texts[at];
			const colon = text.indexOf(":");
			if (colon <= 0) return null;
			const property = toLowerCaseIfNeeded(text.slice(0, colon));
			const known = table.ids.get(property);
			id = property.startsWith("--") ? -1 : known === undefined ? -2 : known;
		}
		if (id === -1) {
			properties.push(-1);
			rankOf.push(-1);
			continue;
		}
		if (id === -2) return null;
		const rank = table.ranks[id];
		if (rank !== -1) ranked = true;
		properties.push(table.canonical[id]);
		rankOf.push(rank);
	}
	if (!ranked) return null;
	// Already in rank order, which half of all blocks are: the stable sort would
	// hand every index back where it stands.
	let inOrder = true;
	for (let i = 1; i < rankOf.length && inOrder; i++) {
		if (rankOf[i] < rankOf[i - 1]) inOrder = false;
	}
	if (inOrder) return null;
	// A stable insertion sort by rank: blocks are short, and this allocates no
	// comparator and no copy as `Array#sort` does.
	/** @type {number[]} */
	const order = [];
	for (let i = 0; i < rankOf.length; i++) {
		let at = order.length;
		order.push(i);
		while (at > 0 && rankOf[order[at - 1]] > rankOf[i]) {
			order[at] = order[at - 1];
			at--;
		}
		order[at] = i;
	}
	// Not the identity: the ranks were out of order, and a stable sort of a list
	// not already sorted moves something.
	for (let i = 0; i < order.length; i++) {
		// Each declaration that now stands after one written later than it, the
		// ones still at their index included: `[a, b, c]` printed `[c, b, a]`.
		for (let j = i + 1; j < order.length; j++) {
			if (
				order[j] < order[i] &&
				orderMattersById(table, properties[order[i]], properties[order[j]])
			) {
				return null;
			}
		}
	}
	return order;
};

/**
 * Where each rule of a block is written last: an identical later sibling wins
 * the tie wherever both are read, so an earlier one is read for nothing.
 * @param {CssPath | PrintedBlock} path the walk's accessors
 * @param {Node[]} items the declarations and rules, in source order
 * @param {(index: number) => string} textAt a rule's printed text, by its index
 * @returns {Map<string, number>} the last index of each rule, by its text
 */
const lastRuleIndexes = (path, items, textAt) => {
	/** @type {Map<string, number>} */
	const last = new Map();
	for (let i = 0; i < items.length; i++) {
		if (path.type(items[i]) === NODE_TYPE_DECLARATION) continue;
		const text = textAt(i);
		if (text.length !== 0 && !namesPositionalAtRule(text)) last.set(text, i);
	}
	return last;
};

/**
 * Merge each family of a block's longhands into its shorthand.
 * @param {CssPath | PrintedBlock} path the walk's accessors
 * @param {Declaration[]} decls the block's declarations
 * @param {Node[]} items the declarations and rules, in source order
 * @param {PrintContext | PrintedBlock} writer the print context holding each node's text
 * @param {Map<string, number>} at which declaration wrote each property last
 * @param {Set<string>} repeated the properties more than one live declaration writes
 * @param {Set<Node> | null} deadWrites the writes a later one leaves carrying nothing
 * @param {boolean} placement whether the block writes both `grid-row` and `grid-column`
 * @param {boolean} template whether the block writes every `grid-template` longhand
 * @returns {Map<Node, string>[] | null} what each merge writes for the declarations it took, or null for none
 */
const mergeFamilies = (
	path,
	decls,
	items,
	writer,
	at,
	repeated,
	deadWrites,
	placement,
	template
) => {
	/** @type {Map<Node, string>[] | null} */
	let merges = null;
	// Child rules before each declaration: a family whose first and last
	// count the same has none between them for the merge to step over.
	/** @type {Uint32Array | null} */
	let rulesBefore = null;
	if (items !== decls) {
		rulesBefore = new Uint32Array(decls.length);
		const lastRules = S._transforms.removeDeadRules
			? lastRuleIndexes(path, items, (i) => writer.get(items[i]))
			: null;
		let seen = 0;
		let next = 0;
		for (let i = 0; i < items.length; i++) {
			if (next < decls.length && items[i] === decls[next]) {
				rulesBefore[next++] = seen;
				continue;
			}
			// One gone from the output parts nothing, as `supersede` reads it.
			const text = writer.get(items[i]);
			if (text.length === 0) continue;
			const last = lastRules === null ? undefined : lastRules.get(text);
			if (last === undefined || last === i) seen++;
		}
	}
	for (let t = 0; t < MERGE_TABLES.length; t++) {
		const table = MERGE_TABLES[t][0];
		const mode = MERGE_TABLES[t][1];
		const merged = mergeBoxLonghands(
			path,
			decls,
			writer,
			table,
			mode,
			at,
			repeated,
			rulesBefore,
			deadWrites
		);
		if (merged !== null) {
			if (merges === null) merges = [];
			merges.push(merged);
		}
	}
	const grid =
		placement && S._transforms.mergeLonghands
			? mergeGridPlacement(
					path,
					decls,
					writer,
					at,
					repeated,
					rulesBefore,
					deadWrites
				)
			: null;
	if (grid !== null) {
		if (merges === null) merges = [];
		merges.push(grid);
	}
	const gridTemplate =
		template && S._transforms.mergeLonghands
			? mergeGridTemplate(
					path,
					decls,
					writer,
					at,
					repeated,
					rulesBefore,
					deadWrites
				)
			: null;
	if (gridTemplate !== null) {
		if (merges === null) merges = [];
		merges.push(gridTemplate);
	}
	return merges;
};

/**
 * Merge a block's longhands into their shorthands, and find the writes a later
 * one of the same property leaves carrying nothing.
 * @param {CssPath | PrintedBlock} path the walk's accessors
 * @param {Declaration[]} decls the block's declarations
 * @param {Node[]} items the declarations and rules, in source order
 * @param {PrintContext | PrintedBlock} writer the print context holding each node's text
 * @param {boolean} keyframe whether the block is a keyframe's, which ignores `!important`
 * @returns {{ merges: Map<Node, string>[] | null, deadWrites: Set<Node> | null } | null} what the merge writes for each declaration it took, and the dead writes, or null for neither
 */
const mergeLonghands = (path, decls, items, writer, keyframe) => {
	/** @type {Map<Node, string>[] | null} */
	let merges = null;
	// A write a later one of the same property leaves carrying nothing, found
	// before the merge so the family reads as the output will carry it.
	/** @type {Set<Node> | null} */
	let deadWrites = null;
	let shaped = 0;
	for (let i = 0; i < decls.length && shaped < 2; i++) {
		if (path instanceof PrintedBlock || mayBeMergeableName(decls[i])) shaped++;
	}
	if (shaped >= 2) {
		// One pass over the names for all three tables: which declaration wrote each
		// property, which was written twice, and how many a shorthand could gather.
		// One needs two, so a block holding fewer writes none - almost every block.
		/** @type {Map<string, number>} */
		const at = new Map();
		/** @type {Set<string>} */
		const repeated = new Set();
		/** @type {Map<string, LiveWrites> | null} */
		let live = null;
		/** @type {Set<number>} */
		const dead = new Set();
		/** @type {Map<string, number>} */
		const seen = new Map();
		/**
		 * @param {LiveWrites} writes the writes of its property before it
		 * @param {number} index a declaration's index
		 * @returns {void}
		 */
		const write = (writes, index) => {
			const text = writer.get(decls[index]);
			const colon = text.indexOf(":");
			// One printing nothing stands over nothing.
			if (colon <= 0) {
				writes.add(index, "", false, importantIn(path, decls[index]));
				return;
			}
			// A repeat of its text is dead whatever the text writes.
			const repeat = seen.get(text);
			if (repeat !== undefined) dead.add(repeat);
			seen.set(text, index);
			const property = printedProperty(text, colon);
			writes.write(
				index,
				property,
				printedValue(text, colon),
				writtenValue(text, colon, property),
				importantIn(path, decls[index]),
				keyframe,
				dead
			);
		};
		let mergeableNames = 0;
		for (let i = 0; i < decls.length; i++) {
			const raw = path.name(decls[i]);
			// A custom property's name is case-sensitive, as `cascadeName` reads it.
			const property = raw.startsWith("--") ? raw : asciiLowercaseName(raw);
			let before = at.get(property);
			if (before !== undefined) {
				// One printing nothing is no write, so it repeats nothing.
				if (writer.get(decls[i]).length === 0) continue;
				if (writer.get(decls[before]).length === 0) before = undefined;
			}
			if (before === undefined) {
				if (MERGE_LONGHANDS.has(property)) mergeableNames++;
			} else if (S._transforms.removeDeadRules && !raw.startsWith("--")) {
				if (live === null) live = new Map();
				let writes = live.get(property);
				if (writes === undefined) {
					writes = new LiveWrites();
					live.set(property, writes);
					write(writes, before);
				}
				write(writes, i);
			} else {
				repeated.add(property);
			}
			at.set(property, i);
		}
		if (live !== null) {
			/** @type {Set<string>} */
			const standing = new Set();
			for (let i = 0; i < decls.length; i++) {
				if (dead.has(i)) continue;
				const property = asciiLowercaseName(path.name(decls[i]));
				if (!live.has(property)) continue;
				if (standing.has(property)) repeated.add(property);
				else standing.add(property);
			}
		}
		if (dead.size !== 0) {
			deadWrites = new Set();
			for (const index of dead) deadWrites.add(decls[index]);
		}
		// Both asked of every block, as few write either.
		const row = at.has("grid-row");
		const column = at.has("grid-column");
		const placement = row && column;
		const template = GRID_TEMPLATE_LONGHANDS.every((name) => at.has(name));
		if (mergeableNames >= 2 || placement || template) {
			merges = mergeFamilies(
				path,
				decls,
				items,
				writer,
				at,
				repeated,
				deadWrites,
				placement,
				template
			);
		}
	}
	return merges === null && deadWrites === null ? null : { merges, deadWrites };
};

/**
 * Find what a later child of a block supersedes, and fold following longhands
 * into the shorthand before them.
 * @param {CssPath | PrintedBlock} path the walk's accessors
 * @param {Node[]} items the declarations and rules, in source order
 * @param {string[]} texts each item's printed text, rewritten in place
 * @param {PrintContext | PrintedBlock} writer the print context holding each node's text
 * @param {Set<Node> | null} deadWrites the writes the merge already read as dead
 * @param {Set<Node> | null} pendingRules the rules a prefix twin may still take back
 * @param {boolean} keyframe whether the block is a keyframe's, which ignores `!important`
 * @param {boolean} dropDead whether to drop the writes a later one supersedes
 * @param {boolean} foldLonghands whether to fold following longhands
 * @returns {Set<number>} the indices of the items superseded
 */
const supersede = (
	path,
	items,
	texts,
	writer,
	deadWrites,
	pendingRules,
	keyframe,
	dropDead,
	foldLonghands
) => {
	/** @type {Set<number>} */
	const superseded = new Set();
	if (dropDead) {
		// A write the merge above already read as dead goes here: it read the
		// family as the output carries it, so the output must carry it that way.
		if (deadWrites !== null) {
			for (let i = 0; i < items.length; i++) {
				if (deadWrites.has(items[i])) superseded.add(i);
			}
		}
		if (items.length <= PAIRWISE_ITEMS) {
			supersedeByPairs(path, items, texts, superseded, keyframe, writer);
		} else {
			/** @type {Map<string, number>} */
			const seen = new Map();
			/** @type {Map<string, LiveWrites>} */
			const wrote = new Map();
			const lastRules = lastRuleIndexes(path, items, (i) => texts[i]);
			for (let i = 0; i < items.length; i++) {
				// A nested rule parts the declarations around it into their own
				// rules, so the one before it is read at its own place in the
				// cascade rather than resolving to the one after.
				if (path.type(items[i]) !== NODE_TYPE_DECLARATION) {
					// One gone from the output parts nothing.
					const last = lastRules.get(texts[i]);
					if (texts[i].length === 0) continue;
					if (last !== undefined && last > i) {
						superseded.add(i);
						continue;
					}
					seen.clear();
					wrote.clear();
					continue;
				}
				const text = texts[i];
				const at = seen.get(text);
				if (at !== undefined) superseded.add(at);
				seen.set(text, i);
				const colon = text.indexOf(":");
				if (colon <= 0) continue;
				// A custom property's value is a token stream nothing here reads, so
				// only its case-sensitive name and its importance decide.
				const custom = text.charCodeAt(1) === CC_HYPHEN_MINUS;
				const property = custom
					? text.slice(0, colon)
					: printedProperty(text, colon);
				const important = importantIn(path, items[i]);
				let writes = wrote.get(property);
				if (writes === undefined) {
					writes = new LiveWrites();
					wrote.set(property, writes);
				}
				if (custom) {
					// Whatever it writes, it wins as it would over its own copy.
					if (customWriteDead(path, items[i], items[i], keyframe)) {
						writes.clear(important, superseded);
					}
					writes.add(i, "", false, important);
					continue;
				}
				const value = printedValue(text, colon);
				writes.write(
					i,
					property,
					value,
					value,
					important,
					keyframe,
					superseded
				);
				const longhands = overridableLonghands(property);
				if (
					longhands === undefined ||
					(keyframe && important) ||
					!valueReadByTarget(property, value)
				) {
					continue;
				}
				for (const longhand of longhands) {
					const before = wrote.get(longhand);
					if (before !== undefined) before.clear(important, superseded);
				}
			}
		}
	}
	if (superseded.size !== 0) {
		for (const i of neededVendorCopies(texts, (at) => superseded.has(at))) {
			superseded.delete(i);
		}
	}
	// After the supersedes: a declaration a later one already made dead is
	// no shorthand to fold into, and folding never makes one dead.
	if (foldLonghands) {
		foldFollowingLonghands(path, items, texts, superseded, writer);
	}
	// A dead child parts nothing, so the two that stood either side of one
	// are adjacent in what goes out and join there rather than a pass later.
	if (superseded.size !== 0 && !(path instanceof PrintedBlock)) {
		mergeAdjacentRules(items, texts, pendingRules, superseded);
	}
	return superseded;
};

/**
 * Whether two of some declarations could merge, fold or shadow each other: one
 * is written twice, or two write what one shorthand sets.
 * @param {PrintedBlock} block the declarations
 * @returns {boolean} false only when no pass would change them
 */
const mayInteract = (block) => {
	const table = declarationTable();
	/** @type {Set<string>} */
	const properties = new Set();
	// The known ones alone, so a block of custom properties is read once.
	/** @type {number[]} */
	const ids = [];
	let mergeable = false;
	for (let i = 0; i < block.texts.length; i++) {
		const property = toLowerCaseIfNeeded(block.name(i));
		if (properties.has(property)) return true;
		properties.add(property);
		if (MERGE_LONGHANDS.has(property)) {
			if (mergeable) return true;
			mergeable = true;
		}
		const id = table.ids.get(property);
		const canonical = id === undefined ? -1 : table.canonical[id];
		if (canonical === -1) continue;
		for (const other of ids) {
			if (orderMattersById(table, canonical, other)) return true;
		}
		ids.push(canonical);
	}
	return (
		(properties.has("grid-row") && properties.has("grid-column")) ||
		GRID_TEMPLATE_LONGHANDS.every((name) => properties.has(name))
	);
};

const DECORATION_LINE_RE =
	/^text-decoration(-line)?(:(?:none|(?:(?:underline|overline|line-through) ?)+)(?:!important)?;)$/;

/**
 * Fold a `text-decoration-line` into the `text-decoration` a lowering left only
 * a line in, whatever other longhands of it stand between.
 * @param {string[]} declarations the declarations, each with its `;`
 * @returns {string[]} them folded, the same list where none folds
 */
const foldDecorationLine = (declarations) => {
	let at = -1;
	/** @type {string[]} */
	const kept = [];
	for (const text of declarations) {
		const line = DECORATION_LINE_RE.exec(text);
		if (line !== null && line[1] === undefined) {
			at = kept.length;
		} else if (
			line !== null &&
			at !== -1 &&
			kept[at].endsWith("!important;") === text.endsWith("!important;")
		) {
			kept[at] = `text-decoration${line[2]}`;
			continue;
		} else if (/^(?:all|(?:-[a-z]+-)?text-decoration(?:-line)?):/.test(text)) {
			at = -1;
		}
		kept.push(text);
	}
	return kept.length === declarations.length ? declarations : kept;
};

// How often a settled block is settled again: a merge can make a write dead, and
// a write gone lets a family merge.
const SETTLE_ROUNDS = 4;

/**
 * Run a block's passes over declarations only their text is left of - joined out
 * of two rules, or written by a lowering - as a print of that text would.
 * @param {string[]} declarations the declarations, each with its `;`
 * @param {boolean} keyframe whether the block is a keyframe's
 * @returns {string[] | null} them settled, or null where nothing changes
 */
const settleDeclarations = (declarations, keyframe) => {
	const dropDead = S._transforms.removeDeadRules;
	const fold = S._transforms.mergeLonghands;
	if (!dropDead && !fold) return null;
	let current = declarations;
	for (let round = 0; round < SETTLE_ROUNDS; round++) {
		if (S._prefixing !== null) {
			const drops = vendorCopyDrops(current, null);
			const standing = current.filter((_, i) => !drops(i));
			if (standing.length !== current.length) current = standing;
		}
		const block = new PrintedBlock(current);
		if (current.length < 2 || !mayInteract(block)) break;
		/** @type {Declaration[]} */
		const items = current.map((_, i) => i);
		const merged = mergeLonghands(block, items, items, block, keyframe);
		const before = current;
		const texts = [...before];
		if (merged !== null && merged.merges !== null) {
			for (const merges of merged.merges) {
				for (const [node, text] of merges) texts[node] = text;
			}
		}
		block.texts = texts;
		const superseded = supersede(
			block,
			items,
			texts,
			block,
			merged === null ? null : merged.deadWrites,
			null,
			keyframe,
			dropDead,
			fold
		);
		const next = texts.filter(
			(text, i) => text.length !== 0 && !superseded.has(i)
		);
		if (
			next.length === before.length &&
			next.every((text, i) => text === before[i])
		) {
			break;
		}
		current = next;
	}
	// A shorthand the merge wrote is lowered as the print of it would be.
	const lowering = S._lowering;
	if (fold && lowering !== null) {
		/** @type {string[]} */
		const lowered = [];
		for (const text of current) {
			const expanded = lowering.shorthand(text);
			if (expanded === null) {
				lowered.push(text);
			} else {
				for (const one of splitPrintedDeclarations(expanded)) {
					if (one.length !== 0) lowered.push(`${one};`);
				}
			}
		}
		if (lowered.length !== current.length) current = lowered;
	}
	if (fold) current = foldDecorationLine(current);
	if (current === declarations) return null;
	return S._oldTokenizer ? current.map(spaceForOldTokenizer) : current;
};

/**
 * Whether two property sets can name the same declaration - `all` holds the
 * lot, and a shorthand holds every longhand it sets, which is not always one
 * its name prefixes (`inset` sets `top`, `font` sets `line-height`).
 * @param {Set<string>} a one block's properties
 * @param {Set<string>} b the other's
 * @returns {boolean} true when a declaration in one could be shadowed by the other
 */
const propertiesOverlap = (a, b) => {
	if (a.has("all") || b.has("all")) return true;
	/** @type {Set<string>} */
	const names = new Set();
	for (const property of a) {
		eachPropertyName(property, (name) => {
			names.add(name);
		});
	}
	for (const property of b) {
		if (eachPropertyName(property, (name) => names.has(name))) return true;
	}
	return false;
};

/**
 * Gather each named `@layer` block into the first sibling block of that name.
 * They are one layer however far apart they stand, and what separates them is in
 * another layer or in none - either way ordered against these by the cascade
 * rather than by where they sit, so moving the later body up is not a move the
 * cascade can see. An anonymous `@layer {` is a layer of its own and is left
 * alone (see `ANONYMOUS_LAYER_RE`).
 * @param {Node[]} items the siblings, in the order their texts stand in
 * @param {string[]} texts the siblings' printed texts, rewritten in place
 * @returns {void}
 */
const mergeNamedLayerBlocks = (items, texts) => {
	if (!S._transforms.mergeRules) return;
	// Which siblings could be one at all, read off the nodes: asking a text
	// makes the rope that node printed flatten, and this runs for every block.
	let named = false;
	for (let i = 0; i < items.length && !named; i++) {
		named = isNamedLayerAtRule(items[i]);
	}
	if (!named) return;
	/** @type {Map<string, SeenLayer> | null} */
	let first = null;
	for (let i = 0; i < texts.length; i++) {
		const text = texts[i];
		const prelude = isNamedLayerAtRule(items[i])
			? namedLayerOpener(text)
			: null;
		if (prelude === null) {
			// Read the same way the streamed path reads it, so which blocks gather
			// does not turn on whether the block was small enough to assemble.
			if (first !== null) forgetLayersWritten(first, text);
			continue;
		}
		if (first === null) first = new Map();
		const seen = first.get(prelude);
		const deep = opensNestedLayer(text, prelude);
		noteLayerBlock(
			first,
			trimCssWhiteSpace(prelude.slice(NAMED_LAYER_OPENER_HEAD, -1)),
			deep
		);
		if (seen === undefined || (deep && seen.subtree)) {
			first.set(prelude, { at: i, subtree: false });
			continue;
		}
		// Both bodies keep their order, so the layer reads as it was written. Read
		// as rules where they can be, so the pair meeting at the seam joins too.
		const at = seen.at;
		const before = ruleEntryOf(items[at], texts[at]);
		const entry = ruleEntryOf(items[i], text);
		const joined = joinRuleEntries(before, entry, false);
		// The block the gather grew is what this sibling carries from here on, so
		// the seam it made is settled rather than left for a second pass.
		const merged = joined === null ? null : settleJoinedSeams(joined);
		texts[at] =
			merged === null
				? `${texts[at].slice(0, -1)}${text.slice(prelude.length)}`
				: merged.text;
		if (merged !== null) {
			setRuleEntry(items[at], merged);
		} else if (/** @type {RuleEntry[]} */ (before.children).length === 0) {
			// Only an empty block refuses the join, and folding one adds nothing:
			// the sibling reads as the other block.
			setRuleEntry(items[at], entry);
		}
		texts[i] = "";
	}
};

/**
 * Whether every rule between two siblings leaves the moved block's properties
 * alone, so moving it past them cannot change what any element reads. Anything
 * whose declarations this cannot read - a raw item, a rule with a nested one in
 * it, an at-rule a later one by its name replaces - stands in the way whatever
 * it says.
 * @param {Node[]} items the parent's children in source order
 * @param {string[]} texts their printed texts
 * @param {number} from the index the block would move to
 * @param {number} to the index it moves from
 * @param {Set<string>} declared the moved block's properties
 * @param {Set<string> | null} subjects the element types the moved selectors
 * match, or null where one may match any element
 * @returns {boolean} true when nothing between can shadow them
 */
const nothingBetweenShadows = (items, texts, from, to, declared, subjects) => {
	for (let i = from + 1; i < to; i++) {
		if (texts[i].length === 0) continue;
		const between = ruleEntryOf(items[i], texts[i]);
		if (between.prelude === -1) return false;
		// A condition only narrows which elements read the block it holds, so what
		// it can shadow is what its own rules declare.
		const written = between.atRule
			? readableCondition(between)
				? atRuleDeclaredProperties(between)
				: null
			: between.plain
				? blockProperties(between.text.slice(between.prelude + 1, -1))
				: null;
		if (written === null) return false;
		if (
			propertiesOverlap(declared, written) &&
			!subjectsDisjoint(subjects, entrySubjectTypes(between))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Whether no element can match both sets' subjects: an element has one type, so
 * rules whose subjects name different ones never meet in its cascade.
 * @param {Set<string> | null} a one set of subject types
 * @param {Set<string> | null} b the other
 * @returns {boolean} true when the two share no element
 */
const subjectsDisjoint = (a, b) => {
	if (a === null || b === null) return false;
	for (const type of a) if (b.has(type)) return false;
	return true;
};

/**
 * Join an at-rule onto an earlier sibling stating the same condition, past the
 * rules between them. The later block's rules move to where the earlier one
 * ends, so only what stands between them can read differently for it.
 * @param {Node[]} items the parent's children in source order
 * @param {string[]} texts their printed texts, rewritten in place
 * @param {Map<string, number>} held the index each prelude was first seen at
 * @param {RuleEntry} entry the at-rule reached now
 * @param {number} at its index
 * @returns {void}
 */
const mergeDistantAtRule = (items, texts, held, entry, at) => {
	const prelude = entryPrelude(entry);
	// WHY: a layer's place in the cascade is where its name is first written, not
	// what its prelude states, so two blocks naming one are not the pair of equal
	// conditions this joins. `mergeNamedLayerBlocks` gathers those under the rule
	// that order gives it, and an anonymous `@layer` opens a layer of its own.
	if (atRuleName(prelude) === "layer") return;
	const first = held.get(prelude);
	if (first === undefined) {
		held.set(prelude, at);
		return;
	}
	const declared = atRuleDeclaredProperties(entry);
	if (declared === null) return;
	if (
		!nothingBetweenShadows(
			items,
			texts,
			first,
			at,
			declared,
			entrySubjectTypes(entry)
		)
	) {
		return;
	}
	const joined = joinRuleEntries(
		ruleEntryOf(items[first], texts[first]),
		entry,
		false
	);
	if (joined === null) return;
	// The rule it moved into is what the block carries from here on, so the seam
	// the move made settles here rather than at the join.
	const merged = settleJoinedSeams(joined);
	setRuleEntry(items[first], merged);
	texts[first] = merged.text;
	texts[at] = "";
};

/**
 * Whether a later printed declaration of one property leaves an earlier one in
 * another block read for nothing - the same question `laterWriteWins` answers
 * within one block, asked of printed text.
 * @param {string} property the lowercased property both write
 * @param {string} earlier the earlier declaration's printed value
 * @param {string} later the later one's
 * @returns {boolean} true when the earlier one is read for nothing
 */
const printedWriteIsDead = (property, earlier, later) => {
	// A custom property's value is a token stream nothing here reads, and `all`
	// stands for every property, which no one value answers for.
	if (property === "all" || property.startsWith("--")) return false;
	const important = PRINTED_IMPORTANT_RE.exec(later);
	// An `!important` earlier one still wins over a later plain declaration.
	if (important === null && PRINTED_IMPORTANT_RE.test(earlier)) return false;
	const laterValue =
		important === null ? later : later.slice(0, important.index).trimEnd();
	const earlierValue = earlier.replace(PRINTED_IMPORTANT_RE, "").trimEnd();
	// Past other rules a substitution is read only as the vocabulary it shares.
	if (
		heldSubstitutions(laterValue) === null &&
		valueReadByTarget(property, laterValue)
	) {
		return true;
	}
	return CUSTOM_IDENT_LIST_PROPERTIES.has(property)
		? coveredByLater(laterValue, earlierValue)
		: sameVocabulary(laterValue, earlierValue, property);
};

/**
 * Whether a later rule of the same prelude writes again every declaration an
 * earlier one holds, which leaves the earlier read for nothing.
 * @param {RuleEntry} entry the earlier rule
 * @param {Map<string, string>} later the later rule's last value per property
 * @returns {boolean} true when the earlier rule can go
 */
const ruleWrittenAgain = (entry, later) => {
	const declarations = blockDeclarations(
		entry.text.slice(entry.prelude + 1, -1)
	);
	// A block this cannot read apart is never dropped.
	if (declarations === null) return false;
	for (const one of declarations) {
		const value = later.get(one.property);
		if (
			value === undefined ||
			!printedWriteIsDead(one.property, one.value, value)
		) {
			return false;
		}
	}
	return true;
};

/**
 * Drop a nested rule an identical later sibling stands for: wherever both are
 * read the later wins the tie, so the earlier is dead before any join could
 * fold it into a neighbor the later copy then has to cut it back out of.
 * @param {CssPath} path the walk's accessors
 * @param {Node[]} items the block's declarations and rules, in source order
 * @param {string[]} texts their printed texts, rewritten in place
 * @returns {void}
 */
const dropRulesRepeatedLater = (path, items, texts) => {
	/** @type {Set<string> | null} */
	let later = null;
	for (let i = items.length - 1; i >= 0; i--) {
		const text = texts[i];
		if (
			text.length === 0 ||
			path.type(items[i]) === NodeType.Declaration ||
			namesPositionalAtRule(text)
		) {
			continue;
		}
		if (later === null) later = new Set();
		if (later.has(text)) {
			texts[i] = "";
		} else {
			later.add(text);
		}
	}
};

/**
 * Drop a rule a later sibling of the same prelude writes wholly again, past
 * whatever stands between them: wherever both are read, the later wins the tie.
 * Only whole rules: one left shorter no longer equals a copy that drops it.
 * @param {Node[]} items the parent's children in source order
 * @param {string[]} texts their printed texts, rewritten in place
 * @returns {boolean} true when any rule was dropped
 */
const dropRulesWrittenAgain = (items, texts) => {
	let dropped = false;
	/** @type {Map<string, number[]> | null} */
	let held = null;
	for (let i = 0; i < items.length; i++) {
		if (texts[i].length === 0 || T._types[items[i]] === NodeType.Declaration) {
			continue;
		}
		const entry = ruleEntryOf(items[i], texts[i]);
		// Keyframes of one selector are not one cascade in every engine: an older
		// one reads only the last block written for it.
		if (
			entry.prelude === -1 ||
			entry.atRule ||
			!entry.plain ||
			entry.listKind === LIST_KIND_KEYFRAME
		) {
			continue;
		}
		const prelude = entryPrelude(entry);
		if (held === null) held = new Map();
		const earlier = held.get(prelude);
		// Read apart only once a prelude repeats: `ruleWrittenAgain` skips a first
		// one holding a block, as it would never have been held.
		if (earlier === undefined) {
			held.set(prelude, [i]);
			continue;
		}
		// A value holding a block is no declaration this reads apart, so the rule
		// is neither dropped nor what drops one.
		const declarations = blockDeclarations(
			entry.text.slice(entry.prelude + 1, -1)
		);
		if (declarations === null) continue;
		/** @type {Map<string, string>} */
		const later = new Map();
		for (const one of declarations) later.set(one.property, one.value);
		for (const at of earlier) {
			// One a copy between them already took is not there to drop again, and
			// an identical one is the joins' to place.
			if (texts[at].length === 0 || texts[at] === texts[i]) continue;
			if (ruleWrittenAgain(ruleEntryOf(items[at], texts[at]), later)) {
				texts[at] = "";
				dropped = true;
			}
		}
		earlier.push(i);
	}
	return dropped;
};

/**
 * Join sibling rules that print the same block with other rules between them.
 * Unlike `mergeAdjacentRules` this moves a selector past what stands in its
 * way, so the cascade is only unchanged where nothing between declares a
 * property the shared block does.
 * @param {Node[]} items the parent's children in source order
 * @param {string[]} texts their printed texts, rewritten in place
 * @returns {void}
 */
const mergeDistantRules = (items, texts) => {
	if (!S._mergingDistantRules) return;
	/** @type {Map<string, number>} */
	const held = new Map();
	// The same, for at-rules: those join by stating one condition twice, so they
	// are held under their prelude where a plain rule is held under its block.
	/** @type {Map<string, number>} */
	const heldAtRules = new Map();
	// The rules selectors moved into, whose lists are canonicalized once at the
	// end: a rule can gather from several later ones.
	/** @type {Set<number>} */
	const joined = new Set();
	for (let i = 0; i < items.length; i++) {
		if (texts[i].length === 0) continue;
		const entry = ruleEntryOf(items[i], texts[i]);
		if (entry.prelude === -1) continue;
		if (entry.atRule) {
			mergeDistantAtRule(items, texts, heldAtRules, entry, i);
			continue;
		}
		if (!entryListable(entry)) continue;
		const block = entry.text.slice(entry.prelude);
		const at = held.get(block);
		if (at === undefined) {
			held.set(block, i);
			continue;
		}
		// A block repeated at a distance already compresses well, so a merge earns
		// wire bytes only where the copy it drops is worth twice the selector.
		if (block.length <= 2 * entry.prelude) continue;
		const before = ruleEntryOf(items[at], texts[at]);
		if (
			!nothingBetweenShadows(
				items,
				texts,
				at,
				i,
				blockProperties(block.slice(1, -1)),
				entrySubjectTypes(entry)
			)
		) {
			continue;
		}
		const merged = joinRuleEntries(before, entry, false);
		if (merged === null) continue;
		setRuleEntry(items[at], merged);
		texts[at] = merged.text;
		texts[i] = "";
		joined.add(at);
	}
	for (const at of joined) {
		const canonical = canonicalizeJoined(ruleEntryOf(items[at], texts[at]));
		setRuleEntry(items[at], canonical);
		texts[at] = canonical.text;
	}
};

/**
 * Join adjacent sibling rules that print the same block. Nothing stands between
 * them, so the cascade is unchanged; the later rule's text becomes empty and
 * its selectors move onto the earlier one.
 * @param {Node[]} items the parent's children in source order
 * @param {string[]} texts their printed texts, rewritten in place
 * @param {Set<Node> | null} pending the prefixed rules an unprefixed twin may
 * still make dead, which have to stay one rule to be dropped whole
 * @param {Set<number> | null} dead the children a later one already made dead,
 * which part nothing: what stands either side of one is adjacent once it goes
 * @returns {boolean} true when any two rules joined
 */
const mergeAdjacentRules = (items, texts, pending, dead) => {
	if (!S._transforms.mergeRules) return false;
	let joined = false;
	let previous = -1;
	/** @type {RuleEntry | null} */
	let held = null;
	// Whether `held` is a rule this run built, rather than one the printer stored.
	let owned = false;
	// The rules settled so far, nearest last. Only the one on top is next to what
	// settles now, so a fold that fails ends the walk rather than reaching past it.
	/** @type {{ at: number, entry: RuleEntry, owned: boolean }[]} */
	const settled = [];
	/**
	 * Write the run's accumulator back with its selector list canonical, which is
	 * what ends a run: the joins themselves only concatenate. The list it ends as
	 * may be what the rule before it was waiting for, so it is offered that fold.
	 * @returns {void}
	 */
	const finish = () => {
		if (held === null) return;
		let entry = held;
		if (owned) {
			const canonical = canonicalizeJoined(entry);
			if (canonical !== entry) {
				entry = canonical;
				setRuleEntry(items[previous], entry);
				texts[previous] = entry.text;
			}
		}
		let at = previous;
		let mine = owned;
		while (settled.length !== 0) {
			const before = settled[settled.length - 1];
			const merged = joinRuleEntries(before.entry, entry, before.owned);
			if (merged === null) break;
			settled.pop();
			texts[at] = "";
			joined = true;
			at = before.at;
			// The fold makes a seam of its own, and nothing is appended to the rule
			// it leaves: this is where that run ends too.
			entry = settleJoinedSeams(merged);
			mine = true;
			setRuleEntry(items[at], entry);
			texts[at] = entry.text;
		}
		settled.push({ at, entry, owned: mine });
	};
	for (let i = 0; i < items.length; i++) {
		if (texts[i].length === 0 || (dead !== null && dead.has(i))) continue;
		if (
			T._types[items[i]] === NodeType.Declaration ||
			(pending !== null && pending.has(items[i]))
		) {
			finish();
			// A declaration is read at its own place, so nothing folds across it.
			settled.length = 0;
			previous = i;
			held = null;
			owned = false;
			continue;
		}
		const entry = ruleEntryOf(items[i], texts[i]);
		if (held !== null) {
			const merged = joinRuleEntries(held, entry, owned);
			if (merged !== null) {
				held = merged;
				owned = true;
				setRuleEntry(items[previous], merged);
				texts[previous] = merged.text;
				texts[i] = "";
				joined = true;
				continue;
			}
		}
		// Anything else between them - a declaration, a rule that cannot join -
		// parts the run: in a nested block a declaration is read at its own place.
		finish();
		previous = i;
		if (entry.prelude === -1) {
			// A rule the join cannot read stands between, so nothing folds across it.
			settled.length = 0;
			held = null;
		} else {
			held = entry;
		}
		owned = false;
	}
	finish();
	return joined;
};

/**
 * Whether an engine reads a block as a list of rules alone, where text that is
 * no rule is the start of the next rule's prelude: a group rule's or a
 * `@keyframes` block outside a style rule. `@scope`'s also reads declarations.
 * @param {CssPath} path the accessor positioned on the block's rule
 * @returns {boolean} true when the block is a rule list
 */
const readsAsRuleList = (path) => {
	if (
		path.type() !== NODE_TYPE_AT_RULE ||
		path.within(NODE_TYPE_QUALIFIED_RULE)
	) {
		return false;
	}
	const name = atKeywordOf(path.node);
	return (
		(name !== "scope" && MERGEABLE_AT_RULES.has(name)) ||
		KEYFRAMES_AT_RULE_RE.test(name)
	);
};

/**
 * Blank what is written right before a rule that prints nothing, in a block an
 * engine reads as a rule list: whatever is no rule there is that rule's prelude,
 * so it goes with it rather than into the prelude of the rule after.
 * @param {CssPath} path the accessor positioned on the block's rule
 * @param {Node[]} items the block's items, in source order
 * @param {string[]} texts each item's printed text, in place
 * @returns {void}
 */
const dropTextGluedToDroppedRules = (path, items, texts) => {
	/**
	 * @param {Node} item one of the block's items
	 * @returns {boolean} whether it is a rule of its own
	 */
	const isRule = (item) => {
		const type = path.type(item);
		return type === NODE_TYPE_QUALIFIED_RULE || type === NODE_TYPE_AT_RULE;
	};
	for (let i = items.length - 1; i > 0; i--) {
		if (texts[i].length !== 0 || !isRule(items[i])) continue;
		for (let j = i - 1; j >= 0 && !isRule(items[j]); j--) texts[j] = "";
	}
};

/**
 * Whether a declaration sets a custom property `unusedSymbols` says nothing
 * reads. Only a declaration: a rule's own name is decided by its prelude.
 * @param {CssPath} path the walk's accessors
 * @param {Node} item one child of the block
 * @param {string} text its printed text
 * @returns {boolean} true when the declaration goes
 */
const isUnusedCustomProperty = (path, item, text) => {
	if (S._unusedSymbols === null || path.type(item) !== NodeType.Declaration) {
		return false;
	}
	if (text.charCodeAt(1) !== CC_HYPHEN_MINUS) return false;
	// An escaped `:` belongs to the name; the first bare one ends it.
	let colon = 2;
	for (; colon < text.length; colon++) {
		const cc = text.charCodeAt(colon);
		if (cc === CC_COLON) break;
		if (cc === CC_REVERSE_SOLIDUS) colon++;
	}
	return S._unusedSymbols.has(unescapeIdentifier(text.slice(0, colon)));
};

/**
 * Note the rules a piece carries, taking back the piece each identical earlier
 * one went out as. Called again for the same piece as a fold grows it.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece they landed in
 * @param {RuleSpan[]} spans where they land in it
 * @param {string} chain what encloses them, "" at the top level
 * @returns {void}
 */
const noteSpans = (writer, taken, spans, chain) => {
	keyDeferredSpan();
	// Every span joins the piece before any cutting: a cut here moves what
	// `taken.spans` holds, and one not yet pushed would keep its old offset.
	for (const span of spans) {
		if (chain.length !== 0) span.scope = enclosingRuleScope(span.scope, chain);
		span.taken = taken;
	}
	// A copy its own size: a first push would give the list room for 17, and
	// the piece holds it until the sheet ends.
	if (taken.spans.length === 0) {
		taken.spans = [...spans];
	} else {
		for (const span of spans) taken.spans.push(span);
	}
	for (const span of spans) {
		if (span.key === UNKEYED) continue;
		const rules = span.scope.rules;
		const before = rules.get(span.key);
		if (before !== undefined) {
			cutSpan(writer, /** @type {TakenPiece} */ (before.taken), before);
		}
		rules.set(span.key, span);
	}
	// After every copy is taken back, so an earlier rule a cut here left flat is
	// read as flat. A distant merge moves a block up past others, out of this order.
	if (!S._transforms.removeDeadRules || S._mergingDistantRules) return;
	// TODO add an option to make this opt-in: over the CSS corpus it costs ~10% of
	// minify CPU for 248 of 2,456,527 gzip bytes.
	/** @type {RuleSpan[]} the rules still open: what one holds goes before it, as a cut there may leave an earlier copy flat */
	const open = [];
	const shadow = (/** @type {RuleSpan} */ span) => {
		if (span.key !== UNKEYED && span.len !== 0) {
			shadowEarlierRule(writer, taken, span);
		}
	};
	for (const span of spans) {
		while (open.length !== 0) {
			const outer = open[open.length - 1];
			if (span.at >= outer.at && span.at < outer.at + outer.len) break;
			shadow(outer);
			open.pop();
		}
		open.push(span);
	}
	while (open.length !== 0) shadow(/** @type {RuleSpan} */ (open.pop()));
};

/**
 * Take a top-level node, and with it every rule an identical later one has yet
 * to make dead. A rule already taken whose key comes round again is read for
 * nothing, so the piece holding it is written again without it - pieces are
 * joined only when the sheet ends, so one taken long ago is still reachable.
 * @param {PrintContext} writer the print context
 * @param {number} piece the piece the node was taken as
 * @param {string} text the node's printed text
 * @param {RuleSpan[]} spans where its rules land in it
 * @param {BlockSpans | undefined} own what the node recorded while printing
 * @param {string} chain what encloses it, when it is not a top-level node
 * @returns {TakenPiece} the piece, for a fold that grows it
 */
const takeDeduped = (writer, piece, text, spans, own, chain) => {
	// A block the cuts empty is one written empty here, which the printer drops -
	// but only where the block itself carries no meaning.
	const empties =
		own !== undefined &&
		own !== WHOLE_TEXT_SPANS &&
		S._transforms.removeDeadRules &&
		(own.qualified ||
			(own.prelude.charCodeAt(0) === CC_AT_SIGN &&
				DROPPABLE_WHEN_EMPTY_AT_RULES.has(atRuleName(own.prelude))))
			? own.bodyAt
			: -1;
	const taken = new TakenPiece(piece, text, empties);
	noteSpans(writer, taken, spans, chain);
	return taken;
};

/**
 * The vendor copies of a rule a later one wrote again, each standing only while
 * its property does, with the body they stand in.
 * @type {WeakMap<RuleSpan, { body: string, copies: Set<string> }>}
 */
const owedCopies = new WeakMap();

/**
 * A block without the declarations a later rule of its selector writes again,
 * what is left settled - which may leave one more of them.
 * @param {string} body the block's declarations
 * @param {Map<string, { values: Set<string>, read: boolean, important: boolean }>} later what the later rule writes, by name
 * @param {RuleSpan} prior the rule, noting the vendor copies kept for its sake
 * @returns {string | null} what is left, or null where nothing goes
 */
const withoutRewritten = (body, later, prior) => {
	const noted = owedCopies.get(prior);
	/** @type {Set<string>} */
	const owed =
		noted !== undefined && noted.body === body ? noted.copies : new Set();
	/**
	 * @param {string} declaration one of them
	 * @returns {boolean} true where the later rule writes it again
	 */
	const dead = (declaration) => {
		if (owed.has(declaration)) return true;
		const colon = declaration.indexOf(":");
		const name = colon > 0 ? cascadeName(declaration) : "";
		const entry = later.get(name);
		if (entry === undefined) return false;
		const end = printedValueEnd(declaration, colon);
		// The same value, or one of its vocabulary, fails or parses alike in both.
		return (
			(entry.read ||
				readWherever(entry.values, declaration.slice(colon + 1, end), name)) &&
			(end === declaration.length || entry.important)
		);
	};
	let left = body;
	for (;;) {
		const written = splitPrintedDeclarations(left);
		const goes = written.map(dead);
		if (!goes.includes(true)) break;
		for (const i of neededVendorCopies(written, (at) => goes[at])) {
			if (goes[i]) owed.add(written[i]);
			goes[i] = false;
		}
		const kept = written.filter((_, i) => !goes[i]);
		if (kept.length === written.length) break;
		left = kept.join(";");
		if (left.length === 0) break;
		const settled = settledBody(`${left};`, false);
		if (settled !== null) left = orderJoinedBody(settled.slice(0, -1), true);
	}
	if (owed.size !== 0) owedCopies.set(prior, { body: left, copies: owed });
	return left === body ? null : left;
};

/**
 * Ask a shortened rule, and the ones between it and the rule that shortened it,
 * again where what is left folded into a value none of them has seen.
 * @param {PrintContext} writer the print context
 * @param {ShadowPriors} priors the rules of their selector
 * @param {RuleSpan} prior the shortened rule
 * @param {string} left what it declares now
 * @param {string} before what it declared before
 * @param {number | undefined} own where the rule that shortened it is filed
 * @returns {void}
 */
const shadowFolded = (writer, priors, prior, left, before, own) => {
	const order = priors.order;
	const at = /** @type {number} */ (order.get(prior));
	/** @type {Set<RuleSpan>} */
	const between = new Set();
	const written = new Set(splitPrintedDeclarations(before));
	for (const declaration of splitPrintedDeclarations(left)) {
		if (written.has(declaration)) continue;
		// It is filed under what it declared before, so named here itself.
		between.add(prior);
		for (const rule of priors.byName.get(cascadeName(declaration)) || []) {
			const filed = /** @type {number} */ (order.get(rule));
			if (filed > at && (own === undefined || filed < own)) between.add(rule);
		}
	}
	for (const rule of between) {
		if (prior.len === 0) return;
		if (rule.len === 0) continue;
		shadowEarlierRule(writer, /** @type {TakenPiece} */ (rule.taken), rule);
	}
};

/**
 * Take out of the latest earlier rule with the same selector, in the same
 * scope, each declaration this one writes again: the later of two equally
 * specific declarations wins wherever both match, whatever stands between.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the rule landed in
 * @param {RuleSpan} span the rule, within that piece
 * @returns {void}
 */
const shadowEarlierRule = (writer, taken, span) => {
	const whole = taken.text;
	const at = span.at;
	const brace = whole.indexOf("{", at);
	// Only a qualified rule: an at-rule is no one cascade. One a later cut
	// leaves flat is read as one, so every rule is noted, flat or not.
	if (
		brace <= at ||
		brace >= at + span.len ||
		whole.charCodeAt(at) === CC_AT_SIGN ||
		span.scope.noShadow
	) {
		return;
	}
	const open = brace - at;
	const selector = whole.slice(at, brace);
	const selectors = span.scope.selectors;
	const noted = selectors.get(selector);
	// A lone prior is held bare: almost every selector is written once.
	if (noted === undefined) {
		selectors.set(selector, span);
		return;
	}
	/** @type {ShadowPriors} */
	let priors;
	if ("byName" in noted) {
		priors = noted;
	} else {
		priors = { order: new Map(), byName: new Map(), dirty: [] };
		fileShadowPrior(priors, noted, open);
		selectors.set(selector, priors);
	}
	// A rule written again since it was filed may declare more names now.
	if (priors.dirty.length !== 0) {
		for (const prior of priors.dirty) fileShadowPrior(priors, prior, open);
		priors.dirty.length = 0;
	}
	const text = whole.slice(at, at + span.len);
	// Per name, the later values and whether one every target reads is among
	// them, and whether one of those is `!important`.
	/** @type {Map<string, { values: Set<string>, read: boolean, important: boolean }>} */
	const later = new Map();
	// Its own declarations: a rule nested in it matches other elements.
	for (const declaration of splitPrintedDeclarations(
		text.slice(open + 1, -1)
	)) {
		if (declaration.includes("{")) continue;
		const colon = declaration.indexOf(":");
		if (colon <= 0) return;
		const name = cascadeName(declaration);
		const end = printedValueEnd(declaration, colon);
		const value = declaration.slice(colon + 1, end);
		// A rollback reads back past this rule, to the earlier one among others.
		if (ROLLBACK_RE.test(value)) {
			fileShadowPrior(priors, span, open);
			return;
		}
		let entry = later.get(name);
		if (entry === undefined) {
			entry = { values: new Set(), read: false, important: false };
			later.set(name, entry);
		}
		entry.values.add(value);
		// A custom property's value is any token stream, so it always parses.
		if (name.startsWith("--") || valueReadByTarget(name, value)) {
			entry.read = true;
			if (end !== declaration.length) entry.important = true;
		}
	}
	// Only the rules declaring a name this one writes, in the order they were
	// noted: a rule writing none of them keeps all it has.
	/** @type {Set<RuleSpan>} */
	const found = new Set();
	for (const name of later.keys()) {
		const list = priors.byName.get(name);
		if (list === undefined) continue;
		let kept = 0;
		for (const prior of list) {
			if (prior.len === 0 || !priorDeclaredNames(prior, open).has(name)) {
				continue;
			}
			found.add(prior);
			list[kept++] = prior;
		}
		list.length = kept;
	}
	const order = priors.order;
	// Asked again after a join, it is filed among the ones after it already.
	const own = order.get(span);
	const candidates = [...found].sort(
		(a, b) =>
			/** @type {number} */ (order.get(a)) -
			/** @type {number} */ (order.get(b))
	);
	for (const prior of candidates) {
		if (prior.len === 0) continue;
		if (own !== undefined && /** @type {number} */ (order.get(prior)) >= own) {
			break;
		}
		const priorTaken = /** @type {TakenPiece} */ (prior.taken);
		const before = priorTaken.text.slice(prior.at, prior.at + prior.len);
		/* istanbul ignore if -- @preserve: a join grows a list only before its rule
		   is noted unless distant merges are on, which skip this; kept as the guard */
		if (
			!before.startsWith(selector) ||
			before.charCodeAt(open) !== CC_LEFT_CURLY
		) {
			continue;
		}
		// A rule still holding a nested one is left whole: only a flat one is
		// written again declaration by declaration.
		if (
			before.includes("{", open + 1) ||
			before.indexOf("}") !== before.length - 1
		) {
			continue;
		}
		const left = withoutRewritten(before.slice(open + 1, -1), later, prior);
		if (left === null) continue;
		if (left.length === 0) {
			cutSpan(writer, priorTaken, prior);
			continue;
		}
		rewriteSpan(writer, priorTaken, prior, `${selector}{${left}}`);
		rekeyShrunkSpan(writer, priorTaken, prior);
		shadowFolded(writer, priors, prior, left, before.slice(open + 1, -1), own);
		// Two rules of one block the drop leaves joinable: what kept them apart went.
		if (
			priorTaken === taken &&
			prior.len !== 0 &&
			prior.at + prior.len === span.at &&
			S._transforms.mergeRules
		) {
			const merged = joinRuleEntries(
				spanEntry(taken.text.slice(prior.at, span.at), open),
				spanEntry(taken.text.slice(span.at, span.at + span.len), open),
				false
			);
			if (merged !== null) {
				rewriteSpan(writer, taken, prior, merged.text);
				rekeySpan(taken, prior);
				cutSpan(writer, taken, span);
				// What the two made together may be what an earlier one writes.
				shadowEarlierRule(writer, taken, prior);
				return;
			}
		}
	}
	fileShadowPrior(priors, span, open);
};

/**
 * Take out of the rules a join grew what a later one of their selector writes
 * again, and out of the ones before them what they now write.
 * @param {PrintContext} writer the print context
 * @param {Set<RuleSpan>} grown the rules that grew
 * @returns {boolean} true when a rule was written again or taken out
 */
const shadowsAgain = (writer, grown) => {
	// The first grown of each selector: every one from there on is asked once.
	/** @type {Map<ShadowPriors, number>} */
	const from = new Map();
	for (const span of grown) {
		const priors = shadowPriorsOf.get(span);
		if (span.len === 0 || priors === undefined) continue;
		const at = /** @type {number} */ (priors.order.get(span));
		const first = from.get(priors);
		if (first === undefined || at < first) from.set(priors, at);
	}
	let changed = false;
	for (const [priors, first] of from) {
		let length = 0;
		for (const span of priors.order.keys()) length += span.len;
		for (const [span, at] of priors.order) {
			if (at < first || span.len === 0) continue;
			shadowEarlierRule(writer, /** @type {TakenPiece} */ (span.taken), span);
		}
		for (const span of priors.order.keys()) length -= span.len;
		if (length !== 0) changed = true;
	}
	return changed;
};

/**
 * Join the group rule a gathered layer block opens with into the same group
 * rule its layer ended on: the gather is what makes the two neighbors, and the
 * later one's body goes in front of the earlier one's `}`.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the gather grew
 * @param {number} at where the gathered body starts in it
 * @param {RuleEntry} first the gathered block's first child, an at-rule
 * @returns {void}
 */
const joinGatheredAtRuleSeam = (writer, taken, at, first) => {
	const opener = first.text.slice(0, first.prelude + 1);
	if (
		!JOINABLE_GROUP_RULE_RE.test(opener) ||
		isAnonymousLayerPrelude(opener.slice(0, -1)) ||
		first.text.length <= opener.length + 1
	) {
		return;
	}
	/** @type {RuleSpan | undefined} */
	let before;
	/** @type {RuleSpan | undefined} */
	let after;
	for (const span of taken.spans) {
		if (span.len === 0) continue;
		if (span.at + span.len === at) before = span;
		else if (span.at === at && span.len === first.text.length) after = span;
	}
	if (before === undefined || after === undefined) return;
	// Its body closes on a block, so the later body needs no `;` in front of it.
	if (
		before.len <= opener.length + 1 ||
		!taken.text.startsWith(opener, before.at) ||
		taken.charCodeAt(before.at + before.len - 2) !== CC_RIGHT_CURLY
	) {
		return;
	}
	growSpanList(
		writer,
		taken,
		before,
		before.len - 1,
		first.text.slice(opener.length, -1)
	);
	cutSpan(writer, taken, after);
};

/**
 * Offer the pair a gathered layer block left side by side the join two siblings
 * are offered. The gather is what makes them neighbors, so nothing else ever
 * reads them as adjacent, and the same sheet minified twice would join them
 * only on the second pass.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the gather grew
 * @param {number} at where the gathered body starts in it
 * @param {RuleEntry} entry the gathered block's entry
 * @param {PriorTopLevel | null=} last the rule a streamed block wrote last, out in a piece of its own
 * @returns {void}
 */
const joinGatheredSeam = (writer, taken, at, entry, last) => {
	// A layer block always goes out with the entry it printed, children and all.
	const first = /** @type {RuleEntry[]} */ (entry.children)[0];
	if (first !== undefined && first.atRule && first.prelude > 0) {
		joinGatheredAtRuleSeam(writer, taken, at, first);
		return;
	}
	// Only a plain qualified rule lends its selectors, and only the whole of one:
	// a block a nested rule split is described by spans of its own.
	if (first === undefined || first.atRule || first.prelude <= 0) return;
	if (!entryListable(first)) return;
	const block = first.text.slice(first.prelude);
	/** @type {RuleSpan | undefined} */
	let before;
	/** @type {RuleSpan | undefined} */
	let after;
	// A rule nested in the one at the seam closes inside it, so only the seam's
	// own pair meets these two offsets.
	for (const span of taken.spans) {
		if (span.len === 0) continue;
		if (span.at + span.len === at) before = span;
		else if (span.at === at && span.len === first.text.length) after = span;
	}
	if (after === undefined) return;
	if (before === undefined) {
		if (last && joinsLastStreamed(writer, last, first)) {
			cutSpan(writer, taken, after);
		}
		return;
	}
	const prelude = before.len - block.length;
	if (prelude <= 0 || !taken.text.startsWith(block, before.at + prelude)) {
		return;
	}
	if (
		!isJoinablePrelude(
			taken.text.slice(before.at, before.at + prelude),
			first.listKind === LIST_KIND_KEYFRAME,
			first.listKind === LIST_KIND_NESTED
		)
	) {
		return;
	}
	// Only the selectors the list lacks, matched whole: a list already carrying
	// each one says all the rule beside it does, which then just goes.
	const carried = splitSelectorList(
		taken.text.slice(before.at, before.at + prelude)
	);
	const missing = splitSelectorList(entryPrelude(first))
		.filter((one) => !carried.includes(one))
		.join(",");
	if (missing.length !== 0) {
		growSpanList(writer, taken, before, prelude, `,${missing}`);
		rekeySpan(taken, before);
	}
	cutSpan(writer, taken, after);
	if (missing.length === 0) return;
	// Nothing else settles this list: the gathered block goes out as it stands.
	orderRuleList(writer, {
		taken,
		span: before,
		entry: first,
		prelude: prelude + 1 + missing.length,
		grown: true
	});
};

/**
 * Offer the first rule a gathered block brings to the rule a streamed block of
 * its layer ended on, which went out in a piece of its own before the `}` the
 * gather folds in front of: the two stand side by side once it has.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} last the rule the streamed block ended on
 * @param {RuleEntry} first the gathered block's first rule
 * @returns {boolean} true when it took the rule, which then prints nothing
 */
const joinsLastStreamed = (writer, last, first) => {
	// A rule a cut took out since stands next to nothing.
	if (last.span.len === 0 || !joinsPriorEntry(writer, last, first, false)) {
		return last.span.len !== 0 && restatesPrior(last, first);
	}
	if (last.grown) orderRuleList(writer, last);
	return true;
};

/**
 * Whether a rule only restates the one before it: the same block, and every
 * selector already in that one's list, matched whole.
 * @param {PriorTopLevel} prior the rule before it
 * @param {RuleEntry} entry the rule
 * @returns {boolean} true when the rule says nothing the one before it does not
 */
const restatesPrior = (prior, entry) => {
	const { span, taken } = prior;
	if (
		entry.prelude <= 0 ||
		entry.atRule ||
		!rangesEqual(
			taken.text,
			span.at + prior.prelude,
			span.at + span.len,
			entry.text,
			entry.prelude,
			entry.text.length
		)
	) {
		return false;
	}
	// A list holding a selector no engine reads drops whole, restating nothing.
	if (!entryListable(entry) || !entryListable(prior.entry)) return false;
	const carried = splitSelectorList(
		taken.text.slice(span.at, span.at + prior.prelude)
	);
	return splitSelectorList(entryPrelude(entry)).every((one) =>
		carried.includes(one)
	);
};

/**
 * Write the held rule's selectors into the rule before it, where the two print
 * the same block and stand side by side with nothing between.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} prior the rule written out before it
 * @param {HeldTopLevel} held the rule being released
 * @returns {boolean} true when they were taken, and the held rule prints nothing
 */
const joinsPrior = (writer, prior, held) =>
	joinsPriorEntry(writer, prior, held.entry, held.parted);

/**
 * Write one rule's selectors into the rule before it, where the two print the
 * same block and stand side by side with nothing between.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} prior the rule written out before it
 * @param {RuleEntry} entry the rule being released
 * @param {boolean} parted whether a kept comment stands between the two
 * @returns {boolean} true when they were taken, and the later rule prints nothing
 */
const joinsPriorEntry = (writer, prior, entry, parted) => {
	if (!S._transforms.mergeRules) return false;
	if (entry.prelude === -1 || entry.atRule) return false;
	// A kept comment between the two was written above the later rule, which is
	// read where it still stands rather than here, the flush having cleared it.
	if (parted) return false;
	// Read where the rule now stands, never where it was taken: a cut inside its
	// block, or a list this already grew, leaves the entry it went out as stale.
	// Nothing taken since it went out can have cut it whole.
	const span = prior.span;
	const taken = prior.taken;
	if (
		!taken.rangeEquals(
			span.at + prior.prelude,
			span.at + span.len,
			entry.text,
			entry.prelude,
			entry.text.length
		)
	) {
		return false;
	}
	// After the blocks compare, which almost none do: the shape test is a regex.
	if (!entryListable(entry) || !entryListable(prior.entry)) return false;
	// The same rule twice is one rule: nothing stands between them, so the later
	// copy only restates what the earlier already says.
	if (
		prior.prelude === entry.prelude &&
		taken.rangeEquals(
			span.at,
			span.at + prior.prelude,
			entry.text,
			0,
			entry.prelude
		)
	) {
		return true;
	}
	if (
		!lendSelectorsTo(
			writer,
			prior.taken,
			span,
			prior.prelude,
			entryPrelude(entry)
		)
	) {
		return false;
	}
	prior.prelude += 1 + entry.prelude;
	prior.grown = true;
	return true;
};

/**
 * Hold a top-level at-rule stating a condition, or fold one into an earlier
 * sibling stating the same. Its block's rules move to where that one's end, so
 * only what stands between the two can read differently for them.
 * @param {PrintContext} writer the print context
 * @param {Node} node the at-rule
 * @param {number | undefined} offset its source offset
 * @param {number | undefined} line its 0-based source line
 * @param {number | undefined} column its 0-based source column
 * @param {string} text the at-rule as printed
 * @param {RuleEntry} entry the rule it goes out as
 * @returns {boolean} true when it was folded or held, so nothing else takes it
 */
const gatherDistantAtRule = (
	writer,
	node,
	offset,
	line,
	column,
	text,
	entry
) => {
	const prelude = text.slice(0, entry.prelude);
	// A layer is not a condition stated twice: a named one sits where its name
	// was first written, and an anonymous one opens a layer of its own. The join
	// refuses both, so this only keeps the piece from being held for one.
	if (atRuleName(prelude) === "layer") return false;
	const seen = S._distantAtRules.get(prelude);
	if (seen === undefined) {
		// `noteDistantRule` numbers this node next, so that is where it stands.
		S._distantAtRules.set(prelude, {
			at: writer.takeRetractable(node, offset, line, column, text),
			entry,
			seq: S._distantSeq + 1
		});
		return true;
	}
	const declared = atRuleDeclaredProperties(entry);
	if (declared === null) return false;
	// Anything the walk could not see into declares everything, which is how an
	// at-rule between two of these ends the gather.
	if (shadowedSince(declared, seen.seq, entrySubjectTypes(entry))) {
		return false;
	}
	const joined = joinRuleEntries(seen.entry, entry, false);
	if (joined === null) return false;
	// The rule it folded into goes out as it stands, so its seam settles now.
	const merged = settleJoinedSeams(joined);
	writer.rewriteRetractable(seen.at, merged.text);
	seen.entry = merged;
	S._distantAtRuleFolded = true;
	return true;
};

/**
 * Note a top-level node the walk has just passed: what it declares, so a later
 * candidate knows whether anything since can shadow its block, and the node
 * itself when a later rule printing the same block could join its selectors.
 * Anything but a plain qualified rule is taken as declaring everything - an
 * at-rule holds rules this cannot see into.
 * @param {PriorTopLevel | null} rule the whole rule it went out as, when it did
 * @param {RuleEntry} entry the rule it went out as
 * @returns {void}
 */
const noteDistantRule = (rule, entry) => {
	S._distantSeq++;
	const plain = entry.prelude !== -1 && !entry.atRule && entry.plain;
	// A condition only narrows which elements read the block it holds, so an
	// at-rule this can read shadows what its own rules declare and no more.
	const written = plain
		? blockProperties(entry.text.slice(entry.prelude + 1, -1))
		: entry.prelude !== -1 && entry.atRule && readableCondition(entry)
			? atRuleDeclaredProperties(entry)
			: null;
	if (written === null || hasEscapedName(written)) {
		S._distantDeclaredAt.set("all", S._distantSeq);
		return;
	}
	const seq = S._distantSeq;
	const subjects = entrySubjectTypes(entry);
	const note = (/** @type {string} */ name) => {
		if (subjects === null) {
			S._distantDeclaredAt.set(name, seq);
			return;
		}
		S._distantTypedDeclaredAt.set(name, seq);
		for (const type of subjects) {
			S._distantTypeDeclaredAt.set(`${type} ${name}`, seq);
		}
	};
	if (written.size !== 0) note("*");
	for (const property of written) {
		eachPropertyName(property, note);
	}
	if (!plain) return;
	if (rule !== null) {
		S._distantSelectors.set(entryPrelude(entry), { rule, seq: S._distantSeq });
	}
	const block = entry.text.slice(entry.prelude);
	// One selector an engine cannot parse invalidates the list it stands in, so a
	// rule that cannot lend its selectors cannot borrow one either.
	if (rule === null || !entryListable(entry) || S._distantRules.has(block)) {
		return;
	}
	S._distantRules.set(block, { rule, seq: S._distantSeq });
};

/**
 * Give an earlier rule printing the same block this one's selectors, where the
 * cascade cannot tell: nothing between the two declares what the block does.
 * @param {PrintContext} writer the print context
 * @param {RuleEntry} entry the rule offering its selectors
 * @returns {boolean} true when it was taken, and this rule prints nothing
 */
const mergeIntoDistantRule = (writer, entry) => {
	if (entry.prelude === -1 || entry.atRule || !entryListable(entry)) {
		return false;
	}
	const block = entry.text.slice(entry.prelude);
	const found = S._distantRules.get(block);
	if (found === undefined) return false;
	// A rule a later copy already took back carries nothing to join.
	const { taken, span } = found.rule;
	if (span.len === 0) {
		S._distantRules.delete(block);
		return false;
	}
	// A block repeated at a distance already compresses on its own, so a merge
	// earns wire bytes only where the copy it drops is worth twice the selector.
	if (block.length <= 2 * entry.prelude) return false;
	if (
		shadowedSince(
			blockProperties(block.slice(1, -1)),
			found.seq,
			entrySubjectTypes(entry)
		)
	) {
		return false;
	}
	// Where the block starts in the rule as it now stands - a list this already
	// grew is longer than the one that was taken.
	const preludeNow = span.len - block.length;
	if (!lendSelectorsTo(writer, taken, span, preludeNow, entryPrelude(entry))) {
		return false;
	}
	// The look-back join reads the list's length off this record, which would
	// otherwise still name the list as it was taken.
	found.rule.prelude = span.len - block.length;
	return true;
};

/**
 * Write a rule's declarations into the last earlier rule under the same
 * selector list, where the cascade cannot tell: nothing between the two
 * declares what this one does. `.a{color:red}@media print{.a{top:0}}.a{left:0}`
 * is `.a{color:red;left:0}@media print{.a{top:0}}`.
 * @param {PrintContext} writer the print context
 * @param {RuleEntry} entry the later rule
 * @returns {boolean} true when it was taken, and this rule prints nothing
 */
const joinIntoDistantSelector = (writer, entry) => {
	if (entry.prelude === -1 || entry.atRule || !entry.plain) return false;
	const prelude = entryPrelude(entry);
	const found = S._distantSelectors.get(prelude);
	if (found === undefined || found.rule === S._priorTopLevel) return false;
	const { taken, span } = found.rule;
	const before = taken.text.slice(span.at, span.at + span.len);
	// A list a merge grew since, or a block a cut emptied, is no longer that rule.
	if (
		span.len === 0 ||
		!before.startsWith(prelude) ||
		before.charCodeAt(prelude.length) !== CC_LEFT_CURLY
	) {
		S._distantSelectors.delete(prelude);
		return false;
	}
	const earlier = blockDeclarations(before.slice(prelude.length + 1, -1));
	if (earlier === null || earlier.length === 0) return false;
	const properties = blockProperties(entry.text.slice(entry.prelude + 1, -1));
	if (
		hasEscapedName(properties) ||
		shadowedSince(properties, found.seq, entrySubjectTypes(entry))
	) {
		return false;
	}
	const merged = joinRuleEntries(
		plainRuleEntry(prelude, earlier),
		entry,
		false
	);
	if (merged === null) return false;
	rewriteSpan(writer, taken, span, merged.text);
	rekeySpan(taken, span);
	// What it declares now stands where the earlier rule does.
	noteMovedDeclarations(entry, found.seq);
	// The rule now prints another block, so it is keyed by that one.
	const oldBlock = before.slice(prelude.length);
	const keyed = S._distantRules.get(oldBlock);
	if (keyed !== undefined && keyed.rule === found.rule) {
		S._distantRules.delete(oldBlock);
		const newBlock = merged.text.slice(merged.prelude);
		if (!S._distantRules.has(newBlock)) S._distantRules.set(newBlock, keyed);
	}
	return true;
};

/**
 * Order the selector list of every distant rule a merge grew. The merges
 * append to keep a run of them linear, so the list is ordered once, here,
 * where the sheet leaves no further selector to append.
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const orderDistantLists = (writer) => {
	for (const found of S._distantRules.values()) {
		// Read off the record: a neighbor folded in since may have changed the
		// block it was keyed by, never the list.
		const { span, taken, prelude } = found.rule;
		if (span.len === 0) continue;
		const at = span.at;
		const list = taken.text.slice(at, at + prelude);
		const canonical = canonicalSelectorList(list);
		// A merge refuses a selector the list carries, so nothing is deduplicated
		// away here and the rule keeps the length it was written at.
		if (canonical === list) continue;
		taken.text = `${taken.text.slice(0, at)}${canonical}${taken.text.slice(
			at + prelude
		)}`;
		writer.rewriteRetractable(taken.piece, taken.text);
		span.key = taken.text.slice(at, at + span.len);
	}
};

/**
 * Where the rules of two joined top-level rules stand in the rule they became.
 * The join writes a text of its own, so each side's rules are rebased into it -
 * or, for a shape whose geometry is not read here, given up for the whole rule,
 * which is then all a later copy can take back.
 * @param {RuleEntry} before the earlier rule, as it stood
 * @param {BlockSpans | undefined} beforeOwn what the earlier rule recorded
 * @param {RuleEntry} entry the later rule, as it stood
 * @param {BlockSpans | undefined} own what the later rule recorded
 * @param {RuleEntry} merged the one rule they joined into
 * @returns {BlockSpans | undefined} what the joined rule records
 */
const joinedSpans = (before, beforeOwn, entry, own, merged) => {
	// The later rule only restated the earlier: nothing was written, so nothing
	// the earlier recorded has moved.
	if (merged === before) return beforeOwn;
	// A run of at-rule joins is read where it ends (`emitHeld`), once: read per
	// join, the block it grows would be read again by each.
	if (merged.atRule) return undefined;
	if (beforeOwn === undefined || beforeOwn === WHOLE_TEXT_SPANS) {
		return WHOLE_TEXT_SPANS;
	}
	// Only the block join, which appends the later body whole behind an earlier one
	// holding no rules: a list join lends to a block of declarations, which holds none.
	if (
		merged.prelude !== before.prelude ||
		own === undefined ||
		own === WHOLE_TEXT_SPANS ||
		beforeOwn.spans.length !== 0
	) {
		return WHOLE_TEXT_SPANS;
	}
	const prelude = entryPrelude(merged);
	const length = entry.text.length - entry.prelude - 2;
	const at = merged.text.length - 1 - length - (merged.prelude + 1);
	const shift = at + own.bodyAt - (entry.prelude + 1);
	/** @type {RuleSpan[]} */
	const spans = Array.from(own.spans, (span) => ({
		scope: span.scope,
		key: span.key,
		at: span.at + shift,
		len: span.len,
		taken: null
	}));
	return {
		bodyAt: merged.prelude + 1,
		prelude,
		keyPrelude: openerKey(`${prelude}{`),
		qualified: true,
		spans,
		parts: null,
		query: null,
		anchors: null
	};
};

// `revert`, `revert-layer`, `revert-rule`: the cascade rolled back past a rule.
const ROLLBACK_RE = /^revert(?:-[a-z]+)?$/i;

/**
 * Whether one of a later rule's values for a property is read wherever an
 * earlier one is: the same value, or one spelled from its vocabulary.
 * @param {Set<string>} values the later values
 * @param {string} earlier the earlier value
 * @param {string} property the property both declarations write
 * @returns {boolean} true when no engine falls back to the earlier one
 */
const readWherever = (values, earlier, property) => {
	if (values.has(earlier)) return true;
	for (const value of values) {
		if (sameVocabulary(value, earlier, property)) return true;
	}
	return false;
};

/**
 * File a rule under each name it declares, past the rules filed before it.
 * @param {ShadowPriors} priors the rules under its selector
 * @param {RuleSpan} prior the rule
 * @param {number} open where its `{` sits
 * @returns {void}
 */
const fileShadowPrior = (priors, prior, open) => {
	if (prior.len === 0) return;
	if (!priors.order.has(prior)) {
		priors.order.set(prior, priors.order.size);
		shadowPriorsOf.set(prior, priors);
	}
	for (const name of priorDeclaredNames(prior, open)) {
		let list = priors.byName.get(name);
		if (list === undefined) {
			list = [];
			priors.byName.set(name, list);
		}
		if (list.includes(prior)) continue;
		list.push(prior);
		if (list.length > SHADOW_PRIORS_PER_NAME) list.shift();
	}
};

// The group rules two of which, side by side with one condition, are one block.
const JOINABLE_GROUP_RULE_RE = /^@(?:media|supports|container|layer)[\s(]/i;

/**
 * Whether a block declaring `properties` would read differently moved back to
 * where the one numbered `seq` was held: `all` there is shadowed by anything.
 * @param {Iterable<string>} properties the moved block's properties
 * @param {number} seq where the earlier block was held
 * @param {Set<string> | null} subjects the moved selectors' subject types
 * @returns {boolean} true when a rule since declares what it does
 */
const shadowedSince = (properties, seq, subjects) => {
	const since = (/** @type {string} */ name) =>
		declaredSince(name, seq, subjects);
	if (since("all")) return true;
	for (const property of properties) {
		if (property === "all" ? since("*") : eachPropertyName(property, since)) {
			return true;
		}
	}
	return false;
};

/**
 * Whether a property set holds a name written with an escape, which the
 * distant merges compare as written and so cannot tell what it declares.
 * @param {Iterable<string>} properties the properties
 * @returns {boolean} true when one holds a `\\`
 */
const hasEscapedName = (properties) => {
	for (const property of properties) {
		if (property.includes("\\")) return true;
	}
	return false;
};

/**
 * Note what a rule a distant join moved declares, at the place it moved to:
 * a later join moving past that place passes it, one moving to it does not.
 * @param {RuleEntry} entry the moved rule
 * @param {number} seq where the rule it joined was held
 * @returns {void}
 */
const noteMovedDeclarations = (entry, seq) => {
	const written = blockProperties(entry.text.slice(entry.prelude + 1, -1));
	const subjects = entrySubjectTypes(entry);
	/**
	 * @param {Map<string, number>} map a declared-at index
	 * @param {string} key the name it is keyed by
	 */
	const raise = (map, key) => {
		const at = map.get(key);
		if (at === undefined || at < seq) map.set(key, seq);
	};
	/**
	 * @param {string} name a property name it declares
	 */
	const note = (name) => {
		if (subjects === null) {
			raise(S._distantDeclaredAt, name);
			return;
		}
		raise(S._distantTypedDeclaredAt, name);
		for (const type of subjects) {
			raise(S._distantTypeDeclaredAt, `${type} ${name}`);
		}
	};
	if (written.size !== 0) note("*");
	for (const property of written) eachPropertyName(property, note);
};

/**
 * A plain rule built from a prelude and the declarations it holds.
 * @param {string} prelude its selector list, as printed
 * @param {PrintedDeclaration[]} declarations its declarations, in order
 * @returns {RuleEntry} the rule
 */
const plainRuleEntry = (prelude, declarations) => ({
	text: `${prelude}{${declarations.map((one) => one.text).join(";")}}`,
	prelude: prelude.length,
	atRule: false,
	plain: true,
	listable: LIST_YES,
	listKind: LIST_KIND_SELECTOR,
	children: null,
	head: "",
	unordered: false,
	list: null,
	block: null,
	declarations
});

/**
 * The names a noted rule declares now, read again only once its text changed.
 * @param {RuleSpan} prior the rule
 * @param {number} open where its `{` sits
 * @returns {Set<string>} the names
 */
const priorDeclaredNames = (prior, open) => {
	const before = /** @type {TakenPiece} */ (prior.taken).text.slice(
		prior.at,
		prior.at + prior.len
	);
	let declared = S._shadowDeclared.get(prior);
	if (declared === undefined || declared.text !== before) {
		declared = { text: before, names: declaredNames(before, open) };
		S._shadowDeclared.set(prior, declared);
	}
	return declared.names;
};

// How many earlier rules declaring one name a later one is read against: past
// that, the oldest is no longer taken out, which only leaves it in the output.
const SHADOW_PRIORS_PER_NAME = 256;

/**
 * Whether a top-level rule after the one numbered `seq` declared `name` for an
 * element the subjects can be - any element, where they are null.
 * @param {string} name a property name, `all`, or `*` for any property
 * @param {number} seq where the candidate's block was held
 * @param {Set<string> | null} subjects the candidate's subject types
 * @returns {boolean} true when such a declaration came since
 */
const declaredSince = (name, seq, subjects) => {
	const at = S._distantDeclaredAt.get(name);
	if (at !== undefined && at > seq) return true;
	if (subjects === null) {
		const typed = S._distantTypedDeclaredAt.get(name);
		return typed !== undefined && typed > seq;
	}
	for (const type of subjects) {
		const typed = S._distantTypeDeclaredAt.get(`${type} ${name}`);
		if (typed !== undefined && typed > seq) return true;
	}
	return false;
};

/**
 * The names a printed flat rule's declarations write, as `cascadeName` reads
 * them.
 * @param {string} rule the rule's printed text
 * @param {number} open where its `{` sits
 * @returns {Set<string>} the names
 */
const declaredNames = (rule, open) => {
	/** @type {Set<string>} */
	const names = new Set();
	for (const declaration of splitPrintedDeclarations(
		rule.slice(open + 1, -1)
	)) {
		if (declaration.indexOf(":") > 0) names.add(cascadeName(declaration));
	}
	return names;
};

/**
 * The declarations of a printed block body, split on the `;` between them; a
 * nested block is a piece of its own.
 * @param {string} body the text between a rule's braces
 * @returns {string[]} each declaration, without its `;`
 */
const splitPrintedDeclarations = (body) => {
	/** @type {string[]} */
	const out = [];
	/** @type {number[]} */
	const closers = [];
	let depth = 0;
	let quote = 0;
	let start = 0;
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
			closers[depth++] =
				code === CC_LEFT_PARENTHESIS
					? CC_RIGHT_PARENTHESIS
					: code === CC_LEFT_SQUARE
						? CC_RIGHT_SQUARE
						: CC_RIGHT_CURLY;
		} else if (
			code === CC_RIGHT_PARENTHESIS ||
			code === CC_RIGHT_SQUARE ||
			code === CC_RIGHT_CURLY
		) {
			// One closing nothing it opened is a token of the value (§5.4.8).
			if (depth === 0 || closers[depth - 1] !== code) continue;
			depth--;
			// A nested block ends a piece of its own, which no `;` follows.
			if (code === CC_RIGHT_CURLY && depth === 0) {
				out.push(body.slice(start, i + 1));
				start = i + 1;
			}
		} else if (code === CC_SEMICOLON && depth === 0) {
			out.push(body.slice(start, i));
			start = i + 1;
		}
	}
	if (start < body.length) out.push(body.slice(start));
	return out;
};

/**
 * The name a printed declaration is cascaded under: a custom property's as
 * written, any other lowercased.
 * @param {string} declaration a printed declaration
 * @returns {string} its name
 */
const cascadeName = (declaration) => {
	const name = declaration.slice(0, declaration.indexOf(":"));
	return name.startsWith("--") ? name : toLowerCaseIfNeeded(name);
};

// Stands in for a block node that carries no rules of its own, so a parent
// still takes exactly one entry off for each of its non-declaration children.
/** @type {BlockSpans} */
const NO_BLOCK_ENTRY = {
	bodyAt: -1,
	prelude: "",
	keyPrelude: "",
	qualified: false,
	spans: NO_RULE_SPANS,
	parts: null,
	query: null,
	anchors: null
};
// The same for a qualified rule, which is still one rule of its own however
// little it can say about what it nests.
/** @type {BlockSpans} */
const NO_BLOCK_ENTRY_QUALIFIED = {
	bodyAt: -1,
	prelude: "",
	keyPrelude: "",
	qualified: true,
	spans: NO_RULE_SPANS,
	parts: null,
	query: null,
	anchors: null
};

/**
 * @param {number[]} values numbers
 * @returns {number} their sum
 */
const sum = (values) => {
	let total = 0;
	for (const value of values) total += value;
	return total;
};

/**
 * The entry a qualified rule records when it prints as more than its own text.
 * Where that is the prefix copies written in front of it, each is a rule a
 * later one can take back, so the entry names where each ends.
 * @param {string} out what the rule printed
 * @param {string} text the rule's own text
 * @param {string} prelude the rule's printed prelude
 * @param {string} own the rule's own text where a dark-scheme query follows it
 * @param {string} copyBlock the block each copy carries
 * @param {string} schemeCopy the dark-scheme rules written with it, if any
 * @returns {BlockSpans} the entry
 */
const copiedRuleEntry = (out, text, prelude, own, copyBlock, schemeCopy) => {
	if (
		(schemeCopy === "" || own === "") &&
		(out === text || S._prefixCopyPreludes.length === 0)
	) {
		return NO_BLOCK_ENTRY_QUALIFIED;
	}
	/** @type {number[]} */
	const parts = [];
	let at = 0;
	for (const copy of S._prefixCopyPreludes) {
		const len = copy.length + copyBlock.length;
		if (!out.startsWith(copy + copyBlock, at)) return NO_BLOCK_ENTRY_QUALIFIED;
		parts.push(len);
		at += len;
	}
	if (schemeCopy === "") {
		if (out.length !== at + text.length || !out.endsWith(text)) {
			return NO_BLOCK_ENTRY_QUALIFIED;
		}
		parts.push(text.length);
		return { ...NO_BLOCK_ENTRY_QUALIFIED, parts };
	}
	// The copies and the rule, then one query holding each one's dark rule.
	if (!out.startsWith(own, at)) return NO_BLOCK_ENTRY_QUALIFIED;
	parts.push(own.length);
	at += own.length;
	const opens = schemeCopy.indexOf(OWN_PRELUDE);
	const query = schemeCopy.slice(0, schemeCopy.lastIndexOf("{", opens));
	const dark = schemeCopy.slice(opens + OWN_PRELUDE.length, -1);
	if (!out.startsWith(`${query}{`, at)) return NO_BLOCK_ENTRY_QUALIFIED;
	/** @type {number[]} */
	const rules = Array.from(
		S._prefixCopyPreludes,
		(copy) => copy.length + dark.length
	);
	rules.push(prelude.length + dark.length);
	if (out.length !== at + query.length + 1 + sum(rules) + 1) {
		return NO_BLOCK_ENTRY_QUALIFIED;
	}
	return {
		...NO_BLOCK_ENTRY_QUALIFIED,
		parts,
		query: { prelude: query, rules }
	};
};

/**
 * Drop a rule whose block printed empty, where the block itself means nothing,
 * or one `unusedSymbols` marked: an empty rule paints nothing.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {string} body the block's printed body
 * @param {boolean} unusedRule whether `unusedSymbols` marked the rule
 * @returns {string | undefined} what the rule writes instead, or undefined to keep it
 */
const compressEmptyRule = (path, body, unusedRule) => {
	if (
		// An empty rule paints nothing, so dropping it leaves the cascade as it
		// was - but only where the block means nothing (`_streamClose` agrees).
		S._transforms.removeDeadRules &&
		body.length === 0 &&
		// See `_streamClose`: a rule taken out while a `@namespace` after it
		// could still be read would move one up into a live position.
		!(path.parent === null && S._prologueOpen) &&
		(path.type() === NODE_TYPE_QUALIFIED_RULE ||
			DROPPABLE_WHEN_EMPTY_AT_RULES.has(atKeywordOf(path.node)) ||
			unusedRule)
	) {
		S._blockSpans.push(
			path.type() === NODE_TYPE_QUALIFIED_RULE
				? NO_BLOCK_ENTRY_QUALIFIED
				: NO_BLOCK_ENTRY
		);
		return "";
	}
	return undefined;
};

/**
 * Record a printed rule's entry for the merges its parent runs.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {string} out what the rule printed, copies included
 * @param {string} text the rule's own text
 * @param {string} prelude the rule's printed prelude
 * @param {RuleSpan[] | null} spans the rules its block recorded
 * @param {number[] | null} anchors the source anchors of its nested rules
 * @param {string} schemeOwn the rule's own text where a dark-scheme query follows it
 * @param {string} copyBlock the block each copy carries
 * @param {string} schemeCopy the dark-scheme rules written with it, if any
 * @returns {void}
 */
const recordRuleSpans = (
	path,
	out,
	text,
	prelude,
	spans,
	anchors,
	schemeOwn,
	copyBlock,
	schemeCopy
) => {
	// WHY: pushed whatever it holds, since the parent takes one off per child
	// with a body, so a block carrying no rule still has to be there. A
	// rewritten rule records no nesting - those spans name `text` rather than
	// `out` - but is still the one rule its text says it is. Only a block that
	// recorded something needs an entry of its own, a leaf rule taking the
	// shared one, and nothing is pushed while not minifying.
	S._blockSpans.push(
		spans === null || out !== text
			? path.type() === NODE_TYPE_QUALIFIED_RULE
				? copiedRuleEntry(out, text, prelude, schemeOwn, copyBlock, schemeCopy)
				: NO_BLOCK_ENTRY
			: {
					bodyAt: prelude.length + 1,
					prelude,
					keyPrelude: openerKey(`${prelude}{`),
					qualified: path.type() === NODE_TYPE_QUALIFIED_RULE,
					spans,
					parts: null,
					query: null,
					anchors
				}
	);
};

/**
 * Remember a printed rule so its parent's merges read it without re-scanning.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {string} text the rule's own text
 * @param {string} prelude the rule's printed prelude
 * @param {Node[] | null} rules the rules its block holds
 * @param {Node[]} items the block's children
 * @param {string[]} texts each child's printed text
 * @param {Set<number> | null} superseded the children a later one supersedes
 * @param {Set<number> | null} droppedPrefix the prefixed children dropped
 * @param {Map<number, string> | null} addedPrefix the prefix copies added before a child
 * @param {Set<Node> | null} deadPrefixed the prefixed declarations a twin made dead
 * @returns {void}
 */
const recordRuleEntry = (
	path,
	text,
	prelude,
	rules,
	items,
	texts,
	superseded,
	droppedPrefix,
	addedPrefix,
	deadPrefixed
) => {
	// Where the block is what a sibling is compared against, remember the rule
	// so the parent parts it without re-scanning for the `{`. An at-rule
	// remembers its block's entries too, so a sibling's rules can join them.
	if (
		path.type() === NODE_TYPE_AT_RULE &&
		MERGEABLE_AT_RULES.has(atKeywordOf(path.node))
	) {
		/** @type {RuleEntry[]} */
		const children = [];
		for (let i = 0; i < texts.length; i++) {
			if (texts[i].length === 0) continue;
			if (superseded !== null && superseded.has(i)) continue;
			// The entries have to spell the block this rule printed, prefixes and
			// all: a join rebuilds the body from them, and one built from the
			// unprefixed texts would restore what was dropped.
			if (droppedPrefix !== null && droppedPrefix.has(i)) continue;
			if (deadPrefixed !== null && deadPrefixed.has(items[i])) continue;
			const added = addedPrefix === null ? undefined : addedPrefix.get(i);
			children.push(
				added === undefined
					? ruleEntryOf(items[i], texts[i])
					: opaqueEntry(added + texts[i])
			);
		}
		let head = "";
		for (let i = 0; i < children.length - 1; i++) head += children[i].text;
		setRuleEntry(S._walkNode, {
			text,
			prelude: prelude.length,
			atRule: true,
			plain: false,
			listable: LIST_NO,
			listKind: LIST_KIND_SELECTOR,
			children,
			head,
			// The block's own merges have run and settled what they grew, so the
			// text above and the children agree; a list one of them still carries
			// concatenated is one this block says is there to settle.
			unordered: anyUnordered(children),
			list: null,
			block: null,
			declarations: null
		});
	}
	if (path.type() === NODE_TYPE_QUALIFIED_RULE) {
		// Only a block of declarations lends its selectors to another's list: a
		// nested rule's `&` stands for the whole list and `:is(...)` takes its most
		// specific selector. One that printed nothing is none, so the text decides.
		const plain =
			rules === null ||
			rules.length === 0 ||
			!text.includes("{", prelude.length + 1);
		const parent = path.parent;
		// Which shape a join would read the prelude with - the parent is gone by
		// then. A keyframe selector is a list of its own shape, which
		// `rulePrelude` has already rewritten `from` in.
		let listKind = LIST_KIND_SELECTOR;
		if (parent !== null && path.type(parent) === NODE_TYPE_QUALIFIED_RULE) {
			listKind = LIST_KIND_NESTED;
		} else if (isKeyframeRule(path)) {
			listKind = LIST_KIND_KEYFRAME;
		}
		setRuleEntry(S._walkNode, {
			text,
			prelude: prelude.length,
			atRule: false,
			plain,
			listable: plain ? LIST_UNKNOWN : LIST_NO,
			listKind,
			children: null,
			head: "",
			unordered: false,
			list: null,
			block: null,
			declarations: null
		});
	}
};

/**
 * Note where a streamed named layer block ends, against the blocks its parent
 * has noted. The `}` closing it is what a later block of that layer folds into.
 * @param {number} d the block's depth
 * @param {string} opener its `@layer <name>{`
 * @param {number} at the piece its `}` went out as
 * @param {boolean} semicolon whether its `}` dropped the `;` its body ended in
 * @param {PriorTopLevel | null} last the rule its body ended on, if it ended on one
 * @returns {void}
 */
const noteStreamedLayerClose = (d, opener, at, semicolon, last) => {
	let layers = d === 0 ? S._seenTopLevelLayers : S._frameSeenLayers[d - 1];
	if (layers === null) {
		layers = new Map();
		if (d === 0) S._seenTopLevelLayers = layers;
		else S._frameSeenLayers[d - 1] = layers;
	}
	// Held as a piece a fold grows, so the rules a later block brings are keyed
	// alongside the ones this block wrote out as it streamed.
	layers.set(opener, {
		at,
		subtree: false,
		semicolon,
		taken: new TakenPiece(at, "}", -1),
		last
	});
};

/**
 * Finish a minified rule prelude: shorten keyframe selectors, and mark a rule
 * no target reads, or one `unusedSymbols` names, for its printer to take out.
 * @param {CssPath} path the walk's accessors
 * @param {string[]} parts the prelude's printed parts
 * @param {string} prelude the printed prelude
 * @returns {string} the prelude to write
 */
const compressRulePrelude = (path, parts, prelude) => {
	if (
		S._unusedSymbols !== null &&
		path.type() === NODE_TYPE_AT_RULE &&
		KEYFRAMES_AT_RULE_RE.test(atKeywordOf(path.node)) &&
		// Past the `@name` the prelude leads with, which leaves the animation's own.
		S._unusedSymbols.has(
			unescapeIdentifier(
				prelude.slice(printedAtKeywordEnd(parts, path.node)).trim()
			)
		)
	) {
		/** @type {Set<Node>} */ (S._unusedRules).add(S._walkNode);
	}
	return prelude;
};

/**
 * Join and drop the rules of one block: a rule a later sibling writes again
 * goes, and neighbors, named layers and distant rules printing one block join.
 * @param {CssPath} path the walk's accessors
 * @param {Node[]} items the declarations and rules, in source order
 * @param {string[]} texts each item's printed text, rewritten in place
 * @param {Set<Node> | null} pendingRules the rules a prefix twin may still take back
 * @returns {void}
 */
const compressRuleList = (path, items, texts, pendingRules) => {
	// Before the joins, so a rule it takes out stands in none of their way;
	// and again after any join, which can write a rule again in its turn.
	if (S._transforms.removeDeadRules) {
		dropRulesRepeatedLater(path, items, texts);
		dropRulesWrittenAgain(items, texts);
		while (
			mergeAdjacentRules(items, texts, pendingRules, null) &&
			dropRulesWrittenAgain(items, texts)
		);
	}
	mergeAdjacentRules(items, texts, pendingRules, null);
	mergeNamedLayerBlocks(items, texts);
	mergeDistantRules(items, texts);
	if (readsAsRuleList(path)) dropTextGluedToDroppedRules(path, items, texts);
};

/** @type {typeof import("./syntax-printer") | undefined} */
let printerModule;

/**
 * The printer's case folding, which each rewrite starts from as the printer
 * would have printed the token.
 * @returns {typeof import("./syntax-printer")} the printer module
 */
const getPrinter = () =>
	printerModule === undefined
		? (printerModule = require("./syntax-printer"))
		: printerModule;

/**
 * Give an ident its shortest spelling.
 * @param {CssPath} path the accessor positioned on the ident
 * @returns {void}
 */
const shortenIdent = (path) => {
	const node = path.node;
	if (hasSpelling(node)) return;
	const text = compressIdent(path, foldedIdent(path, printedSource(node)));
	setSpelling(
		node,
		text.charCodeAt(0) === CC_NUMBER_SIGN ? spellColor(node, text) : text
	);
};

/**
 * Give a string its shortest spelling; a custom property keeps it as written.
 * @param {CssPath} path the accessor positioned on the string
 * @returns {void}
 */
const shortenString = (path) => {
	if (S._inCustomProperty) return;
	const node = path.node;
	if (hasSpelling(node)) return;
	const source = printedSource(node);
	const raw = isClosedString(source)
		? source
		: terminate(source, source[0], "");
	setSpelling(node, compressString(path, raw));
};

/**
 * What a string prints as outside a custom property: closed where the input ran
 * out, then shortened as `shortenString` spells it.
 * @param {CssPath} path the accessor positioned on the string
 * @returns {string} its printed spelling
 */

/**
 * Give a `url()` token its shortest spelling, closed where the input ran out.
 * @param {CssPath} path the accessor positioned on the url
 * @returns {void}
 */
const shortenUrl = (path) => {
	const node = path.node;
	const source = printedSource(node);
	const unterminated = isUnterminatedUrl(source);
	const raw = getPrinter().foldUrlName(
		unterminated ? terminate(source, ")", "\uFFFD") : source
	);
	const shortened = compressUrl(path, raw, unterminated);
	if (shortened !== raw) setSpelling(node, shortened);
};

/**
 * The minified hash: a hex color in a value, shortened, and an id in a
 * selector, whose case is its own, with only its escapes shortened.
 * @param {CssPath} path the accessor positioned on the hash
 * @param {string} raw the hash as written
 * @returns {string} its shortest spelling
 */
const hashSpelling = (path, raw) => {
	// The `#` is held back so an id's first code point stays one.
	if (!path.within(NODE_TYPE_DECLARATION)) {
		return S._transforms.rewriteEscapes
			? `#${minifyIdentEscapes(raw.slice(1))}`
			: raw;
	}
	// Inside a function only the known color functions take color hashes, and
	// a substitution's fallback, being the property's value. `paint()` is the
	// exception: its arguments reach a worklet rather than a declaration.
	const parent = path.parent;
	if (parent !== null && path.type(parent) === NodeType.Function) {
		const fn = unescapeIdentifier(rawName(parent)).toLowerCase();
		if (
			!COLOR_ARGUMENT_FUNCTIONS.has(fn) &&
			(!SUBSTITUTION_FUNCTIONS.has(fn) || fn === "paint")
		) {
			return raw;
		}
	}
	if (inNameSlot(path)) return raw;
	return compressHash(raw);
};

/**
 * Give a hash its shortest spelling.
 * @param {CssPath} path the accessor positioned on the hash
 * @returns {void}
 */
const shortenHash = (path) => {
	const node = path.node;
	const raw = printedSource(node);
	const shortened = hashSpelling(path, raw);
	if (shortened === raw) return;
	setSpelling(
		node,
		// The `rgba()` an older target gets leaves the node the hash it is.
		shortened.charCodeAt(0) === CC_NUMBER_SIGN || shortened.endsWith(")")
			? shortened
			: spellColor(node, shortened)
	);
};

/**
 * Give a number, percentage or dimension its shortest spelling where it is a
 * value; elsewhere in a prelude a number is An+B. A rebased level is left be.
 * @param {CssPath} path the accessor positioned on the token
 * @returns {void}
 */
const shortenNumeric = (path) => {
	const node = path.node;
	if (
		hasSpelling(node) ||
		(!path.within(NODE_TYPE_DECLARATION) &&
			!S._inMediaConditionPrelude &&
			(!S._inSupportsPrelude || S._inSupportsSelector))
	) {
		return;
	}
	const text = getPrinter().foldUnit(printedSource(node), false);
	setSpelling(node, normalizeNumericToken(text, isRgbChannel(path)));
};

// Each node type this plugin rewrites, with the exit visitor that does it.
/** @type {[number, PrintVisitor][]} */
/**
 * Record that a statement at-rule prints no block, so its parent still takes
 * one entry off for it; drop `@charset`, as the output is UTF-8 whatever it said.
 * @param {CssPath} path the walk's accessors, at the at-rule
 * @returns {void}
 */
const settleStatementRule = (path) => {
	if (declarationsOf(path.node) !== null) return;
	S._blockSpans.push(NO_BLOCK_ENTRY);
	if (
		(S._transforms.removeDeadRules || S._charsetPiece !== -1) &&
		asciiCaseInsensitiveMatch(rawName(path.node), "charset")
	) {
		setSpelling(path.node, "");
	}
};

/**
 * Record that an off-spec passthrough carries no rule, so the rules after it
 * don't read its entry as theirs.
 * @returns {void}
 */
const settleRaw = () => {
	S._blockSpans.push(NO_BLOCK_ENTRY);
};

/**
 * Drop a declaration with no value, which is invalid and so already ignored -
 * except where a `var()` fallback reads it - else shorten its value and name.
 * @param {CssPath} path the accessor positioned on the declaration
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const settleDeclaration = (path, writer) => {
	const node = path.node;
	const meaning = path.name(node);
	const count = path.childCount(node);
	if (count === 0) {
		if (S._transforms.removeDeadRules && !isOpaqueValue(path, meaning, 0)) {
			setSpelling(node, "");
			return;
		}
	} else if (!isOpaqueValue(path, meaning, count)) {
		compressDeclarationValue(
			path,
			writer,
			standardSpelling(toLowerCaseIfNeeded(meaning))
		);
	}
	if (!S._transforms.rewriteEscapes || !nameHoldsEscape(node)) return;
	const name = rawName(node);
	const folds = getPrinter().foldsPropertyName(meaning);
	const printed = folds ? asciiLowercaseName(name) : name;
	const spelled = escapeName(folds ? asciiLowercaseName(meaning) : meaning);
	if (spelled.length <= printed.length) setNameSpelling(node, spelled);
};

/**
 * Shorten a selector function's arguments, as a selector's nodes are.
 * @param {CssPath} path the accessor positioned on the function
 * @param {PrintContext} writer the print context
 * @param {string} name the function's name, its escapes read
 * @returns {void}
 */
const shortenSelectorArguments = (path, writer, name) => {
	const node = path.node;
	if (
		path.childCount(node) === 1 ||
		S._mathFunctionDepth !== 0 ||
		S._inSupportsPrelude ||
		S._within[NodeType.Declaration] !== 0
	) {
		return;
	}
	const written = path.children(node);
	const nodes = rewriteSelector(
		path,
		writer,
		written,
		SELECTOR_FUNCTIONS.has(name.toLowerCase()),
		false
	);
	if (nodes !== written) replaceChildren(node, nodes);
};

/**
 * Drop the legacy colons of an `@scope` block's selector list, and write each
 * named pseudo-class in it as its class.
 * @param {CssPath} path the accessor positioned on the `(...)` block
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const shortenScopeSelectors = (path, writer) => {
	const node = path.node;
	const parent = path.parent;
	if (
		S._within[NodeType.Declaration] !== 0 ||
		blockTokenOf(node) !== "(" ||
		parent === null ||
		path.type(parent) !== NodeType.AtRule ||
		atKeywordOf(parent) !== "scope"
	) {
		return;
	}
	const written = path.children(node);
	const nodes = S._transforms.shortenSelectors
		? shortenPseudos(path, written, false)
		: written;
	if (S._pseudoClasses !== null) replacePseudoClasses(path, writer, nodes);
	replaceChildren(node, nodes);
};

/**
 * Give a function its shortest spelling: a color, an An+B, a math expression
 * reduced; a selector function's arguments shortened first.
 * @param {CssPath} path the accessor positioned on the function
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const shortenFunction = (path, writer) => {
	const node = path.node;
	if (hasSpelling(node)) return;
	const printer = getPrinter();
	const written = rawName(node);
	const name = written.includes("\\") ? unescapeIdentifier(written) : written;
	// Escapes are rewritten anyway, so the name folds as what they spell.
	const shown = printer.foldFunctionName(name, name);
	if (printer.styleQueryText(path, writer, written, name, shown) !== null) {
		return;
	}
	shortenSelectorArguments(path, writer, name);
	dropArgumentZeroUnits(path, writer, node, asciiLowercaseName(name));
	const inner = printer.minifiedFunctionArguments(path, writer, name);
	setSpelling(
		node,
		compressFunction(path, writer, written, name, inner, shown)
	);
};

/**
 * An at-keyword, shortened: its escapes spelled out where that is shorter
 * than the name the printer folded. An escaped `@charset` is no encoding
 * declaration, so it keeps its escape.
 * @param {string} name the at-keyword as written
 * @param {string} printed the at-keyword as the printer folded it
 * @param {string} meaning what its escapes spell, folded as the printer folds it
 * @returns {string} the at-keyword to write
 */
const shortenAtKeyword = (name, printed, meaning) => {
	if (
		!S._transforms.rewriteEscapes ||
		!name.includes("\\") ||
		asciiCaseInsensitiveMatch(meaning, "charset")
	) {
		return printed;
	}
	const spelled = escapeName(meaning);
	return spelled.length <= printed.length ? spelled : printed;
};

/**
 * A rule prelude's printed parts, one per token, the at-keyword first.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {PrintContext} writer the print context
 * @returns {string[]} the parts
 */
const rulePreludeParts = (path, writer) => {
	if (path.type() !== NodeType.AtRule) {
		settleSelectors(path, writer);
		return printedChildren(path.node, writer, 0);
	}
	settleCondition(path, writer);
	// In front so the join keeps the separator before the prelude's first token
	// (e.g. `@media screen`, unmerged).
	const parts = printedChildren(path.node, writer, 1);
	const name = rawName(path.node);
	const folds = foldsAtKeyword(name);
	const meaning = name.includes("\\") ? unescapeIdentifier(name) : name;
	parts[0] = `@${shortenAtKeyword(
		name,
		folds ? asciiLowercaseName(name) : name,
		folds ? asciiLowercaseName(meaning) : meaning
	)}`;
	return parts;
};

/** @type {string[]} */
const NO_PRELUDE_PARTS = [];

/**
 * A rule's prelude where it was read as text alone, with no nodes.
 * @param {Node} node the rule
 * @returns {string | string[] | undefined} what its tokens would print as, joined
 */
const plainPreludeOf = (node) =>
	S._readsPlainPreludes &&
	T._types[node] === NODE_TYPE_QUALIFIED_RULE &&
	T._aux0[node] !== 0
		? S._plainPreludes[T._aux0[node] - 1]
		: undefined;

/**
 * @param {string | string[]} plain a prelude read as text, each selector of a list apart
 * @param {boolean} keyframes whether they are a keyframe's
 * @returns {string} the prelude, its selectors in one order and each written once
 */
const orderPlainSelectors = (plain, keyframes) => {
	if (typeof plain === "string") return plain;
	const ordered =
		S._transforms.shortenSelectors && !keyframes
			? orderByKey(plain, plain)
			: null;
	return (ordered === null ? plain : ordered).join(",");
};

/**
 * Minify a rule's prelude: the at-keyword and the parts shortened, keyframe
 * names renamed, then laid out as the printer lays one out.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {string[]} parts the prelude's {@link rulePreludeParts}, shortened in place
 * @returns {string} the minified prelude
 */
const minifyRulePrelude = (path, parts) => {
	foldPreludeCase(path, parts);
	if (path.type() === NodeType.AtRule) lowerQueryParts(path, parts);
	let prelude = joinMinifiedPrelude(path, parts);
	if (S._keyframeRenames !== null) {
		prelude = getRenamePlugin().keyframesPrelude(path, parts, prelude);
	}
	return compressRulePrelude(path, parts, prelude);
};

/**
 * Spell a minified rule: dropped where empty or dead, its prefixed and lowered
 * copies written, and what a later merge reads recorded.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const spellRule = (path, writer) => {
	const node = path.node;
	const plain = plainPreludeOf(node);
	const preludeParts =
		plain === undefined ? rulePreludeParts(path, writer) : NO_PRELUDE_PARTS;
	const decls = declarationsOf(path.node);
	const prelude =
		plain === undefined
			? minifyRulePrelude(path, preludeParts)
			: orderPlainSelectors(plain, isKeyframeRule(path));
	// A qualified rule always has a block; an at-rule has one only when its
	// declaration list is non-null - else it is `@...;`.
	if (decls === null) {
		// A statement rule another visitor already spelled, `@charset`.
		if (hasSpelling(node)) return;
		// The rule only goes where no target reads one: a condition this has
		// not come to yet still needs it, and so does an engine that reads it.
		if (
			S._transforms.customMedia &&
			atKeywordOf(path.node) === "custom-media" &&
			getCustomMediaPlugin().drops(node)
		) {
			setSpelling(node, "");
			return;
		}
		// No engine reads `@custom-selector`, so the rule always goes once its
		// name is down - but only where `:is()` can carry what it stands for.
		if (
			S._transforms.customSelectors &&
			atKeywordOf(path.node) === "custom-selector" &&
			getCustomSelectorPlugin().drops(node)
		) {
			setSpelling(node, "");
			return;
		}
		setSpelling(node, `${prelude};`);
		return;
	}
	// Read before the body: composing it is what leaves the block empty, and
	// the drop below asks the same question again.
	const unusedRule = takeUnusedRule(S._walkNode);
	const rules = rulesOf(path.node);
	// `nl` prefixes each item: nothing minifying, a line break beautifying
	// (declarations end in `;`, rules don't).
	const nl = "";
	const memoized = memoizedBlockBody(S._walkNode);
	const {
		body,
		items,
		texts,
		superseded,
		droppedPrefix,
		addedPrefix,
		deadPrefixed,
		spans,
		anchors
	} =
		memoized === undefined
			? composeBlockBody(
					path,
					decls,
					rules,
					writer,
					true,
					nl,
					S._walkNode,
					unusedRule
				)
			: // A rule its selector made unused writes nothing, whatever its block.
				memoizedComposition(unusedRule ? "" : memoized);
	memoizeBlockBody(
		S._walkNode,
		memoized === undefined && !unusedRule ? body : null
	);
	const emptied = compressEmptyRule(path, body, unusedRule);
	if (emptied !== undefined) {
		releaseInserts(path, node, writer);
		setSpelling(node, emptied);
		return;
	}
	// A rule that says which color scheme it is in says it again as the pair
	// a lowered `light-dark()` reads.
	let scheme = body;
	let schemeCopy = "";
	if (S._lowering !== null) {
		const toggle = S._lowering.schemeRule(path, body, prelude);
		if (toggle !== null) {
			scheme = toggle.scheme;
			schemeCopy = toggle.schemeCopy;
		}
	}
	// A copy is read on its own by an engine knowing only its spelling, so it
	// carries the scheme toggles too.
	const copyBlock = `{${scheme}}`;
	const rest =
		copyBlock +
		(schemeCopy === "" ? "" : schemeCopy.replace(OWN_PRELUDE, () => prelude));
	const text = `${prelude}${rest}`;
	// Prefix copies turn one rule into several, so a rewritten rule is not
	// offered for joining: its text no longer describes a single block. Each
	// block's rules are their own siblings, pairing within their scope.
	let out = text;
	// The rule's own text where a dark-scheme query follows its copies.
	let schemeOwn = "";
	// A prelude read as text holds no pseudo some engine spells its own way.
	if (S._prefixing !== null && (plain === undefined || schemeCopy !== "")) {
		const prefixed = S._prefixing.rule(
			path,
			text,
			prelude,
			preludeParts,
			body,
			scheme,
			schemeCopy,
			copyBlock
		);
		out = prefixed.out;
		schemeOwn = prefixed.schemeOwn;
	}
	recordRuleSpans(
		path,
		out,
		text,
		prelude,
		spans,
		anchors,
		schemeOwn,
		copyBlock,
		schemeCopy
	);
	if (out !== text) {
		setSpelling(node, out);
		return;
	}
	recordRuleEntry(
		path,
		text,
		prelude,
		rules,
		items,
		texts,
		superseded,
		droppedPrefix,
		addedPrefix,
		deadPrefixed
	);
	setSpelling(node, text);
};

// Each node type this plugin rewrites, with the print visitor that does it.
/** @type {[number, PrintVisitor][]} */
const OWN_ENTERS = [];
/** @type {[number, PrintVisitor][]} */
const OWN_EXITS = [
	[NodeType.SimpleBlock, settleAttributeSelector],
	[NodeType.SimpleBlock, spellRangeFeature],
	[NodeType.SimpleBlock, settleSupportsGroup],
	[NodeType.Declaration, settleDeclaration],
	[NodeType.AtRule, settleStatementRule],
	[NodeType.AtRule, spellRule],
	[NodeType.QualifiedRule, spellRule],
	[NodeType.Raw, settleRaw],
	[NodeType.Function, shortenFunction],
	[NodeType.SimpleBlock, shortenScopeSelectors],
	[NodeType.Ident, shortenIdent],
	[NodeType.String, shortenString],
	[NodeType.Url, shortenUrl],
	[NodeType.Hash, shortenHash],
	[NodeType.Number, shortenNumeric],
	[NodeType.Percentage, shortenNumeric],
	[NodeType.Dimension, shortenNumeric]
];

/** @type {WeakMap<PrintVisitorMap, PrintVisitorMap>} */
const visitorMaps = new WeakMap();

/**
 * Writes each value in its shortest equal spelling. Loaded (`getCompressionPlugin`
 * in `syntax-core.js`) by the first minifying print; the printer hands it the
 * minify half of each node it prints.
 */
class CompressionPlugin {
	/**
	 * The minified prelude a streamed rule opens with, before its block exists.
	 * @param {CssPath} path the walk's accessors, at the rule
	 * @param {PrintContext} writer the print context
	 * @returns {string} the minified prelude
	 */
	streamedPrelude(path, writer) {
		const plain = plainPreludeOf(path.node);
		return plain === undefined
			? minifyRulePrelude(path, rulePreludeParts(path, writer))
			: orderPlainSelectors(plain, isKeyframeRule(path));
	}

	/**
	 * A print's visitors with this plugin's after them, so it rewrites what the
	 * others leave; one map per visitor map, as a processor keeps its own.
	 * @param {PrintVisitorMap} visitors the print's visitors
	 * @returns {PrintVisitorMap} them, this plugin's added
	 */
	withVisitors(visitors) {
		return withPrintVisitors(visitorMaps, visitors, OWN_ENTERS, OWN_EXITS);
	}

	/**
	 * Merge a block's longhands into their shorthands, see `mergeLonghands`.
	 * @param {CssPath} path the walk's accessors
	 * @param {Declaration[]} decls the block's declarations
	 * @param {Node[]} items the declarations and rules, in source order
	 * @param {PrintContext} writer the print context holding each node's text
	 * @param {boolean} keyframe whether the block is a keyframe's
	 * @returns {{ merges: Map<Node, string>[] | null, deadWrites: Set<Node> | null } | null} the merges and dead writes, or null for neither
	 */
	mergeLonghands(path, decls, items, writer, keyframe) {
		return mergeLonghands(path, decls, items, writer, keyframe);
	}

	/**
	 * Whether a rule right after another of its prelude writes all of it again.
	 * @param {RuleEntry} earlier the earlier rule
	 * @param {RuleEntry} later the later one
	 * @returns {boolean} true when the earlier is read for nothing
	 */
	ruleWrittenAgain(earlier, later) {
		if (
			!S._transforms.removeDeadRules ||
			earlier.atRule ||
			!earlier.plain ||
			earlier.prelude === -1 ||
			later.prelude === -1 ||
			earlier.listKind === LIST_KIND_KEYFRAME ||
			entryPrelude(earlier) !== entryPrelude(later)
		) {
			return false;
		}
		const declarations = blockDeclarations(
			later.text.slice(later.prelude + 1, -1)
		);
		return (
			declarations !== null &&
			ruleWrittenAgain(
				earlier,
				new Map(declarations.map((one) => [one.property, one.value]))
			)
		);
	}

	/**
	 * Settle declarations only their text is left of, see `settleDeclarations`.
	 * @param {string[]} declarations the declarations, each with its `;`
	 * @param {boolean=} keyframe whether the block is a keyframe's
	 * @returns {string[] | null} them settled, or null where nothing changes
	 */
	settleDeclarations(declarations, keyframe = false) {
		return settleDeclarations(declarations, keyframe);
	}

	/**
	 * Take out of the rules a join grew what a later one writes again.
	 * @param {PrintContext} writer the print context
	 * @param {Set<RuleSpan>} grown the rules that grew
	 * @returns {boolean} true when a rule was written again or taken out
	 */
	shadowsAgain(writer, grown) {
		return shadowsAgain(writer, grown);
	}

	/**
	 * Find what a later child of a block supersedes, see `supersede`.
	 * @param {CssPath} path the walk's accessors
	 * @param {Node[]} items the declarations and rules, in source order
	 * @param {string[]} texts each item's printed text, rewritten in place
	 * @param {PrintContext} writer the print context holding each node's text
	 * @param {Set<Node> | null} deadWrites the writes the merge already read as dead
	 * @param {Set<Node> | null} pendingRules the rules a prefix twin may still take back
	 * @param {boolean} keyframe whether the block is a keyframe's
	 * @param {boolean} dropDead whether to drop the writes a later one supersedes
	 * @param {boolean} foldLonghands whether to fold following longhands
	 * @returns {Set<number>} the indices of the items superseded
	 */
	supersede(
		path,
		items,
		texts,
		writer,
		deadWrites,
		pendingRules,
		keyframe,
		dropDead,
		foldLonghands
	) {
		return supersede(
			path,
			items,
			texts,
			writer,
			deadWrites,
			pendingRules,
			keyframe,
			dropDead,
			foldLonghands
		);
	}

	/**
	 * Whether a block writes declarations and nothing else: a nested rule that
	 * prints nothing is no rule its order has to keep.
	 * @param {CssPath} path the walk's accessors
	 * @param {Node[]} items the block's children
	 * @param {string[]} texts what each printed
	 * @returns {boolean} true when every child written is a declaration
	 */
	writesOnlyDeclarations(path, items, texts) {
		return writesOnlyDeclarations(path, items, texts);
	}

	/**
	 * The order to print a block's declarations in: each one no family ranks where
	 * it stands, then the ranked ones family by family, so blocks setting the same
	 * things read alike. Null keeps the block as written - a property no dataset
	 * names, or two declarations whose order can decide what is read, would move.
	 * @param {string[]} texts the declarations as printed, or a block's item texts
	 * @param {Node[] | null} items the block's items, read by `ownSpellingId`
	 * @param {number[]} indices which of `texts` are the declarations
	 * @param {PrintContext=} writer the print context, given with `items`
	 * @returns {number[] | null} where each comes from, or null to keep them as written
	 */
	declarationOrder(texts, items, indices, writer) {
		return declarationOrder(texts, items, indices, writer);
	}

	/**
	 * Join and drop the rules of one block, see `compressRuleList`.
	 * @param {CssPath} path the walk's accessors
	 * @param {Node[]} items the declarations and rules, in source order
	 * @param {string[]} texts each item's printed text, rewritten in place
	 * @param {Set<Node> | null} pendingRules the rules a prefix twin may still take back
	 * @returns {void}
	 */
	ruleList(path, items, texts, pendingRules) {
		compressRuleList(path, items, texts, pendingRules);
	}

	/**
	 * Whether a declaration sets a custom property `unusedSymbols` says nothing reads.
	 * @param {CssPath} path the walk's accessors
	 * @param {Node} item one child of the block
	 * @param {string} text its printed text
	 * @returns {boolean} true when the declaration goes
	 */
	unusedCustomProperty(path, item, text) {
		return isUnusedCustomProperty(path, item, text);
	}

	/**
	 * Note the rules a piece carries, taking back the piece each identical earlier
	 * one went out as. Called again for the same piece as a fold grows it.
	 * @param {PrintContext} writer the print context
	 * @param {TakenPiece} taken the piece they landed in
	 * @param {RuleSpan[]} spans where they land in it
	 * @param {string} chain what encloses them, "" at the top level
	 * @returns {void}
	 */
	noteSpans(writer, taken, spans, chain) {
		noteSpans(writer, taken, spans, chain);
	}

	/**
	 * Take a top-level node, and with it every rule an identical later one has yet
	 * to make dead. A rule already taken whose key comes round again is read for
	 * nothing, so the piece holding it is written again without it - pieces are
	 * joined only when the sheet ends, so one taken long ago is still reachable.
	 * @param {PrintContext} writer the print context
	 * @param {number} piece the piece the node was taken as
	 * @param {string} text the node's printed text
	 * @param {RuleSpan[]} spans where its rules land in it
	 * @param {BlockSpans | undefined} own what the node recorded while printing
	 * @param {string} chain what encloses it, when it is not a top-level node
	 * @returns {TakenPiece} the piece, for a fold that grows it
	 */
	takeDeduped(writer, piece, text, spans, own, chain) {
		return takeDeduped(writer, piece, text, spans, own, chain);
	}

	/**
	 * Offer the pair a gathered layer block left side by side the join two siblings
	 * are offered. The gather is what makes them neighbors, so nothing else ever
	 * reads them as adjacent, and the same sheet minified twice would join them
	 * only on the second pass.
	 * @param {PrintContext} writer the print context
	 * @param {TakenPiece} taken the piece the gather grew
	 * @param {number} at where the gathered body starts in it
	 * @param {RuleEntry} entry the gathered block's entry
	 * @param {PriorTopLevel | null=} last the rule a streamed block wrote last, out in a piece of its own
	 * @returns {void}
	 */
	joinGatheredSeam(writer, taken, at, entry, last) {
		joinGatheredSeam(writer, taken, at, entry, last);
	}

	/**
	 * Offer the first rule a gathered block brings to the rule a streamed block of
	 * its layer ended on, which went out in a piece of its own before the `}` the
	 * gather folds in front of: the two stand side by side once it has.
	 * @param {PrintContext} writer the print context
	 * @param {PriorTopLevel} last the rule the streamed block ended on
	 * @param {RuleEntry} first the gathered block's first rule
	 * @returns {boolean} true when it took the rule, which then prints nothing
	 */
	joinsLastStreamed(writer, last, first) {
		return joinsLastStreamed(writer, last, first);
	}

	/**
	 * Write the held rule's selectors into the rule before it, where the two print
	 * the same block and stand side by side with nothing between.
	 * @param {PrintContext} writer the print context
	 * @param {PriorTopLevel} prior the rule written out before it
	 * @param {HeldTopLevel} held the rule being released
	 * @returns {boolean} true when they were taken, and the held rule prints nothing
	 */
	joinsPrior(writer, prior, held) {
		return joinsPrior(writer, prior, held);
	}

	/**
	 * Write one rule's selectors into the rule before it, where the two print the
	 * same block and stand side by side with nothing between.
	 * @param {PrintContext} writer the print context
	 * @param {PriorTopLevel} prior the rule written out before it
	 * @param {RuleEntry} entry the rule being released
	 * @param {boolean} parted whether a kept comment stands between the two
	 * @returns {boolean} true when they were taken, and the later rule prints nothing
	 */
	joinsPriorEntry(writer, prior, entry, parted) {
		return joinsPriorEntry(writer, prior, entry, parted);
	}

	/**
	 * Hold a top-level at-rule stating a condition, or fold one into an earlier
	 * sibling stating the same. Its block's rules move to where that one's end, so
	 * only what stands between the two can read differently for them.
	 * @param {PrintContext} writer the print context
	 * @param {Node} node the at-rule
	 * @param {number | undefined} offset its source offset
	 * @param {number | undefined} line its 0-based source line
	 * @param {number | undefined} column its 0-based source column
	 * @param {string} text the at-rule as printed
	 * @param {RuleEntry} entry the rule it goes out as
	 * @returns {boolean} true when it was folded or held, so nothing else takes it
	 */
	gatherDistantAtRule(writer, node, offset, line, column, text, entry) {
		return gatherDistantAtRule(writer, node, offset, line, column, text, entry);
	}

	/**
	 * Note a top-level node the walk has just passed: what it declares, so a later
	 * candidate knows whether anything since can shadow its block, and the node
	 * itself when a later rule printing the same block could join its selectors.
	 * Anything but a plain qualified rule is taken as declaring everything - an
	 * at-rule holds rules this cannot see into.
	 * @param {PriorTopLevel | null} rule the whole rule it went out as, when it did
	 * @param {RuleEntry} entry the rule it went out as
	 * @returns {void}
	 */
	noteDistantRule(rule, entry) {
		noteDistantRule(rule, entry);
	}

	/**
	 * Give an earlier rule printing the same block this one's selectors, where the
	 * cascade cannot tell: nothing between the two declares what the block does.
	 * @param {PrintContext} writer the print context
	 * @param {RuleEntry} entry the rule offering its selectors
	 * @returns {boolean} true when it was taken, and this rule prints nothing
	 */
	mergeIntoDistantRule(writer, entry) {
		return mergeIntoDistantRule(writer, entry);
	}

	/**
	 * Write a rule's declarations into the last earlier rule under the same
	 * selector list, where the cascade cannot tell: nothing between the two
	 * declares what this one does. `.a{color:red}@media print{.a{top:0}}.a{left:0}`
	 * is `.a{color:red;left:0}@media print{.a{top:0}}`.
	 * @param {PrintContext} writer the print context
	 * @param {RuleEntry} entry the later rule
	 * @returns {boolean} true when it was taken, and this rule prints nothing
	 */
	joinIntoDistantSelector(writer, entry) {
		return joinIntoDistantSelector(writer, entry);
	}

	/**
	 * Order the selector list of every distant rule a merge grew. The merges
	 * append to keep a run of them linear, so the list is ordered once, here,
	 * where the sheet leaves no further selector to append.
	 * @param {PrintContext} writer the print context
	 * @returns {void}
	 */
	orderDistantLists(writer) {
		orderDistantLists(writer);
	}

	/**
	 * Where the rules of two joined top-level rules stand in the rule they became.
	 * The join writes a text of its own, so each side's rules are rebased into it -
	 * or, for a shape whose geometry is not read here, given up for the whole rule,
	 * which is then all a later copy can take back.
	 * @param {RuleEntry} before the earlier rule, as it stood
	 * @param {BlockSpans | undefined} beforeOwn what the earlier rule recorded
	 * @param {RuleEntry} entry the later rule, as it stood
	 * @param {BlockSpans | undefined} own what the later rule recorded
	 * @param {RuleEntry} merged the one rule they joined into
	 * @returns {BlockSpans | undefined} what the joined rule records
	 */
	joinedSpans(before, beforeOwn, entry, own, merged) {
		return joinedSpans(before, beforeOwn, entry, own, merged);
	}

	/**
	 * Whether a streamed rule nothing inside printed goes. An empty rule paints
	 * nothing, so dropping it leaves the cascade as it was - but only where the
	 * block itself carries no meaning (see `DROPPABLE_WHEN_EMPTY_AT_RULES`).
	 * @param {number} d the rule's frame depth
	 * @param {Node} rule the rule
	 * @returns {boolean} true when it is dropped
	 */
	dropsEmptyStreamedRule(d, rule) {
		return (
			S._transforms.removeDeadRules &&
			// Not while a `@namespace` after it could still be read: taking this
			// rule out would move one up to where the engine honours it.
			!(d === 0 && S._prologueOpen) &&
			// The mark is read first so it is cleared whichever reason drops the
			// rule: an unread one would ride the node back into the pool.
			(takeUnusedRule(rule) ||
				T._types[rule] === NodeType.QualifiedRule ||
				DROPPABLE_WHEN_EMPTY_AT_RULES.has(
					atKeyword(S._input.slice(T._starts[rule] + 1, T._aux0[rule]))
				))
		);
	}

	/**
	 * Close a streamed block that opened a named layer as a piece of its own, so
	 * a later block of the layer folds in front of its `}`.
	 * @param {PrintContext} writer the print context
	 * @param {number} d the block's frame depth
	 * @param {string} layerOpener the layer's opener
	 * @param {PriorTopLevel | null} prior the rule the block wrote last
	 * @returns {boolean} true when the `}` went out here
	 */
	closeStreamedLayerBlock(writer, d, layerOpener, prior) {
		if (!S._transforms.mergeRules) return false;
		noteStreamedLayerClose(
			d,
			layerOpener,
			writer.emitRetractable("}"),
			S._frameEndsInSemicolon[d] === 1,
			prior
		);
		return true;
	}
}

module.exports = CompressionPlugin;
