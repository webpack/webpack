/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* eslint-disable camelcase */

// cspell:ignore Uncapturing

// The regexp validator, which `lib/javascript/parser.js` installs on first use:
// only a pattern the host engine itself rejected is re-read through it.

const {
	UNICODE_BINARY_PROPERTIES,
	UNICODE_BINARY_PROPERTIES_OF_STRINGS,
	UNICODE_GENERAL_CATEGORY_VALUES,
	UNICODE_SCRIPT_VALUES
} = require("./data");
const {
	codePointToString,
	isIdentifierChar,
	isIdentifierStart,
	wordsRegexp
} = require("./syntax-tokenizer");

/** @import { EcmaVersion } from "./syntax-parser.js" */
/** @import { Tokenizer, WordsRegExp } from "./syntax-tokenizer.js" */

// Which comparison last marked a disjunction, so that a walk's marks are
// told apart from the previous walk's without clearing them.
let branchWalk = 0;

/**
 * A new branch of a disjunction: which branch a named group sits in, so that
 * the same name in two alternatives of one disjunction is allowed and a repeat
 * in one is not. Branches are indices into the state's columns.
 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
 * @param {number} parent the enclosing disjunction's branch, `-1` for none
 * @param {number} base the first branch of its disjunction, `-1` for itself
 * @returns {number} the branch
 */
const addBranch = (state, parent, base) => {
	const branch = state.branchParents.length;
	state.branchParents.push(parent);
	state.branchBases.push(base === -1 ? branch : base);
	// which walk last marked this disjunction, and with which of its branches
	state.branchWalks.push(0);
	state.branchTaken.push(-1);
	return branch;
};

/**
 * Two branches are separated when some disjunction they both sit under took
 * a different alternative for each, so nothing can match both.
 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
 * @param {number} branch a branch
 * @param {number} other the other branch
 * @returns {boolean} whether the two are alternatives of one disjunction
 */
const branchesSeparated = (state, branch, other) => {
	// A chain holds one branch per disjunction, so marking this one answers
	// the comparison in a single walk of the other - acorn nests two (#1445).
	const walk = ++branchWalk;
	for (let self = branch; self !== -1; self = state.branchParents[self]) {
		const base = state.branchBases[self];
		state.branchWalks[base] = walk;
		state.branchTaken[base] = self;
	}
	for (let alt = other; alt !== -1; alt = state.branchParents[alt]) {
		const disjunction = state.branchBases[alt];
		if (
			state.branchWalks[disjunction] === walk &&
			state.branchTaken[disjunction] !== alt
		) {
			return true;
		}
	}
	return false;
};

// Which kind of character set a class construct parsed as, so that negating one
// that can match a string is refused.
const CHAR_SET_NONE = 0;
const CHAR_SET_OK = 1;
const CHAR_SET_STRING = 2;

/**
 * The `\p{...}` name tables of one edition, shared by its cache and each
 * state reading them.
 */
class UnicodePropertyTables {
	/**
	 * @param {WordsRegExp} binary the binary property names and general category values
	 * @param {WordsRegExp} binaryOfStrings the string-valued property names
	 * @param {Map<string, WordsRegExp>} nonBinary each non-binary property's values, by property name
	 */
	constructor(binary, binaryOfStrings, nonBinary) {
		this.binary = binary;
		this.binaryOfStrings = binaryOfStrings;
		this.nonBinary = nonBinary;
	}
}

/** @type {Mutable<Map<number, ReferenceCounted<UnicodePropertyTables>>>} */
const unicodePropertyData = new Map();

/**
 * The `\p{...}` name tables for one edition, built on first use: most patterns
 * name no property at all.
 * @param {number} ecmaVersion the edition to answer for
 * @returns {UnicodePropertyTables | undefined} its binary, string-valued and non-binary name tables
 */
const unicodePropertiesFor = (ecmaVersion) => {
	// no edition before 2018 reads a property escape, so acorn has no table for it
	if (ecmaVersion < 9) return undefined;
	const cached = unicodePropertyData.get(ecmaVersion);
	if (cached !== undefined) return cached;
	// the generated tables are keyed by the edition's number, written as a string
	const edition = String(ecmaVersion);
	const generalCategory = wordsRegexp(UNICODE_GENERAL_CATEGORY_VALUES);
	const script = wordsRegexp(UNICODE_SCRIPT_VALUES[edition]);
	/** @type {Mutable<Map<string, WordsRegExp>>} */
	const nonBinary = new Map();
	nonBinary.set("General_Category", generalCategory);
	nonBinary.set("gc", generalCategory);
	nonBinary.set("Script", script);
	nonBinary.set("Script_Extensions", script);
	nonBinary.set("sc", script);
	nonBinary.set("scx", script);
	const entry = new UnicodePropertyTables(
		wordsRegexp(
			`${UNICODE_BINARY_PROPERTIES[edition]} ${UNICODE_GENERAL_CATEGORY_VALUES}`
		),
		wordsRegexp(UNICODE_BINARY_PROPERTIES_OF_STRINGS[edition]),
		nonBinary
	);
	unicodePropertyData.set(ecmaVersion, entry);
	return unicodePropertyData.get(ecmaVersion);
};

/** The cursor a regexp literal is validated through. */
class RegExpValidationState {
	/**
	 * @param {MutablyBorrowed<Tokenizer>} parser the parser that validates through it
	 */
	constructor(parser) {
		// A raw pointer back to the parser, as `*mut Tokenizer`: it outlives this state.
		/** @type {RawPointer<Tokenizer>} */
		this.parser = parser;
		/** @type {string} */
		this.validFlags = `gim${parser.options.ecmaVersion >= 6 ? "uy" : ""}${
			parser.options.ecmaVersion >= 9 ? "s" : ""
		}${parser.options.ecmaVersion >= 13 ? "d" : ""}${
			parser.options.ecmaVersion >= 15 ? "v" : ""
		}`;
		// read only by a property escape, which needs an edition that has the tables
		/** @type {number} */
		this.unicodeEdition =
			parser.options.ecmaVersion >= 14 ? 14 : parser.options.ecmaVersion;
		// From ES2025 the parser takes V8's verdict, and V8 caps a bound at 2^31 - 1.
		/** @type {boolean} */
		this.capsQuantifierBounds = parser.options.ecmaVersion >= 16;
		this.source = "";
		this.flags = "";
		this.start = 0;
		this.switchU = false;
		this.switchV = false;
		this.switchN = false;
		this.pos = 0;
		this.lastIntValue = 0;
		this.lastStringValue = "";
		this.lastAssertionIsQuantifiable = false;
		this.numCapturingParens = 0;
		this.maxBackReference = 0;
		// each group name, with the branches it sits in where disjunctions are tracked
		/** @type {Map<string, number[]>} */
		this.groupNames = new Map();
		/** @type {string[]} */
		this.backReferenceNames = [];
		// the branch the cursor is in, `-1` for none, and each branch's columns
		this.branchID = -1;
		/** @type {number[]} */
		this.branchParents = [];
		/** @type {number[]} */
		this.branchBases = [];
		/** @type {number[]} */
		this.branchWalks = [];
		/** @type {number[]} */
		this.branchTaken = [];
	}

