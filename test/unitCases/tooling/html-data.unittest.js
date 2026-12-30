"use strict";

const fs = require("fs");

// cspell:ignore contenteditable enterkeyhint formenctype formmethod
// cspell:ignore inputmode writingsuggestions

describe("JAVASCRIPT_SCRIPT_TYPES", () => {
	const { JAVASCRIPT_SCRIPT_TYPES } = require("../../../lib/html/data");

	// Pinned against the spec list, not read from the table: a dropped entry
	// would otherwise just shrink what the table-driven cases check.
	// cspell:ignore jscript livescript
	it("should carry every JavaScript MIME essence the spec lists", () => {
		expect([...JAVASCRIPT_SCRIPT_TYPES].sort()).toEqual([
			"",
			"application/ecmascript",
			"application/javascript",
			"application/x-ecmascript",
			"application/x-javascript",
			"module",
			"text/ecmascript",
			"text/javascript",
			"text/javascript1.0",
			"text/javascript1.1",
			"text/javascript1.2",
			"text/javascript1.3",
			"text/javascript1.4",
			"text/javascript1.5",
			"text/jscript",
			"text/livescript",
			"text/x-ecmascript",
			"text/x-javascript"
		]);
	});
});

describe("HtmlData — enumerated attribute values", () => {
	const { ENUMERATED_KEYWORDS } = require("../../../lib/html/data");

	// Written out rather than read off the table: generating the expectation from
	// the thing under test would pass just as happily with an entry deleted.
	const EXPECTED = {
		"*": "autocapitalize contenteditable dir draggable enterkeyhint hidden inputmode popover spellcheck translate writingsuggestions",
		a: "referrerpolicy",
		area: "referrerpolicy",
		audio: "crossorigin preload",
		button: "formenctype formmethod popovertargetaction type",
		dialog: "closedby",
		form: "autocomplete enctype method",
		iframe: "loading referrerpolicy",
		img: "crossorigin decoding fetchpriority loading referrerpolicy",
		input: "formenctype formmethod popovertargetaction type",
		link: "crossorigin fetchpriority referrerpolicy",
		script: "crossorigin fetchpriority referrerpolicy",
		td: "scope",
		template: "shadowrootmode",
		th: "scope",
		track: "kind",
		video: "crossorigin preload"
	};

	it("enumerates exactly the attributes it claims to", () => {
		expect(
			Object.keys(ENUMERATED_KEYWORDS).reduce(
				(actual, element) => ({
					...actual,
					[element]: Object.keys(ENUMERATED_KEYWORDS[element]).sort().join(" ")
				}),
				/** @type {Record<string, string>} */ ({})
			)
		).toEqual(EXPECTED);
	});
});

describe("HtmlData — an enumerated value naming no keyword", () => {
	const {
		ENUMERATED_KEYWORDS,
		INVALID_VALUE_DEFAULT_DIFFERS,
		REDUNDANT_DEFAULT_ATTRIBUTES
	} = require("../../../lib/html/data");

	// The pairs both tables name are the only ones the drop can reach: it needs a
	// default to fall to, and a keyword set to know the value names none of them.
	/** @type {[string, string][]} */
	const PAIRS = [];
	for (const element of Object.keys(REDUNDANT_DEFAULT_ATTRIBUTES)) {
		const enumerated = ENUMERATED_KEYWORDS[element];
		if (enumerated === undefined) continue;
		for (const attribute of Object.keys(
			REDUNDANT_DEFAULT_ATTRIBUTES[element]
		)) {
			if (enumerated[attribute] !== undefined) {
				PAIRS.push([element, attribute]);
			}
		}
	}

	it("reaches exactly the pairs both tables name", () => {
		expect(
			PAIRS.map(([element, attribute]) => `${element} ${attribute}`).sort()
		).toEqual([
			"button type",
			"form enctype",
			"form method",
			"input type",
			"track kind"
		]);
	});

	it("names no pair the drop cannot reach", () => {
		const reachable = new Set(
			PAIRS.map(([element, attribute]) => `${element} ${attribute}`)
		);
		for (const entry of INVALID_VALUE_DEFAULT_DIFFERS) {
			expect(reachable.has(entry)).toBe(true);
		}
	});
});

describe("HtmlTokenizer — the state switch", () => {
	it("labels every state's case with that state's number", () => {
		// The state switch has literal labels, so only a label's comment ties
		// it to the constant the transitions assign.
		const source = fs.readFileSync(
			require.resolve("../../../lib/html/syntax-tokenizer"),
			"utf8"
		);
		/**
		 * @param {RegExp} regexp a global pattern capturing a name and a number
		 * @param {number} name index of the group holding the name
		 * @returns {string[]} every match as `name = number`, sorted
		 */
		const pairs = (regexp, name) => {
			/** @type {string[]} */
			const found = [];
			for (let m = regexp.exec(source); m !== null; m = regexp.exec(source)) {
				found.push(`${m[name]} = ${m[3 - name]}`);
			}
			return found.sort();
		};
		const states = pairs(/^const (STATE_[A-Z_]+) = (\d+);$/gm, 1);
		const labels = pairs(/^\t+case (\d+): \/[/*] (STATE_[A-Z_]+)\b/gm, 2);
		expect(states).toHaveLength(80);
		// Plain text never ends, so its scan is picked by name, with no label.
		expect(source).toContain("state === STATE_PLAINTEXT");
		expect(labels).toEqual(
			states.filter((state) => !state.startsWith("STATE_PLAINTEXT "))
		);
	});
});
