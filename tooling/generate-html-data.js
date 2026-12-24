/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Generate every table the HTML parser and minifier look a name up in:
// `lib/html/data.js`, the entity region inside `lib/html/syntax-tokenizer.js`,
// and `lib/markdown/data.js` from the same WHATWG source.
//
//   node tooling/generate-html-data.js --write
//
// `yarn fix:special` writes them; `yarn lint:special` runs it without `--write`
// and fails on a stale file. No output states a source's version, so only
// a bump that moved a table is a diff — the versions go to the log line.

const fs = require("fs");
const path = require("path");
const prettier = require("prettier");
const { toJsStringLiteral } = require("../lib/util/identifier");
const { toLatin1Source } = require("./latin1-source");

const TARGET = path.resolve(__dirname, "../lib/html/data.js");

/**
 * Read each inherited presentation property's initial value from `mdn-data`,
 * adding the spellings that equal it.
 * @returns {[string, string][]} each property and the spellings of its initial value
 */
const svgInheritedInitialValues = () => {
	/** @type {Record<string, { initial: string | string[], inherited: boolean }>} */
	const properties = require("mdn-data/css/properties.json");

	/** @type {Record<string, string>} */
	const supplement = {
		// mdn-data reads `stroke` as a shorthand of its longhands; the SVG paint's
		// initial value is `none` (SVG 2, §13.6).
		stroke: "none",
		// Every spelling of black, and `normal` as its numeric weight (CSS Fonts 4).
		fill: "#000 #000000",
		"font-weight": "400",
		// A unitless length is in user units, which are CSS pixels.
		"stroke-width": "1"
	};
	return [
		"fill",
		"fill-opacity",
		"fill-rule",
		"clip-rule",
		"stroke",
		"stroke-opacity",
		"stroke-width",
		"stroke-linecap",
		"stroke-linejoin",
		"stroke-miterlimit",
		"stroke-dasharray",
		"stroke-dashoffset",
		"marker-start",
		"marker-mid",
		"marker-end",
		"visibility",
		"text-anchor",
		"font-style",
		"font-variant",
		"font-weight"
	].map((name) => {
		const property = properties[name];
		if (!property || !property.inherited) {
			throw new Error(`${name} is no inherited property in mdn-data`);
		}
		const initial = name === "stroke" ? "" : String(property.initial);
		return [name, [initial, supplement[name] || ""].filter(Boolean).join(" ")];
	});
};
const SYNTAX_TARGET = path.resolve(
	__dirname,
	"../lib/html/syntax-tokenizer.js"
);
const MARKDOWN_TARGET = path.resolve(__dirname, "../lib/markdown/data.js");
// Vendored because the table is frozen — the spec says it "will not be expanded
// or changed in the future" — and no package carries it faithfully: the ones
// that exist drop the semicolon, losing the 106 names that match without one.
const ENTITIES_PATH = path.resolve(__dirname, "html-entities.json");
const write = process.argv.includes("--write");
const fetchSource = process.argv.includes("--fetch");

const ENTITIES_URL = "https://html.spec.whatwg.org/entities.json";
const ENTITIES_FALLBACK_URL =
	"https://raw.githubusercontent.com/w3c/html/master/entities.json";

/**
 * Where a webref package keeps the file this reads, resolved through the
 * package's own manifest so no path into `node_modules` is written here.
 * @param {string} pkg the package name
 * @param {string} file the file in it
 * @returns {string} the absolute path
 */
const webref = (pkg, file) =>
	path.join(path.dirname(require.resolve(`${pkg}/package.json`)), file);

// webref's own packages, pinned in the lockfile: their `[Reflect]`,
// `[ReflectURL]` and `[ReflectNonNegative]` markers say what reflects and how.

const IDL_PATH = webref("@webref/idl", "html.idl");
const ELEMENTS_PATH = webref("@webref/elements", "html.json");

// The two packages' versions, for the log line alone. Reported rather than
// emitted, so a bump moving no table moves no byte of `lib/html/data.js`.
const SOURCE_VERSIONS = [
	`@webref/idl ${require("@webref/idl/package.json").version}`,
	`@webref/elements ${require("@webref/elements/package.json").version}`
].join(", ");

/** @typedef {Record<string, string[] | null>} AttributeScopes attribute name -> the elements it applies to, `null` when global */
/** @typedef {{ attributes: AttributeScopes, boolean: AttributeScopes, url: AttributeScopes, integer: AttributeScopes, signedInteger: string[], tokenList: AttributeScopes, eventHandler: AttributeScopes }} ReflectTables */

/**
 * Distill webref's HTML IDL into the reflected-attribute facts this generator
 * reads: which content attribute each IDL member reflects, on which elements,
 * and with which parse rules.
 * @param {string} idl `ed/idl/html.idl`
 * @param {{ elements: { name: string, interface?: string }[] }} elements `ed/elements/html.json`
 * @returns {ReflectTables} the distilled tables
 */
const distill = (idl, elements) => {
	/** @type {Map<string, Set<string>>} */
	const own = new Map();
	for (const element of elements.elements) {
		if (!element.interface) continue;
		if (!own.has(element.interface)) own.set(element.interface, new Set());
		/** @type {Set<string>} */ (own.get(element.interface)).add(element.name);
	}
	/** @type {Map<string, Set<string>>} */
	const children = new Map();
	for (const m of idl.matchAll(/^interface\s+(\w+)\s*:\s*(\w+)/gm)) {
		if (!children.has(m[2])) children.set(m[2], new Set());
		/** @type {Set<string>} */ (children.get(m[2])).add(m[1]);
	}
	/** @type {Map<string, Set<string>>} */
	const mixinHosts = new Map();
	for (const m of idl.matchAll(/^(\w+)\s+includes\s+(\w+);/gm)) {
		if (!mixinHosts.has(m[2])) mixinHosts.set(m[2], new Set());
		/** @type {Set<string>} */ (mixinHosts.get(m[2])).add(m[1]);
	}
	/**
	 * @param {string} name an interface or mixin name
	 * @param {Set<string>=} seen names already walked (the graph has cycles)
	 * @returns {Set<string>} every interface carrying what `name` declares
	 */
	const carriers = (name, seen = new Set()) => {
		if (seen.has(name)) return seen;
		seen.add(name);
		for (const host of mixinHosts.get(name) || []) carriers(host, seen);
		for (const child of children.get(name) || []) carriers(child, seen);
		return seen;
	};
	/**
	 * @param {string} name an interface or mixin name
	 * @returns {Set<string>} the elements it applies to
	 */
	const elementsFor = (name) => {
		/** @type {Set<string>} */
		const out = new Set();
		for (const iface of carriers(name)) {
			for (const element of own.get(iface) || []) out.add(element);
		}
		return out;
	};
	const globalElements = elementsFor("HTMLElement");

	// (partial) interface / mixin bodies, brace-matched so a nested block cannot
	// end the scan early.
	/** @type {Map<string, string>} */
	const bodies = new Map();
	const headRe = /^(?:partial\s+)?interface(?:\s+mixin)?\s+(\w+)[^{;]*\{/gm;
	let head;
	while ((head = headRe.exec(idl)) !== null) {
		let depth = 1;
		let i = headRe.lastIndex;
		for (; i < idl.length && depth > 0; i++) {
			if (idl[i] === "{") depth++;
			else if (idl[i] === "}") depth--;
		}
		bodies.set(
			head[1],
			(bodies.get(head[1]) || "") + idl.slice(headRe.lastIndex, i - 1)
		);
	}

	/** @type {{ [group: string]: { [attribute: string]: string[] | null } }} */
	const out = {
		attributes: {},
		boolean: {},
		url: {},
		integer: {},
		tokenList: {},
		eventHandler: {}
	};
	/** @type {Set<string>} */
	const signed = new Set();
	/** @type {Set<string>} */
	const nonNegative = new Set();
	// The extended attributes are optional: an event handler IDL member carries
	// none, and reflects by prose rather than by a `Reflect` marker.
	const memberRe =
		/(?:\[([^\]]*)\]\s*)?(?:readonly\s+)?attribute\s+((?:unsigned\s+)?\w+\??)\s+(\w+)\s*;/g;
	for (const [iface, body] of bodies) {
		for (const member of body.matchAll(memberRe)) {
			const extended = (member[1] || "").replace(/\s+/g, " ");
			const type = member[2].replace(/\s+/g, " ");
			// `EventHandler`, and the two the spec gives their own callback type.
			const isEventHandler = /EventHandler\??$/.test(type);
			if (!isEventHandler && !/\bReflect/.test(extended)) continue;
			const explicit = /Reflect\w*="([^"]+)"/.exec(extended);
			const attribute = explicit ? explicit[1] : member[3].toLowerCase();
			const on = elementsFor(iface);
			if (on.size === 0) continue;
			const isGlobal = [...globalElements].every((e) => on.has(e));
			if (isGlobal) {
				out.attributes[attribute] = null;
			} else if (out.attributes[attribute] !== null) {
				out.attributes[attribute] = [
					...new Set([...(out.attributes[attribute] || []), ...on])
				].sort();
			}
			const group = isEventHandler
				? "eventHandler"
				: type === "boolean"
					? "boolean"
					: /ReflectURL/.test(extended)
						? "url"
						: type === "unsigned long" || type === "long"
							? "integer"
							: type === "DOMTokenList"
								? "tokenList"
								: null;
			if (group === null) continue;
			// `long` is the signed parse rules unless the member says otherwise —
			// but only where every element agrees: `width` is signed on `<pre>` and
			// non-negative on `<img>`, and a `+` parses on neither of the latter.
			if (group === "integer") {
				if (type === "long" && !/ReflectNonNegative/.test(extended)) {
					signed.add(attribute);
				} else {
					nonNegative.add(attribute);
				}
			}
			const table = out[group];
			if (isGlobal) {
				table[attribute] = null;
			} else if (table[attribute] !== null) {
				table[attribute] = [
					...new Set([...(table[attribute] || []), ...on])
				].sort();
			}
		}
	}
	/**
	 * @param {{ [attribute: string]: string[] | null }} table one group
	 * @returns {{ [attribute: string]: string[] | null }} it, by name
	 */
	const byName = (table) => {
		/** @type {{ [attribute: string]: string[] | null }} */
		const sorted = {};
		for (const name of Object.keys(table).sort()) sorted[name] = table[name];
		return sorted;
	};
	return {
		attributes: byName(out.attributes),
		boolean: byName(out.boolean),
		url: byName(out.url),
		integer: byName(out.integer),
		signedInteger: [...signed].filter((a) => !nonNegative.has(a)).sort(),
		tokenList: byName(out.tokenList),
		eventHandler: byName(out.eventHandler)
	};
};

/**
 * Fetch one URL, following redirects, so `--fetch` can refresh the vendored
 * entity table. Each response is drained before the socket is reused.
 * @param {string} url the url
 * @returns {Promise<string>} its body
 */
const fetchUrl = (url) =>
	new Promise((resolve, reject) => {
		require("https")
			.get(
				url,
				{ headers: { "user-agent": "webpack/generate-html-data" } },
				(res) => {
					const status = /** @type {number} */ (res.statusCode);
					if (status >= 301 && status <= 308 && res.headers.location) {
						res.resume();
						return fetchUrl(new URL(res.headers.location, url).href)
							.then(resolve)
							.catch(reject);
					}
					if (status !== 200) {
						res.resume();
						return reject(new Error(`Failed to fetch ${url}: HTTP ${status}`));
					}
					/** @type {Buffer[]} */
					const chunks = [];
					res.on("data", (/** @type {Buffer} */ chunk) => {
						chunks.push(chunk);
					});
					res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
					res.on("error", reject);
				}
			)
			.on("error", reject);
	});

// §13.1.2.4's optional-tag conditions and the value grammars below are prose in
// every source — no dataset states "a `<p>` end tag may be omitted in front of
// these" or "this attribute's value is a srcset" — so they are written out.
const REFLECT_SOURCE =
	"webref's extraction of the HTML IDL (see tooling/generate-html-data.js)";

const P_FOLLOWED_BY = [
	"address",
	"article",
	"aside",
	"blockquote",
	"details",
	"div",
	"dl",
	"fieldset",
	"figcaption",
	"figure",
	"footer",
	"form",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"header",
	"hgroup",
	"hr",
	"main",
	"menu",
	"nav",
	"ol",
	"p",
	"pre",
	"section",
	"table",
	"ul"
];

/** @type {[string, string[] | "p"][]} */
const OPTIONAL_END_TAG_FOLLOWERS = [
	["li", ["li"]],
	["dt", ["dt", "dd"]],
	["dd", ["dd", "dt"]],
	["rt", ["rt", "rp"]],
	["rp", ["rt", "rp"]],
	["optgroup", ["optgroup"]],
	["option", ["option", "optgroup"]],
	["thead", ["tbody", "tfoot"]],
	["tbody", ["tbody", "tfoot"]],
	["tfoot", []],
	["tr", ["tr"]],
	["td", ["td", "th"]],
	["th", ["td", "th"]],
	["p", "p"]
];

const OPTIONAL_END_TAG_UNLESS_TRAILING_NODE = ["caption", "colgroup"];