	/**
	 * The `\p{...}` name tables of the parser's edition, built on first use: a
	 * property escape alone reads them, from 2018 on.
	 * @returns {UnicodePropertyTables} the tables
	 */
	get unicodeProperties() {
		return /** @type {UnicodePropertyTables} */ (
			unicodePropertiesFor(this.unicodeEdition)
		);
	}

	/**
	 * @param {number} start where the literal starts in the source
	 * @param {string} pattern the pattern's text
	 * @param {string} flags the flags' text
	 * @returns {void}
	 */
	reset(start, pattern, flags) {
		const unicodeSets = flags.includes("v");
		const unicode = flags.includes("u");
		this.start = start | 0;
		this.source = `${pattern}`;
		this.flags = flags;
		if (unicodeSets && this.parser.options.ecmaVersion >= 15) {
			this.switchU = true;
			this.switchV = true;
			this.switchN = true;
		} else {
			this.switchU = unicode && this.parser.options.ecmaVersion >= 6;
			this.switchV = false;
			this.switchN = unicode && this.parser.options.ecmaVersion >= 9;
		}
	}

	/**
	 * @param {string} message what is wrong with the pattern
	 * @returns {void}
	 */
	raise(message) {
		this.parser.raiseRecoverable(
			this.start,
			`Invalid regular expression: /${this.source}/: ${message}`
		);
	}

	/**
	 * The code point at an index, joining a surrogate pair where the `u` flag
	 * asks for code points rather than units.
	 * @param {usize} i the index to read
	 * @param {boolean=} forceU whether to read as if the `u` flag were set
	 * @returns {i32} the code point, or `-1` past the end
	 */
	at(i, forceU) {
		const s = this.source;
		const l = s.length;
		if (i >= l) return -1;
		const c = s.charCodeAt(i);
		if (!(forceU || this.switchU) || c <= 0xd7ff || c >= 0xe000 || i + 1 >= l) {
			return c;
		}
		const next = s.charCodeAt(i + 1);
		return next >= 0xdc00 && next <= 0xdfff ? (c << 10) + next - 0x35fdc00 : c;
	}

	/**
	 * @param {usize} i the index to step from
	 * @param {boolean=} forceU whether to read as if the `u` flag were set
	 * @returns {usize} the next index
	 */
	nextIndex(i, forceU) {
		const s = this.source;
		const l = s.length;
		if (i >= l) return l;
		const c = s.charCodeAt(i);
		let next = 0;
		if (
			!(forceU || this.switchU) ||
			c <= 0xd7ff ||
			c >= 0xe000 ||
			i + 1 >= l ||
			(next = s.charCodeAt(i + 1)) < 0xdc00 ||
			next > 0xdfff
		) {
			return i + 1;
		}
		return i + 2;
	}

	/**
	 * @param {boolean=} forceU whether to read as if the `u` flag were set
	 * @returns {i32} the code point at the cursor
	 */
	current(forceU) {
		return this.at(this.pos, forceU);
	}

	/**
	 * @param {boolean=} forceU whether to read as if the `u` flag were set
	 * @returns {i32} the code point after the cursor
	 */
	lookahead(forceU) {
		return this.at(this.nextIndex(this.pos, forceU), forceU);
	}

	/**
	 * @param {boolean=} forceU whether to read as if the `u` flag were set
	 * @returns {void}
	 */
	advance(forceU) {
		this.pos = this.nextIndex(this.pos, forceU);
	}

	/**
	 * @param {i32} ch the code point to consume
	 * @param {boolean=} forceU whether to read as if the `u` flag were set
	 * @returns {boolean} whether it was there
	 */
	eat(ch, forceU) {
		if (this.current(forceU) === ch) {
			this.advance(forceU);
			return true;
		}
		return false;
	}

	/**
	 * @param {i32[]} chs the code points to consume, in order
	 * @param {boolean=} forceU whether to read as if the `u` flag were set
	 * @returns {boolean} whether they were all there
	 */
	eatChars(chs, forceU) {
		let pos = this.pos;
		for (const ch of chs) {
			const current = this.at(pos, forceU);
			if (current === -1 || current !== ch) return false;
			pos = this.nextIndex(pos, forceU);
		}
		this.pos = pos;
		return true;
	}
}

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether it is `i`, `m` or `s`
 */
const isRegularExpressionModifier = (ch) =>
	ch === 0x69 || ch === 0x6d || ch === 0x73;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether it carries meaning in a pattern
 */
const isSyntaxCharacter = (ch) =>
	ch === 0x24 ||
	(ch >= 0x28 && ch <= 0x2b) ||
	ch === 0x2e ||
	ch === 0x3f ||
	(ch >= 0x5b && ch <= 0x5e) ||
	(ch >= 0x7b && ch <= 0x7d);

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether a group name may start with it
 */
const isRegExpIdentifierStart = (ch) =>
	isIdentifierStart(ch, true) || ch === 0x24 || ch === 0x5f;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether a group name may continue with it
 */
const isRegExpIdentifierPart = (ch) =>
	isIdentifierChar(ch, true) ||
	ch === 0x24 ||
	ch === 0x5f ||
	ch === 0x200c ||
	ch === 0x200d;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether it names a built-in character class
 */
const isCharacterClassEscape = (ch) =>
	ch === 0x64 ||
	ch === 0x44 ||
	ch === 0x73 ||
	ch === 0x53 ||
	ch === 0x77 ||
	ch === 0x57;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether it is an ASCII letter
 */