const OPTIONAL_END_TAG_AT_END = [
	"li",
	"dd",
	"rt",
	"rp",
	"optgroup",
	"option",
	"tbody",
	"tfoot",
	"tr",
	"td",
	"th",
	"p"
];

// WHY: Cannot be derived: §13.2.6.4.7 states per end tag whether it generates implied
// end tags, as prose on each rule rather than as a list any dataset carries, and
// the table modes close a `p` through their own rules on top of it. Confirmed
// element by element against a real engine. §13.1.2.4 names the complement
// (a, audio, del, ins, map, noscript, video), which reads as closed and is not:
// every other non-special parent — `canvas`, `span`, every custom element —
// keeps an open `p` open too, because "any other end tag" ignores its own token
// once a special element sits above it.
const P_ENDS_ON_PARENT_END_TAG = [
	"address",
	"applet",
	"article",
	"aside",
	"blockquote",
	"body",
	"button",
	"caption",
	"center",
	"colgroup",
	"dd",
	"details",
	"dialog",
	"dir",
	"div",
	"dl",
	"dt",
	"fieldset",
	"figcaption",
	"figure",
	"footer",
	"form",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"head",
	"header",
	"hgroup",
	"html",
	"li",
	"listing",
	"main",
	"marquee",
	"menu",
	"nav",
	"object",
	"ol",
	"pre",
	"search",
	"section",
	"select",
	"summary",
	"table",
	"tbody",
	"td",
	"template",
	"tfoot",
	"th",
	"thead",
	"tr",
	"ul"
];

const BODY_START_KEPT_BEFORE = [
	"link",
	"meta",
	"noscript",
	"script",
	"style",
	"template"
];

const SRCSET_ATTRIBUTES = ["srcset", "imagesrcset"];

const COMMA_LIST_ATTRIBUTES = ["accept", "coords", "sizes"];

// Only the elements whose `referrerPolicy` reflects "limited to only known
// values" get these; elsewhere the attribute is an unknown one kept as written.
const REFERRER_POLICY_KEYWORDS =
	"no-referrer no-referrer-when-downgrade same-origin origin strict-origin origin-when-cross-origin strict-origin-when-cross-origin unsafe-url";

// Everything the IDL cannot state, each with why. The generator asserts that no
// entry here is also derivable, so one becoming so is a signal to delete it.
const SUPPLEMENT = {
	// These content attributes have no reflecting member in HTML's IDL.
	// The global attributes belong to DOM, CSSOM and ARIA instead.
	attributes: {
		charset: ["meta", "script"],
		id: null,
		class: null,
		slot: null,
		role: null,
		style: null
	},
	// `[CEReactions] attribute boolean async` carries no `Reflect`: the
	// force-async flag makes it more than a reflection.
	boolean: {
		async: ["script"],
		// Microdata lives in its own webref spec file, so this extraction misses it.
		itemscope: null
	},
	// Only `<link>`'s `href` is marked `ReflectURL`; `<a>` / `<area>` take theirs
	// from the `HTMLHyperlinkElementUtils` mixin and `<base>` from prose, and
	// `action` / `formaction` / `manifest` carry no URL marker at all.
	url: {
		href: ["a", "area", "base"],
		action: ["form"],
		formaction: ["button", "input"],
		manifest: ["html"],
		// Typed `(TrustedScriptURL or USVString)` for Trusted Types, so no marker.
		src: ["script"]
	},
	// Not pure reflections on these elements — the IDL member resizes a bitmap or
	// drives a plugin — so they carry no marker.
	integer: {
		width: ["canvas", "embed", "iframe", "object"],
		height: ["canvas", "embed", "iframe", "object"]
	},
	signedInteger: [],
	// Only five attributes reflect as a `DOMTokenList`; the rest are ordered sets
	// the spec describes in prose.
	tokenList: {
		accesskey: null,
		class: null,
		headers: ["td", "th"],
		itemprop: null,
		itemref: null,
		itemtype: null,
		part: null,
		ping: ["a", "area"]
	},
	// Also reflected as a `DOMTokenList`, but by a member the extraction cannot
	// see: `classList` and `part` belong to DOM's `Element`, and the microdata
	// three carry `[PutForwards]` rather than a `Reflect` marker.
	domTokenList: ["class", "itemprop", "itemref", "itemtype", "part"]
};

/**
 * @param {{ [attribute: string]: string[] | null }} derived what the IDL states
 * @param {{ [attribute: string]: string[] | null }} supplement what it cannot
 * @param {string} group the table's name, for the error message
 * @returns {[string, string[] | null][]} the merged table, sorted
 */
const merge = (derived, supplement, group) => {
	/** @type {Map<string, string[] | null>} */
	const out = new Map(Object.entries(derived));
	for (const [attribute, on] of Object.entries(supplement)) {
		const already = out.get(attribute);
		if (already === undefined) {
			out.set(attribute, on);
			continue;
		}
		if (already === null || on === null) {
			throw new Error(
				`${group}.${attribute} is now derivable from the IDL — drop it from SUPPLEMENT`
			);
		}
		const extra = on.filter((element) => !already.includes(element));
		if (extra.length === 0) {
			throw new Error(
				`${group}.${attribute} adds nothing the IDL does not state — drop it from SUPPLEMENT`
			);
		}
		out.set(attribute, [...already, ...extra].sort());
	}
	return [...out].sort((a, b) => (a[0] < b[0] ? -1 : 1));
};

/** @type {{ elements: { name: string, interface?: string }[] }} */
const htmlElements = JSON.parse(fs.readFileSync(ELEMENTS_PATH, "utf8"));
const reflect = distill(fs.readFileSync(IDL_PATH, "utf8"), htmlElements);
const attributes = new Map(
	merge(reflect.attributes, SUPPLEMENT.attributes, "attributes")
);
const booleans = merge(reflect.boolean, SUPPLEMENT.boolean, "boolean");
const urls = merge(reflect.url, SUPPLEMENT.url, "url");
const integers = merge(reflect.integer, SUPPLEMENT.integer, "integer");
const tokenLists = merge(reflect.tokenList, SUPPLEMENT.tokenList, "tokenList");
// Derived: the lists a repeated token may be dropped from are the ones the DOM
// itself folds, which is exactly the `DOMTokenList` reflections.
const domTokenLists = [
	...new Set([...Object.keys(reflect.tokenList), ...SUPPLEMENT.domTokenList])
].sort();
for (const name of domTokenLists) {
	if (tokenLists.every(([listName]) => listName !== name)) {
		throw new Error(`domTokenList.${name} is not a token list at all`);
	}
}
const signed = [
	...new Set([...reflect.signedInteger, ...SUPPLEMENT.signedInteger])
].sort();
// No supplement: every event handler content attribute is an IDL member of an
// event handler type, so the extraction states the whole table.
const eventHandlers = Object.entries(reflect.eventHandler);

// Every typed content-attribute table also states where its name is known.
// Some attributes lack a reflecting IDL member but still have HTML syntax.
for (const table of [booleans, urls, integers, tokenLists, eventHandlers]) {
	for (const [name, on] of table) {
		const current = attributes.get(name);
		attributes.set(
			name,
			current === null || on === null
				? null
				: [...new Set([...(current || []), ...on])].sort()
		);
	}
}

// The heading names, shared by every table that names them rather than copied
// into each — two lists of the same six drift apart.
const HEADINGS = ["h1", "h2", "h3", "h4", "h5", "h6"];

// WHY: §13.2 tree-construction vocabulary: the tag-name groups the insertion modes
// test membership in, and the name maps foreign content is adjusted with. Spec
// prose, so they are written out — no dataset states them. Sets rather than
// arrays because the tree builder runs these tests per token on hot paths.
/** @typedef {[string, "set" | "array" | "adjust" | "object" | "map" | "byElement" | "byElementSet", string, (string | [string, string] | [string, string[] | null])[]]} ParserTable a name, its literal kind, its doc line and its members */
// §13.2.6.4.7 "generate implied end tags", named once: the scope table below is
// the same list read from the other side.
/** @type {string[]} */
const IMPLIED_END_TAG_ELEMENTS = [
	"dd",
	"dt",
	"li",
	"optgroup",
	"option",
	"p",
	"rb",
	"rp",
	"rt",
	"rtc"
];

// Every element an SVG specification defines, from webref's SVG element lists;
// any other name in the SVG namespace renders nothing, nor does its content.
// webref leaves out SVG 1.1 fonts, `tref`, `cursor` and Tiny's `discard`, which some engines still run.
/** @type {string[]} */
const SVG_SPEC_ELEMENT_NAMES = [];
for (const file of [
	"SVG11",
	"SVG2",
	"css-masking-1",
	"filter-effects-1",
	"svg-animations",
	"svg-paths"
]) {
	for (const element of /** @type {{ elements: { name: string }[] }} */ (
		JSON.parse(
			fs.readFileSync(webref("@webref/elements", `${file}.json`), "utf8")
		)
	).elements) {
		SVG_SPEC_ELEMENT_NAMES.push(element.name);
	}
}
const SVG_ELEMENT_NAMES = [
	...new Set([
		...SVG_SPEC_ELEMENT_NAMES,
		"altGlyph",
		"altGlyphDef",
		"altGlyphItem",
		"color-profile",
		"cursor",
		"discard",
		"font",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"glyph",
		"glyphRef",
		"hkern",
		"missing-glyph",
		"tref",
		"vkern"
	])
].sort();