const isControlLetter = (ch) =>
	(ch >= 0x41 && ch <= 0x5a) || (ch >= 0x61 && ch <= 0x7a);

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether a property name may contain it
 */
const isUnicodePropertyNameCharacter = (ch) =>
	isControlLetter(ch) || ch === 0x5f;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether a property value may contain it
 */
const isUnicodePropertyValueCharacter = (ch) =>
	isUnicodePropertyNameCharacter(ch) || isDecimalDigit(ch);

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether Unicode defines it
 */
const isValidUnicode = (ch) => ch >= 0 && ch <= 0x10ffff;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether it is `0` through `9`
 */
const isDecimalDigit = (ch) => ch >= 0x30 && ch <= 0x39;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether it is a hexadecimal digit
 */
const isHexDigit = (ch) =>
	(ch >= 0x30 && ch <= 0x39) ||
	(ch >= 0x41 && ch <= 0x46) ||
	(ch >= 0x61 && ch <= 0x66);

/**
 * @param {i32} ch a hexadecimal digit's code point
 * @returns {i32} its value
 */
const hexToInt = (ch) => {
	if (ch >= 0x41 && ch <= 0x46) return 10 + (ch - 0x41);
	if (ch >= 0x61 && ch <= 0x66) return 10 + (ch - 0x61);
	return ch - 0x30;
};

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether it is `0` through `7`
 */
const isOctalDigit = (ch) => ch >= 0x30 && ch <= 0x37;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether doubling it is reserved inside a `v` class
 */
const isClassSetReservedDoublePunctuatorCharacter = (ch) =>
	ch === 0x21 ||
	(ch >= 0x23 && ch <= 0x26) ||
	(ch >= 0x2a && ch <= 0x2c) ||
	ch === 0x2e ||
	(ch >= 0x3a && ch <= 0x40) ||
	ch === 0x5e ||
	ch === 0x60 ||
	ch === 0x7e;

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether it carries meaning inside a `v` class
 */
const isClassSetSyntaxCharacter = (ch) =>
	ch === 0x28 ||
	ch === 0x29 ||
	ch === 0x2d ||
	ch === 0x2f ||
	(ch >= 0x5b && ch <= 0x5d) ||
	(ch >= 0x7b && ch <= 0x7d);

/**
 * @param {i32} ch the code point
 * @returns {boolean} whether an escape may name it inside a `v` class
 */
const isClassSetReservedPunctuator = (ch) =>
	ch === 0x21 ||
	ch === 0x23 ||
	ch === 0x25 ||
	ch === 0x26 ||
	ch === 0x2c ||
	ch === 0x2d ||
	(ch >= 0x3a && ch <= 0x3e) ||
	ch === 0x40 ||
	ch === 0x60 ||
	ch === 0x7e;

/**
 * The regexp validator, holding no state: each method reads the parser it
 * validates for through `state.parser`, so one instance serves every parse.
 */