/** @type {ParserTable[]} */
const PARSER_TABLES = [
	// WHY: the unprefixed attributes the SVG 1.1, SVG 2 and Tiny 1.2 attribute indexes,
	// Filter Effects, CSS Masking, SVG Animations and HTML's globals name; prose
	// tables, since webref's IDL names many differently. `aria-`, `data-` and `on` go by prefix.
	[
		"SVG_ATTRIBUTES",
		"set",
		"Unprefixed attributes an SVG, ARIA or animation specification defines on SVG elements.",
		[
			"accent-height",
			"accumulate",
			"additive",
			"alignment-baseline",
			"alphabetic",
			"amplitude",
			"arabic-form",
			"ascent",
			"attributeName",
			"attributeType",
			"audio-level",
			"autofocus",
			"azimuth",
			"baseFrequency",
			"baseline-shift",
			"baseProfile",
			"bbox",
			"begin",
			"bias",
			"buffered-rendering",
			"by",
			"calcMode",
			"cap-height",
			"class",
			"clip",
			"clip-path",
			"clip-rule",
			"clipPathUnits",
			"color",
			"color-interpolation",
			"color-interpolation-filters",
			"color-profile",
			"color-rendering",
			"contentScriptType",
			"contentStyleType",
			"crossorigin",
			"cursor",
			"cx",
			"cy",
			"d",
			"decoding",
			"defaultAction",
			"descent",
			"diffuseConstant",
			"direction",
			"display",
			"display-align",
			"divisor",
			"dominant-baseline",
			"download",
			"dur",
			"dx",
			"dy",
			"edgeMode",
			"editable",
			"elevation",
			"enable-background",
			"end",
			"event",
			"exponent",
			"exportparts",
			"externalResourcesRequired",
			"fetchpriority",
			"fill",
			"fill-opacity",
			"fill-rule",
			"filter",
			"filterRes",
			"filterUnits",
			"flood-color",
			"flood-opacity",
			"focusable",
			"font",
			"font-family",
			"font-feature-settings",
			"font-kerning",
			"font-size",
			"font-size-adjust",
			"font-stretch",
			"font-style",
			"font-variant",
			"font-variant-caps",
			"font-variant-east-asian",
			"font-variant-ligatures",
			"font-variant-numeric",
			"font-variant-position",
			"font-weight",
			"format",
			"fr",
			"from",
			"fx",
			"fy",
			"g1",
			"g2",
			"glyph-name",
			"glyph-orientation-horizontal",
			"glyph-orientation-vertical",
			"glyphRef",
			"gradientTransform",
			"gradientUnits",
			"handler",
			"hanging",
			"height",
			"horiz-adv-x",
			"horiz-origin-x",
			"horiz-origin-y",
			"href",
			"hreflang",
			"id",
			"ideographic",
			"image-rendering",
			"in",
			"in2",
			"inert",
			"initialVisibility",
			"inline-size",
			"intercept",
			"is",
			"isolation",
			"k",
			"k1",
			"k2",
			"k3",
			"k4",
			"kernelMatrix",
			"kernelUnitLength",
			"kerning",
			"keyPoints",
			"keySplines",
			"keyTimes",
			"lang",
			"lengthAdjust",
			"letter-spacing",
			"lighting-color",
			"limitingConeAngle",
			"line-increment",
			"local",
			"marker-end",
			"marker-mid",
			"marker-start",
			"markerHeight",
			"markerUnits",
			"markerWidth",
			"mask",
			"mask-type",
			"maskContentUnits",
			"maskUnits",
			"mathematical",
			"max",
			"media",
			"mediaCharacterEncoding",
			"mediaContentEncodings",
			"mediaSize",
			"mediaTime",
			"method",
			"min",
			"mix-blend-mode",
			"mode",
			"name",
			"nav-down",
			"nav-down-left",
			"nav-down-right",
			"nav-left",
			"nav-next",
			"nav-prev",
			"nav-right",
			"nav-up",
			"nav-up-left",
			"nav-up-right",
			"nonce",
			"numOctaves",
			"observer",
			"offset",
			"opacity",
			"operator",
			"order",
			"orient",
			"orientation",
			"origin",
			"overflow",
			"overlay",
			"overline-position",
			"overline-thickness",
			"paint-order",
			"panose-1",
			"part",
			"path",
			"pathLength",
			"patternContentUnits",
			"patternTransform",
			"patternUnits",
			"phase",
			"ping",
			"playbackOrder",
			"pointer-events",
			"points",
			"pointsAtX",
			"pointsAtY",
			"pointsAtZ",
			"preserveAlpha",
			"preserveAspectRatio",
			"primitiveUnits",
			"propagation",
			"r",
			"radius",
			"referrerpolicy",
			"refX",
			"refY",
			"rel",
			"rendering-intent",
			"repeatCount",
			"repeatDur",
			"requiredExtensions",
			"requiredFeatures",
			"requiredFonts",
			"requiredFormats",
			"restart",
			"result",
			"role",
			"rotate",
			"rx",
			"ry",
			"scale",
			"seed",
			"shape-image-threshold",
			"shape-inside",
			"shape-margin",
			"shape-padding",
			"shape-rendering",
			"shape-subtract",
			"side",
			"slope",
			"slot",
			"snapshotTime",
			"solid-color",
			"solid-opacity",
			"spacing",
			"specularConstant",
			"specularExponent",
			"spreadMethod",
			"startOffset",
			"stdDeviation",
			"stemh",
			"stemv",
			"stitchTiles",
			"stop-color",
			"stop-opacity",
			"strikethrough-position",
			"strikethrough-thickness",
			"string",
			"stroke",
			"stroke-dasharray",
			"stroke-dashoffset",
			"stroke-linecap",
			"stroke-linejoin",
			"stroke-miterlimit",
			"stroke-opacity",
			"stroke-width",
			"style",
			"surfaceScale",
			"syncBehavior",
			"syncBehaviorDefault",
			"syncMaster",
			"syncTolerance",
			"syncToleranceDefault",
			"systemLanguage",
			"tabindex",
			"tableValues",
			"target",
			"targetX",
			"targetY",
			"text-anchor",
			"text-decoration",
			"text-overflow",
			"text-rendering",
			"textLength",
			"timelineBegin",
			"title",
			"to",
			"transform",
			"transform-box",
			"transform-origin",
			"transformBehavior",
			"type",
			"u1",
			"u2",
			"underline-position",
			"underline-thickness",
			"unicode",
			"unicode-bidi",
			"unicode-range",
			"units-per-em",
			"v-alphabetic",
			"v-hanging",
			"v-ideographic",
			"v-mathematical",
			"values",
			"vector-effect",
			"version",
			"vert-adv-y",
			"vert-origin-x",
			"vert-origin-y",
			"viewBox",
			"viewport-fill",
			"viewport-fill-opacity",
			"viewTarget",
			"visibility",
			"white-space",
			"width",
			"widths",
			"word-spacing",
			"writing-mode",
			"x",
			"x-height",
			"x1",
			"x2",
			"xChannelSelector",
			"y",
			"y1",
			"y2",
			"yChannelSelector",
			"z",
			"zoomAndPan"
		]
	],
	[
		"SVG_ELEMENTS",
		"set",
		"Elements an SVG specification defines; another SVG-namespace element renders nothing.",
		SVG_ELEMENT_NAMES
	],
	[
		"SVG_COLOR_ATTRIBUTES",
		"set",
		"SVG presentation attributes accepting a color; paint servers and context-dependent values are left untouched.",
		["color", "fill", "stroke", "stop-color", "flood-color", "lighting-color"]
	],
	[
		"SVG_INHERITED_CLEANUP_ATTRIBUTES",
		"set",
		"Inherited presentation values that structural cleanup can compare without resolving CSS.",
		[
			"fill",
			"stroke",
			"stroke-width",
			"stroke-linecap",
			"stroke-linejoin",
			"stroke-miterlimit",
			"color",
			"fill-rule",
			"fill-opacity",
			"stroke-opacity",
			"text-anchor",
			"font-family",
			"font-size",
			"font-style",
			"font-weight",
			"letter-spacing",
			"word-spacing",
			"clip-rule",
			"shape-rendering",
			"color-rendering",
			"pointer-events",
			"visibility",
			"paint-order"
		]
	],
	[
		"SVG_LOCAL_DEFAULTS",
		"object",
		"Non-inherited presentation defaults removable in dependency-free SVG documents.",
		[
			["opacity", "1"],
			["display", "inline"],
			["vector-effect", "none"],
			["clip-path", "none"],
			["filter", "none"],
			["mask", "none"],
			["isolation", "auto"],
			["mix-blend-mode", "normal"]
		]
	],
	[
		"SVG_SHAPE_ZERO_ATTRIBUTES",
		"object",
		"Coordinates whose omitted value is a local zero rather than a text position or inherited value.",
		[
			["rect", "x y"],
			["circle", "cx cy"],
			["ellipse", "cx cy"],
			["line", "x1 y1 x2 y2"],
			["image", "x y"],
			["use", "x y"],
			["foreignObject", "x y"],
			["svg", "x y"]
		]
	],
	[
		"SVG_ASPECT_RATIO_ELEMENTS",
		"set",
		"Elements whose omitted aspect ratio is the non-inherited xMidYMid meet default.",
		["svg", "image", "feImage", "symbol", "marker"]
	],
	[
		"SVG_STRUCTURAL_PRESENTATION_VALUES",
		"object",
		"Context-free presentation values eligible for inherited attribute cleanup.",
		[
			["stroke-width", "number"],
			["stroke-miterlimit", "number"],
			["fill-opacity", "number"],
			["stroke-opacity", "number"],
			["stroke-linecap", "butt round square"],
			["stroke-linejoin", "miter round bevel"],
			["fill-rule", "nonzero evenodd"],
			["clip-rule", "nonzero evenodd"],
			["shape-rendering", "auto optimizeSpeed crispEdges geometricPrecision"],
			["color-rendering", "auto optimizeSpeed optimizeQuality"],
			[
				"pointer-events",
				"bounding-box visiblePainted visibleFill visibleStroke visible painted fill stroke all none"
			],
			["visibility", "visible hidden collapse"],
			["paint-order", "normal"]
		]
	],
	[
		"SVG_GROUP_ATTRIBUTE_TARGETS",
		"set",
		"Graphics children eligible to receive a removed group's inherited attributes.",
		["g", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon"]
	],
	[
		"XML_ID_LIST_ATTRIBUTES",
		"set",
		"Attributes holding space-separated element IDs, which renaming an ID rewrites.",
		[
			"aria-activedescendant",
			"aria-controls",
			"aria-describedby",
			"aria-details",
			"aria-errormessage",
			"aria-flowto",
			"aria-labelledby",
			"aria-owns",
			"for",
			"form",
			"headers",
			"itemref",
			"list",
			"popovertarget",
			"commandfor",
			"anchor"
		]
	],
	[
		"SVG_HIDDEN_ELEMENT_TARGETS",
		"set",
		"Rendered SVG elements that `display: none` or zero opacity hides together with their content.",
		[
			"a",
			"circle",
			"ellipse",
			"foreignObject",
			"g",
			"image",
			"line",
			"path",
			"polygon",
			"polyline",
			"rect",
			"svg",
			"text",
			"tref",
			"use"
		]
	],
	[
		"SVG_INHERITED_INITIAL_VALUES",
		"object",
		"Inherited presentation attributes and the spellings of their initial values, which an element no ancestor sets takes anyway.",
		svgInheritedInitialValues()
	],
	[
		"SVG_GEOMETRY_ELEMENTS",
		"set",
		"SVG geometry elements, a path and the basic shapes, which paint only their own fill and stroke.",
		["circle", "ellipse", "line", "path", "polygon", "polyline", "rect"]
	],
	[
		"SVG_EMPTY_DRAWING_CONTAINERS",
		"set",
		"Containers a use can name that draw nothing while they hold no elements.",
		["defs", "g", "svg", "symbol"]
	],
	[
		"SVG_TRANSFORM_FOLD_TARGETS",
		"set",
		"Elements that take a `transform` attribute in SVG 1.1 too, so a group's can move onto one.",
		[
			"a",
			"circle",
			"ellipse",
			"g",
			"image",
			"line",
			"path",
			"polygon",
			"polyline",
			"rect",
			"text",
			"use"
		]
	],
	[
		"SVG_GROUP_INERT_ATTRIBUTES",
		"set",
		"Non-inherited presentation attributes that apply to no group, so one on a g paints nothing.",
		[
			"vector-effect",
			"stop-color",
			"stop-opacity",
			"flood-color",
			"flood-opacity",
			"lighting-color"
		]
	],
	[
		"SVG_UNUSED_DEFINITION_CONTENT",
		"set",
		"Known non-textual SVG content removable from an unnamed, unreferenced definition.",
		[
			"g",
			"path",
			"rect",
			"circle",
			"ellipse",
			"line",
			"polyline",
			"polygon",
			"linearGradient",
			"radialGradient",
			"stop",
			"pattern",
			"marker",
			"mask",
			"clipPath",
			"solidColor",
			"symbol",
			"a",
			"use"
		]
	],
	[
		"SVG_DEFINITION_ELEMENTS",
		"set",
		"Resource definitions whose order within defs does not affect painting.",
		[
			"linearGradient",
			"radialGradient",
			"pattern",
			"marker",
			"mask",
			"clipPath",
			"symbol",
			"solidColor"
		]
	],
	[
		"SVG_EMPTY_CONTAINERS",
		"set",
		"Empty SVG containers with only namespace declarations can be omitted when structural cleanup is explicitly enabled.",
		["g", "defs", "symbol", "marker", "pattern", "mask", "clipPath"]
	],
	[
		"SVG_TRANSFORM_ARGUMENTS",
		"object",
		"SVG 1.1 transform functions and their allowed argument counts.",
		[
			["matrix", "6"],
			["translate", "1 2"],
			["scale", "1 2"],
			["rotate", "1 3"],
			["skewX", "1"],
			["skewY", "1"]
		]
	],
	[
		"SVG_PATH_ARGUMENTS",
		"object",
		"SVG path commands and the number of arguments in each repeated segment.",
		[
			["M", "2"],
			["L", "2"],
			["H", "1"],
			["V", "1"],
			["C", "6"],
			["S", "4"],
			["Q", "4"],
			["T", "2"],
			["A", "7"],
			["Z", "0"]
		]
	],
	[
		"SVG_NUMERIC_ATTRIBUTES",
		"byElement",
		"Conservative SVG numeric attribute grammars; unknown attributes and unsupported whole values stay untouched.",
		[
			...[
				["svg", "x y width height"],
				["rect", "x y width height rx ry"],
				["circle", "cx cy r"],
				["ellipse", "cx cy rx ry"],
				["line", "x1 y1 x2 y2"],
				["image", "x y width height"],
				["foreignObject", "x y width height"],
				["text", "textLength"],
				["tspan", "textLength"],
				["textPath", "textLength startOffset"],
				["use", "x y width height"],
				["marker", "markerWidth markerHeight refX refY"],
				["linearGradient", "x1 y1 x2 y2"],
				["radialGradient", "cx cy r fx fy fr"],
				["mask", "x y width height"],
				["pattern", "x y width height"],
				["filter", "x y width height"]
			].reduce((entries, [tag, names]) => {
				for (const name of names.split(" ")) {
					entries.push([`${tag} ${name}`, "length"]);
				}
				return entries;
			}, /** @type {[string, string][]} */ ([])),
			...[
				["feOffset", "dx dy"],
				["feDropShadow", "dx dy"],
				["feComposite", "k1 k2 k3 k4"],
				["feConvolveMatrix", "divisor bias"],
				["feDisplacementMap", "scale"],
				["feDiffuseLighting", "surfaceScale diffuseConstant"],
				[
					"feSpecularLighting",
					"surfaceScale specularConstant specularExponent"
				],
				["feDistantLight", "azimuth elevation"],
				["fePointLight", "x y z"],
				[
					"feSpotLight",
					"x y z pointsAtX pointsAtY pointsAtZ specularExponent limitingConeAngle"
				],
				...["feFuncR", "feFuncG", "feFuncB", "feFuncA"].map((tag) => [
					tag,
					"slope intercept amplitude exponent offset"
				])
			].reduce((entries, [tag, names]) => {
				for (const name of names.split(" ")) {
					entries.push([`${tag} ${name}`, "number"]);
				}
				return entries;
			}, /** @type {[string, string][]} */ ([])),
			...["text", "tspan", "tref", "altGlyph"].reduce((entries, tag) => {
				for (const name of ["x", "y", "dx", "dy"]) {
					entries.push([`${tag} ${name}`, "lengths"]);
				}
				entries.push([`${tag} rotate`, "numbers"]);
				return entries;
			}, /** @type {[string, string][]} */ ([])),
			["stop offset", "percentage"],
			["feConvolveMatrix order", "integerPair"],
			["feConvolveMatrix targetX", "integer"],
			["feConvolveMatrix targetY", "integer"],
			["feTurbulence numOctaves", "integer"],
			["feTurbulence seed", "number"],
			["feGaussianBlur stdDeviation", "pair"],
			["feDropShadow stdDeviation", "pair"],
			["feTurbulence baseFrequency", "pair"],
			...["feConvolveMatrix", "feDiffuseLighting", "feSpecularLighting"].map(
				(tag) =>
					/** @type {[string, string]} */ ([`${tag} kernelUnitLength`, "pair"])
			),
			["feConvolveMatrix kernelMatrix", "numbers"],
			["feColorMatrix values", "numbers"],
			...["feFuncR", "feFuncG", "feFuncB", "feFuncA"].map(
				(tag) =>
					/** @type {[string, string]} */ ([`${tag} tableValues`, "numbers"])
			),
			...[
				"path",
				"rect",
				"circle",
				"ellipse",
				"line",
				"polygon",
				"polyline"
			].map(
				(tag) =>
					/** @type {[string, string]} */ ([`${tag} pathLength`, "number"])
			),
			...["svg", "symbol", "marker", "pattern", "view"].map(
				(tag) => /** @type {[string, string]} */ ([`${tag} viewBox`, "viewBox"])
			),
			["polygon points", "points"],
			["polyline points", "points"],
			["path d", "path"],
			...[
				"svg",
				"g",
				"a",
				"switch",
				"defs",
				"symbol",
				"use",
				"rect",
				"circle",
				"ellipse",
				"line",
				"path",
				"polygon",
				"polyline",
				"text",
				"image",
				"foreignObject",
				"clipPath",
				"mask",
				"marker",
				"pattern"
			].map(
				(tag) =>
					/** @type {[string, string]} */ ([`${tag} transform`, "transform"])
			),
			["linearGradient gradientTransform", "transform"],
			["radialGradient gradientTransform", "transform"],
			["pattern patternTransform", "transform"]
		]
	],
	[
		"SVG_PRESENTATION_NUMERIC_ATTRIBUTES",
		"object",
		"Numeric SVG presentation attribute grammars; CSS keywords, functions and unsupported whole values stay untouched.",
		[
			...[
				"opacity",
				"fill-opacity",
				"stroke-opacity",
				"stop-opacity",
				"flood-opacity"
			].map((name) => /** @type {[string, string]} */ ([name, "percentage"])),
			...[
				"stroke-width",
				"stroke-dashoffset",
				"font-size",
				"letter-spacing",
				"word-spacing",
				"baseline-shift"
			].map((name) => /** @type {[string, string]} */ ([name, "length"])),
			["stroke-miterlimit", "number"],
			["stroke-dasharray", "lengths"]
		]
	],
	[
		"SVG_LENGTH_UNITS",
		"set",
		"SVG 1.1 length suffixes; unknown CSS extensions are preserved rather than interpreted as geometry.",
		["", "%", "em", "ex", "px", "in", "cm", "mm", "pt", "pc"]
	],
	[
		"SVG_WHITESPACE_CONTAINERS",
		"set",
		"SVG containers with no rendered character data; a link counts only where its parent does, so not inside text. Text, descriptive, foreign and unknown elements remain opaque to whitespace cleanup.",
		[
			"svg",
			"g",
			"a",
			"defs",
			"symbol",
			"clipPath",
			"mask",
			"marker",
			"pattern",
			"linearGradient",
			"radialGradient",
			"filter"
		]
	],
	[
		"SVG_EDITOR_NAMESPACES",
		"set",
		"Editor-specific SVG data namespaces, not described by webref. Generic RDF and licensing vocabularies are not editor data.",
		/* eslint-disable unicorn/prefer-https -- These are literal namespace identifiers. */
		[
			"http://www.inkscape.org/namespaces/inkscape",
			"http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd",
			"http://inkscape.sourceforge.net/DTD/sodipodi-0.dtd",
			"http://krita.org/namespaces/svg/krita",
			"http://ns.adobe.com/AdobeIllustrator/10.0/",
			"http://ns.adobe.com/Extensibility/1.0/",
			"http://ns.adobe.com/SaveForWeb/1.0/",
			"http://schemas.microsoft.com/visio/2003/SVGExtensions/",
			"http://www.bohemiancoding.com/sketch/ns",
			"http://www.figma.com/figma/ns"
		]
		/* eslint-enable unicorn/prefer-https */
	],
	[
		"VOID",
		"set",
		"§13.1.2 void elements: no end tag, and no children to close one over.",
		[
			"area",
			"base",
			"br",
			"col",
			"embed",
			"hr",
			"img",
			"input",
			"keygen",
			"link",
			"meta",
			"param",
			"source",
			"track",
			"wbr"
		]
	],
	[
		"SPECIAL",
		"set",
		'§13.2.4.2\'s "special" category — the elements the adoption agency and the scope tests treat as barriers.',
		[
			"address",
			"applet",
			"area",
			"article",
			"aside",
			"base",
			"basefont",
			"bgsound",
			"blockquote",
			"body",
			"br",
			"button",
			"caption",
			"center",
			"col",
			"colgroup",
			"dd",
			"details",
			"dir",
			"div",
			"dl",
			"dt",
			"embed",
			"fieldset",
			"figcaption",
			"figure",
			"footer",
			"form",
			"frame",
			"frameset",
			"h1",
			"h2",
			"h3",
			"h4",
			"h5",
			"h6",
			"head",
			"header",
			"hgroup",
			"hr",
			"html",
			"iframe",
			"img",
			"input",
			"keygen",
			"li",
			"link",
			"listing",
			"main",
			"marquee",
			"menu",
			"meta",
			"nav",
			"noembed",
			"noframes",
			"noscript",
			"object",
			"ol",
			"p",
			"param",
			"plaintext",
			"pre",
			"script",
			"search",
			"section",
			"select",
			"source",
			"style",
			"summary",
			"table",
			"tbody",
			"td",
			"template",
			"textarea",
			"tfoot",
			"th",
			"thead",
			"title",
			"tr",
			"track",
			"ul",
			"wbr",
			"xmp"
		]
	],
	[
		"FORMATTING",
		"set",
		"§13.2.4.3 formatting elements: the ones reconstructed from the list of active formatting elements.",
		[
			"a",
			"b",
			"big",
			"code",
			"em",
			"font",
			"i",
			"nobr",
			"s",
			"small",
			"strike",
			"strong",
			"tt",
			"u"
		]
	],
	[
		"HEADING",
		"set",
		"The heading elements, whose start tag closes an open one.",
		HEADINGS
	],
	[
		"SHELL_ELEMENTS",
		"set",
		"The three the parser implies around every document. Their end tags are omissible like any other, but non-browser consumers routinely mis-parse a document missing them, so the printer decides them by policy rather than by what follows — which is why `OPTIONAL_END_TAG_FOLLOWERS` leaves them out.",
		["html", "head", "body"]
	],
	[
		"SHADOW_HOSTS",
		"set",
		"DOM §4.9's valid shadow host names — what `attachShadow()` accepts by name, so what a `<template shadowrootmode>` attaches to. Prose in the DOM spec, which publishes no element dataset, so webref's HTML IDL cannot state it.",
		[
			"article",
			"aside",
			"blockquote",
			"body",
			"div",
			"footer",
			...HEADINGS,
			"header",
			"main",
			"nav",
			"p",
			"section",
			"span"
		]
	],
	[
		"RESERVED_ELEMENT_NAMES",
		"set",
		"§4.13.1's exclusions from a valid custom element name: the hyphenated SVG and MathML names a parser would otherwise read as custom. Prose in the name production, and the SVG names are not among the camel-cased ones §13.2.6.5 adjusts, so nothing here derives them.",
		[
			"annotation-xml",
			"color-profile",
			"font-face",
			"font-face-format",
			"font-face-name",
			"font-face-src",
			"font-face-uri",
			"missing-glyph"
		]
	],
	[
		"SVG_TAG_ADJUST",
		"adjust",
		'§13.2.6.5 "adjust SVG tag name": lowercased source name -> the camelCased SVG name.',
		[
			"altGlyph",
			"altGlyphDef",
			"altGlyphItem",
			"animateColor",
			"animateMotion",
			"animateTransform",
			"clipPath",
			"feBlend",
			"feColorMatrix",
			"feComponentTransfer",
			"feComposite",
			"feConvolveMatrix",
			"feDiffuseLighting",
			"feDisplacementMap",
			"feDistantLight",
			"feDropShadow",
			"feFlood",
			"feFuncA",
			"feFuncB",
			"feFuncG",
			"feFuncR",
			"feGaussianBlur",
			"feImage",
			"feMerge",
			"feMergeNode",
			"feMorphology",
			"feOffset",
			"fePointLight",
			"feSpecularLighting",
			"feSpotLight",
			"feTile",
			"feTurbulence",
			"foreignObject",
			"glyphRef",
			"linearGradient",
			"radialGradient",
			"textPath"
		]
	],
	[
		"SVG_ATTR_ADJUST",
		"adjust",
		'§13.2.6.1 "adjust SVG attributes": lowercased source name -> the camelCased SVG attribute.',
		[
			"attributeName",
			"attributeType",
			"baseFrequency",
			"baseProfile",
			"calcMode",
			"clipPathUnits",
			"diffuseConstant",
			"edgeMode",
			"filterUnits",
			"glyphRef",
			"gradientTransform",
			"gradientUnits",
			"kernelMatrix",
			"kernelUnitLength",
			"keyPoints",
			"keySplines",
			"keyTimes",
			"lengthAdjust",
			"limitingConeAngle",
			"markerHeight",
			"markerUnits",
			"markerWidth",
			"maskContentUnits",
			"maskUnits",
			"numOctaves",
			"pathLength",
			"patternContentUnits",
			"patternTransform",
			"patternUnits",
			"pointsAtX",
			"pointsAtY",
			"pointsAtZ",
			"preserveAlpha",
			"preserveAspectRatio",
			"primitiveUnits",
			"refX",
			"refY",
			"repeatCount",
			"repeatDur",
			"requiredExtensions",
			"requiredFeatures",
			"specularConstant",
			"specularExponent",
			"spreadMethod",
			"startOffset",
			"stdDeviation",
			"stitchTiles",
			"surfaceScale",
			"systemLanguage",
			"tableValues",
			"targetX",
			"targetY",
			"textLength",
			"viewBox",
			"viewTarget",
			"xChannelSelector",
			"yChannelSelector",
			"zoomAndPan"
		]
	],
	[
		"FOREIGN_ATTR_NS",
		"object",
		'§13.2.6.1 "adjust foreign attributes": the attributes serialized with a namespace prefix.',
		[
			["xlink:actuate", "xlink actuate"],
			["xlink:arcrole", "xlink arcrole"],
			["xlink:href", "xlink href"],
			["xlink:role", "xlink role"],
			["xlink:show", "xlink show"],
			["xlink:title", "xlink title"],
			["xlink:type", "xlink type"],
			["xml:lang", "xml lang"],
			["xml:space", "xml space"],
			["xmlns", "xmlns"],
			["xmlns:xlink", "xmlns xlink"]
		]
	],
	[
		"MATHML_TEXT_INTEGRATION",
		"set",
		"MathML text integration points (§13.2.6.5): HTML content resumes inside them.",
		["mi", "mo", "mn", "ms", "mtext"]
	],
	[
		"MATHML_SPECIAL",
		"set",
		"The MathML elements an HTML breakout pops back to.",
		["mi", "mo", "mn", "ms", "mtext", "annotation-xml"]
	],
	[
		"SVG_SPECIAL",
		"set",
		"HTML integration points in SVG (§13.2.6.5).",
		["foreignobject", "desc", "title"]
	],
	[
		"HTML_SCOPE",
		"set",
		'§13.2.4.2 "the stack of open elements has an element in scope": the elements that stop the walk.',
		[
			"applet",
			"caption",
			"html",
			"table",
			"td",
			"th",
			"marquee",
			"object",
			"select",
			"template"
		]
	],
	[
		"IMPLIED",
		"set",
		'§13.2.6.4.7 "generate implied end tags": the elements popped without their end tag.',
		IMPLIED_END_TAG_ELEMENTS
	],
	[
		"IMPLIED_THOROUGH",
		"set",
		'"generate all implied end tags thoroughly" — the wider list the table modes use.',
		[
			"caption",
			"colgroup",
			"dd",
			"dt",
			"li",
			"optgroup",
			"option",
			"p",
			"rb",
			"rp",
			"rt",
			"rtc",
			"tbody",
			"td",
			"tfoot",
			"th",
			"thead",
			"tr"
		]
	],
	[
		"CLEAR_TABLE",
		"set",
		'"clear the stack back to a table context" stops here.',
		["table", "template", "html"]
	],
	[
		"CLEAR_TABLE_BODY",
		"set",
		'"clear the stack back to a table body context" stops here.',
		["tbody", "tfoot", "thead", "template", "html"]
	],
	[
		"CLEAR_TABLE_ROW",
		"set",
		'"clear the stack back to a table row context" stops here.',
		["tr", "template", "html"]
	],
	[
		"TABLE_SCOPE_STOP",
		"set",
		'The table-scope barrier (§13.2.4.2 "has an element in table scope").',
		["html", "table", "template"]
	],
	[
		"TABLE_CONTEXT",
		"set",
		'The elements "in table" text is fostered out of.',
		["table", "tbody", "tfoot", "thead", "tr"]
	],
	[
		"FOSTER_KEPT",
		"set",
		'The start tags §13.2.6.4.9 gives a rule of its own, so "in table" inserts them where they stand instead of taking the "anything else" arc that fosters one out. Read by the printer, which may only move a fostered run back inside the table when the table would foster all of it straight out again. Prose rather than a dataset: the IDL says nothing about insertion modes.',
		[
			"caption",
			"col",
			"colgroup",
			"form",
			"input",
			"script",
			"style",
			"td",
			"template",
			"th"
		]
	],
	[
		"SCOPE_ENDED_BY",
		"map",
		"Open elements a start tag of another name ends through a scope check, for the pairs no broader rule already states — not the same name, not one heading behind another, and not two of `IMPLIED` ending each other. §13.2.6.4.7 pops an open `<select>` for an `<input>`, and generates implied end tags for an `<hr>` while a `<select>` is in scope. Prose rather than a dataset, for the same reason as `FOSTER_KEPT`.",
		[
			["select", ["input"]],
			// Derived: the `<hr>` arm ends whatever "generate implied end tags" does.
			...IMPLIED_END_TAG_ELEMENTS.map(
				(name) => /** @type {[string, string[]]} */ ([name, ["hr"]])
			)
		]
	],
	[
		"TBODY_GROUP",
		"set",
		"The three row-group elements, interchangeable in the table modes.",
		["tbody", "tfoot", "thead"]
	],
	["TD_TH", "set", "The two cell elements.", ["td", "th"]],
	[
		"TD_TH_TR",
		"set",
		"The cell elements plus their row, closed together.",
		["td", "th", "tr"]
	],
	[
		"STYLE_SCRIPT_TEMPLATE",
		"set",
		'The head elements "in body" re-dispatches to "in head".',
		["style", "script", "template"]
	],
	[
		"HEAD_BODY_HTML_BR",
		"set",
		'The end tags "after head" / "before head" act on rather than ignore.',
		["head", "body", "html", "br"]
	],
	[
		"BODY_HTML_BR",
		"set",
		'The end tags "after body" acts on rather than ignores.',
		["body", "html", "br"]
	],
	[
		"HEAD_VOID_ELEMENTS",
		"set",
		'Void elements "in head" inserts and immediately pops.',
		["base", "basefont", "bgsound", "link", "meta"]
	],
	[
		"NOFRAMES_STYLE_NOSCRIPT",
		"set",
		'The raw-text elements "in head" tokenizes as such.',
		["noframes", "style", "noscript"]
	],
	[
		"IN_HEAD_NOSCRIPT_PASSTHROUGH",
		"set",
		'"in head noscript" start tags handled by reprocessing in "in head".',
		["basefont", "bgsound", "link", "meta", "noframes", "style"]
	],
	[
		"HEAD_ELEMENTS",
		"set",
		"The elements that belong in `<head>`.",
		[
			"base",
			"basefont",
			"bgsound",
			"link",
			"meta",
			"noframes",
			"script",
			"style",
			"template",
			"title"
		]
	],
	[
		"BLOCK_START",
		"set",
		'Start tags "in body" closes an open `<p>` before inserting.',
		[
			"address",
			"article",
			"aside",
			"blockquote",
			"center",
			"details",
			"dialog",
			"dir",
			"div",
			"dl",
			"fieldset",
			"figcaption",
			"figure",
			"footer",
			"header",
			"hgroup",
			"main",
			"menu",
			"nav",
			"ol",
			"p",
			"search",
			"section",
			"summary",
			"ul"
		]
	],
	[
		"BLOCK_END",
		"set",
		'End tags "in body" closes a block for — `BLOCK_START` plus the elements with no start-tag clause of their own.',
		[
			"address",
			"article",
			"aside",
			"blockquote",
			"button",
			"center",
			"details",
			"dialog",
			"dir",
			"div",
			"dl",
			"fieldset",
			"figcaption",
			"figure",
			"footer",
			"header",
			"hgroup",
			"listing",
			"main",
			"menu",
			"nav",
			"ol",
			"pre",
			"search",
			"section",
			"summary",
			"ul"
		]
	],
	[
		"ADDRESS_DIV_P",
		"set",
		"The three elements `</form>` and the block end tags share a close path with.",
		["address", "div", "p"]
	],
	[
		"APPLET_MARQUEE_OBJECT",
		"set",
		"The elements that push a marker onto the list of active formatting elements.",
		["applet", "marquee", "object"]
	],
	[
		"VOID_FORMATTING",
		"set",
		'Void start tags "in body" that reconstruct the active formatting elements first.',
		["area", "br", "embed", "img", "keygen", "wbr"]
	],
	[
		"PARAM_SOURCE_TRACK",
		"set",
		'Void start tags "in body" that do not reconstruct.',
		["param", "source", "track"]
	],
	[
		"IGNORED_BODY_TABLE_STARTS",
		"set",
		'Table start tags "in body" ignores outside a table.',
		[
			"caption",
			"col",
			"colgroup",
			"frame",
			"head",
			"tbody",
			"td",
			"tfoot",
			"th",
			"thead",
			"tr"
		]
	],
	[
		"IN_TABLE_IGNORED_ENDS",
		"set",
		'End tags "in table" ignores.',
		[
			"body",
			"caption",
			"col",
			"colgroup",
			"html",
			"tbody",
			"td",
			"tfoot",
			"th",
			"thead",
			"tr"
		]
	],
	[
		"CAPTION_TABLE_STARTS",
		"set",
		'Start tags "in caption" closes the caption for.',
		["caption", "col", "colgroup", "tbody", "td", "tfoot", "th", "thead", "tr"]
	],
	[
		"CAPTION_IGNORED_ENDS",
		"set",
		'End tags "in caption" ignores.',
		[
			"body",
			"col",
			"colgroup",
			"html",
			"tbody",
			"td",
			"tfoot",
			"th",
			"thead",
			"tr"
		]
	],
	[
		"TBODY_TRIGGER_STARTS",
		"set",
		'Start tags "in table body" closes the row group for.',
		["caption", "col", "colgroup", "tbody", "tfoot", "thead"]
	],
	[
		"TBODY_IGNORED_ENDS",
		"set",
		'End tags "in table body" ignores.',
		["body", "caption", "col", "colgroup", "html", "td", "th", "tr"]
	],
	[
		"ROW_TRIGGER_STARTS",
		"set",
		'Start tags "in row" closes the row for.',
		["caption", "col", "colgroup", "tbody", "tfoot", "thead", "tr"]
	],
	[
		"ROW_IGNORED_ENDS",
		"set",
		'End tags "in row" ignores.',
		["body", "caption", "col", "colgroup", "html", "td", "th"]
	],
	[
		"CELL_IGNORED_ENDS",
		"set",
		'End tags "in cell" ignores.',
		["body", "caption", "col", "colgroup", "html"]
	],
	[
		"NO_DECODE_TEXT",
		"set",
		"Elements whose text is tokenized raw, so no character reference in it is decoded.",
		["script", "style", "xmp", "iframe", "noembed", "noframes", "plaintext"]
	],
	[
		"FOREIGN_BREAKOUT",
		"set",
		"HTML start tags that break out of foreign (SVG/MathML) content.",
		[
			"b",
			"big",
			"blockquote",
			"body",
			"br",
			"center",
			"code",
			"dd",
			"div",
			"dl",
			"dt",
			"em",
			"embed",
			"h1",
			"h2",
			"h3",
			"h4",
			"h5",
			"h6",
			"head",
			"hr",
			"i",
			"img",
			"li",
			"listing",
			"menu",
			"meta",
			"nobr",
			"ol",
			"p",
			"pre",
			"ruby",
			"s",
			"small",
			"span",
			"strong",
			"strike",
			"sub",
			"sup",
			"table",
			"tt",
			"u",
			"ul",
			"var"
		]
	],
	[
		"FONT_BREAKOUT_ATTRS",
		"set",
		"The `<font>` attributes that make it break out of foreign content.",
		["color", "face", "size"]
	],
	[
		"RAW_TEXT_ELEMENTS",
		"set",
		"Raw text / escapable raw text elements (§13.1.2) plus the other RAWTEXT/RCDATA/PLAINTEXT-tokenized ones.",
		[
			"script",
			"style",
			"textarea",
			"title",
			"xmp",
			"iframe",
			"noembed",
			"noframes",
			"noscript",
			"plaintext"
		]
	],
	[
		"QUIRKY_PREFIXES",
		"array",
		'Public-id prefixes that force quirks mode (the "quirks mode" doctype table).',
		[
			"+//silmaril//dtd html pro v0r11 19970101//",
			"-//as//dtd html 3.0 aswedit + extensions//",
			"-//advasoft ltd//dtd html 3.0 aswedit + extensions//",
			"-//ietf//dtd html 2.0 level 1//",
			"-//ietf//dtd html 2.0 level 2//",
			"-//ietf//dtd html 2.0 strict level 1//",
			"-//ietf//dtd html 2.0 strict level 2//",
			"-//ietf//dtd html 2.0 strict//",
			"-//ietf//dtd html 2.0//",
			"-//ietf//dtd html 2.1e//",
			"-//ietf//dtd html 3.0//",
			"-//ietf//dtd html 3.2 final//",
			"-//ietf//dtd html 3.2//",
			"-//ietf//dtd html 3//",
			"-//ietf//dtd html level 0//",
			"-//ietf//dtd html level 1//",
			"-//ietf//dtd html level 2//",
			"-//ietf//dtd html level 3//",
			"-//ietf//dtd html strict level 0//",
			"-//ietf//dtd html strict level 1//",
			"-//ietf//dtd html strict level 2//",
			"-//ietf//dtd html strict level 3//",
			"-//ietf//dtd html strict//",
			"-//ietf//dtd html//",
			"-//metrius//dtd metrius presentational//",
			"-//microsoft//dtd internet explorer 2.0 html strict//",
			"-//microsoft//dtd internet explorer 2.0 html//",
			"-//microsoft//dtd internet explorer 2.0 tables//",
			"-//microsoft//dtd internet explorer 3.0 html strict//",
			"-//microsoft//dtd internet explorer 3.0 html//",
			"-//microsoft//dtd internet explorer 3.0 tables//",
			"-//netscape comm. corp.//dtd html//",
			"-//netscape comm. corp.//dtd strict html//",
			"-//o'reilly and associates//dtd html 2.0//",
			"-//o'reilly and associates//dtd html extended 1.0//",
			"-//o'reilly and associates//dtd html extended relaxed 1.0//",
			"-//sq//dtd html 2.0 hotmetal + extensions//",
			"-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//",
			"-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//",
			"-//spyglass//dtd html 2.0 extended//",
			"-//sun microsystems corp.//dtd hotjava html//",
			"-//sun microsystems corp.//dtd hotjava strict html//",
			"-//w3c//dtd html 3 1995-03-24//",
			"-//w3c//dtd html 3.2 draft//",
			"-//w3c//dtd html 3.2 final//",
			"-//w3c//dtd html 3.2//",
			"-//w3c//dtd html 3.2s draft//",
			"-//w3c//dtd html 4.0 frameset//",
			"-//w3c//dtd html 4.0 transitional//",
			"-//w3c//dtd html experimental 19960712//",
			"-//w3c//dtd html experimental 970421//",
			"-//w3c//dtd w3 html//",
			"-//w3o//dtd w3 html 3.0//",
			"-//webtechs//dtd mozilla html 2.0//",
			"-//webtechs//dtd mozilla html//"
		]
	],
	[
		"QUIRKY_EXACT",
		"set",
		"Public ids that force quirks mode exactly.",
		[
			"-//w3o//dtd w3 html strict 3.0//en//",
			"-/w3c/dtd html 4.0 transitional/en",
			"html"
		]
	],
	[
		"LITERAL_TEXT_PARENTS",
		"set",
		"Elements whose text children serialize literally, no escaping. `textarea` / `title` are escapable, so they are not here. `noscript` holds text only as a printed document is parsed, with scripting on.",
		[
			"script",
			"style",
			"xmp",
			"iframe",
			"noembed",
			"noframes",
			"noscript",
			"plaintext"
		]
	],
	[
		"TRANSPARENT_IMPLIED_ELEMENTS",
		"set",
		"The only elements the printer may leave transparent when they lack a source tag: the parser re-implies them identically. Any other tag-less element (adoption-agency clone, reconstructed formatting element, renamed token) must be materialized or the DOM changes.",
		["html", "head", "body", "colgroup", "tbody", "tr"]
	],
	[
		"LEADING_NEWLINE_ELEMENTS",
		"set",
		"Elements the parser strips one leading newline from, so a serialized body that still begins with one needs it re-added.",
		["pre", "textarea", "listing"]
	],
	[
		"JSON_SCRIPT_TYPES",
		"set",
		"`<script>` bodies that are JSON, including current and legacy import maps, plus any `+json` subtype (`application/ld+json`).",
		["application/json", "importmap", "systemjs-importmap", "speculationrules"]
	],
	[
		"TEMPLATE_START_TAG_MODES",
		"object",
		'§13.2.6.4.18 "in template": the start tags that re-dispatch, each to the insertion mode it switches to. Named, not numbered — the numbering is the parser\'s own, so `syntax.js` binds these names to its constants.',
		[
			["caption", "IN_TABLE"],
			["colgroup", "IN_TABLE"],
			["tbody", "IN_TABLE"],
			["tfoot", "IN_TABLE"],
			["thead", "IN_TABLE"],
			["col", "IN_COLUMN_GROUP"],
			["tr", "IN_TABLE_BODY"],
			["td", "IN_ROW"],
			["th", "IN_ROW"]
		]
	],
	// WHY: §15 "Rendering" gives these a non-inline default display, so whitespace at
	// their edge sits outside every line box and renders as nothing. Spec prose
	// — the rendering section is a stylesheet written out in the text, and no
	// dataset states it — and only the default matters here: a page restyling
	// `div { display: inline }` is why `collapseWhitespace: "smart"` is opt-in.
	[
		"BLOCK_LEVEL_ELEMENTS",
		"set",
		'Elements §15 gives a non-inline default display. Whitespace against one of their edges renders as nothing, which is what `collapseWhitespace: "smart"` drops. Author CSS can still make one inline, so the mode is opt-in.',
		[
			"address",
			"article",
			"aside",
			"blockquote",
			"body",
			"caption",
			"center",
			"col",
			"colgroup",
			"dd",
			"details",
			"dialog",
			"dir",
			"div",
			"dl",
			"dt",
			"fieldset",
			"figcaption",
			"figure",
			"footer",
			"form",
			"frameset",
			"h1",
			"h2",
			"h3",
			"h4",
			"h5",
			"h6",
			"header",
			"hgroup",
			"hr",
			"html",
			"legend",
			"li",
			"listing",
			"main",
			"marquee",
			"menu",
			"nav",
			"ol",
			"optgroup",
			"option",
			"p",
			"plaintext",
			"pre",
			"search",
			"section",
			"summary",
			"table",
			"tbody",
			"td",
			"tfoot",
			"th",
			"thead",
			"tr",
			"ul",
			"xmp"
		]
	],
	// WHY: §15.3.1 "Hidden elements" gives these `display: none`, read from the
	// rendering section's stylesheet like the set above; a hidden element lays out
	// nothing, so it neither ends nor starts a line of inline content.
	[
		"HIDDEN_ELEMENTS",
		"set",
		"Elements §15.3.1 gives `display: none` whatever their attributes, so none of them lays out a box.",
		[
			"area",
			"base",
			"basefont",
			"datalist",
			"head",
			"link",
			"meta",
			"noembed",
			"noframes",
			"param",
			"rp",
			"script",
			"style",
			"template",
			"title"
		]
	],
	// WHY: The enumerated attributes, each with the keywords the spec gives it. Spec
	// prose: nothing in the IDL marks an attribute as enumerated, and no dataset
	// states a keyword set, so this is written out — but only a value that *is*
	// one of the keywords is folded, which is what keeps a case-sensitive value
	// nobody enumerated (`target="MyFrame"`, a custom `type`) exactly as written.
	//
	// `<ol type>` is deliberately absent: `a` and `A` are two different keywords
	// there, so folding one into the other renumbers the list. `sizes` and
	// `media` are absent because neither is enumerated at all.
	//
	// So are `target` / `formtarget`, `<area shape>` and `<textarea wrap>`: their
	// IDL members reflect the value verbatim rather than "limited to only known
	// values", so the engine hands a script back the case it was written in and
	// folding it is a change something can read.
	[
		"ENUMERATED_KEYWORDS",
		"byElementSet",
		"element -> attribute -> the keywords the spec enumerates for it, matched ASCII-case-insensitively. `*` holds the global attributes. Only a value already in the set is folded to lower case, so a spelling the spec does not enumerate keeps its case.",
		[
			["* autocapitalize", "none off on sentences words characters"],
			["* contenteditable", "true false plaintext-only"],
			["* dir", "ltr rtl auto"],
			["* draggable", "true false"],
			["* enterkeyhint", "enter done go next previous search send"],
			["* hidden", "hidden until-found"],
			["* inputmode", "none text tel url email numeric decimal search"],
			["* popover", "auto manual hint"],
			["* spellcheck", "true false"],
			["* translate", "yes no"],
			["* writingsuggestions", "true false"],
			["a referrerpolicy", REFERRER_POLICY_KEYWORDS],
			["area referrerpolicy", REFERRER_POLICY_KEYWORDS],
			["audio crossorigin", "anonymous use-credentials"],
			["audio preload", "none metadata auto"],
			[
				"button formenctype",
				"application/x-www-form-urlencoded multipart/form-data text/plain"
			],
			["button formmethod", "get post dialog"],
			["button popovertargetaction", "toggle show hide"],
			["button type", "submit reset button"],
			["dialog closedby", "any closerequest none"],
			["form autocomplete", "on off"],
			[
				"form enctype",
				"application/x-www-form-urlencoded multipart/form-data text/plain"
			],
			["form method", "get post dialog"],
			["iframe loading", "lazy eager"],
			["iframe referrerpolicy", REFERRER_POLICY_KEYWORDS],
			["img crossorigin", "anonymous use-credentials"],
			["img decoding", "sync async auto"],
			["img fetchpriority", "high low auto"],
			["img loading", "lazy eager"],
			["img referrerpolicy", REFERRER_POLICY_KEYWORDS],
			[
				"input formenctype",
				"application/x-www-form-urlencoded multipart/form-data text/plain"
			],
			["input formmethod", "get post dialog"],
			["input popovertargetaction", "toggle show hide"],
			[
				"input type",
				"hidden text search tel url email password date month week time datetime-local number range color checkbox radio file submit image reset button"
			],
			["link crossorigin", "anonymous use-credentials"],
			["link fetchpriority", "high low auto"],
			["link referrerpolicy", REFERRER_POLICY_KEYWORDS],
			["script crossorigin", "anonymous use-credentials"],
			["script fetchpriority", "high low auto"],
			["script referrerpolicy", REFERRER_POLICY_KEYWORDS],
			["td scope", "row col rowgroup colgroup"],
			["template shadowrootmode", "open closed"],
			["th scope", "row col rowgroup colgroup"],
			["track kind", "subtitles captions descriptions chapters metadata"],
			["video crossorigin", "anonymous use-credentials"],
			["video preload", "none metadata auto"]
		]
	],
	// WHY: An enumerated attribute names two defaults — the state a missing
	// attribute takes, and the state a value matching no keyword takes — and
	// `REDUNDANT_DEFAULT_ATTRIBUTES` states only the first. For every attribute
	// both tables name they are the same state but one, so `<input type=zzz>`
	// says what no `type` at all says and may go with it, while `<track
	// kind=zzz>` is the metadata state where a missing `kind` is subtitles.
	// Measured rather than read off the prose, since the IDL states neither:
	// an engine hands `track.kind` back as metadata for a value it does not
	// know and as subtitles for no attribute at all.
	[
		"INVALID_VALUE_DEFAULT_DIFFERS",
		"set",
		"`<element> <attribute>` for each enumerated attribute whose invalid value default names a different state from its missing value default, so a value matching no keyword may not be dropped as redundant.",
		["track kind"]
	],
	// WHY: Elements `removeEmptyElements` may drop when they hold nothing and
	// carry no attribute: an empty one has no box, margin, marker, widget or
	// generated text of its own, and nothing finds it by name. Every other name
	// stays — a widget, a margin, a custom element a script upgrades, or one
	// added to HTML after this list — so an unknown element takes the safe side.
	[
		"EMPTY_ELEMENT_DROPPED",
		"set",
		"Elements `removeEmptyElements` may drop: with no children and no attributes each renders nothing and is read by nothing; every other element, a custom one included, is kept.",
		[
			"a",
			"abbr",
			"address",
			"article",
			"aside",
			"b",
			"bdi",
			"bdo",
			"cite",
			"code",
			"data",
			"del",
			"dfn",
			"div",
			"em",
			"footer",
			// The parser puts one back wherever it is left out.
			"head",
			"header",
			"i",
			"ins",
			"kbd",
			"label",
			"main",
			"mark",
			"nav",
			"s",
			"samp",
			"script",
			"section",
			"small",
			"span",
			"strong",
			"style",
			"sub",
			"sup",
			"time",
			"title",
			"u",
			"var"
		]
	],
	// WHY: Global attributes whose empty value is the state the spec gives their
	// absence, so `removeEmptyAttributes` may drop them. Deliberately short:
	// `title=""` and `lang=""` look like members and are not, because the spec
	// gives each of them a meaning absence does not have — an empty `title` says
	// the element has no advisory information, overriding an ancestor's, and an
	// empty `lang` says the language is unknown rather than inherited. Every
	// other minifier drops both. `href` / `src` / `action` are out for the same
	// reason: an empty URL resolves to the document's own address, which is not
	// what no URL at all does.
	[
		"EMPTY_REMOVABLE_ATTRIBUTES",
		"map",
		'Attributes `removeEmptyAttributes` may drop when their value is empty or all whitespace, mapped to the elements they mean that on (`null` = a global attribute): the spec gives each the same state empty and absent. Four hand-reasoned globals, plus every token-list attribute (no tokens is what absence gives). The element matters — on any element the spec does not define it for, `rel` or `headers` is an ordinary author attribute a script reads back, so `<x-foo rel="">` keeps it. `sandbox` is the token list held back: its empty list is the most restrictive state an `<iframe>` has. Only a presence selector (`[class]`) or a script reading the attribute back can tell, which is what keeps the option off by default.',
		[
			// No classes either way; `classList` is empty and nothing matches.
			["class", null],
			// `dir` is enumerated, and both its invalid and missing value defaults
			// are the same undefined state.
			["dir", null],
			// No id either way: `getElementById("")` matches nothing.
			["id", null],
			// An empty declaration list contributes nothing to the cascade.
			["style", null]
		]
	],
	[
		"REDUNDANT_TYPE_ATTRIBUTES",
		"byElement",
		'element -> attribute -> the value that states the element\'s own default, for `removeRedundantAttributes: "smart"` (the default). Grouped by element so the printer gates on one lookup for an element no entry names, which is nearly every attribute it prints. Only markers on elements that render nothing, so no rule that styles the page stops applying — unlike `input[type=text]`, which is why that tier is separate. A `querySelector` naming one of these can still tell it went. `media` defaults to `all`. `<script charset>` is not here: it decides how a classic script is decoded, so the printer drops a UTF-8 one only on a document that declares UTF-8 itself. Matched ASCII-case-insensitively, unlike `@swc/html`, which lowercases `type` but not `media`. `<script type>` is not here — its redundant values are `JAVASCRIPT_SCRIPT_TYPES` minus the empty and `module` spellings, which mean something, and goes only where the `language` read in its place names JavaScript too.',
		[
			["style type", "text/css"],
			["link type", "text/css"],
			["link media", "all"],
			["script language", "javascript"]
		]
	],
	[
		"REDUNDANT_DEFAULT_ATTRIBUTES",
		"byElement",
		'element -> attribute -> the value the element already defaults to, for `removeRedundantAttributes: "all"`, grouped like `REDUNDANT_TYPE_ATTRIBUTES`. Dropping these is what makes the option unsafe: an attribute selector matches the content attribute, not the reflected default, so `input[type=text]` stops matching. Spec defaults, which the IDL does not state.',
		[
			["input type", "text"],
			["form method", "get"],
			["form enctype", "application/x-www-form-urlencoded"],
			["button type", "submit"],
			["area shape", "rect"],
			["textarea wrap", "soft"],
			["track kind", "subtitles"],
			["col span", "1"],
			["colgroup span", "1"],
			["td colspan", "1"],
			["td rowspan", "1"],
			["th colspan", "1"],
			["th rowspan", "1"]
		]
	],
	[
		"JAVASCRIPT_SCRIPT_TYPES",
		"set",
		"`<script>` `type` values that make the body executable JavaScript, per the spec's JavaScript MIME type essence list plus the empty and `module` spellings. Anything else is a data block, which must pass through as an asset rather than be bundled as an entry. The IDL says nothing about MIME essences, so this cannot be read out of webref.",
		[
			"",
			"module",
			"application/ecmascript",
			"application/javascript",
			"application/x-ecmascript",
			"application/x-javascript",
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
		]
	],
	[
		"NO_END_TAG",
		"set",
		"§13.3's elements serialized with no end tag: the void ones and those tree construction pops as soon as it inserts them, so none holds a child.",
		[
			"area",
			"base",
			"basefont",
			"bgsound",
			"br",
			"col",
			"embed",
			"frame",
			"hr",
			"img",
			"input",
			"keygen",
			"link",
			"meta",
			"param",
			"source",
			"track",
			"wbr"
		]
	],
	[
		"ACKNOWLEDGED_NON_VOID",
		"set",
		"Start tags besides the void elements whose self-closing flag tree construction acknowledges.",
		["basefont", "bgsound", "image"]
	],
	[
		"END_TAG_OPTIONAL_AT_BODY_END",
		"set",
		"What the end of the body may leave open without a parse error: elements whose end tag is optional.",
		[
			...IMPLIED_END_TAG_ELEMENTS,
			"tbody",
			"td",
			"tfoot",
			"th",
			"thead",
			"tr",
			"body",
			"html"
		]
	]
];

// Derived: just the names in `ENUMERATED_KEYWORDS`, so the printer can rule an
// attribute out with one lookup instead of two — nearly every attribute it sees
// enumerates nothing.
const ENUMERATED_ATTRIBUTE_NAMES = [
	...new Set(
		/** @type {[string, string][]} */
		(
			/** @type {ParserTable} */
			(PARSER_TABLES.find(([name]) => name === "ENUMERATED_KEYWORDS"))[3]
		).map(([key]) => key.slice(key.indexOf(" ") + 1))
	)
].sort();

// Derived: every attribute name any value rewrite can act on. The printer asks
// this first, so the great majority of attributes on a page — `data-*`, `id`,
// `aria-*`, `role` — cost one miss instead of a walk through every table.
const REWRITABLE_ATTRIBUTE_NAMES = [
	...new Set([
		...SRCSET_ATTRIBUTES,
		...COMMA_LIST_ATTRIBUTES,
		...urls.map(([name]) => name),
		...integers.map(([name]) => name),
		...tokenLists.map(([name]) => name),
		...ENUMERATED_ATTRIBUTE_NAMES,
		// Handled by name rather than by table: a `style` declaration list, and
		// a `<meta name=viewport>` `content`.
		"style",
		"content"
	])
].sort();

// Derived: an empty token list is no tokens, which is what absence gives —
// except `sandbox`, whose empty list is the most restrictive state there is.
const emptyRemovable = /** @type {[string, string[] | null][]} */ (
	/** @type {ParserTable} */
	(PARSER_TABLES.find(([name]) => name === "EMPTY_REMOVABLE_ATTRIBUTES"))[3]
);
// Carrying the scope, not just the name: off the elements the list is defined
// for, the same spelling is an author attribute that means whatever a script
// reads back. A hand-reasoned global already covers every element, so it wins.
for (const [name, on] of tokenLists) {
	if (
		name === "sandbox" ||
		emptyRemovable.some(([listed]) => listed === name)
	) {
		continue;
	}
	emptyRemovable.push([name, on]);
}
// Event handlers stay: an empty body still compiles, so the IDL member reads
// back a function where absence reads null.
emptyRemovable.sort((a, b) => (a[0] < b[0] ? -1 : 1));

// Derived: a void element that belongs in the head carries everything it does
// in its attributes, so one with none does nothing at all. `removeEmptyElements`
// may drop these even though the void guard otherwise keeps every void element.
const EMPTY_METADATA_ELEMENTS = /** @type {string[]} */ (
	/** @type {ParserTable} */
	(PARSER_TABLES.find(([name]) => name === "HEAD_ELEMENTS"))[3]
).filter((name) =>
	/** @type {string[]} */ (
		/** @type {ParserTable} */
		(PARSER_TABLES.find(([name2]) => name2 === "VOID"))[3]
	).includes(name)
);

/**
 * @param {[string, string[] | null][]} entries the table
 * @returns {string} its `new Map([...])` literal
 */
const mapLiteral = (entries) =>
	`new Map([${entries
		.map(
			([attribute, on]) =>
				`["${attribute}", ${on === null ? "null" : setLiteral(on)}]`
		)
		.join(", ")}])`;

/**
 * @param {string[]} names the members
 * @returns {string} its `new Set([...])` literal — prettier wraps it on emit
 */
const setLiteral = (names) =>
	names.length === 0
		? "new Set()"
		: `new Set([${names.map((name) => `"${name}"`).join(", ")}])`;

/**
 * @param {string} key a property name
 * @returns {string} it as written in an object literal
 */
const propertyKey = (key) => (/^[A-Za-z]\w*$/.test(key) ? key : `"${key}"`);

/**
 * Regroup `element attribute` -> value entries under the element name, so the
 * reader gates on one lookup instead of building a key per attribute it sees.
 * @param {[string, string][]} entries the flat entries
 * @param {boolean=} asSet whether each value is a space-separated keyword set
 * @returns {string} the nested object literal
 */
const byElementLiteral = (entries, asSet = false) => {
	/** @type {Map<string, [string, string][]>} */
	const grouped = new Map();
	for (const [key, mapped] of entries) {
		const space = key.indexOf(" ");
		const element = key.slice(0, space);
		const existing = grouped.get(element);
		/** @type {[string, string]} */
		const attribute = [key.slice(space + 1), mapped];
		if (existing === undefined) grouped.set(element, [attribute]);
		else existing.push(attribute);
	}
	const inner = [...grouped]
		.map(
			([element, attributes]) =>
				`${propertyKey(element)}: /** @type {${
					asSet ? "Record<string, Set<string>>" : "Record<string, string>"
				}} */ (Object.assign(Object.create(null), {${attributes
					.map(
						([attribute, mapped]) =>
							`${propertyKey(attribute)}: ${
								asSet ? setLiteral(mapped.split(" ")) : `"${mapped}"`
							}`
					)
					.join(", ")}}))`
		)
		.join(", ");
	return `Object.assign(Object.create(null), {${inner}})`;
};

/**
 * One `PARSER_TABLES` entry as its documented declaration. Name maps get a null
 * prototype, so a tag called `constructor` is a miss rather than a hit.
 * @param {ParserTable} table the entry
 * @returns {string} the declaration
 */
const parserTable = ([name, kind, doc, items]) => {
	if (kind === "adjust") {
		const keys = new Set(
			/** @type {string[]} */ (items).map((item) => item.toLowerCase())
		);
		if (keys.size !== items.length) {
			throw new Error(`two names in \`${name}\` lowercase to one key`);
		}
	}
	const value =
		kind === "set"
			? setLiteral(/** @type {string[]} */ (items))
			: kind === "map"
				? mapLiteral(/** @type {[string, string[] | null][]} */ (items))
				: kind === "byElement" || kind === "byElementSet"
					? byElementLiteral(
							/** @type {[string, string][]} */ (items),
							kind === "byElementSet"
						)
					: kind === "array"
						? `[${items.map((item) => `"${item}"`).join(", ")}]`
						: kind === "adjust"
							? `adjusted([${items.map((item) => `"${item}"`).join(", ")}])`
							: `Object.assign(Object.create(null), {${
									/** @type {[string, string][]} */ (items)
										.map(([key, mapped]) => `${propertyKey(key)}: "${mapped}"`)
										.join(", ")
								}})`;
	const type =
		kind === "set"
			? "Set<string>"
			: kind === "map"
				? "Map<string, Set<string> | null>"
				: kind === "byElement"
					? "Record<string, Record<string, string>>"
					: kind === "byElementSet"
						? "Record<string, Record<string, Set<string>>>"
						: kind === "array"
							? "string[]"
							: "Record<string, string>";
	return `/**\n * ${doc}\n * @type {${type}}\n */\n${
		name === "SVG_EDITOR_NAMESPACES"
			? "/* eslint-disable unicorn/prefer-https -- These are literal namespace identifiers. */\n"
			: ""
	}const ${name} = ${value};\n${
		name === "SVG_EDITOR_NAMESPACES"
			? "/* eslint-enable unicorn/prefer-https */\n"
			: ""
	}`;
};

// WHY: The §13.1.2.4 optional-tag conditions and the value grammars below are prose
// in every source — no dataset states "a `<p>` end tag may be omitted in front
// of these" or "this attribute's value is a srcset" — so they stay written out.
// The element and attribute names cspell does not know. Written twice on
// purpose: the directive covers this file, the string is forwarded into the
// generated one so it passes `lint:spellcheck` too. The event handler names
// join it there from the extraction, so a new one needs no edit here.
// cspell:ignore advasoft altglyph altglyphdef altglyphitem animatecolor animatemotion animatetransform arcrole aswedit attributename attributetype basefrequency baseprofile bgsound calcmode clippathunits contenteditable diffuseconstant enterkeyhint fedropshadow filterunits formenctype formmethod formtarget glyphref gradienttransform gradientunits hotjava hotmetal inputmode jscript kernelmatrix kernelunitlength keypoints keysplines keytimes limitingconeangle livescript markerheight markerwidth maskcontentunits maskunits metrius mtext numoctaves pathlength patterncontentunits patterntransform patternunits pointsatx pointsaty pointsatz preservealpha primitiveunits refx refy repeatcount repeatdur requiredextensions requiredfeatures silmaril softquad specularconstant specularexponent startoffset stddeviation stitchtiles surfacescale systemlanguage tablevalues targetx targety textlength viewbox viewtarget webtechs writingsuggestions xchannelselector ychannelselector
// cspell:ignore bgcolor charoff codetype customelementregistry multicol shadowrootcustomelementregistry
const CSPELL_IGNORE =
	"bgcolor charoff codetype customelementregistry multicol shadowrootcustomelementregistry " +
	"advasoft altglyph altglyphdef altglyphitem animatecolor animatemotion animatetransform arcrole aswedit attributename attributetype basefrequency baseprofile bgsound calcmode clippathunits contenteditable diffuseconstant enterkeyhint fedropshadow filterunits formenctype formmethod formtarget glyphref gradienttransform gradientunits hotjava hotmetal inputmode jscript kernelmatrix kernelunitlength keypoints keysplines keytimes limitingconeangle livescript markerheight markerwidth maskcontentunits maskunits metrius mtext numoctaves pathlength patterncontentunits patterntransform patternunits pointsatx pointsaty pointsatz preservealpha primitiveunits refx refy repeatcount repeatdur requiredextensions requiredfeatures silmaril softquad specularconstant specularexponent startoffset stddeviation stitchtiles surfacescale systemlanguage tablevalues targetx targety textlength viewbox viewtarget webtechs writingsuggestions xchannelselector ychannelselector";

const EXPORT_NAMES = [
	"HTML_ATTRIBUTES",
	"HTML_ELEMENTS",
	"BOOLEAN_ATTRIBUTES",
	"COMMA_LIST_ATTRIBUTES",
	"DOM_TOKEN_LIST_ATTRIBUTES",
	"INTEGER_ATTRIBUTES",
	"BODY_START_KEPT_BEFORE",
	"EMPTY_METADATA_ELEMENTS",
	"ENUMERATED_ATTRIBUTE_NAMES",
	"EVENT_HANDLER_ATTRIBUTES",
	"REWRITABLE_ATTRIBUTES",
	"OPTIONAL_END_TAG_AT_END",
	"OPTIONAL_END_TAG_FOLLOWERS",
	"OPTIONAL_END_TAG_UNLESS_TRAILING_NODE",
	"P_FOLLOWED_BY",
	"P_ENDS_ON_PARENT_END_TAG",
	"SIGNED_INTEGER_ATTRIBUTES",
	"SRCSET_ATTRIBUTES",
	"TOKEN_LIST_ATTRIBUTES",
	"URL_ATTRIBUTES",
	...PARSER_TABLES.map(([name]) => name)
].sort();

const source = `/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/
"use strict";

// GENERATED by tooling/generate-html-data.js — do not edit.
// cspell:ignore ${CSPELL_IGNORE} ${eventHandlers
	.map(([name]) => name)
	.join(" ")}
// Reflected-attribute tables from ${REFLECT_SOURCE}; everything else is the
// generator's SUPPLEMENT, which carries the spec facts no dataset states.

/**
 * Element names defined by the HTML specification, including obsolete ones.
 * @type {Set<string>}
 */
const HTML_ELEMENTS = ${setLiteral(
	htmlElements.elements.map((element) => element.name)
)};

/**
 * Known HTML attribute names and their element scopes, from reflection and
 * the content attributes without a reflecting member.
 * @type {Map<string, Set<string> | null>}
 */
const HTML_ATTRIBUTES = ${mapLiteral(
	[...attributes].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
)};

/**
 * An "adjust … name" table: each name under the lowercase spelling the tokenizer
 * hands over, which is that name lowercased — so only the names are stated and
 * no key can drift from the value it maps to. Null-prototype, so a name like
 * \`constructor\` is a miss rather than a hit.
 * @param {string[]} names the adjusted names
 * @returns {Record<string, string>} the table
 */
const adjusted = (names) => {
	/** @type {Record<string, string>} */
	const table = Object.create(null);
	for (const name of names) table[name.toLowerCase()] = name;
	return table;
};

/**
 * §13.1.2.4: the elements a \`<p>\` end tag may be omitted in front of.
 * @type {Set<string>}
 */
const P_FOLLOWED_BY = ${setLiteral(P_FOLLOWED_BY)};

/**
 * §13.1.2.4: the element names whose end tag may be omitted when the next
 * sibling is one of the mapped names. \`<html>\`, \`<head>\` and \`<body>\` are
 * deliberately absent — their end tags are omissible too, but non-browser
 * consumers routinely mis-parse a document that is missing them.
 * @type {Map<string, Set<string>>}
 */
const OPTIONAL_END_TAG_FOLLOWERS = new Map([${OPTIONAL_END_TAG_FOLLOWERS.map(
	([name, followers]) =>
		`["${name}", ${
			followers === "p" ? "P_FOLLOWED_BY" : setLiteral(followers)
		}]`
).join(", ")}]);

/**
 * §13.1.2.4: the elements whose end tag may be omitted unless ASCII whitespace
 * or a comment follows. A different condition from the follower-set rule above:
 * what closes these is the insertion mode, whatever the next element is, so only
 * a node that would move inside them keeps the tag.
 * @type {Set<string>}
 */
const OPTIONAL_END_TAG_UNLESS_TRAILING_NODE = ${setLiteral(
	OPTIONAL_END_TAG_UNLESS_TRAILING_NODE
)};

/**
 * The subset of \`OPTIONAL_END_TAG_FOLLOWERS\` that may also drop the end tag with
 * nothing left in the parent. \`<dt>\` and \`<thead>\` are absent: the spec gives
 * them no such clause.
 * @type {Set<string>}
 */
const OPTIONAL_END_TAG_AT_END = ${setLiteral(OPTIONAL_END_TAG_AT_END)};

/**
 * Every attribute name a value rewrite can act on. One miss here rules an
 * attribute out of the whole chain, which is what most of them are.
 * @type {Set<string>}
 */
const REWRITABLE_ATTRIBUTES = ${setLiteral(REWRITABLE_ATTRIBUTE_NAMES)};

/**
 * Every name \`ENUMERATED_KEYWORDS\` scopes, whatever the element. One miss here
 * rules an attribute out, which is what keeps the enumerated fold off the cost
 * of every attribute that enumerates nothing.
 * @type {Set<string>}
 */
const ENUMERATED_ATTRIBUTE_NAMES = ${setLiteral(ENUMERATED_ATTRIBUTE_NAMES)};

/**
 * A void element that belongs in the head: with no attributes it states nothing,
 * so \`removeEmptyElements\` may drop it even though every other void element is
 * kept. Derived as the head elements that are also void.
 * @type {Set<string>}
 */
const EMPTY_METADATA_ELEMENTS = ${setLiteral(EMPTY_METADATA_ELEMENTS)};

/**
 * §13.1.2.4: the elements that keep a \`<body>\` start tag when the body opens
 * with one — the parser reads them as head content and would move them out of
 * the body once the tag goes.
 * @type {Set<string>}
 */
const BODY_START_KEPT_BEFORE = ${setLiteral(BODY_START_KEPT_BEFORE)};

/**
 * Parents whose own end tag generates implied end tags, so a trailing \`</p>\`
 * inside one is closed by it and can be left out (§13.2.6.4.7). Listed rather
 * than excluded: an end tag not named here is "any other end tag", which a
 * special element on the stack makes the parser ignore — so anything unknown,
 * a custom element included, keeps its \`</p>\`.
 * @type {Set<string>}
 */
const P_ENDS_ON_PARENT_END_TAG = ${setLiteral(P_ENDS_ON_PARENT_END_TAG)};

/**
 * §2.4.2 boolean attributes, mapped to the elements each one is boolean *on*
 * (\`null\` = a global attribute). Elsewhere the same name is an ordinary
 * attribute whose value a script may read.
 * @type {Map<string, Set<string> | null>}
 */
const BOOLEAN_ATTRIBUTES = ${mapLiteral(booleans)};

/**
 * The attributes whose value is a srcset (WHATWG "parse a srcset attribute").
 * @type {Set<string>}
 */
const SRCSET_ATTRIBUTES = ${setLiteral(SRCSET_ATTRIBUTES)};

/**
 * The attributes whose value is an ASCII-whitespace-separated token list, mapped
 * to the elements they are one on (\`null\` = a global attribute), so collapsing
 * the separators keeps the set the DOM reads. The element matters: \`for\` is a
 * token list on \`<output>\` but one id on \`<label>\`, and an id may contain a
 * space; \`sizes\` is one on \`<link>\` but a source-size list on \`<img>\`.
 * @type {Map<string, Set<string> | null>}
 */
const TOKEN_LIST_ATTRIBUTES = ${mapLiteral(tokenLists)};

/**
 * The token lists reflected as a \`DOMTokenList\`, which is an ordered *set* — a
 * repeated token was never a second token, so dropping it changes nothing the
 * DOM reads. The rest are read back as written, and \`ping\` sends one request
 * per token, so a repeat there is not the printer's to drop.
 * @type {Set<string>}
 */
const DOM_TOKEN_LIST_ATTRIBUTES = ${setLiteral(domTokenLists)};

/**
 * Attributes parsed as a URL, mapped to the elements they are one on. The URL
 * parser strips leading and trailing C0 controls and spaces, so trimming the
 * ASCII whitespace among them resolves to the same URL.
 * @type {Map<string, Set<string> | null>}
 */
const URL_ATTRIBUTES = ${mapLiteral(urls)};

/**
 * Attributes parsed with the integer rules, mapped to the elements they are one
 * on (\`null\` = a global attribute). Those rules skip leading whitespace and
 * stop at the first non-digit, so trimming and dropping leading zeros parse the
 * same. \`width\` / \`height\` are absent on \`<td>\` and \`<table>\`, where the
 * legacy dimension grammar also admits a percentage.
 * @type {Map<string, Set<string> | null>}
 */
const INTEGER_ATTRIBUTES = ${mapLiteral(integers)};

/**
 * The subset of \`INTEGER_ATTRIBUTES\` parsed with the "rules for parsing
 * integers" rather than the non-negative ones — only those accept a \`+\` or
 * \`-\`, so elsewhere a signed value does not parse at all and has to stand.
 * @type {Set<string>}
 */
const SIGNED_INTEGER_ATTRIBUTES = ${setLiteral(signed)};

/**
 * Attributes whose value is a comma-separated list, so the whitespace around
 * each comma and around the ends carries nothing. Whitespace *inside* an item is
 * never dropped: it belongs to the token \`accept\` keeps, separates numbers in
 * \`coords\`, and carries the media condition in \`sizes\`.
 * @type {Set<string>}
 */
const COMMA_LIST_ATTRIBUTES = ${setLiteral(COMMA_LIST_ATTRIBUTES)};

/**
 * Event handler content attributes, mapped to the elements each is one on
 * (\`null\` = a global attribute). Elsewhere the same name is an ordinary
 * attribute holding text — \`onunload\` is a handler on \`<body>\` and data on a
 * \`<div>\` — so the value is only read as JavaScript where the table says it is.
 * @type {Map<string, Set<string> | null>}
 */
const EVENT_HANDLER_ATTRIBUTES = ${mapLiteral(eventHandlers)};

${PARSER_TABLES.map(parserTable).join("\n")}
${EXPORT_NAMES.map((name) => `module.exports.${name} = ${name};`).join("\n")}
`;

const summary = `${SOURCE_VERSIONS}; ${booleans.length} boolean, ${urls.length} url, ${integers.length} integer (${signed.length} signed), ${tokenLists.length} token-list, ${eventHandlers.length} event-handler attributes`;

// Tolerate both LF and CRLF so `check` mode doesn't false-fail on a Windows
// checkout where git normalized the line endings.
const REGION_REGEXP =
	/\/\/ #region html entities\r?\n[\s\S]+?\/\/ #endregion\r?\n/;

/**
 * Spell the entity table as an object literal. `JSON.stringify` would leave a
 * U+2028 or U+2029 raw, and both end a JS string literal though not a JSON one.
 * @param {Record<string, string>} map entity name to the characters it names
 * @returns {string} the literal, on one line
 */
const entityLiteral = (map) =>
	`{${Object.keys(map)
		.map(
			(name) =>
				`${toJsStringLiteral(name)}:${toJsStringLiteral(map[name]).replace(
					/\u00A0/g,
					"\\u{A0}"
				)}`
		)
		.join(",")}}`;

/**
 * Render the `// #region html entities` block. The table is emitted as a
 * single-line frozen object literal so the engine builds it once at load.
 * @param {Record<string, { characters: string }>} entities the WHATWG table
 * @returns {string} the block, newline-terminated
 */
const renderEntities = (entities) => {
	/** @type {Record<string, string>} */
	const map = {};
	// Sorted so the emitted literal is deterministic.
	for (const name of Object.keys(entities).sort()) {
		map[name.slice(1)] = entities[name].characters;
	}
	return `// #region html entities
// Auto-generated by \`tooling/generate-html-data.js\` from
// \`tooling/html-entities.json\` — run \`yarn fix:special\` to refresh.

// WHATWG named character references, keyed without the leading \`&\`: the keys
// that do not end in \`;\` are the legacy names matching unterminated.

// Null-prototype, so \`&toString;\` cannot reach an inherited \`Object.prototype\`
// key and read back as a matched reference.

/** @type {Readonly<Record<string, string>>} */
// prettier-ignore
// cspell:disable-next-line
const HTML_ENTITIES = Object.freeze(Object.assign(Object.create(null), ${entityLiteral(
		map
	)}));
// #endregion
`;
};

/**
 * Render CommonMark's semicolon-terminated subset of the WHATWG table.
 * @param {Record<string, { characters: string }>} entities the WHATWG table
 * @returns {string} the module source
 */
const renderMarkdownEntities = (entities) => {
	/** @type {Record<string, string>} */
	const map = {};
	for (const name of Object.keys(entities).sort()) {
		if (name.endsWith(";")) map[name.slice(1)] = entities[name].characters;
	}
	return `/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Auto-generated by \`tooling/generate-html-data.js\` from
// \`tooling/html-entities.json\` — run \`yarn fix:special\` to refresh.
// CommonMark requires the trailing \`;\` on every named reference.

/** @type {Readonly<Record<string, string>>} */
const NAMED_ENTITIES = Object.freeze(Object.assign(Object.create(null), ${entityLiteral(map)}));

module.exports.NAMED_ENTITIES = NAMED_ENTITIES;
`;
};

/**
 * Write one output, or report it stale. Returns whether it is now in sync.
 * @param {string} file the file to write
 * @param {string} next what the generator built
 * @param {string} label how it is named in the log
 * @param {string=} note extra detail for the log line
 * @returns {boolean} true unless a check-mode run found it stale
 */
const settle = (file, next, label, note) => {
	const current = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
	if (current === next) {
		process.stdout.write(`${label} is up to date${note ? ` (${note})` : ""}\n`);
		return true;
	}
	if (write) {
		fs.writeFileSync(file, next);
		process.stdout.write(`${label} updated${note ? ` (${note})` : ""}\n`);
		return true;
	}
	process.stdout.write(`${label} is out of date — run \`yarn fix:special\`\n`);
	return false;
};

/**
 * Refresh the vendored entity table, then emit the HTML and Markdown outputs.
 * @returns {Promise<void>} when all have been written or reported
 */
const main = async () => {
	if (fetchSource) {
		let body;
		try {
			body = await fetchUrl(ENTITIES_URL);
		} catch (_err) {
			body = await fetchUrl(ENTITIES_FALLBACK_URL);
		}
		fs.writeFileSync(
			ENTITIES_PATH,
			`${JSON.stringify(JSON.parse(body), null, 2)}\n`
		);
		process.stdout.write("tooling/html-entities.json refreshed\n");
	}

	// Formatted here rather than left to `yarn fmt`, so the comparison is
	// against what the repo actually checks in.
	const config = await prettier.resolveConfig(TARGET);
	const data = await prettier.format(toLatin1Source(source), {
		...config,
		filepath: TARGET
	});

	// The vendored WHATWG `entities.json`, keyed by name; only `characters` is read.
	/** @type {Record<string, { characters: string }>} */
	const entities = JSON.parse(fs.readFileSync(ENTITIES_PATH, "utf8"));
	const syntax = fs.readFileSync(SYNTAX_TARGET, "utf8");
	if (!REGION_REGEXP.test(syntax)) {
		throw new Error(
			`Could not find the \`// #region html entities\` block in ${SYNTAX_TARGET}`
		);
	}
	// Keep the file's own EOL style, so writing the region cannot mix endings.
	const eol = syntax.includes("\r\n") ? "\r\n" : "\n";
	const nextSyntax = syntax.replace(
		REGION_REGEXP,
		toLatin1Source(renderEntities(entities)).replace(/\n/g, eol)
	);
	const markdown = await prettier.format(
		toLatin1Source(renderMarkdownEntities(entities)),
		{ ...config, filepath: MARKDOWN_TARGET }
	);

	const ok = [
		settle(TARGET, data, "lib/html/data.js", summary),
		settle(
			SYNTAX_TARGET,
			nextSyntax,
			"lib/html/syntax-tokenizer.js entities",
			`${Object.keys(entities).length} entities`
		),
		settle(MARKDOWN_TARGET, markdown, "lib/markdown/data.js")
	];
	if (ok.includes(false)) process.exitCode = 1;
};

main().catch(
	/**
	 * @template T
	 * @param {T} err what it rejected with
	 */
	(err) => {
		throw err;
	}
);