class RegExpValidator {
	/**
	 * Check a regexp literal's flags.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/regexp.js
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	validateRegExpFlags(state) {
		const validFlags = state.validFlags;
		const flags = state.flags;

		let u = false;
		let v = false;

		for (let i = 0; i < flags.length; i++) {
			const flag = flags.charAt(i);
			if (!validFlags.includes(flag)) {
				state.parser.raise(state.start, "Invalid regular expression flag");
			}
			if (flags.includes(flag, i + 1)) {
				state.parser.raise(state.start, "Duplicate regular expression flag");
			}
			if (flag === "u") u = true;
			else if (flag === "v") v = true;
		}
		if (state.parser.options.ecmaVersion >= 15 && u && v) {
			state.parser.raise(state.start, "Invalid regular expression flag");
		}
	}

	/**
	 * Check a regexp literal's pattern, re-reading it once a group name shows
	 * that the named-capture goal symbol was the right one.
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	validateRegExpPattern(state) {
		this.regexp_pattern(state);

		if (
			!state.switchN &&
			state.parser.options.ecmaVersion >= 9 &&
			state.groupNames.size > 0
		) {
			state.switchN = true;
			this.regexp_pattern(state);
		}
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	regexp_pattern(state) {
		state.pos = 0;
		state.lastIntValue = 0;
		state.lastStringValue = "";
		state.lastAssertionIsQuantifiable = false;
		state.numCapturingParens = 0;
		state.maxBackReference = 0;
		state.groupNames.clear();
		state.backReferenceNames.length = 0;
		state.branchID = -1;
		state.branchParents.length = 0;
		state.branchBases.length = 0;
		state.branchWalks.length = 0;
		state.branchTaken.length = 0;

		this.regexp_disjunction(state);

		if (state.pos !== state.source.length) {
			// Worded as V8 words them, since a caller may match on the text.
			if (state.eat(0x29)) state.raise("Unmatched ')'");
			if (state.eat(0x5d) || state.eat(0x7d)) {
				state.raise("Lone quantifier brackets");
			}
		}
		if (state.maxBackReference > state.numCapturingParens) {
			state.raise("Invalid escape");
		}
		for (let i = 0; i < state.backReferenceNames.length; i++) {
			if (!state.groupNames.has(state.backReferenceNames[i])) {
				state.raise("Invalid named capture referenced");
			}
		}
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	regexp_disjunction(state) {
		const trackDisjunction = state.parser.options.ecmaVersion >= 16;
		if (trackDisjunction) state.branchID = addBranch(state, state.branchID, -1);
		this.regexp_alternative(state);
		while (state.eat(0x7c)) {
			if (trackDisjunction) {
				state.branchID = addBranch(
					state,
					state.branchParents[state.branchID],
					state.branchBases[state.branchID]
				);
			}
			this.regexp_alternative(state);
		}
		if (trackDisjunction) {
			state.branchID = state.branchParents[state.branchID];
		}

		if (this.regexp_eatQuantifier(state, true)) {
			state.raise("Nothing to repeat");
		}
		if (state.eat(0x7b)) state.raise("Lone quantifier brackets");
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	regexp_alternative(state) {
		while (state.pos < state.source.length && this.regexp_eatTerm(state));
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a term was read
	 */
	regexp_eatTerm(state) {
		if (this.regexp_eatAssertion(state)) {
			// Only a lookahead may carry a quantifier, and only outside `u` mode.
			if (
				state.lastAssertionIsQuantifiable &&
				this.regexp_eatQuantifier(state) &&
				state.switchU
			) {
				state.raise("Invalid quantifier");
			}
			return true;
		}

		if (
			state.switchU
				? this.regexp_eatAtom(state)
				: this.regexp_eatExtendedAtom(state)
		) {
			this.regexp_eatQuantifier(state);
			return true;
		}

		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether an assertion was read
	 */
	regexp_eatAssertion(state) {
		const start = state.pos;
		state.lastAssertionIsQuantifiable = false;

		if (state.eat(0x5e) || state.eat(0x24)) return true;

		if (state.eat(0x5c)) {
			if (state.eat(0x42) || state.eat(0x62)) return true;
			state.pos = start;
		}

		if (state.eat(0x28) && state.eat(0x3f)) {
			let lookbehind = false;
			if (state.parser.options.ecmaVersion >= 9) lookbehind = state.eat(0x3c);
			if (state.eat(0x3d) || state.eat(0x21)) {
				this.regexp_disjunction(state);
				if (!state.eat(0x29)) state.raise("Unterminated group");
				state.lastAssertionIsQuantifiable = !lookbehind;
				return true;
			}
		}

		state.pos = start;
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @param {boolean=} noError whether to read without reporting
	 * @returns {boolean} whether a quantifier was read
	 */
	regexp_eatQuantifier(state, noError) {
		if (this.regexp_eatQuantifierPrefix(state, noError)) {
			state.eat(0x3f);
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @param {boolean=} noError whether to read without reporting
	 * @returns {boolean} whether a quantifier prefix was read
	 */
	regexp_eatQuantifierPrefix(state, noError) {
		return (
			state.eat(0x2a) ||
			state.eat(0x2b) ||
			state.eat(0x3f) ||
			this.regexp_eatBracedQuantifier(state, noError)
		);
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @param {boolean=} noError whether to read without reporting
	 * @returns {boolean} whether a braced quantifier was read
	 */
	regexp_eatBracedQuantifier(state, noError) {
		const start = state.pos;
		if (state.eat(0x7b)) {
			const min = this.regexp_eatDecimalDigits(state);
			/** @type {number} */
			let max = -1;
			if (min !== -1) {
				if (state.eat(0x2c)) max = this.regexp_eatDecimalDigits(state);
				if (state.eat(0x7d)) {
					if (max !== -1 && max < min && !noError) {
						state.raise("numbers out of order in {} quantifier");
					}
					return true;
				}
			}
			if (state.switchU && !noError) state.raise("Incomplete quantifier");
			state.pos = start;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether an atom was read
	 */
	regexp_eatAtom(state) {
		return (
			this.regexp_eatPatternCharacters(state) ||
			state.eat(0x2e) ||
			this.regexp_eatReverseSolidusAtomEscape(state) ||
			this.regexp_eatCharacterClass(state) ||
			this.regexp_eatUncapturingGroup(state) ||
			this.regexp_eatCapturingGroup(state)
		);
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether an escape was read
	 */
	regexp_eatReverseSolidusAtomEscape(state) {
		const start = state.pos;
		if (state.eat(0x5c)) {
			if (this.regexp_eatAtomEscape(state)) return true;
			state.pos = start;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a non-capturing group was read
	 */
	regexp_eatUncapturingGroup(state) {
		const start = state.pos;
		if (state.eat(0x28)) {
			if (state.eat(0x3f)) {
				if (state.parser.options.ecmaVersion >= 16) {
					const addModifiers = this.regexp_eatModifiers(state);
					const hasHyphen = state.eat(0x2d);
					if (addModifiers || hasHyphen) {
						for (let i = 0; i < addModifiers.length; i++) {
							const modifier = addModifiers.charAt(i);
							if (addModifiers.includes(modifier, i + 1)) {
								state.raise("Duplicate regular expression modifiers");
							}
						}
						if (hasHyphen) {
							const removeModifiers = this.regexp_eatModifiers(state);
							if (
								!addModifiers &&
								!removeModifiers &&
								state.current() === 0x3a
							) {
								state.raise("Invalid regular expression modifiers");
							}
							for (let i = 0; i < removeModifiers.length; i++) {
								const modifier = removeModifiers.charAt(i);
								if (
									removeModifiers.includes(modifier, i + 1) ||
									addModifiers.includes(modifier)
								) {
									state.raise("Duplicate regular expression modifiers");
								}
							}
						}
					}
				}
				if (state.eat(0x3a)) {
					this.regexp_disjunction(state);
					if (state.eat(0x29)) return true;
					state.raise("Unterminated group");
				}
			}
			state.pos = start;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a capturing group was read
	 */
	regexp_eatCapturingGroup(state) {
		if (state.eat(0x28)) {
			if (state.parser.options.ecmaVersion >= 9) {
				this.regexp_groupSpecifier(state);
			} else if (state.current() === 0x3f) {
				state.raise("Invalid group");
			}
			this.regexp_disjunction(state);
			if (state.eat(0x29)) {
				state.numCapturingParens += 1;
				return true;
			}
			state.raise("Unterminated group");
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {string} the modifiers that were read
	 */
	regexp_eatModifiers(state) {
		let modifiers = "";
		let ch = 0;
		while ((ch = state.current()) !== -1 && isRegularExpressionModifier(ch)) {
			modifiers += codePointToString(ch);
			state.advance();
		}
		return modifiers;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether an atom was read
	 */
	regexp_eatExtendedAtom(state) {
		return (
			state.eat(0x2e) ||
			this.regexp_eatReverseSolidusAtomEscape(state) ||
			this.regexp_eatCharacterClass(state) ||
			this.regexp_eatUncapturingGroup(state) ||
			this.regexp_eatCapturingGroup(state) ||
			this.regexp_eatInvalidBracedQuantifier(state) ||
			this.regexp_eatExtendedPatternCharacter(state)
		);
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} always false, since a match is an error
	 */
	regexp_eatInvalidBracedQuantifier(state) {
		if (this.regexp_eatBracedQuantifier(state, true)) {
			state.raise("Nothing to repeat");
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a syntax character was read
	 */
	regexp_eatSyntaxCharacter(state) {
		const ch = state.current();
		if (isSyntaxCharacter(ch)) {
			state.lastIntValue = ch;
			state.advance();
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether any pattern character was read
	 */
	regexp_eatPatternCharacters(state) {
		const start = state.pos;
		let ch = 0;
		while ((ch = state.current()) !== -1 && !isSyntaxCharacter(ch)) {
			state.advance();
		}
		return state.pos !== start;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a pattern character was read
	 */
	regexp_eatExtendedPatternCharacter(state) {
		const ch = state.current();
		if (
			ch !== -1 &&
			ch !== 0x24 &&
			!(ch >= 0x28 && ch <= 0x2b) &&
			ch !== 0x2e &&
			ch !== 0x3f &&
			ch !== 0x5b &&
			ch !== 0x5e &&
			ch !== 0x7c
		) {
			state.advance();
			return true;
		}
		return false;
	}

	/**
	 * Read a capture group's name, and report one that another branch of the
	 * same disjunction already used.
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	regexp_groupSpecifier(state) {
		if (state.eat(0x3f)) {
			if (!this.regexp_eatGroupName(state)) state.raise("Invalid group");
			const trackDisjunction = state.parser.options.ecmaVersion >= 16;
			const name = state.lastStringValue;
			if (state.groupNames.has(name)) {
				if (trackDisjunction) {
					// Read by index: `branchesSeparated` marks the state as it walks.
					const count = /** @type {number[]} */ (state.groupNames.get(name))
						.length;
					for (let i = 0; i < count; i++) {
						const altID = /** @type {number[]} */ (state.groupNames.get(name))[
							i
						];
						if (!branchesSeparated(state, altID, state.branchID)) {
							state.raise("Duplicate capture group name");
						}
					}
				} else {
					state.raise("Duplicate capture group name");
				}
			} else {
				// Untracked, a name's list stays empty: its presence is the answer.
				state.groupNames.set(name, []);
			}
			if (trackDisjunction) {
				/** @type {number[]} */ (state.groupNames.get(name)).push(
					state.branchID
				);
			}
		}
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a group name was read
	 */
	regexp_eatGroupName(state) {
		state.lastStringValue = "";
		if (state.eat(0x3c)) {
			if (this.regexp_eatRegExpIdentifierName(state) && state.eat(0x3e)) {
				return true;
			}
			state.raise("Invalid capture group name");
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a name was read
	 */
	regexp_eatRegExpIdentifierName(state) {
		state.lastStringValue = "";
		if (this.regexp_eatRegExpIdentifierStart(state)) {
			state.lastStringValue += codePointToString(state.lastIntValue);
			while (this.regexp_eatRegExpIdentifierPart(state)) {
				state.lastStringValue += codePointToString(state.lastIntValue);
			}
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a name start was read
	 */
	regexp_eatRegExpIdentifierStart(state) {
		const start = state.pos;
		const forceU = state.parser.options.ecmaVersion >= 11;
		let ch = state.current(forceU);
		state.advance(forceU);

		if (
			ch === 0x5c &&
			this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)
		) {
			ch = state.lastIntValue;
		}
		if (isRegExpIdentifierStart(ch)) {
			state.lastIntValue = ch;
			return true;
		}

		state.pos = start;
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a name character was read
	 */
	regexp_eatRegExpIdentifierPart(state) {
		const start = state.pos;
		const forceU = state.parser.options.ecmaVersion >= 11;
		let ch = state.current(forceU);
		state.advance(forceU);

		if (
			ch === 0x5c &&
			this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)
		) {
			ch = state.lastIntValue;
		}
		if (isRegExpIdentifierPart(ch)) {
			state.lastIntValue = ch;
			return true;
		}

		state.pos = start;
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether an escape was read
	 */
	regexp_eatAtomEscape(state) {
		if (
			this.regexp_eatBackReference(state) ||
			this.regexp_eatCharacterClassEscape(state) ||
			this.regexp_eatCharacterEscape(state) ||
			(state.switchN && this.regexp_eatKGroupName(state))
		) {
			return true;
		}
		if (state.switchU) {
			// Worded as V8 words them.
			if (state.current() === 0x63) state.raise("Invalid unicode escape");
			state.raise("Invalid escape");
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a back reference was read
	 */
	regexp_eatBackReference(state) {
		const start = state.pos;
		if (this.regexp_eatDecimalEscape(state)) {
			const n = state.lastIntValue;
			if (state.switchU) {
				if (n > state.maxBackReference) state.maxBackReference = n;
				return true;
			}
			if (n <= state.numCapturingParens) return true;
			state.pos = start;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a named back reference was read
	 */
	regexp_eatKGroupName(state) {
		if (state.eat(0x6b)) {
			if (this.regexp_eatGroupName(state)) {
				state.backReferenceNames.push(state.lastStringValue);
				return true;
			}
			state.raise("Invalid named reference");
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a character escape was read
	 */
	regexp_eatCharacterEscape(state) {
		return (
			this.regexp_eatControlEscape(state) ||
			this.regexp_eatCControlLetter(state) ||
			this.regexp_eatZero(state) ||
			this.regexp_eatHexEscapeSequence(state) ||
			this.regexp_eatRegExpUnicodeEscapeSequence(state, false) ||
			(!state.switchU && this.regexp_eatLegacyOctalEscapeSequence(state)) ||
			this.regexp_eatIdentityEscape(state)
		);
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a `\c` escape was read
	 */
	regexp_eatCControlLetter(state) {
		const start = state.pos;
		if (state.eat(0x63)) {
			if (this.regexp_eatControlLetter(state)) return true;
			state.pos = start;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a `\0` escape was read
	 */
	regexp_eatZero(state) {
		if (state.current() === 0x30 && !isDecimalDigit(state.lookahead())) {
			state.lastIntValue = 0;
			state.advance();
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a control escape was read
	 */
	regexp_eatControlEscape(state) {
		const ch = state.current();
		if (ch === 0x74) {
			state.lastIntValue = 0x09;
			state.advance();
			return true;
		}
		if (ch === 0x6e) {
			state.lastIntValue = 0x0a;
			state.advance();
			return true;
		}
		if (ch === 0x76) {
			state.lastIntValue = 0x0b;
			state.advance();
			return true;
		}
		if (ch === 0x66) {
			state.lastIntValue = 0x0c;
			state.advance();
			return true;
		}
		if (ch === 0x72) {
			state.lastIntValue = 0x0d;
			state.advance();
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a control letter was read
	 */
	regexp_eatControlLetter(state) {
		const ch = state.current();
		if (isControlLetter(ch)) {
			state.lastIntValue = ch % 0x20;
			state.advance();
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @param {boolean=} forceU whether to read as if the `u` flag were set
	 * @returns {boolean} whether an escape was read
	 */
	regexp_eatRegExpUnicodeEscapeSequence(state, forceU) {
		const start = state.pos;
		const switchU = forceU || state.switchU;

		if (state.eat(0x75)) {
			if (this.regexp_eatFixedHexDigits(state, 4)) {
				const lead = state.lastIntValue;
				if (switchU && lead >= 0xd800 && lead <= 0xdbff) {
					const leadSurrogateEnd = state.pos;
					if (
						state.eat(0x5c) &&
						state.eat(0x75) &&
						this.regexp_eatFixedHexDigits(state, 4)
					) {
						const trail = state.lastIntValue;
						if (trail >= 0xdc00 && trail <= 0xdfff) {
							state.lastIntValue =
								(lead - 0xd800) * 0x400 + (trail - 0xdc00) + 0x10000;
							return true;
						}
					}
					state.pos = leadSurrogateEnd;
					state.lastIntValue = lead;
				}
				return true;
			}
			if (
				switchU &&
				state.eat(0x7b) &&
				this.regexp_eatHexDigits(state) &&
				state.eat(0x7d) &&
				isValidUnicode(state.lastIntValue)
			) {
				return true;
			}
			if (switchU) state.raise("Invalid unicode escape");
			state.pos = start;
		}

		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether an identity escape was read
	 */
	regexp_eatIdentityEscape(state) {
		if (state.switchU) {
			if (this.regexp_eatSyntaxCharacter(state)) return true;
			if (state.eat(0x2f)) {
				state.lastIntValue = 0x2f;
				return true;
			}
			return false;
		}

		const ch = state.current();
		if (ch !== 0x63 && (!state.switchN || ch !== 0x6b)) {
			state.lastIntValue = ch;
			state.advance();
			return true;
		}

		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a decimal escape was read
	 */
	regexp_eatDecimalEscape(state) {
		state.lastIntValue = 0;
		let ch = state.current();
		if (ch >= 0x31 && ch <= 0x39) {
			do {
				state.lastIntValue = 10 * state.lastIntValue + (ch - 0x30);
				state.advance();
			} while ((ch = state.current()) >= 0x30 && ch <= 0x39);
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set was read
	 */
	regexp_eatCharacterClassEscape(state) {
		const ch = state.current();

		if (isCharacterClassEscape(ch)) {
			state.lastIntValue = -1;
			state.advance();
			return CHAR_SET_OK;
		}

		let negate = false;
		if (
			state.switchU &&
			state.parser.options.ecmaVersion >= 9 &&
			((negate = ch === 0x50) || ch === 0x70)
		) {
			state.lastIntValue = -1;
			state.advance();
			let result = CHAR_SET_NONE;
			if (
				state.eat(0x7b) &&
				(result = this.regexp_eatUnicodePropertyValueExpression(state)) &&
				state.eat(0x7d)
			) {
				if (negate && result === CHAR_SET_STRING) {
					state.raise("Invalid property name");
				}
				return result;
			}
			state.raise("Invalid property name");
		}

		return CHAR_SET_NONE;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set was read
	 */
	regexp_eatUnicodePropertyValueExpression(state) {
		const start = state.pos;

		if (this.regexp_eatUnicodePropertyName(state) && state.eat(0x3d)) {
			const name = state.lastStringValue;
			if (this.regexp_eatUnicodePropertyValue(state)) {
				const value = state.lastStringValue;
				this.regexp_validateUnicodePropertyNameAndValue(state, name, value);
				return CHAR_SET_OK;
			}
		}
		state.pos = start;

		if (this.regexp_eatLoneUnicodePropertyNameOrValue(state)) {
			const nameOrValue = state.lastStringValue;
			return this.regexp_validateUnicodePropertyNameOrValue(state, nameOrValue);
		}
		return CHAR_SET_NONE;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @param {string} name the property's name
	 * @param {string} value the value asked for
	 * @returns {void}
	 */
	regexp_validateUnicodePropertyNameAndValue(state, name, value) {
		/** @type {MutablyBorrowed<RegExp | undefined>} */
		const values = state.unicodeProperties.nonBinary.get(name);
		if (values === undefined) {
			state.raise("Invalid property name");
			// A parse noting errors goes on past one, and the name has no values.
			return;
		}
		if (!values.test(value)) {
			state.raise("Invalid property value");
		}
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @param {string} nameOrValue the lone name
	 * @returns {i32} which kind of character set it names
	 */
	regexp_validateUnicodePropertyNameOrValue(state, nameOrValue) {
		if (state.unicodeProperties.binary.test(nameOrValue)) return CHAR_SET_OK;
		if (
			state.switchV &&
			state.unicodeProperties.binaryOfStrings.test(nameOrValue)
		) {
			return CHAR_SET_STRING;
		}
		state.raise("Invalid property name");
		return CHAR_SET_NONE;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a property name was read
	 */
	regexp_eatUnicodePropertyName(state) {
		let ch = 0;
		state.lastStringValue = "";
		while (isUnicodePropertyNameCharacter((ch = state.current()))) {
			state.lastStringValue += codePointToString(ch);
			state.advance();
		}
		return state.lastStringValue !== "";
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a property value was read
	 */
	regexp_eatUnicodePropertyValue(state) {
		let ch = 0;
		state.lastStringValue = "";
		while (isUnicodePropertyValueCharacter((ch = state.current()))) {
			state.lastStringValue += codePointToString(ch);
			state.advance();
		}
		return state.lastStringValue !== "";
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a lone name was read
	 */
	regexp_eatLoneUnicodePropertyNameOrValue(state) {
		return this.regexp_eatUnicodePropertyValue(state);
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a character class was read
	 */
	regexp_eatCharacterClass(state) {
		if (state.eat(0x5b)) {
			const negate = state.eat(0x5e);
			const result = this.regexp_classContents(state);
			if (!state.eat(0x5d)) state.raise("Unterminated character class");
			if (negate && result === CHAR_SET_STRING) {
				state.raise("Negated character class may contain strings");
			}
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set the contents are
	 */
	regexp_classContents(state) {
		if (state.current() === 0x5d) return CHAR_SET_OK;
		if (state.switchV) return this.regexp_classSetExpression(state);
		this.regexp_nonEmptyClassRanges(state);
		return CHAR_SET_OK;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	regexp_nonEmptyClassRanges(state) {
		while (this.regexp_eatClassAtom(state)) {
			const left = state.lastIntValue;
			if (state.eat(0x2d) && this.regexp_eatClassAtom(state)) {
				const right = state.lastIntValue;
				if (state.switchU && (left === -1 || right === -1)) {
					state.raise("Invalid character class");
				}
				if (left !== -1 && right !== -1 && left > right) {
					state.raise("Range out of order in character class");
				}
			}
		}
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a class atom was read
	 */
	regexp_eatClassAtom(state) {
		const start = state.pos;

		if (state.eat(0x5c)) {
			if (this.regexp_eatClassEscape(state)) return true;
			if (state.switchU) {
				// Worded as V8 words them.
				const escaped = state.current();
				if (escaped === 0x63 || isOctalDigit(escaped)) {
					state.raise("Invalid class escape");
				}
				state.raise("Invalid escape");
			}
			state.pos = start;
		}

		const ch = state.current();
		if (ch !== 0x5d) {
			state.lastIntValue = ch;
			state.advance();
			return true;
		}

		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a class escape was read
	 */
	regexp_eatClassEscape(state) {
		const start = state.pos;

		if (state.eat(0x62)) {
			state.lastIntValue = 0x08;
			return true;
		}

		if (state.switchU && state.eat(0x2d)) {
			state.lastIntValue = 0x2d;
			return true;
		}

		if (!state.switchU && state.eat(0x63)) {
			if (this.regexp_eatClassControlLetter(state)) return true;
			state.pos = start;
		}

		return (
			this.regexp_eatCharacterClassEscape(state) !== CHAR_SET_NONE ||
			this.regexp_eatCharacterEscape(state)
		);
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set was read
	 */
	regexp_classSetExpression(state) {
		let result = CHAR_SET_OK;
		let subResult = CHAR_SET_NONE;
		if (this.regexp_eatClassSetRange(state)) {
			// A range is its own operand, so nothing more binds to it here.
		} else if ((subResult = this.regexp_eatClassSetOperand(state))) {
			if (subResult === CHAR_SET_STRING) result = CHAR_SET_STRING;
			const start = state.pos;
			while (state.eatChars([0x26, 0x26])) {
				if (
					state.current() !== 0x26 &&
					(subResult = this.regexp_eatClassSetOperand(state))
				) {
					if (subResult !== CHAR_SET_STRING) result = CHAR_SET_OK;
					continue;
				}
				state.raise("Invalid character in character class");
			}
			if (start !== state.pos) return result;
			while (state.eatChars([0x2d, 0x2d])) {
				if (this.regexp_eatClassSetOperand(state)) continue;
				state.raise("Invalid character in character class");
			}
			if (start !== state.pos) return result;
		} else {
			state.raise("Invalid character in character class");
		}
		for (;;) {
			if (this.regexp_eatClassSetRange(state)) continue;
			subResult = this.regexp_eatClassSetOperand(state);
			if (!subResult) return result;
			if (subResult === CHAR_SET_STRING) result = CHAR_SET_STRING;
		}
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a range was read
	 */
	regexp_eatClassSetRange(state) {
		const start = state.pos;
		if (this.regexp_eatClassSetCharacter(state)) {
			const left = state.lastIntValue;
			if (state.eat(0x2d) && this.regexp_eatClassSetCharacter(state)) {
				const right = state.lastIntValue;
				if (left !== -1 && right !== -1 && left > right) {
					state.raise("Range out of order in character class");
				}
				return true;
			}
			state.pos = start;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set was read
	 */
	regexp_eatClassSetOperand(state) {
		if (this.regexp_eatClassSetCharacter(state)) return CHAR_SET_OK;
		return (
			this.regexp_eatClassStringDisjunction(state) ||
			this.regexp_eatNestedClass(state)
		);
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set was read
	 */
	regexp_eatNestedClass(state) {
		const start = state.pos;
		if (state.eat(0x5b)) {
			const negate = state.eat(0x5e);
			const result = this.regexp_classContents(state);
			if (state.eat(0x5d)) {
				if (negate && result === CHAR_SET_STRING) {
					state.raise("Negated character class may contain strings");
				}
				return result;
			}
			state.pos = start;
		}
		if (state.eat(0x5c)) {
			const result = this.regexp_eatCharacterClassEscape(state);
			if (result) return result;
			state.pos = start;
		}
		return CHAR_SET_NONE;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set was read
	 */
	regexp_eatClassStringDisjunction(state) {
		const start = state.pos;
		if (state.eatChars([0x5c, 0x71])) {
			if (state.eat(0x7b)) {
				const result = this.regexp_classStringDisjunctionContents(state);
				if (state.eat(0x7d)) return result;
			} else {
				// Worded as V8 words it.
				state.raise("Invalid escape");
			}
			state.pos = start;
		}
		return CHAR_SET_NONE;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set was read
	 */
	regexp_classStringDisjunctionContents(state) {
		let result = this.regexp_classString(state);
		while (state.eat(0x7c)) {
			if (this.regexp_classString(state) === CHAR_SET_STRING) {
				result = CHAR_SET_STRING;
			}
		}
		return result;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {i32} which kind of character set was read
	 */
	regexp_classString(state) {
		let count = 0;
		while (this.regexp_eatClassSetCharacter(state)) count++;
		return count === 1 ? CHAR_SET_OK : CHAR_SET_STRING;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a character was read
	 */
	regexp_eatClassSetCharacter(state) {
		const start = state.pos;
		if (state.eat(0x5c)) {
			if (
				this.regexp_eatCharacterEscape(state) ||
				this.regexp_eatClassSetReservedPunctuator(state)
			) {
				return true;
			}
			if (state.eat(0x62)) {
				state.lastIntValue = 0x08;
				return true;
			}
			state.pos = start;
			return false;
		}
		const ch = state.current();
		if (
			ch < 0 ||
			(ch === state.lookahead() &&
				isClassSetReservedDoublePunctuatorCharacter(ch))
		) {
			return false;
		}
		if (isClassSetSyntaxCharacter(ch)) return false;
		state.advance();
		state.lastIntValue = ch;
		return true;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a reserved punctuator was read
	 */
	regexp_eatClassSetReservedPunctuator(state) {
		const ch = state.current();
		if (isClassSetReservedPunctuator(ch)) {
			state.lastIntValue = ch;
			state.advance();
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a control letter was read
	 */
	regexp_eatClassControlLetter(state) {
		const ch = state.current();
		if (isDecimalDigit(ch) || ch === 0x5f) {
			state.lastIntValue = ch % 0x20;
			state.advance();
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a hex escape was read
	 */
	regexp_eatHexEscapeSequence(state) {
		const start = state.pos;
		if (state.eat(0x78)) {
			if (this.regexp_eatFixedHexDigits(state, 2)) return true;
			if (state.switchU) state.raise("Invalid escape");
			state.pos = start;
		}
		return false;
	}

	/**
	 * A bound can pass 2^31, so it is read as a double, not into `lastIntValue`.
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {number} the value of the digits read, or -1 where there are none
	 */
	regexp_eatDecimalDigits(state) {
		const start = state.pos;
		let ch = 0;
		/** @type {number} */
		let value = 0;
		while (isDecimalDigit((ch = state.current()))) {
			value = 10 * value + (ch - 0x30);
			state.advance();
		}
		if (state.pos === start) return -1;
		return state.capsQuantifierBounds && value > 0x7fffffff
			? 0x7fffffff
			: value;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether any digits were read
	 */
	regexp_eatHexDigits(state) {
		const start = state.pos;
		let ch = 0;
		state.lastIntValue = 0;
		while (isHexDigit((ch = state.current()))) {
			// Past the last code point it stays past it, so no digit overflows it.
			if (state.lastIntValue <= 0x10ffff) {
				state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
			}
			state.advance();
		}
		return state.pos !== start;
	}

	/**
	 * Read a legacy octal escape, which names only `0` through `377`.
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether one was read
	 */
	regexp_eatLegacyOctalEscapeSequence(state) {
		if (this.regexp_eatOctalDigit(state)) {
			const n1 = state.lastIntValue;
			if (this.regexp_eatOctalDigit(state)) {
				const n2 = state.lastIntValue;
				state.lastIntValue =
					n1 <= 3 && this.regexp_eatOctalDigit(state)
						? n1 * 64 + n2 * 8 + state.lastIntValue
						: n1 * 8 + n2;
			} else {
				state.lastIntValue = n1;
			}
			return true;
		}
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {boolean} whether a digit was read
	 */
	regexp_eatOctalDigit(state) {
		const ch = state.current();
		if (isOctalDigit(ch)) {
			state.lastIntValue = ch - 0x30;
			state.advance();
			return true;
		}
		state.lastIntValue = 0;
		return false;
	}

	/**
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @param {usize} length exactly how many digits to read
	 * @returns {boolean} whether that many were there
	 */
	regexp_eatFixedHexDigits(state, length) {
		const start = state.pos;
		state.lastIntValue = 0;
		for (let i = 0; i < length; ++i) {
			const ch = state.current();
			if (!isHexDigit(ch)) {
				state.pos = start;
				return false;
			}
			state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
			state.advance();
		}
		return true;
	}
}

/**
 * The one validator every parse shares, as it holds nothing of its own.
 * @type {RegExpValidator}
 */
const regExpValidator = new RegExpValidator();

/**
 * Checks a regular expression literal's flags against the parser's edition.
 * @param {MutablyBorrowed<RegExpValidationState>} state the literal, reset to it
 * @returns {void}
 */
const validateRegExpFlags = (state) => {
	regExpValidator.validateRegExpFlags(state);
};

/**
 * Checks a regular expression literal's pattern against the parser's edition.
 * @param {MutablyBorrowed<RegExpValidationState>} state the literal, reset to it
 * @returns {void}
 */
const validateRegExpPattern = (state) => {
	regExpValidator.validateRegExpPattern(state);
};

/**
 * Copy the validator onto the parser's prototype, leaving alone any name the
 * parser (or something that patched it) already declares.
 * @param {typeof Tokenizer} target the parser class to extend
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const install = (target) => {
	for (const name of Object.getOwnPropertyNames(RegExpValidator.prototype)) {
		if (name === "constructor") continue;
		if (Object.prototype.hasOwnProperty.call(target.prototype, name)) continue;
		/** @type {Tokenizer & Record<string, RegExpValidator[keyof RegExpValidator]>} */
		(target.prototype)[name] =
			/** @type {RegExpValidator & Record<string, RegExpValidator[keyof RegExpValidator]>} */ (
				RegExpValidator.prototype
			)[name];
	}
};

/**
 * Validates a regular expression literal's pattern and flags against the spec
 * at an edition, without parsing a program around it.
 * @param {string} pattern the pattern, as a literal writes it between its slashes
 * @param {string} flags the flags
 * @param {EcmaVersion} ecmaVersion the edition to hold it to
 * @returns {CompiledAs<void, undefined>} throws a `SyntaxError` where the literal is invalid
 */
const validateRegExpLiteral = (pattern, flags, ecmaVersion) => {
	const { Parser } = require("./syntax-parser");

	const validator = new Parser({ ecmaVersion }, "");
	// What a parse's scan refuses before validating, as the validator expects a
	// literal it ended: a line break, a `/` ending it early, an open class or escape.
	let escaped = false;
	let inClass = false;
	for (let i = 0; i < pattern.length; i++) {
		const code = pattern.charCodeAt(i);
		if (code === 10 || code === 13 || code === 0x2028 || code === 0x2029) {
			validator.raise(0, "Unterminated regular expression");
		}
		if (escaped) {
			escaped = false;
		} else if (code === 92) {
			escaped = true;
		} else if (code === 91) {
			inClass = true;
		} else if (code === 93) {
			inClass = false;
		} else if (code === 47 && !inClass) {
			validator.raise(0, "Unterminated regular expression");
		}
	}
	if (escaped || inClass) validator.raise(0, "Unterminated regular expression");
	const state = new RegExpValidationState(validator);
	state.reset(0, pattern, flags);
	regExpValidator.validateRegExpFlags(state);
	regExpValidator.validateRegExpPattern(state);
};

module.exports.RegExpValidationState = RegExpValidationState;
module.exports.RegExpValidator = RegExpValidator;
module.exports.install = install;
module.exports.validateRegExpFlags = validateRegExpFlags;
module.exports.validateRegExpLiteral = validateRegExpLiteral;
module.exports.validateRegExpPattern = validateRegExpPattern;
