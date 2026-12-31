/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore DEFNODE, PUNC, argnames, bcatch, bfinally, argname, thedef, Defun, Funarg, funarg, serviceworker

const fs = require("fs");
const path = require("path");
const acorn = require("acorn");

/** @import { SupportStatement as BcdSupport, CompatStatement as BcdCompat, MetaBlock } from "@mdn/browser-compat-data" */
/** @typedef {{ [name: string]: { __compat: BcdCompat } }} BcdMembers */
/** @typedef {{ [name: string]: BcdTree }} BcdTree */

// `require()` returns the package's `data.json` itself, while its `require.d.ts`
// declares that table as a default export, so it is read as the JSON it is —
// the parts read here, where every built-in and member carries its own row.
/** @type {{ javascript: { builtins: { [name: string]: { __compat: BcdCompat } & BcdMembers } }, api: { [name: string]: { __compat?: BcdCompat } & BcdMembers }, css: { properties: { [name: string]: { __compat?: BcdCompat } } }, webextensions: { api: BcdTree }, __meta: MetaBlock }} */
const bcd = JSON.parse(
	fs.readFileSync(require.resolve("@mdn/browser-compat-data"), "utf8")
);

const DATA_TARGET = path.resolve(__dirname, "../lib/javascript/data.js");
const PRINTER_DATA_TARGET = path.resolve(
	__dirname,
	"../lib/javascript/syntax-printer-data.js"
);
const FIELD_GOALS_TARGET = path.resolve(
	__dirname,
	"../lib/javascript/field-goals.js"
);
const TYPESCRIPT_DATA_TARGET = path.resolve(
	__dirname,
	"../lib/javascript/typescript-data.js"
);
const JSX_DATA_TARGET = path.resolve(
	__dirname,
	"../lib/javascript/jsx-data.js"
);
const TYPESCRIPT_ESTREE_TARGET = path.resolve(
	__dirname,
	"../declarations/TypeScriptEstree.ts"
);
const PARSE_ERROR_CODES_TARGET = path.resolve(
	__dirname,
	"../lib/javascript/parse-error-codes.js"
);

// The largest code point Unicode defines, and the first one above the BMP.
const MAX_CODE_POINT = 0x10ffff;
const FIRST_ASTRAL = 0x10000;

/**
 * Run-length encode the code points a predicate accepts, as alternating
 * gap-since-the-previous-range and range-length pairs.
 * @param {(code: number) => boolean} accepts the classification to encode
 * @param {number} from first code point to ask about
 * @param {number} to last code point to ask about
 * @returns {number[]} the encoded ranges
 */
const encodeRanges = (accepts, from, to) => {
	/** @type {number[]} */
	const encoded = [];
	let previousEnd = from;
	let code = from;
	while (code <= to) {
		if (!accepts(code)) {
			code++;
			continue;
		}
		const start = code;
		while (code <= to && accepts(code)) code++;
		encoded.push(start - previousEnd, code - start);
		previousEnd = code;
	}
	return encoded;
};

/**
 * The identifier tables acorn pins, read back through its own predicates so a
 * bump of the dependency is what moves them.
 * @returns {{ start: number[], part: number[], astralStart: number[], astralPart: number[] }} the encoded tables
 */
const collectIdentifierTables = () => {
	// acorn exports the predicates at runtime but leaves them out of its types.
	const { isIdentifierStart, isIdentifierChar } =
		/** @type {typeof acorn & { isIdentifierStart: (code: number, astral?: boolean) => boolean, isIdentifierChar: (code: number, astral?: boolean) => boolean }} */ (
			acorn
		);
	return {
		start: encodeRanges((code) => isIdentifierStart(code, false), 0x80, 0xffff),
		part: encodeRanges((code) => isIdentifierChar(code, false), 0x80, 0xffff),
		astralStart: encodeRanges(
			(code) => isIdentifierStart(code, true),
			FIRST_ASTRAL,
			MAX_CODE_POINT
		),
		astralPart: encodeRanges(
			(code) => isIdentifierChar(code, true),
			FIRST_ASTRAL,
			MAX_CODE_POINT
		)
	};
};

/**
 * The identifier tables the printer writes unescaped, frozen at Unicode 8.0 so
 * its output parses in older engines: that version's `ID_Start` and
 * `ID_Continue`, with the code points ECMAScript adds to each.
 * @returns {{ start: number[], part: number[] }} the encoded tables
 */
const collectNarrowIdentifierTables = () => {
	/**
	 * @param {string} property the binary property
	 * @param {number[]} added the code points ECMAScript adds to it
	 * @returns {number[]} the encoded table
	 */
	const read = (property, added) => {
		const { default: codes } = /** @type {{ default: number[] }} */ (
			require(
				`@unicode/unicode-8.0.0/Binary_Property/${property}/code-points.mjs`
			)
		);

		const accepted = new Set([...codes, ...added]);
		return encodeRanges((code) => accepted.has(code), 0, MAX_CODE_POINT);
	};
	return {
		// IdentifierStartChar adds `$` and `_`.
		start: read("ID_Start", [0x24, 0x5f]),
		// IdentifierPartChar adds `$`, U+200C and U+200D.
		part: read("ID_Continue", [0x24, 0x200c, 0x200d])
	};
};

// The `var` block in acorn's bundle that states the Unicode property names each
// ECMAScript edition accepts, which nothing exports.
const PROPERTY_BLOCK_START = "var scriptValuesAddedInUnicode";
const PROPERTY_BLOCK_END = "var data = {}";

/** @typedef {{ binary: Record<string, string>, binaryOfStrings: Record<string, string>, generalCategory: string, script: Record<string, string> }} UnicodePropertyTables */

/**
 * The per-edition Unicode property names, read out of acorn's own bundle: the
 * spec pins them by edition, so no dataset states them and the dependency is
 * the only place they are already written down.
 * @returns {UnicodePropertyTables} the tables
 */
const collectUnicodeProperties = () => {
	const bundle = fs.readFileSync(
		path.join(path.dirname(require.resolve("acorn")), "acorn.js"),
		"utf8"
	);
	const from = bundle.indexOf(PROPERTY_BLOCK_START);
	const to = bundle.indexOf(PROPERTY_BLOCK_END, from);
	if (from === -1 || to === -1) {
		throw new Error(
			"acorn no longer states its Unicode property tables where this generator reads them"
		);
	}
	const block = bundle.slice(from, to);
	// The block declares exactly the four tables the body hands back.
	const read = /** @type {() => UnicodePropertyTables} */ (
		// eslint-disable-next-line no-new-func
		new Function(
			`${block}
		return {
			binary: unicodeBinaryProperties,
			binaryOfStrings: unicodeBinaryPropertiesOfStrings,
			generalCategory: unicodeGeneralCategoryValues,
			script: unicodeScriptValues
		};`
		)
	);
	const tables = read();
	for (const edition of [9, 10, 11, 12, 13, 14]) {
		if (
			typeof tables.binary[edition] !== "string" ||
			typeof tables.script[edition] !== "string"
		) {
			throw new Error(
				`acorn states no Unicode properties for edition ${edition}`
			);
		}
	}
	return tables;
};

/** @typedef {"sloppy" | number} NativeCondition */
/** @typedef {string | { name: string, when: NativeCondition[] }} NativeName */
/** @typedef {{ when?: NativeCondition[], names: NativeName[] }} NativeGroup */

// The globals whose read runs nothing and never throws. Each is gated on the
// edition TypeScript's lib files declare it in; the host's timers and
// `console`, which no edition declares, are gated on nothing.
const PURE_ACCESS_GLOBALS =
	"Array Boolean clearInterval clearTimeout console Date decodeURI decodeURIComponent encodeURI encodeURIComponent Error escape eval EvalError fetch Function globalThis isFinite isNaN JSON Math Number parseFloat parseInt RangeError ReferenceError RegExp Object setInterval setTimeout String SyntaxError TypeError unescape URIError".split(
		" "
	);
const HOST_PURE_ACCESS_GLOBALS = [
	"clearInterval",
	"clearTimeout",
	"console",
	"fetch",
	"setInterval",
	"setTimeout"
];

// The globals a call or `new` of runs nothing with any argument but one that
// converts itself, and the further ones the `unsafe` option adds, which throw
// on some arguments, as `decodeURI("%")` or `new WeakMap([1])`.
const PURE_FUNCTIONS = {
	safe: "Array ArrayBuffer BigInt BigInt64Array BigUint64Array Boolean Date Error escape EvalError FinalizationRegistry Float16Array Float32Array Float64Array Int16Array Int32Array Int8Array isFinite isNaN Iterator Map Number parseFloat parseInt Promise Proxy RangeError ReferenceError Set String Symbol SyntaxError TypeError Uint16Array Uint32Array Uint8Array Uint8ClampedArray URIError",
	unsafe:
		"AggregateError decodeURI decodeURIComponent encodeURI encodeURIComponent RegExp unescape WeakMap WeakRef WeakSet"
};

// The statics a call of runs nothing, by owner, the same way. An owner listed
// in `unsafeOwners` gates its whole group on `unsafe`.
/** @type {{ safe: Record<string, string>, unsafe: Record<string, string>, unsafeOwners: string }} */
const PURE_STATIC_FUNCTIONS = {
	safe: {
		Array: "isArray of",
		ArrayBuffer: "isView",
		BigInt64Array: "of",
		BigUint64Array: "of",
		Date: "now parse UTC",
		Error: "isError",
		Float16Array: "of",
		Float32Array: "of",
		Float64Array: "of",
		Int16Array: "of",
		Int32Array: "of",
		Int8Array: "of",
		Math: "abs acos acosh asin asinh atan atan2 atanh cbrt ceil clz32 cos cosh exp expm1 floor f16round fround hypot imul log log10 log1p log2 max min pow round sign sin sinh sqrt tan tanh trunc random",
		Number: "isFinite isInteger isSafeInteger isNaN parseFloat parseInt",
		Object: "is isExtensible isFrozen isSealed",
		Promise: "withResolvers",
		String: "fromCharCode",
		Uint16Array: "of",
		Uint32Array: "of",
		Uint8Array: "of",
		Uint8ClampedArray: "of",
		Symbol: "for"
	},
	unsafe: {
		BigInt: "asIntN asUintN",
		Object:
			"create getOwnPropertyDescriptor getOwnPropertyDescriptors getOwnPropertyNames getOwnPropertySymbols getPrototypeOf hasOwn keys",
		Proxy: "revocable",
		Reflect: "has isExtensible ownKeys",
		RegExp: "escape",
		String: "fromCodePoint"
	},
	unsafeOwners:
		"BigInt64Array BigUint64Array Float16Array Float32Array Float64Array Int16Array Int32Array Int8Array"
};

// The constructors whose first argument is iterated, read as a length or an
// array buffer, or, alone, read as a length: a call of them with another
// argument than these take may throw.
const ARGUMENT_KINDS = {
	NATIVE_ARG1_IS_ITERABLE: "Map Set WeakMap WeakSet",
	NATIVE_ARG1_IS_RANGE_OR_ITERABLE:
		"ArrayBuffer Float32Array Float64Array Int16Array Int32Array Int8Array Uint16Array Uint32Array Uint8Array Uint8ClampedArray",
	NATIVE_LONE_ARG_IS_RANGE: "Array"
};

// Editions TypeScript's lib files can't give, each with why.
/** @type {Record<string, { edition: number, reason: string }>} */
const EDITION_OVERRIDES = {
	globalThis: {
		edition: 2020,
		reason: "TypeScript declares it in no lib file"
	},
	"Object.keys": {
		edition: 2015,
		reason: "ES5's throws on a primitive, which ES2015's converts"
	}
};

/**
 * Called for each name a lib file declares.
 * @callback DeclareName
 * @param {string} name the declared name
 * @param {string=} key the global, static (`Owner.name`) or prototype (`Owner.prototype.name`) member it dates, if any
 * @returns {void}
 */

/** Static-only namespaces TypeScript types as an interface of their own name. */
const STATIC_INTERFACES = new Set(["Atomics", "JSON", "Math"]);

/**
 * The member key an interface's member dates: TypeScript types a static-only
 * namespace or a constructor's statics as an interface.
 * @param {string} namespace the dotted namespace of the interface
 * @param {string} name the interface's name
 * @param {string} member the member's name
 * @returns {string} the member's key
 */
const interfaceMemberKey = (namespace, name, member) => {
	const isStatic = name.endsWith("Constructor") || STATIC_INTERFACES.has(name);
	return `${namespace}${name.replace(/Constructor$/, "")}.${isStatic ? "" : "prototype."}${member}`;
};

/**
 * Reads a lib file's declarations.
 * @param {import("typescript/sync").API} api a TypeScript API client
 * @param {string} fileName the lib file's name
 * @param {string} text its source
 * @param {DeclareName} declare called for each declared name
 * @returns {void}
 */
const readLibFile = (api, fileName, text, declare) => {
	const is = require("typescript/ast/is");
	const { getNameOfDeclaration } = require("typescript/ast/utils");

	/**
	 * @param {import("typescript/ast").Node} node a node of the file
	 * @param {string} namespace the dotted namespace it is declared in
	 * @returns {void}
	 */
	const visit = (node, namespace) => {
		if (is.isModuleDeclaration(node) && is.isIdentifier(node.name)) {
			const name = node.name.text;
			declare(name, name === "global" ? undefined : namespace + name);
			if (node.body && is.isModuleBlock(node.body)) {
				const inner = name === "global" ? namespace : `${namespace}${name}.`;
				for (const statement of node.body.statements) {
					visit(statement, inner);
				}
			}
			return;
		}
		if (is.isInterfaceDeclaration(node)) {
			const name = node.name.text;
			declare(name);
			// Their keys are tag and event names, not properties.
			if (/(?:TagNameMap|EventMap)$/.test(name)) return;
			for (const member of node.members) {
				const memberName = getNameOfDeclaration(member);
				if (
					!memberName ||
					!(is.isIdentifier(memberName) || is.isStringLiteral(memberName))
				) {
					continue;
				}
				declare(
					memberName.text,
					interfaceMemberKey(namespace, name, memberName.text)
				);
			}
			return;
		}
		if (
			(is.isVariableDeclaration(node) ||
				is.isFunctionDeclaration(node) ||
				is.isClassDeclaration(node)) &&
			node.name &&
			is.isIdentifier(node.name)
		) {
			declare(node.name.text, namespace + node.name.text);
		}
		if (
			(is.isPropertySignatureDeclaration(node) ||
				is.isPropertyDeclaration(node) ||
				is.isMethodSignatureDeclaration(node) ||
				is.isMethodDeclaration(node) ||
				is.isGetAccessorDeclaration(node) ||
				is.isSetAccessorDeclaration(node)) &&
			(is.isIdentifier(node.name) || is.isStringLiteral(node.name))
		) {
			declare(node.name.text);
		}
		node.forEachChild((child) => {
			visit(child, namespace);
		});
	};
	const retained = api.createSourceFile(`/${fileName}`, text);
	try {
		visit(retained.sourceFile, "");
	} finally {
		retained.dispose();
	}
};

/** @type {{ names: Set<string>, editions: Map<string, number> } | undefined} */
let typeScriptLibs;

/**
 * Every name TypeScript's lib files declare, and the ECMAScript edition each
 * global, static and prototype member first appears in.
 * @returns {{ names: Set<string>, editions: Map<string, number> }} the names, and the editions by `Owner.name`, `Owner.prototype.name` or global name
 */
const collectTypeScriptLibs = () => {
	if (typeScriptLibs) return typeScriptLibs;

	// TypeScript 7 ships its lib files beside its binary, in the package of the
	// platform it runs on, which only `typescript` depends on.
	const directory = path.join(
		path.dirname(
			require.resolve(
				`@typescript/typescript-${process.platform}-${process.arch}/package.json`,
				{ paths: [path.dirname(require.resolve("typescript/package.json"))] }
			)
		),
		"lib"
	);
	const api = new (require("typescript/sync").API)({ cwd: directory });
	/** @type {Set<string>} */
	const names = new Set();
	/** @type {Map<string, number>} */
	const editions = new Map();
	try {
		for (const file of fs.readdirSync(directory).sort()) {
			// WSH's globals and the bundles of other files are no page's names.
			if (
				!/^lib\..+\.d\.ts$/.test(file) ||
				/^lib\.(?:decorators|scripthost)\b|\.full\./.test(file)
			) {
				continue;
			}
			const match = /^lib\.es(5|\d{4}|next)\b/.exec(file);
			const edition =
				match === null
					? undefined
					: match[1] === "next"
						? Infinity
						: Number(match[1]);
			/** @type {DeclareName} */
			const declare = (name, key) => {
				names.add(name);
				if (key === undefined || edition === undefined) return;
				const known = editions.get(key);
				if (known === undefined || known > edition) editions.set(key, edition);
			};
			const text = fs.readFileSync(path.join(directory, file), "utf8");
			readLibFile(api, file, text, declare);
		}
	} finally {
		api.close();
	}
	return (typeScriptLibs = { names, editions });
};

/**
 * The ECMAScript edition a built-in first appears in.
 * @param {string} key a global name, or a static as `Owner.name`
 * @returns {number} the edition, 5 for ES5 or earlier
 */
const builtInEdition = (key) => {
	const declared = collectTypeScriptLibs().editions.get(key);
	const override = EDITION_OVERRIDES[key];
	if (override !== undefined) {
		if (
			declared !== undefined &&
			declared !== Infinity &&
			declared >= override.edition
		) {
			throw new Error(
				`TypeScript now dates ${key} to ES${declared}: remove it from EDITION_OVERRIDES`
			);
		}
		return override.edition;
	}
	if (declared === undefined || declared === Infinity) {
		throw new Error(
			`TypeScript's lib files date no edition to ${key}: add it to EDITION_OVERRIDES`
		);
	}
	return declared;
};

/**
 * @param {string} owner a global
 * @param {string} name a static of it
 * @returns {void}
 */
const assertStaticInBcd = (owner, name) => {
	const builtins = bcd.javascript.builtins;
	// BCD files the statics every typed array inherits under `TypedArray`.
	const entry =
		builtins[owner][name] ||
		(/^(?:Big)?(?:Int|Uint|Float)\d+(?:Clamped)?Array$/.test(owner)
			? builtins.TypedArray[name]
			: undefined);
	const compat = entry && entry.__compat;
	if (!compat || /\.prototype[.-]|-instances-/i.test(String(compat.spec_url))) {
		throw new Error(`BCD lists no static ${owner}.${name}`);
	}
};

/**
 * @param {string} name a global
 * @returns {void}
 */
const assertGlobalInBcd = (name) => {
	const tree = HOST_PURE_ACCESS_GLOBALS.includes(name)
		? bcd.api
		: bcd.javascript.builtins;
	if (!tree[name]) throw new Error(`BCD lists no global ${name}`);
};

/**
 * @param {string} names space-separated names
 * @returns {string[]} the names, none for an empty string
 */
const splitNames = (names) => (names === "" ? [] : names.split(" "));

/**
 * The tables the printer reads to decide which globals and calls of built-ins
 * run nothing, each name with the edition it needs and whether only the
 * `unsafe` option allows it.
 * @returns {Record<string, NativeName[] | string[] | Record<string, NativeGroup>>} each table by its constant
 */
const collectNativeObjects = () => {
	/**
	 * @param {string} name a global
	 * @param {boolean} unsafe whether only `unsafe` allows it
	 * @returns {NativeName} the name, with its conditions
	 */
	const gateGlobal = (name, unsafe) => {
		assertGlobalInBcd(name);
		const edition = HOST_PURE_ACCESS_GLOBALS.includes(name)
			? 5
			: builtInEdition(name);
		/** @type {NativeCondition[]} */
		const when = unsafe ? ["sloppy"] : [];
		if (edition > 5) when.push(edition);
		return when.length === 0 ? name : { name, when };
	};
	/** @type {(entry: NativeName) => string} */
	const nameOf = (entry) => (typeof entry === "string" ? entry : entry.name);
	/**
	 * @param {NativeName[]} names the names
	 * @returns {NativeName[]} them, sorted as their names are
	 */
	const sortNames = (names) =>
		names.sort((a, b) => (nameOf(a) < nameOf(b) ? -1 : 1));

	const functions = sortNames([
		...splitNames(PURE_FUNCTIONS.safe).map((name) => gateGlobal(name, false)),
		...splitNames(PURE_FUNCTIONS.unsafe).map((name) => gateGlobal(name, true))
	]);
	const unsafeOwners = splitNames(PURE_STATIC_FUNCTIONS.unsafeOwners);
	/** @type {Record<string, NativeGroup>} */
	const statics = {};
	const owners = new Set([
		...Object.keys(PURE_STATIC_FUNCTIONS.safe),
		...Object.keys(PURE_STATIC_FUNCTIONS.unsafe)
	]);
	for (const owner of [...owners].sort()) {
		assertGlobalInBcd(owner);
		const ownerEdition = builtInEdition(owner);
		/** @type {NativeCondition[]} */
		const when = unsafeOwners.includes(owner) ? ["sloppy"] : [];
		if (ownerEdition > 5) when.push(ownerEdition);
		/**
		 * @param {string} name a static
		 * @param {boolean} unsafe whether only `unsafe` allows it
		 * @returns {NativeName} the name, with its conditions
		 */
		const gateStatic = (name, unsafe) => {
			assertStaticInBcd(owner, name);
			// A member carries its owner's edition too, as the printer's
			// `readsNativeStatic` reads a member's conditions alone.
			const edition = Math.max(
				ownerEdition,
				builtInEdition(`${owner}.${name}`)
			);
			/** @type {NativeCondition[]} */
			const nameWhen = unsafe ? ["sloppy"] : [];
			if (edition > 5) nameWhen.push(edition);
			return nameWhen.length === 0 ? name : { name, when: nameWhen };
		};
		const names = sortNames([
			...splitNames(PURE_STATIC_FUNCTIONS.safe[owner] || "").map((name) =>
				gateStatic(name, false)
			),
			...splitNames(PURE_STATIC_FUNCTIONS.unsafe[owner] || "").map((name) =>
				gateStatic(name, true)
			)
		]);
		statics[owner] = when.length === 0 ? { names } : { when, names };
	}
	/** @type {Record<string, NativeName[] | string[] | Record<string, NativeGroup>>} */
	const tables = {
		NATIVE_PURE_ACCESS_GLOBALS: sortNames(
			PURE_ACCESS_GLOBALS.map((name) => gateGlobal(name, false))
		),
		NATIVE_PURE_FUNCTIONS: functions,
		NATIVE_PURE_STATIC_FUNCTIONS: statics
	};
	for (const [constant, names] of Object.entries(ARGUMENT_KINDS)) {
		for (const name of splitNames(names)) {
			if (functions.every((entry) => nameOf(entry) !== name)) {
				throw new Error(
					`${constant} lists ${name}, which PURE_FUNCTIONS lacks`
				);
			}
		}
		tables[constant] = splitNames(names);
	}
	return tables;
};

/**
 * The native-object tables, as a section of the data module.
 * @returns {string} its source
 */
const renderNativeObjects = () => {
	const tables = collectNativeObjects();
	const listType = '(string | { name: string, when: ("sloppy" | number)[] })[]';
	const sections = Object.keys(tables).map((constant) => {
		const table = tables[constant];
		const type = !Array.isArray(table)
			? `Record<string, { when?: ("sloppy" | number)[], names: ${listType} }>`
			: table.every((entry) => typeof entry === "string")
				? "string[]"
				: listType;
		return { constant, type, source: JSON.stringify(table) };
	});
	const properties = sections
		.map(({ constant, type }) => ` * @property {${type}} ${constant}`)
		.join("\n");
	return `
/**
 * @typedef {object} NativeObjectTables
${properties}
 */

// Which globals and built-in calls run nothing, each name with what it is gated
// on: "sloppy" is the \`unsafe\` option, a number N reads \`builtinsEcma >= N\`.
// Built on call, so the parser, which loads this module too, allocates none.
/**
 * @returns {NativeObjectTables} the tables, fresh on each call
 */
const nativeObjectTables = () => ({
${sections
	.map(({ constant, source }) => `\t${constant}: ${source}`)
	.join(",\n")}
});
`;
};

// The printer gives `??` its own precedence level. The loosest level comes first.
/** @type {Record<string, string[] | string[][]>} */
const PARSER_TABLES = {
	ALL_RESERVED_WORDS:
		"break case catch class const continue debugger default delete do else enum export extends false finally for function if implements import in instanceof interface let new null package private protected public return static super switch this throw true try typeof var void while with".split(
			" "
		),
	PRECEDENCE: [
		["||"],
		["??"],
		["&&"],
		["|"],
		["^"],
		["&"],
		["==", "===", "!=", "!=="],
		["<", ">", "<=", ">=", "in", "instanceof"],
		[">>", "<<", ">>>"],
		["+", "-"],
		["*", "/", "%"],
		["**"]
	]
};

// The properties a custom element's class defines for the browser to read,
// which the HTML standard names in prose, not in its IDL.
const CUSTOM_ELEMENT_PROPERTIES = [
	"adoptedCallback",
	"attributeChangedCallback",
	"connectedCallback",
	"connectedMoveCallback",
	"disabledFeatures",
	"disconnectedCallback",
	"formAssociated",
	"formAssociatedCallback",
	"formDisabledCallback",
	"formResetCallback",
	"formStateRestoreCallback",
	"observedAttributes"
];

// RegExp's legacy statics, which BCD files under their long names.
const REGEXP_LEGACY_STATICS = "$_ $& $+ $` $' $1 $2 $3 $4 $5 $6 $7 $8 $9";

/**
 * The name of the member a BCD entry documents: its key, or the code its
 * description names, as `<code>__proto__</code>` for `proto`.
 * @param {string} key the entry's key
 * @param {BcdCompat | undefined} compat its compat data, if it has any
 * @returns {string | undefined} the name, undefined for an event or a behavior
 */
const bcdMemberName = (key, compat) => {
	if (key.endsWith("_event")) return;
	const description = compat && compat.description;
	if (description === undefined) return key.replace(/_static$/, "");
	const match =
		/^<code>(?:[\w$]+\.)*(?:prototype\.)?([\w$]+)(?:\(\))?<\/code>$/.exec(
			description
		);
	return match ? match[1] : undefined;
};

/**
 * The names of the properties of every API a page or extension reaches, which
 * property mangling leaves alone unless told otherwise.
 * @returns {string[]} the names, sorted
 */
const collectDomProperties = () => {
	const webidl = require("webidl2");

	/** @type {Set<string>} */
	const names = new Set(collectTypeScriptLibs().names);
	const idlDirectory = path.dirname(
		require.resolve("@webref/idl/package.json")
	);
	for (const file of fs.readdirSync(idlDirectory).sort()) {
		if (!file.endsWith(".idl")) continue;
		const definitions = webidl.parse(
			fs.readFileSync(path.join(idlDirectory, file), "utf8")
		);
		for (const definition of definitions) {
			// A typedef, enum or callback names a type, never a property.
			if (
				"name" in definition &&
				definition.name &&
				!/^(?:typedef|enum|callback)$/.test(definition.type)
			) {
				names.add(definition.name);
			}
			if (!("members" in definition)) continue;
			for (const member of definition.members) {
				if ("name" in member && member.name) names.add(member.name);
			}
		}
	}
	/**
	 * Add a name BCD lists, and the prefixed and renamed forms browsers ship.
	 * @param {string} name an interface, global or member
	 * @param {BcdCompat | undefined} compat its compat data, if it has any
	 * @returns {void}
	 */
	const addBcdName = (name, compat) => {
		names.add(name);
		if (!compat) return;
		for (const statements of Object.values(compat.support)) {
			for (const statement of Array.isArray(statements)
				? statements
				: [statements]) {
				// `webkit` on `requestFullscreen` ships `webkitRequestFullscreen`.
				if (statement.prefix) {
					names.add(statement.prefix + name);
					names.add(statement.prefix + name[0].toUpperCase() + name.slice(1));
				}
				if (statement.alternative_name) {
					names.add(statement.alternative_name);
				}
			}
		}
	};
	for (const tree of [bcd.api, bcd.javascript.builtins]) {
		for (const owner of Object.keys(tree)) {
			addBcdName(owner, tree[owner].__compat);
			for (const key of Object.keys(tree[owner])) {
				if (key === "__compat") continue;
				const compat = tree[owner][key].__compat;
				const name = bcdMemberName(key, compat);
				if (name !== undefined) addBcdName(name, compat);
			}
		}
	}
	for (const name of REGEXP_LEGACY_STATICS.split(" ")) names.add(name);
	/**
	 * @param {BcdTree} tree a node of BCD's extension APIs
	 * @returns {void}
	 */
	const addExtensionNames = (tree) => {
		for (const key of Object.keys(tree)) {
			if (key === "__compat") continue;
			names.add(key.replace(/_static$/, ""));
			addExtensionNames(tree[key]);
		}
	};
	addExtensionNames(bcd.webextensions.api);
	/**
	 * @param {string} property a CSS property, maybe prefixed
	 * @returns {void}
	 */
	const addCssProperty = (property) => {
		names.add(property);
		const camel = property.replace(/-([a-z])/g, (_, letter) =>
			letter.toUpperCase()
		);
		names.add(camel);
		// A style object spells `-webkit-x` as `WebkitX` and as `webkitX`.
		if (property.startsWith("-")) {
			names.add(camel[0].toLowerCase() + camel.slice(1));
			names.add(camel[0].toUpperCase() + camel.slice(1));
		}
	};
	for (const property of Object.keys(bcd.css.properties)) {
		addCssProperty(property);
		const compat = bcd.css.properties[property].__compat;
		if (!compat) continue;
		for (const statements of Object.values(compat.support)) {
			for (const statement of Array.isArray(statements)
				? statements
				: [statements]) {
				if (statement.prefix) addCssProperty(statement.prefix + property);
				if (statement.alternative_name) {
					addCssProperty(statement.alternative_name);
				}
			}
		}
	}

	const globals = require("globals");

	for (const environment of [globals.browser, globals.webextensions]) {
		for (const name of Object.keys(environment)) names.add(name);
	}
	for (const name of CUSTOM_ELEMENT_PROPERTIES) names.add(name);
	return [...names].sort();
};

/**
 * The DOM's property names, as a section of the data module.
 * @returns {string} its source
 */
const renderDomProperties = () => {
	const names = collectDomProperties();
	for (const name of names) {
		if (/\s/.test(name)) {
			throw new Error(
				`DOM property name ${JSON.stringify(name)} holds a space`
			);
		}
	}
	return `
// The property names of every API a page or extension reaches, space separated.
/**
 * @returns {string[]} the names, fresh on each call
 */
const domProperties = () => ${JSON.stringify(names.join(" "))}.split(" ");
`;
};

// The built-ins `improve` evaluates on literals: `global`'s functions, `X`'s
// statics, `X.prototype`'s methods. Each exactly specified, reading only its
// receiver and arguments, and answering a primitive.
const FOLDED_BUILT_INS = {
	global: [
		"decodeURI",
		"decodeURIComponent",
		"encodeURI",
		"encodeURIComponent",
		"isFinite",
		"isNaN",
		"parseFloat",
		"parseInt"
	],
	Math: [
		"abs",
		"ceil",
		"clz32",
		"floor",
		"fround",
		"imul",
		"max",
		"min",
		"round",
		"sign",
		"sqrt",
		"trunc"
	],
	Number: [
		"isFinite",
		"isInteger",
		"isNaN",
		"isSafeInteger",
		"parseFloat",
		"parseInt"
	],
	"Boolean.prototype": ["toString", "valueOf"],
	"Number.prototype": [
		"toExponential",
		"toFixed",
		"toPrecision",
		"toString",
		"valueOf"
	],
	String: ["fromCharCode", "fromCodePoint"],
	"String.prototype": [
		"charAt",
		"charCodeAt",
		"codePointAt",
		"concat",
		"endsWith",
		"includes",
		"indexOf",
		"lastIndexOf",
		"normalize",
		"padEnd",
		"padStart",
		"repeat",
		"replace",
		"slice",
		"startsWith",
		"substr",
		"substring",
		"toLowerCase",
		"toString",
		"toUpperCase",
		"trim",
		"trimEnd",
		"trimStart",
		"valueOf"
	],
	Array: ["of"],
	"Array.prototype": ["concat", "join"]
};

// The edition each folded built-in came in after ECMAScript 5, which the
// printer folds only where `builtinsEcma` reaches it.
const FOLDED_FROM_EDITION = {
	2015: [
		"Array.of",
		"Math.clz32",
		"Math.fround",
		"Math.imul",
		"Math.sign",
		"Math.trunc",
		"Number.isFinite",
		"Number.isInteger",
		"Number.isNaN",
		"Number.isSafeInteger",
		"Number.parseFloat",
		"Number.parseInt",
		"String.fromCodePoint",
		"String.prototype.codePointAt",
		"String.prototype.endsWith",
		"String.prototype.includes",
		"String.prototype.normalize",
		"String.prototype.repeat",
		"String.prototype.startsWith"
	],
	2017: ["String.prototype.padEnd", "String.prototype.padStart"],
	2019: ["String.prototype.trimEnd", "String.prototype.trimStart"]
};

// Static values `improve` writes as the number they hold where that is shorter.
const FOLDED_CONSTANTS = {
	Number: ["NEGATIVE_INFINITY", "NaN", "POSITIVE_INFINITY"]
};

// Static values `improve` writes as a power of two, as `2**53-1`, from
// ECMAScript 2016: their digits are longer, or gzip worse, than their name.
/** @type {{ Number: ("EPSILON" | "MAX_SAFE_INTEGER" | "MIN_SAFE_INTEGER")[] }} */
const POWER_OF_TWO_CONSTANTS = {
	Number: ["EPSILON", "MAX_SAFE_INTEGER", "MIN_SAFE_INTEGER"]
};

// Methods whose answer for a string outside ASCII follows the engine's Unicode
// version, which the printer folds on ASCII strings only.
const UNICODE_DEPENDENT_METHODS = [
	"normalize",
	"toLowerCase",
	"toUpperCase",
	"trim",
	"trimEnd",
	"trimStart"
];

// String methods whose count or length argument sets their result's size,
// which the printer refuses past the call's own size before running them.
const SIZED_BY_ARGUMENT_METHODS = ["padEnd", "padStart", "repeat"];

// Constructors the spec has construct the same called without `new`, which
// `improve` calls so; `RegExp` only where it is passed no regular expression.
const CONSTRUCTED_WHEN_CALLED = [
	"AggregateError",
	"Array",
	"Error",
	"EvalError",
	"Function",
	"Object",
	"RangeError",
	"ReferenceError",
	"RegExp",
	"SyntaxError",
	"TypeError",
	"URIError"
];

// Every other member @mdn/browser-compat-data lists of `Math`, `Number`,
// `String`, `Array` and the global functions, by why it is not folded; one it
// starts listing fails generation until it is placed here or above.
const UNFOLDED_BUILT_INS = {
	"it is a value or a syntax feature, not a function": [
		"globalThis",
		"undefined",
		"Math.E",
		"Math.LN10",
		"Math.LN2",
		"Math.LOG10E",
		"Math.LOG2E",
		"Math.PI",
		"Math.SQRT1_2",
		"Math.SQRT2",
		"Number.MAX_VALUE",
		"Number.MIN_VALUE",
		"String.prototype.length",
		"String.unicode_code_point_escapes",
		"Array.prototype.length",
		"Array.@@species",
		"Array.prototype.@@unscopables"
	],
	"it runs code, or answers differently on each call": ["eval", "Math.random"],
	"the spec lets each engine approximate its answer": [
		"Math.acos",
		"Math.acosh",
		"Math.asin",
		"Math.asinh",
		"Math.atan",
		"Math.atan2",
		"Math.atanh",
		"Math.cbrt",
		"Math.cos",
		"Math.cosh",
		"Math.exp",
		"Math.expm1",
		"Math.hypot",
		"Math.log",
		"Math.log10",
		"Math.log1p",
		"Math.log2",
		"Math.pow",
		"Math.sin",
		"Math.sinh",
		"Math.tan",
		"Math.tanh"
	],
	"its answer reads the host's locale": [
		"Number.prototype.toLocaleString",
		"String.prototype.localeCompare",
		"String.prototype.toLocaleLowerCase",
		"String.prototype.toLocaleUpperCase",
		"Array.prototype.toLocaleString"
	],
	"the oldest Node webpack builds on lacks it, so folding it would tie the output to the build's Node":
		[
			"Math.f16round",
			"Math.sumPrecise",
			"String.prototype.at",
			"String.prototype.isWellFormed",
			"String.prototype.replaceAll",
			"String.prototype.toWellFormed"
		],
	"it answers an object, which no literal the printer writes stands for": [
		"String.prototype.@@iterator",
		"String.prototype.match",
		"String.prototype.matchAll",
		"Array.prototype.@@iterator",
		"Array.prototype.entries",
		"Array.prototype.keys",
		"Array.prototype.values"
	],
	"it answers an array, which gzips worse as a literal than the call": [
		"String.prototype.split"
	],
	"called as a conversion, which the printer folds by its global name": [
		"Boolean.Boolean",
		"Number.Number",
		"String.String"
	],
	"rarely called on literals, so not weighed yet": [
		"escape",
		"unescape",
		"String.raw",
		"String.prototype.anchor",
		"String.prototype.big",
		"String.prototype.blink",
		"String.prototype.bold",
		"String.prototype.fixed",
		"String.prototype.fontcolor",
		"String.prototype.fontsize",
		"String.prototype.italics",
		"String.prototype.link",
		"String.prototype.search",
		"String.prototype.small",
		"String.prototype.strike",
		"String.prototype.sub",
		"String.prototype.sup",
		"String.prototype.trimLeft",
		"String.prototype.trimRight",
		"Array.Array",
		"Array.from",
		"Array.fromAsync",
		"Array.isArray",
		"Array.prototype.at",
		"Array.prototype.copyWithin",
		"Array.prototype.every",
		"Array.prototype.fill",
		"Array.prototype.filter",
		"Array.prototype.find",
		"Array.prototype.findIndex",
		"Array.prototype.findLast",
		"Array.prototype.findLastIndex",
		"Array.prototype.flat",
		"Array.prototype.flatMap",
		"Array.prototype.forEach",
		"Array.prototype.includes",
		"Array.prototype.indexOf",
		"Array.prototype.lastIndexOf",
		"Array.prototype.map",
		"Array.prototype.pop",
		"Array.prototype.push",
		"Array.prototype.reduce",
		"Array.prototype.reduceRight",
		"Array.prototype.reverse",
		"Array.prototype.shift",
		"Array.prototype.slice",
		"Array.prototype.some",
		"Array.prototype.sort",
		"Array.prototype.splice",
		"Array.prototype.toReversed",
		"Array.prototype.toSorted",
		"Array.prototype.toSpliced",
		"Array.prototype.toString",
		"Array.prototype.unshift",
		"Array.prototype.with"
	]
};

/**
 * The compat entry of every member BCD lists of an owner the printer folds
 * on, by its name as the tables above spell it.
 * @returns {Map<string, BcdCompat>} the entries
 */
const collectBuiltInMembers = () => {
	const builtins = bcd.javascript.builtins;
	/** @type {Map<string, BcdCompat>} */
	const members = new Map();
	for (const key of Object.keys(builtins)) {
		if (/^[a-z]/.test(key)) members.set(key, builtins[key].__compat);
	}
	for (const owner of ["Math", "Boolean", "Number", "String", "Array"]) {
		for (const key of Object.keys(builtins[owner])) {
			if (key === "__compat") continue;
			const compat = builtins[owner][key].__compat;
			const spec = String(compat.spec_url);
			// The anchor names the prototype for a method or an instance property.
			const onPrototype = /\.prototype[.-]|-instances-/i.test(spec);
			members.set(`${owner}.${onPrototype ? "prototype." : ""}${key}`, compat);
		}
	}
	return members;
};

/**
 * The oldest Node version webpack supports, from its `engines` field.
 * @returns {number[]} major, minor and patch
 */
const oldestSupportedNode = () =>
	/** @type {RegExpMatchArray} */ (
		/\d+\.\d+\.\d+/.exec(require("../package.json").engines.node)
	)[0]
		.split(".")
		.map(Number);

/**
 * Whether one dotted version comes no later than another.
 * @param {string} version a version as BCD writes it
 * @param {number[]} limit major, minor and patch
 * @returns {boolean} true when it does
 */
const isNoLaterThan = (version, limit) => {
	const parts = version.split(".").map(Number);
	for (let i = 0; i < limit.length; i++) {
		const part = parts[i] || 0;
		if (part !== limit[i]) return part < limit[i];
	}
	return true;
};

/**
 * The built-ins `improve` folds, checked against BCD: each one present, on the
 * owner it is spelled under, and in every Node webpack builds on.
 * @returns {{ editions: Record<string, number>, globals: string[], statics: Record<string, string[]>, methods: Record<string, string[]>, constants: Record<string, string[]>, powerOfTwoConstants: Record<string, string[]>, mathNumbers: string[], unicodeDependent: string[], sizedByArgument: string[], constructedWhenCalled: string[] }} the tables
 */
const collectFoldedBuiltIns = () => {
	const members = collectBuiltInMembers();
	const oldestNode = oldestSupportedNode();
	/** @type {Map<string, string>} */
	const placed = new Map();
	/**
	 * @param {string} name a member's name
	 * @param {string} place where the tables put it
	 */
	const place = (name, place) => {
		if (!members.has(name)) {
			throw new Error(
				`@mdn/browser-compat-data lists no built-in ${name}, which ${place} names`
			);
		}
		if (placed.has(name)) {
			throw new Error(`${name} is both ${placed.get(name)} and ${place}`);
		}
		placed.set(name, place);
	};
	/** @type {string[]} */
	const globals = [];
	/** @type {Record<string, string[]>} */
	const statics = {};
	/** @type {Record<string, string[]>} */
	const methods = {};
	for (const [owner, names] of Object.entries(FOLDED_BUILT_INS)) {
		for (const name of names) {
			const qualified = owner === "global" ? name : `${owner}.${name}`;
			place(qualified, "FOLDED_BUILT_INS");
			// A folded built-in is one Node runs, so it carries a Node row.
			const support = /** @type {BcdSupport} */ (
				/** @type {BcdCompat} */ (members.get(qualified)).support.nodejs
			);
			const added = (Array.isArray(support) ? support[0] : support)
				.version_added;
			if (typeof added !== "string" || !isNoLaterThan(added, oldestNode)) {
				throw new Error(
					`${qualified} is in Node from ${added} only, after the oldest Node webpack builds on, so folding it would tie the output to the build's Node`
				);
			}
		}
		if (owner === "global") {
			globals.push(...names);
		} else if (owner.endsWith(".prototype")) {
			methods[owner.slice(0, -".prototype".length)] = names;
		} else {
			statics[owner] = names;
		}
	}
	for (const [owner, names] of Object.entries(FOLDED_CONSTANTS)) {
		for (const name of names) place(`${owner}.${name}`, "FOLDED_CONSTANTS");
	}
	for (const [owner, names] of Object.entries(POWER_OF_TWO_CONSTANTS)) {
		for (const name of names) {
			place(`${owner}.${name}`, "POWER_OF_TWO_CONSTANTS");
			// The printer writes 2**k, 2**k-1 or 1-2**k, k its magnitude's log rounded.
			const value = Number[name];
			const power = 2 ** Math.round(Math.log2(Math.abs(value)));
			if (![power, power - 1, 1 - power].includes(value)) {
				throw new Error(`${owner}.${name} is no power of two, nor one off it`);
			}
		}
	}
	for (const [reason, names] of Object.entries(UNFOLDED_BUILT_INS)) {
		for (const name of names) place(name, `left out as "${reason}"`);
	}
	const unplaced = [...members.keys()].filter((name) => !placed.has(name));
	const mathNumbers = UNFOLDED_BUILT_INS[
		"it is a value or a syntax feature, not a function"
	]
		.filter((name) => name.startsWith("Math."))
		.map((name) => name.slice(5));
	for (const name of mathNumbers) {
		if (typeof Math[/** @type {keyof Math} */ (name)] !== "number") {
			throw new Error(`Math.${name} is not a numeric constant`);
		}
	}
	if (unplaced.length > 0) {
		throw new Error(
			`Place each built-in @mdn/browser-compat-data now lists in FOLDED_BUILT_INS or UNFOLDED_BUILT_INS in tooling/generate-js-data.js: ${unplaced.join(
				", "
			)}`
		);
	}
	for (const name of [
		...UNICODE_DEPENDENT_METHODS,
		...SIZED_BY_ARGUMENT_METHODS
	]) {
		if (!FOLDED_BUILT_INS["String.prototype"].includes(name)) {
			throw new Error(`${name} is not a folded string method`);
		}
	}
	for (const name of CONSTRUCTED_WHEN_CALLED) {
		if (!bcd.javascript.builtins[name]) {
			throw new Error(`@mdn/browser-compat-data lists no built-in ${name}`);
		}
	}
	/** @type {Record<string, number>} */
	const editions = {};
	for (const [edition, names] of Object.entries(FOLDED_FROM_EDITION)) {
		for (const name of names) {
			if (placed.get(name) !== "FOLDED_BUILT_INS") {
				throw new Error(`${name} has an edition but is not a folded built-in`);
			}
			editions[name] = Number(edition);
		}
	}
	return {
		editions,
		globals,
		statics,
		methods,
		constants: FOLDED_CONSTANTS,
		powerOfTwoConstants: POWER_OF_TWO_CONSTANTS,
		mathNumbers,
		unicodeDependent: UNICODE_DEPENDENT_METHODS,
		sizedByArgument: SIZED_BY_ARGUMENT_METHODS,
		constructedWhenCalled: CONSTRUCTED_WHEN_CALLED
	};
};

/**
 * The built-ins `improve` folds, as a section of the printer's data module.
 * @returns {string} its source
 */
const renderFoldedBuiltIns = () => `
/**
 * @typedef {object} FoldedBuiltIns
 * @property {Record<string, number>} editions the edition each one came in after ECMAScript 5, by qualified name
 * @property {string[]} globals the global functions
 * @property {Record<string, string[]>} statics the functions of each global object
 * @property {Record<string, string[]>} methods the prototype methods of each constructor
 * @property {Record<string, string[]>} constants the static values of each global object
 * @property {Record<string, string[]>} powerOfTwoConstants the static values of each global object written as a power of two
 * @property {string[]} mathNumbers the native Math values whose type is Number
 * @property {string[]} unicodeDependent the string methods folded on ASCII only
 * @property {string[]} sizedByArgument the string methods a count or length argument sizes
 * @property {string[]} constructedWhenCalled the constructors that construct the same without \`new\`
 */

// The built-ins the \`improve\` phase evaluates on literals, by owner, as
// tooling/generate-js-data.js checks them against @mdn/browser-compat-data.
/**
 * @returns {FoldedBuiltIns} the tables, fresh on each call
 */
const foldedBuiltIns = () => (${JSON.stringify(collectFoldedBuiltIns())});
`;

// Built-ins whose call `improve` never drops, even on literal arguments, by why.
const IMPURE_BUILT_INS = {
	"it runs code given as a string": ["eval", "Function"],
	"it may answer a rejected promise, which an unhandled-rejection handler observes":
		["Promise.all", "Promise.any", "Promise.race", "Promise.reject"],
	"it blocks or wakes another agent": [
		"Atomics.wait",
		"Atomics.notify",
		"Atomics.waitAsync"
	],
	"running it at build time keeps its key in the build's own symbol registry": [
		"Symbol.for"
	]
};

// Built-in globals `improve` neither reads nor calls away, by why.
const UNREAD_BUILT_INS = {
	"its answers follow the host's locale and ICU data": ["Intl"],
	"browsers leave it undefined outside cross-origin isolated pages": [
		"SharedArrayBuffer"
	]
};

// The globals a browser page defines whose read `improve` takes to have no
// effect, as swc and oxc do; each a property of `Window`, as BCD lists it. A
// storage, whose read throws where a page may not use it, is left out.
const HOST_GLOBALS = [
	"document",
	"frames",
	"history",
	"location",
	"navigator",
	"parent",
	"screen",
	"self",
	"top",
	"window"
];

/**
 * Whether BCD says a feature is in every Node webpack builds on.
 * @param {BcdCompat} compat the feature's compat entry
 * @param {number[]} oldestNode major, minor and patch
 * @returns {boolean} true when it is
 */
const isInOldestNode = (compat, oldestNode) => {
	const support = compat.support.nodejs;
	if (!support) return false;
	const added = (Array.isArray(support) ? support[0] : support).version_added;
	return (
		typeof added === "string" &&
		isNoLaterThan(added.replace(/^≤/, ""), oldestNode)
	);
};

/**
 * The built-ins `improve` drops when nothing reads what they answer: the
 * globals it may read, those it may call, and each one's static members.
 * @returns {{ globals: string[], callableGlobals: string[], statics: Record<string, string[]>, hostGlobals: string[], knownMembers: Record<string, string[]> }} the tables
 */
const collectPureBuiltIns = () => {
	const builtins = bcd.javascript.builtins;
	const oldestNode = oldestSupportedNode();
	/** @type {Set<string>} */
	const unread = new Set();
	for (const names of Object.values(UNREAD_BUILT_INS)) {
		for (const name of names) {
			if (!builtins[name]) {
				throw new Error(`@mdn/browser-compat-data lists no built-in ${name}`);
			}
			unread.add(name);
		}
	}
	/** @type {Set<string>} */
	const impure = new Set();
	for (const names of Object.values(IMPURE_BUILT_INS)) {
		for (const name of names) {
			const [owner, member] = name.split(".", 2);
			if (!builtins[owner] || (member && !builtins[owner][member])) {
				throw new Error(`@mdn/browser-compat-data lists no built-in ${name}`);
			}
			impure.add(name);
		}
	}
	/** @type {string[]} */
	const globals = [];
	/** @type {Record<string, string[]>} */
	const statics = {};
	/**
	 * @param {string} name a built-in BCD lists
	 * @returns {string[]} its static members the oldest Node webpack builds on has
	 */
	const staticMembers = (name) => {
		const entry = builtins[name];
		/** @type {string[]} */
		const members = [];
		for (const key of Object.keys(entry).sort()) {
			// BCD names a syntax feature in snake case, as `json_superset`.
			if (
				key === "__compat" ||
				key === name ||
				!/^[a-z]\w*$/i.test(key) ||
				/^[a-z]+_[a-z_]+$/.test(key)
			) {
				continue;
			}
			const memberCompat = entry[key].__compat;
			// A feature BCD tracks without a page of its own is no member.
			if (
				!memberCompat ||
				!memberCompat.mdn_url ||
				!memberCompat.status ||
				!memberCompat.status.standard_track
			) {
				continue;
			}
			const spec = String(memberCompat.spec_url);
			if (!spec.startsWith("https://tc39.es/ecma262/")) continue;
			if (/\.prototype[.-]|-instances-/i.test(spec)) continue;
			if (impure.has(`${name}.${key}`)) continue;
			if (isInOldestNode(memberCompat, oldestNode)) members.push(key);
		}
		return members;
	};
	// BCD lists `of` and `from` once, on `%TypedArray%`, which each typed array inherits.
	const typedArrayStatics = staticMembers("TypedArray");
	// `%TypedArray%`, the constructor every typed array extends.
	/** @type {{ prototype: ArrayBufferView }} */
	const TypedArray = Object.getPrototypeOf(Int8Array);
	for (const name of Object.keys(builtins).sort()) {
		const entry = builtins[name];
		// A constructor's own entry dates the global; a namespace's dates itself.
		const compat = (entry[name] || entry).__compat;
		if (
			unread.has(name) ||
			!isInOldestNode(compat, oldestNode) ||
			!Object.prototype.hasOwnProperty.call(global, name)
		) {
			continue;
		}
		globals.push(name);
		if (!/^[A-Z]/.test(name)) continue;
		const members = staticMembers(name);
		const value = globalThis[/** @type {keyof typeof globalThis} */ (name)];
		if (Object.getPrototypeOf(value) === TypedArray) {
			for (const member of typedArrayStatics) {
				if (!members.includes(member)) members.push(member);
			}
			members.sort();
		}
		if (members.length > 0) statics[name] = members;
	}
	for (const name of HOST_GLOBALS) {
		const compat = bcd.api.Window[name] && bcd.api.Window[name].__compat;
		if (!compat || !compat.status || !compat.status.standard_track) {
			throw new Error(
				`@mdn/browser-compat-data lists no standard Window property ${name}`
			);
		}
	}
	// Every member BCD knows on each, whichever edition added it, so a key the
	// build's Node lacks yet the target's has is never read as missing.
	/** @type {Record<string, string[]>} */
	const knownMembers = {};
	for (const owner of ["Array", "Object", "String"]) {
		knownMembers[owner] = Object.keys(builtins[owner])
			.filter(
				(key) =>
					key !== "__compat" && key !== owner && /^[a-z$_][\w$]*$/i.test(key)
			)
			.sort();
	}
	return {
		globals,
		callableGlobals: globals.filter((name) => !impure.has(name)),
		statics,
		hostGlobals: HOST_GLOBALS,
		knownMembers
	};
};

/**
 * The built-ins `improve` drops, as a section of the printer's data module.
 * @returns {string} its source
 */
const renderPureBuiltIns = () => `
/**
 * @typedef {object} PureBuiltIns
 * @property {string[]} globals the globals a read of which has no effect
 * @property {string[]} callableGlobals the globals a call of which on literals has none but a throw
 * @property {Record<string, string[]>} statics the functions of each global a call of which on literals has none but a throw
 * @property {string[]} hostGlobals the globals a browser page defines, a read of which is taken to have no effect
 * @property {Record<string, string[]>} knownMembers every member any edition gives \`Array\`, \`Object\` and \`String\` or their prototypes
 */

// The built-ins the \`improve\` phase drops where nothing reads them, each in
// every Node webpack builds on, as @mdn/browser-compat-data lists them.
/**
 * @returns {PureBuiltIns} the tables, fresh on each call
 */
const pureBuiltIns = () => (${JSON.stringify(collectPureBuiltIns())});
`;

/**
 * The printer's parser tables, as a section of the data module.
 * @returns {string} its source
 */
const renderParserTables = () => `
// Reserved words and operator precedence levels, loosest first.
/**
 * @returns {Record<string, string[] | string[][]>} the tables, fresh on each call
 */
const parserTables = () => (${JSON.stringify(PARSER_TABLES)
	.replace(
		/[^\u0020-\u007E]/g,
		(char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`
	)
	// Upper case, as the linter writes an escape, JSON's own ones included.
	.replace(
		/\\u[\dA-Fa-f]{4}/g,
		(escape) => `\\u${escape.slice(2).toUpperCase()}`
	)});
`;

/**
 * Render one encoded table as a module-scope constant.
 * @param {string} name the constant's name
 * @param {string} description what the table holds
 * @param {number[]} ranges the encoded ranges
 * @param {number} base the code point the first gap counts from
 * @returns {string} the source for it
 */
const renderTable = (name, description, ranges, base) =>
	`// ${description}\n// Pairs of gap-since-the-previous-range and range-length, from ${`0x${base.toString(
		16
	)}`}.\n/** @type {number[]} */\nconst ${name} = [${ranges.join(",")}];\n`;

/**
 * The header every generated module here opens with.
 * @param {string} sources the packages its tables are read from, with versions
 * @returns {string} its source
 */
const renderHeader = (sources) => `/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

// GENERATED by tooling/generate-js-data.js — do not edit.
// Sources: ${sources}.

"use strict";
`;

const FUNCTION_FIELDS =
	"id:node expression:flag generator:flag async:flag params:list body:node";
const CLASS_FIELDS = "id:node superClass:node body:node";

// Each node type the parser makes, its fields as `name:kind` in the order its
// objects hold them: a child `node`, a `list` of them, a `string`, a `flag`, a
// literal's `value`, or a string an `optional` node lacks while unset.
/** @type {Record<string, string>} */
const NODE_TYPES = {
	Identifier: "name:string",
	PrivateIdentifier: "name:string",
	Literal: "value:value raw:string",
	MemberExpression: "object:node property:node computed:flag optional:flag",
	CallExpression: "callee:node arguments:list optional:flag",
	NewExpression: "callee:node arguments:list",
	ExpressionStatement: "expression:node directive:optional",
	VariableDeclarator: "id:node init:node",
	VariableDeclaration: "declarations:list kind:string",
	Property:
		"method:flag shorthand:flag computed:flag key:node value:node kind:string",
	BinaryExpression: "left:node operator:string right:node",
	LogicalExpression: "left:node operator:string right:node",
	AssignmentExpression: "operator:string left:node right:node",
	AssignmentPattern: "left:node right:node",
	BlockStatement: "body:list",
	StaticBlock: "body:list",
	ClassBody: "body:list",
	Program: "body:list sourceType:string",
	ReturnStatement: "argument:node",
	ThrowStatement: "argument:node",
	AwaitExpression: "argument:node",
	SpreadElement: "argument:node",
	RestElement: "argument:node",
	YieldExpression: "delegate:flag argument:node",
	UnaryExpression: "operator:string prefix:flag argument:node",
	UpdateExpression: "operator:string prefix:flag argument:node",
	ArrayExpression: "elements:list",
	ArrayPattern: "elements:list",
	ObjectExpression: "properties:list",
	ObjectPattern: "properties:list",
	ThisExpression: "",
	Super: "",
	EmptyStatement: "",
	DebuggerStatement: "",
	FunctionExpression: FUNCTION_FIELDS,
	FunctionDeclaration: FUNCTION_FIELDS,
	ArrowFunctionExpression: FUNCTION_FIELDS,
	IfStatement: "test:node consequent:node alternate:node",
	ConditionalExpression: "test:node consequent:node alternate:node",
	ParenthesizedExpression: "expression:node",
	PropertyDefinition: "static:flag computed:flag key:node value:node",
	MethodDefinition: "static:flag computed:flag key:node kind:string value:node",
	TemplateElement: "value:value tail:flag",
	TemplateLiteral: "expressions:list quasis:list",
	TaggedTemplateExpression: "tag:node quasi:node",
	SequenceExpression: "expressions:list",
	SwitchCase: "consequent:list test:node",
	SwitchStatement: "discriminant:node cases:list",
	ForStatement: "init:node test:node update:node body:node",
	ForInStatement: "left:node right:node body:node",
	ForOfStatement: "await:flag left:node right:node body:node",
	WhileStatement: "test:node body:node",
	DoWhileStatement: "body:node test:node",
	WithStatement: "object:node body:node",
	LabeledStatement: "body:node label:node",
	BreakStatement: "label:node",
	ContinueStatement: "label:node",
	TryStatement: "block:node handler:node finalizer:node",
	CatchClause: "param:node body:node",
	ClassDeclaration: CLASS_FIELDS,
	ClassExpression: CLASS_FIELDS,
	ChainExpression: "expression:node",
	ImportDeclaration:
		"specifiers:list source:node attributes:list phase:optional",
	ImportSpecifier: "imported:node local:node",
	ImportDefaultSpecifier: "local:node",
	ImportNamespaceSpecifier: "local:node",
	ImportAttribute: "key:node value:node",
	ImportExpression: "source:node options:node phase:optional",
	ExportNamedDeclaration:
		"declaration:node specifiers:list source:node attributes:list",
	ExportDefaultDeclaration: "declaration:node",
	ExportAllDeclaration: "exported:node source:node attributes:list",
	ExportSpecifier: "local:node exported:node",
	MetaProperty: "meta:node property:node"
};

// The node types JSX adds, as ESTree's JSX extension and Babel name them.
/** @type {Record<string, string>} */
const JSX_NODE_TYPES = {
	JSXAttribute: "name:node value:node",
	JSXClosingElement: "name:node",
	JSXClosingFragment: "",
	JSXElement: "openingElement:node children:list closingElement:node",
	JSXEmptyExpression: "",
	JSXExpressionContainer: "expression:node",
	JSXFragment: "openingFragment:node children:list closingFragment:node",
	JSXIdentifier: "name:string",
	JSXMemberExpression: "object:node property:node",
	JSXNamespacedName: "namespace:node name:node",
	JSXOpeningElement: "name:node attributes:list selfClosing:flag",
	JSXOpeningFragment: "",
	JSXSpreadAttribute: "argument:node",
	JSXSpreadChild: "expression:node",
	JSXText: "value:value raw:string"
};

const TYPESCRIPT_FUNCTION_FIELDS = "typeParameters:node returnType:node";
const TYPESCRIPT_CLASS_FIELDS =
	"typeParameters:node superTypeArguments:node implements:list abstract:flag declare:flag";
const TYPESCRIPT_FIELD_FIELDS =
	"typeAnnotation:node accessibility:optional readonly:flag override:flag optional:flag definite:flag declare:flag";
const TYPESCRIPT_METHOD_FIELDS =
	"accessibility:optional override:flag optional:flag";
const TYPESCRIPT_SIGNATURE_FIELDS =
	"typeParameters:node params:list returnType:node";

// What a full TypeScript tree's nodes of ESTree's types hold after ESTree's own
// fields, as typescript-eslint names it.
/** @type {Record<string, string>} */
const TYPESCRIPT_FIELDS = {
	Identifier: "optional:flag typeAnnotation:node",
	ArrayPattern: "optional:flag typeAnnotation:node",
	ObjectPattern: "optional:flag typeAnnotation:node",
	RestElement: "typeAnnotation:node",
	CallExpression: "typeArguments:node",
	NewExpression: "typeArguments:node",
	TaggedTemplateExpression: "typeArguments:node",
	JSXOpeningElement: "typeArguments:node",
	VariableDeclarator: "definite:flag",
	VariableDeclaration: "declare:flag",
	FunctionExpression: TYPESCRIPT_FUNCTION_FIELDS,
	FunctionDeclaration: `${TYPESCRIPT_FUNCTION_FIELDS} declare:flag`,
	ArrowFunctionExpression: TYPESCRIPT_FUNCTION_FIELDS,
	ClassDeclaration: TYPESCRIPT_CLASS_FIELDS,
	ClassExpression: TYPESCRIPT_CLASS_FIELDS,
	PropertyDefinition: TYPESCRIPT_FIELD_FIELDS,
	MethodDefinition: TYPESCRIPT_METHOD_FIELDS,
	ImportDeclaration: "importKind:string",
	ImportSpecifier: "importKind:string",
	ExportNamedDeclaration: "exportKind:string",
	ExportDefaultDeclaration: "exportKind:string",
	ExportAllDeclaration: "exportKind:string",
	ExportSpecifier: "exportKind:string"
};

// The node types only TypeScript has, as typescript-eslint names them.
/** @type {Record<string, string>} */
const TYPESCRIPT_NODE_TYPES = {
	TSAbstractMethodDefinition: `${NODE_TYPES.MethodDefinition} ${TYPESCRIPT_METHOD_FIELDS}`,
	TSAbstractPropertyDefinition: `${NODE_TYPES.PropertyDefinition} ${TYPESCRIPT_FIELD_FIELDS}`,
	TSAnyKeyword: "",
	TSArrayType: "elementType:node",
	TSAsExpression: "expression:node typeAnnotation:node",
	TSBigIntKeyword: "",
	TSBooleanKeyword: "",
	TSCallSignatureDeclaration: TYPESCRIPT_SIGNATURE_FIELDS,
	TSClassImplements: "expression:node typeArguments:node",
	TSConditionalType:
		"checkType:node extendsType:node trueType:node falseType:node",
	TSConstructSignatureDeclaration: TYPESCRIPT_SIGNATURE_FIELDS,
	TSConstructorType: `abstract:flag ${TYPESCRIPT_SIGNATURE_FIELDS}`,
	TSDeclareFunction: `${FUNCTION_FIELDS} ${TYPESCRIPT_FUNCTION_FIELDS} declare:flag`,
	TSEmptyBodyFunctionExpression: `${FUNCTION_FIELDS} ${TYPESCRIPT_FUNCTION_FIELDS}`,
	TSEnumBody: "members:list",
	TSEnumDeclaration: "const:flag id:node body:node declare:flag",
	TSEnumMember: "computed:flag id:node initializer:node",
	TSExportAssignment: "expression:node",
	TSExternalModuleReference: "expression:node",
	TSFunctionType: TYPESCRIPT_SIGNATURE_FIELDS,
	TSImportEqualsDeclaration: "importKind:string id:node moduleReference:node",
	TSImportType: "source:node options:node qualifier:node typeArguments:node",
	TSIndexSignature:
		"accessibility:optional static:flag readonly:flag parameters:list typeAnnotation:node",
	TSIndexedAccessType: "objectType:node indexType:node",
	TSInferType: "typeParameter:node",
	TSInstantiationExpression: "expression:node typeArguments:node",
	TSInterfaceBody: "body:list",
	TSInterfaceDeclaration:
		"id:node typeParameters:node extends:list body:node declare:flag",
	TSInterfaceHeritage: "expression:node typeArguments:node",
	TSIntersectionType: "types:list",
	TSIntrinsicKeyword: "",
	TSLiteralType: "literal:node",
	TSMappedType:
		"readonly:optional key:node constraint:node nameType:node optional:optional typeAnnotation:node",
	TSMethodSignature: `readonly:flag computed:flag key:node kind:string optional:flag ${TYPESCRIPT_SIGNATURE_FIELDS}`,
	TSModuleBlock: "body:list",
	TSModuleDeclaration: "declare:flag global:flag kind:string id:node body:node",
	TSNamedTupleMember: "label:node optional:flag elementType:node",
	TSNamespaceExportDeclaration: "id:node",
	TSNeverKeyword: "",
	TSNonNullExpression: "expression:node",
	TSNullKeyword: "",
	TSNumberKeyword: "",
	TSObjectKeyword: "",
	TSOptionalType: "typeAnnotation:node",
	TSParameterProperty:
		"accessibility:optional override:flag readonly:flag parameter:node",
	TSPropertySignature:
		"readonly:flag computed:flag key:node optional:flag typeAnnotation:node",
	TSQualifiedName: "left:node right:node",
	TSRestType: "typeAnnotation:node",
	TSSatisfiesExpression: "expression:node typeAnnotation:node",
	TSStringKeyword: "",
	TSSymbolKeyword: "",
	TSTemplateLiteralType: "quasis:list types:list",
	TSThisType: "",
	TSTupleType: "elementTypes:list",
	TSTypeAliasDeclaration:
		"id:node typeParameters:node typeAnnotation:node declare:flag",
	TSTypeAnnotation: "typeAnnotation:node",
	TSTypeAssertion: "typeAnnotation:node expression:node",
	TSTypeLiteral: "members:list",
	TSTypeOperator: "operator:string typeAnnotation:node",
	TSTypeParameter:
		"const:flag in:flag out:flag name:node constraint:node default:node",
	TSTypeParameterDeclaration: "params:list",
	TSTypeParameterInstantiation: "params:list",
	TSTypePredicate: "asserts:flag parameterName:node typeAnnotation:node",
	TSTypeQuery: "exprName:node typeArguments:node",
	TSTypeReference: "typeName:node typeArguments:node",
	TSUndefinedKeyword: "",
	TSUnionType: "types:list",
	TSUnknownKeyword: "",
	TSVoidKeyword: ""
};

// before ES2015 acorn sets a function's `expression` once its body is read
const FUNCTION_EDITIONS = "expression:<6 generator:6 async:8";
const ATTRIBUTES_EDITION = "attributes:16";

// The edition from which acorn's objects of a type hold a field, as
// `name:edition`; below it acorn leaves the field out. Unlisted: every edition.
// `name:<edition` holds it in every edition, after every other field below it.
/** @type {Record<string, string>} */
const FIELD_EDITIONS = {
	MemberExpression: "optional:11",
	CallExpression: "optional:11",
	ExpressionStatement: "directive:5",
	Property: "method:6 shorthand:6 computed:6",
	FunctionExpression: FUNCTION_EDITIONS,
	FunctionDeclaration: FUNCTION_EDITIONS,
	ArrowFunctionExpression: FUNCTION_EDITIONS,
	ForOfStatement: "await:9",
	ImportDeclaration: ATTRIBUTES_EDITION,
	ImportExpression: "options:16",
	ExportNamedDeclaration: ATTRIBUTES_EDITION,
	ExportAllDeclaration: `exported:11 ${ATTRIBUTES_EDITION}`
};

// WHY: the parser turns an expression into a pattern in place (`toAssignable`),
// so a pattern's slots must be a prefix of its expression's: an assignment's
// operator goes last, after the `left` and `right` an `AssignmentPattern` keeps.
/** @type {Record<string, string[]>} */
const SLOT_ORDERS = {
	AssignmentExpression: ["left", "right", "operator"]
};

/**
 * The numbering the tree and its path read nodes by, as CSS and HTML number
 * theirs: node types and fields from 1, flags as bits, and texts from 1.
 * @returns {{ types: Record<string, number>, fields: Record<string, number>, flags: Record<string, number>, parts: Record<string, number> }} each table by member name
 */
const collectNodeTables = () => {
	/** @type {Record<string, number>} */
	const types = {};
	/** @type {Record<string, number>} */
	const fields = {};
	/** @type {Record<string, number>} */
	const flags = {};
	/** @type {Record<string, number>} */
	const parts = {};
	let flagCount = 0;
	/**
	 * @param {string} spec a node type's fields
	 * @returns {void}
	 */
	const number = (spec) => {
		if (spec === "") return;
		for (const part of spec.split(" ")) {
			const [field, kind] = part.split(":", 2);
			if (kind === "node" || kind === "list") {
				if (!(field in fields)) fields[field] = Object.keys(fields).length + 1;
			} else if (kind === "flag") {
				if (!(field in flags)) flags[field] = 1 << flagCount++;
			} else if (kind !== "value" && field !== "name" && !(field in parts)) {
				parts[field] = Object.keys(parts).length + 1;
			}
		}
	};
	// JSX's before TypeScript's: a JavaScript tree's flags hold 16 bits
	for (const table of [NODE_TYPES, JSX_NODE_TYPES, TYPESCRIPT_NODE_TYPES]) {
		// A call a plugin marks as doing nothing but answer, no field of ESTree's.
		if (table === TYPESCRIPT_NODE_TYPES) flags.pure = 1 << flagCount++;
		for (const name of Object.keys(table)) {
			types[name] = Object.keys(types).length + 1;
			number(table[name]);
		}
	}
	for (const name of Object.keys(TYPESCRIPT_FIELDS)) {
		number(TYPESCRIPT_FIELDS[name]);
	}
	return { types, fields, flags, parts };
};

/**
 * Each node type's fields as `name:kind:slot`, in the order its objects hold
 * them, with `:edition` where `FIELD_EDITIONS` gives the field one and
 * `:0:edition` where it gives one the field follows the others below.
 * @param {boolean=} typescript whether to lay out what a full TypeScript tree holds
 * @returns {Record<string, string>} the fields by node type
 */
const collectNodeFields = (typescript = false) => {
	const { flags } = collectNodeTables();
	/** @type {Record<string, string>} */
	const nodeTypes = { ...NODE_TYPES, ...JSX_NODE_TYPES };
	if (typescript) {
		for (const name of Object.keys(TYPESCRIPT_FIELDS)) {
			nodeTypes[name] += ` ${TYPESCRIPT_FIELDS[name]}`;
		}
		Object.assign(nodeTypes, TYPESCRIPT_NODE_TYPES);
	}
	/** @type {Record<string, string>} */
	const result = {};
	for (const name of Object.keys(nodeTypes)) {
		const fields = nodeTypes[name]
			.split(" ")
			.filter(Boolean)
			.map((part) => {
				const [field, kind] = part.split(":", 2);
				return { field, kind, slot: 0 };
			});
		const slotted = fields.filter((field) => field.kind !== "flag");
		const order = SLOT_ORDERS[name];
		if (order !== undefined) {
			slotted.sort((a, b) => order.indexOf(a.field) - order.indexOf(b.field));
		}
		for (let i = 0; i < slotted.length; i++) slotted[i].slot = i;
		for (const field of fields) {
			if (field.kind === "flag") field.slot = flags[field.field];
		}
		/** @type {Map<string, string>} */
		const editions = new Map();
		for (const part of (FIELD_EDITIONS[name] || "").split(" ")) {
			if (part === "") continue;
			const [field, edition] = part.split(":", 2);
			if (fields.every((item) => item.field !== field)) {
				throw new Error(`FIELD_EDITIONS: ${name} has no field ${field}`);
			}
			editions.set(field, edition);
		}
		result[name] = fields
			.map(({ field, kind, slot }) => {
				const edition = editions.get(field);
				const suffix =
					edition === undefined
						? ""
						: edition.startsWith("<")
							? `:0:${edition.slice(1)}`
							: `:${edition}`;
				return `${field}:${kind}:${slot}${suffix}`;
			})
			.join(" ");
	}
	return result;
};

// What text standing in a field is parsed as, by the ESTree types the field
// holds: `@types/estree` names them, and the parser's goals read one of these.
/** @type {Record<string, string>} */
const FIELD_GOAL_BY_TYPES = {
	Expression: "expression",
	"Expression|Super": "expression",
	"Expression|PrivateIdentifier": "expression",
	ChainElement: "expression",
	"Expression|SpreadElement": "argument",
	Pattern: "pattern",
	"MemberExpression|Pattern": "pattern",
	"Expression|Pattern": "expression",
	Statement: "statement",
	"Directive|ModuleDeclaration|Statement": "statement",
	// `@types/estree` 1.0.10 names `Program.body`'s union through a map.
	ProgramBody: "statement",
	Declaration: "declaration",
	"Expression|MaybeNamedClassDeclaration|MaybeNamedFunctionDeclaration":
		"exportDefault",
	BlockStatement: "block",
	"BlockStatement|Expression": "arrowBody",
	Identifier: "identifier",
	"Identifier|Literal": "moduleName",
	Literal: "string",
	TemplateLiteral: "template",
	VariableDeclarator: "declarator",
	"MethodDefinition|PropertyDefinition|StaticBlock": "classMember",
	"Property|SpreadElement": "property",
	"AssignmentProperty|RestElement": "patternProperty",
	SwitchCase: "switchCase",
	"Expression|VariableDeclaration": "forInit",
	"Pattern|VariableDeclaration": "forLeft",
	CatchClause: "catchClause",
	"ImportDefaultSpecifier|ImportNamespaceSpecifier|ImportSpecifier":
		"importSpecifier",
	ImportAttribute: "importAttribute",
	ExportSpecifier: "exportSpecifier",
	// Written by the parser alone: a method's function, a class's body and a
	// template's quasis stand in no other shape, so text for them is refused.
	FunctionExpression: "none",
	ClassBody: "none",
	TemplateElement: "none"
};

// Fields `@types/estree` lacks, as the types they hold: acorn's parenthesized
// expression, and an arrow's `id`, which ESTree leaves out as always null.
/** @type {Record<string, { types: string, nullable: boolean }>} */
const FIELD_GOAL_SUPPLEMENT = {
	"ParenthesizedExpression.expression": {
		types: "Expression",
		nullable: false
	},
	"ArrowFunctionExpression.id": { types: "", nullable: true }
};

// The one field of a JSX node that takes an expression. A name, an attribute
// and a child stand in no source of their own, so their fields take no edit.
/** @type {Record<string, string>} */
const JSX_EXPRESSION_FIELDS = {
	JSXExpressionContainer: "expression",
	JSXSpreadAttribute: "argument",
	JSXSpreadChild: "expression"
};

/**
 * Each node type's node and list fields as `name:goal:set`, `goal?` where the
 * field may hold no node: what text written into the field is parsed as, and
 * the index in `types` of the node types it holds. Read off `@types/estree`.
 * @returns {{ goals: Record<string, string>, types: string[] }} the goals by node type, and the type sets they index
 */
const collectFieldGoals = () => {
	const api = new (require("typescript/sync").API)({
		cwd: path.resolve(__dirname, "..")
	});
	try {
		return readFieldGoals(api);
	} finally {
		api.close();
	}
};

/**
 * `collectFieldGoals` with an open API client.
 * @param {import("typescript/sync").API} api a TypeScript API client
 * @returns {{ goals: Record<string, string>, types: string[] }} the goals by node type, and the type sets they index
 */
const readFieldGoals = (api) => {
	const is = require("typescript/ast/is");
	const { SyntaxKind } = require("typescript/ast");

	/**
	 * @param {string} fileName the file's name
	 * @param {string} text its source
	 * @returns {import("typescript/ast").SourceFile} it parsed
	 */
	const parse = (fileName, text) =>
		api.createSourceFile(fileName, text).sourceFile;
	const file = require.resolve("@types/estree/index.d.ts");
	const source = parse(file, fs.readFileSync(file, "utf8"));
	/** @type {Map<string, import("typescript/ast").InterfaceDeclaration>} */
	const interfaces = new Map();
	/** @type {Map<string, import("typescript/ast").InterfaceDeclaration>} */
	const byType = new Map();
	/** @type {Map<string, import("typescript/ast").TypeNode>} */
	const aliases = new Map();
	for (const statement of source.statements) {
		if (is.isTypeAliasDeclaration(statement)) {
			aliases.set(statement.name.text, statement.type);
		}
		if (!is.isInterfaceDeclaration(statement)) continue;
		interfaces.set(statement.name.text, statement);
		for (const member of statement.members) {
			if (
				is.isPropertySignatureDeclaration(member) &&
				member.name.getText() === "type" &&
				member.type !== undefined &&
				is.isLiteralTypeNode(member.type) &&
				is.isStringLiteral(member.type.literal)
			) {
				byType.set(member.type.literal.text, statement);
			}
		}
	}
	/**
	 * @param {import("typescript/ast").InterfaceDeclaration | undefined} declaration an interface
	 * @param {Map<string, import("typescript/ast").PropertySignatureDeclaration>} properties what it holds so far
	 * @returns {Map<string, import("typescript/ast").PropertySignatureDeclaration>} its properties, inherited ones included
	 */
	const propertiesOf = (declaration, properties = new Map()) => {
		if (declaration === undefined) return properties;
		for (const clause of declaration.heritageClauses || []) {
			for (const base of clause.types) {
				// `Omit<BlockStatement, "type">` inherits from its first argument.
				const head = base.getText().replace(/\s*<[^]*$/, "");
				const name =
					base.typeArguments !== undefined && head === "Omit"
						? base.typeArguments[0].getText()
						: head;
				propertiesOf(interfaces.get(name), properties);
			}
		}
		for (const member of declaration.members) {
			if (is.isPropertySignatureDeclaration(member)) {
				properties.set(member.name.getText(), member);
			}
		}
		return properties;
	};
	/**
	 * @param {import("typescript/ast").TypeNode} type a property's type
	 * @param {{ names: string[], nullable: boolean }} into the names read so far
	 * @returns {{ names: string[], nullable: boolean }} the type names it unites, and whether null is one
	 */
	const readTypes = (type, into) => {
		if (is.isUnionTypeNode(type)) {
			for (const member of type.types) readTypes(member, into);
		} else if (is.isParenthesizedTypeNode(type)) {
			readTypes(type.type, into);
		} else if (is.isArrayTypeNode(type)) {
			readTypes(type.elementType, into);
		} else if (
			is.isTypeReferenceNode(type) &&
			type.typeName.getText() === "Array" &&
			type.typeArguments !== undefined
		) {
			readTypes(type.typeArguments[0], into);
		} else if (
			type.kind === SyntaxKind.UndefinedKeyword ||
			(is.isLiteralTypeNode(type) &&
				type.literal.kind === SyntaxKind.NullKeyword)
		) {
			into.nullable = true;
		} else {
			into.names.push(type.getText());
		}
		return into;
	};
	/**
	 * @param {import("typescript/ast").TypeNode} type a type
	 * @param {Set<string>} into the node types read so far
	 * @returns {Set<string>} the ESTree node types it names, aliases and maps expanded
	 */
	const nodeTypesOf = (type, into) => {
		if (is.isUnionTypeNode(type)) {
			for (const member of type.types) nodeTypesOf(member, into);
		} else if (is.isParenthesizedTypeNode(type)) {
			nodeTypesOf(type.type, into);
		} else if (is.isIndexedAccessTypeNode(type)) {
			// `ExpressionMap[keyof ExpressionMap]`: every type the map holds.
			const map = interfaces.get(type.objectType.getText());
			for (const property of propertiesOf(map).values()) {
				if (property.type !== undefined) nodeTypesOf(property.type, into);
			}
			// ESTree's JSX extension makes elements expressions too.
			if (into.has("ThisExpression")) into.add("JSXElement").add("JSXFragment");
		} else if (is.isTypeReferenceNode(type)) {
			const name = type.typeName.getText();
			const alias = aliases.get(name);
			if (alias !== undefined) return nodeTypesOf(alias, into);
			const typeField = propertiesOf(interfaces.get(name)).get("type");
			if (
				typeField === undefined ||
				typeField.type === undefined ||
				!is.isLiteralTypeNode(typeField.type) ||
				!is.isStringLiteral(typeField.type.literal)
			) {
				throw new Error(`@types/estree's ${name} names no node type`);
			}
			const nodeType = typeField.type.literal.text;
			if (!(nodeType in NODE_TYPES)) {
				throw new Error(`The tree has no ${nodeType}, which ${name} is`);
			}
			into.add(nodeType);
		}
		return into;
	};
	/** @type {string[]} */
	const typeSets = [];
	/**
	 * @param {string} key the ESTree types a field holds, joined by `|`
	 * @returns {number} the index of the node types they are in `typeSets`
	 */
	const typeSetOf = (key) => {
		const names = [
			...nodeTypesOf(
				/** @type {import("typescript/ast").TypeAliasDeclaration} */ (
					parse("field.ts", `type T = ${key};`).statements[0]
				).type,
				new Set()
			)
		]
			.sort()
			.join(" ");
		const index = typeSets.indexOf(names);
		return index !== -1 ? index : typeSets.push(names) - 1;
	};
	/** @type {Record<string, string>} */
	const result = {};
	for (const name of Object.keys(NODE_TYPES)) {
		const properties = propertiesOf(interfaces.get(name) || byType.get(name));
		/** @type {string[]} */
		const goals = [];
		// eslint-disable-next-line unicorn/no-duplicate-loops
		for (const part of NODE_TYPES[name].split(" ").filter(Boolean)) {
			const [field, kind] = part.split(":", 2);
			if (kind !== "node" && kind !== "list") continue;
			const supplement = FIELD_GOAL_SUPPLEMENT[`${name}.${field}`];
			const property = properties.get(field);
			let key;
			let nullable;
			if (supplement !== undefined) {
				key = supplement.types;
				nullable = supplement.nullable;
			} else if (property === undefined || property.type === undefined) {
				throw new Error(`@types/estree has no ${name}.${field}`);
			} else {
				const read = readTypes(property.type, { names: [], nullable: false });
				key = read.names.sort().join("|");
				nullable =
					read.nullable ||
					(property.postfixToken !== undefined &&
						property.postfixToken.kind === SyntaxKind.QuestionToken);
			}
			// A field that never holds a node takes no text and no type.
			const goal = key === "" ? "none" : FIELD_GOAL_BY_TYPES[key];
			if (goal === undefined) {
				throw new Error(`No goal for ${name}.${field}, holding ${key}`);
			}
			const set = key === "" ? -1 : typeSetOf(key);
			goals.push(`${field}:${goal}${nullable ? "?" : ""}:${set}`);
		}
		result[name] = goals.join(" ");
	}
	for (const name of Object.keys(JSX_EXPRESSION_FIELDS)) {
		result[name] =
			`${JSX_EXPRESSION_FIELDS[name]}:expression:${typeSetOf("Expression")}`;
	}
	return { goals: result, types: typeSets };
};

/**
 * One generated table as a constant whose JSDoc types each member literally,
 * so `types.d.ts` reads `NodeType.Identifier` as `1`.
 * @param {string} name the constant's name
 * @param {string} description its comment
 * @param {Record<string, number>} table the table
 * @returns {string} its source
 */
const renderNumberTable = (name, description, table) => {
	const entries = Object.keys(table).map((key) => `${key}: ${table[key]}`);
	return `// ${description}\n/** @type {Readonly<{ ${entries.join(
		", "
	)} }>} */\nconst ${name} = {\n${entries.join(",\n")}\n};\n`;
};

// Babel names its parse errors, ECMA-262 and acorn do not, so a parse error's
// code is Babel's `reasonCode` for the same error, kebab-cased.
const BABEL_PARSER = require.resolve("@babel/parser", {
	paths: [require.resolve("@babel/core")]
});

/**
 * One parse error message, `*` standing for its variable parts. A `probe` is
 * read by both parsers to take Babel's code; one no option reaches names it.
 * @typedef {object} ParseErrorEntry
 * @property {string} template the message, `*` matching any text
 * @property {string=} probe source raising it, read with Babel too
 * @property {"script" | "module"=} sourceType what the probe is read as
 * @property {boolean=} importPhases whether the probe needs import phases
 * @property {string=} babel Babel's code, where no probe reaches the message
 * @property {string=} own a code of webpack's own, where Babel has none
 * @property {string=} at where one message names two errors, the regular expression the source matches at the error's position for this one
 * @property {true=} strict whether only strict code raises this one, where sloppy code at the same text raises the other
 */

// cspell:ignore rget
/** @type {ParseErrorEntry[]} */
const PARSE_ERRORS = [
	{
		template:
			"'import defer' can only be used with namespace imports ('import defer * as identifierName from ...').",
		probe: 'import defer a from "x"',
		sourceType: "module",
		importPhases: true
	},
	{
		template:
			"'import source' can only be used with direct identifier specifier imports ('import source identifierName from ...').",
		babel: "SourcePhaseImportRequiresDefault"
	},
	{
		template:
			"'import source' can only be used with direct identifier specifier imports.",
		probe: 'import source {a} from "x"',
		sourceType: "module",
		importPhases: true
	},
	{
		template: "'import' and 'export' may appear only with 'sourceType: module'",
		probe: "import a from 'x'",
		sourceType: "script"
	},
	{
		template: "'import' and 'export' may only appear at the top level",
		probe: "{ import a from 'x' }",
		sourceType: "module"
	},
	{
		template: "'import.*' can only be used in a dynamic import.",
		probe: "import.source",
		sourceType: "module",
		importPhases: true
	},
	{
		template: "'import.*' must not contain escaped characters",
		probe: "import.m\\u0065ta",
		sourceType: "module"
	},
	{
		template:
			"'new.target' can only be used in functions and class static block",
		probe: "new.target",
		sourceType: "script"
	},
	{
		template: "'new.target' must not contain escaped characters",
		probe: "function f(){ new.t\\u0061rget }",
		sourceType: "script"
	},
	{
		template: "'return' outside of function",
		probe: "return 1",
		sourceType: "script"
	},
	{
		template: "'super' keyword outside a method",
		probe: "super.x",
		sourceType: "script"
	},
	{
		template: "'with' in strict mode",
		probe: "'use strict'; with (a) {}",
		sourceType: "script"
	},
	{
		template: "* loop variable declaration may not have an initializer",
		probe: "for (var a = 1 of b);",
		sourceType: "script"
	},
	{
		template:
			"A string literal cannot be used as an exported binding without `from`.",
		probe: "export { 'a' }",
		sourceType: "module"
	},
	{
		template: "An export name cannot include a lone surrogate.",
		probe: "export { a as '\\uD800' }; var a",
		sourceType: "module"
	},
	{
		template: "Argument name clash",
		probe: "function f(a, a) { 'use strict' }",
		sourceType: "script"
	},
	{
		template: "Assigning to * in strict mode",
		probe: "'use strict'; eval = 1",
		sourceType: "script"
	},
	{
		template: "Binding * in strict mode",
		probe: "'use strict'; function eval() {}",
		sourceType: "script"
	},
	{ template: "Assigning to rvalue", probe: "1 = 2", sourceType: "script" },
	{ template: "Binding rvalue", babel: "InvalidLhsBinding" },
	{
		template: "Await expression cannot be a default value",
		probe: "async function f(a = await 1) {}",
		sourceType: "module"
	},
	{
		template: "Await using cannot appear outside of async function",
		probe: "function f() { await using x = y }",
		sourceType: "module"
	},
	{
		template: "Bad character escape sequence",
		probe: "a\\u0",
		sourceType: "script"
	},
	{
		template: "Bad escape sequence in untagged template literal",
		probe: "`\\u{`",
		sourceType: "script"
	},
	{
		template: "Binding member expression",
		babel: "InvalidPropertyBindingPattern"
	},
	{
		template: "Binding parenthesized expression",
		babel: "InvalidParenthesizedAssignment"
	},
	{
		template: "Parenthesized pattern",
		probe: "((a)) => 1",
		sourceType: "script"
	},
	{
		template: "Cannot use 'arguments' in class field initializer",
		probe: "class A { x = arguments }",
		sourceType: "script"
	},
	{
		template: "Cannot use 'await' as identifier inside an async function",
		probe: "async function f() { var await }",
		sourceType: "script"
	},
	{
		template: "Cannot use 'import.meta' outside a module",
		probe: "import.meta",
		sourceType: "script"
	},
	{
		template: "Cannot use 'yield' as identifier inside a generator",
		probe: "function* f() { var yield }",
		sourceType: "script"
	},
	{
		template: "Cannot use arguments in class static initialization block",
		probe: "class A { static { arguments } }",
		sourceType: "script"
	},
	{
		template: "Cannot use await in class static initialization block",
		probe: "class A { static { await } }",
		sourceType: "script"
	},
	{
		template: "Cannot use keyword 'await' outside an async function",
		probe: "function f() { await x }",
		sourceType: "module"
	},
	{
		template: "Classes can't have a field named 'constructor'",
		probe: "class A { constructor = 1 }",
		sourceType: "script"
	},
	{
		template: "Classes can't have a static field named 'prototype'",
		probe: "class A { static prototype = 1 }",
		sourceType: "script"
	},
	{
		template: "Classes can't have an element named '#constructor'",
		probe: "class A { #constructor }",
		sourceType: "script"
	},
	{
		template: "Classes may not have a static property named prototype",
		probe: "class A { static prototype() {} }",
		sourceType: "script"
	},
	{ template: "Code point out of bounds", babel: "InvalidCodePoint" },
	{
		template: "Comma is not permitted after the rest element",
		probe: "let [...a,] = b",
		sourceType: "script"
	},
	{
		template: "Complex binding patterns require an initialization value",
		probe: "let {a}",
		sourceType: "script"
	},
	{
		template: "Constructor can't be a generator",
		probe: "class A { *constructor() {} }",
		sourceType: "script"
	},
	{
		template: "Constructor can't be an async method",
		probe: "class A { async constructor() {} }",
		sourceType: "script"
	},
	{
		template: "Constructor can't have get/set modifier",
		probe: "class A { get constructor() {} }",
		sourceType: "script"
	},
	{
		template: "Deleting local variable in strict mode",
		probe: "'use strict'; var a; delete a",
		sourceType: "script"
	},
	{
		template: "Duplicate attribute key '*'",
		probe: "import a from 'x' with { type: 'a', type: 'b' }",
		sourceType: "module"
	},
	{
		template: "Duplicate constructor in the same class",
		probe: "class A { constructor() {} constructor() {} }",
		sourceType: "script"
	},
	{
		template: "Duplicate export 'default'",
		probe: "export default 1; export default 2",
		sourceType: "module"
	},
	{
		template: "Duplicate export '*'",
		probe: "export { a }; export { b as a }; var a, b",
		sourceType: "module"
	},
	{
		template: "Duplicate regular expression flag",
		probe: "/a/gg",
		sourceType: "script"
	},
	{
		template: "Escape sequence in keyword *",
		probe: "\\u0069f (a) {}",
		sourceType: "script"
	},
	{
		template: "Expected number in radix *",
		probe: "0b2",
		sourceType: "script"
	},
	{
		template: "Expecting Unicode escape sequence \\uXXXX",
		probe: "\\x",
		sourceType: "script"
	},
	{
		template: "Export '*' is not defined",
		probe: "export { a }",
		sourceType: "module"
	},
	{
		template: "Identifier '#*' has already been declared",
		probe: "class A { #a; #a }",
		sourceType: "script"
	},
	{
		template: "Identifier '*' has already been declared",
		probe: "let a; let a",
		sourceType: "script"
	},
	{
		template: "Identifier directly after number",
		probe: "1a",
		sourceType: "script"
	},
	{
		template:
			"Illegal 'use strict' directive in function with non-simple parameter list",
		probe: "function f(a = 1) { 'use strict' }",
		sourceType: "script"
	},
	{
		template: "Illegal newline after throw",
		probe: "throw\n1",
		sourceType: "script"
	},
	{
		template: "Invalid Unicode escape",
		probe: "\\u0000",
		sourceType: "script"
	},
	{ template: "Invalid escape sequence", probe: "'\\8'", sourceType: "module" },
	{
		template: "Invalid escape sequence in template string",
		babel: "InvalidEscapeSequenceTemplate"
	},
	{
		template: "Octal literal in strict mode",
		probe: "'use strict'; '\\08'",
		sourceType: "script"
	},
	{
		template: "Octal literal in template string",
		babel: "InvalidEscapeSequenceTemplate"
	},
	{
		template: "Invalid number",
		at: "0\\d",
		strict: true,
		probe: "'use strict'; 010",
		sourceType: "script"
	},
	{ template: "Invalid number", probe: "1e", sourceType: "script" },
	{
		template: "Invalid regular expression flag",
		probe: "/a/x",
		sourceType: "script"
	},
	{
		template: "Invalid regular expression: /*/: *",
		own: "invalid-regular-expression"
	},
	{ template: "Invalid use of 'super'", babel: "UnsupportedSuper" },
	{
		template: "Label '*' is already declared",
		probe: "a: a: 1",
		sourceType: "script"
	},
	{
		template:
			"Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses",
		probe: "a ?? b || c",
		sourceType: "script"
	},
	{
		template: "Missing catch or finally clause",
		probe: "try {}",
		sourceType: "script"
	},
	{
		template: "Missing initializer in * declaration",
		probe: "using a",
		sourceType: "module"
	},
	{
		template: "Multiple default clauses",
		probe: "switch (a) { default: default: }",
		sourceType: "script"
	},
	{
		template: "Not enough stack space to parse input",
		own: "not-enough-stack-space"
	},
	{
		template: "Numeric separator is not allowed at the first of digits",
		probe: "0x_1",
		sourceType: "script"
	},
	{
		template: "Numeric separator is not allowed at the last of digits",
		probe: "1_",
		sourceType: "script"
	},
	{
		template:
			"Numeric separator is not allowed in legacy octal numeric literals",
		probe: "0_1",
		sourceType: "script"
	},
	{
		template: "Numeric separator must be exactly one underscore",
		probe: "1__0",
		sourceType: "script"
	},
	{
		template: "Object pattern can't contain getter or setter",
		probe: "({get a(){}} = b)",
		sourceType: "script"
	},
	{
		template: "Only '=' operator can be used for specifying default value.",
		probe: "[a += 1] = b",
		sourceType: "script"
	},
	{
		template: "Optional chaining cannot appear in left-hand side",
		babel: "InvalidLhsOptionalChaining"
	},
	{
		template:
			"Optional chaining cannot appear in the callee of new expressions",
		probe: "new a?.b()",
		sourceType: "script"
	},
	{
		template:
			"Optional chaining cannot appear in the tag of tagged template expressions",
		probe: "a?.b``",
		sourceType: "script"
	},
	{
		template: "Private field '#*' must be declared in an enclosing class",
		probe: "class A { m() { this.#a } }",
		sourceType: "script"
	},
	{
		template: "Private fields can not be deleted",
		probe: "class A { #a; m() { delete this.#a } }",
		sourceType: "script"
	},
	{
		template: "Private identifier can only be left side of binary expression",
		babel: "PrivateInExpectedIn"
	},
	{
		template: "Redefinition of __proto__ property",
		probe: "({__proto__: 1, __proto__: 2})",
		sourceType: "script"
	},
	{ template: "Redefinition of property", own: "redefinition-of-property" },
	{
		template: "Rest elements cannot have a default value",
		probe: "[...a = 1] = b",
		sourceType: "script"
	},
	{
		template: "Setter cannot use rest params",
		probe: "({set a(...b){}})",
		sourceType: "script"
	},
	{
		template:
			"Shorthand property assignments are valid only in destructuring patterns",
		probe: "({a = 1})",
		sourceType: "script"
	},
	{
		template: "The keyword '*' is reserved",
		probe: "'use strict'; var implements",
		sourceType: "script"
	},
	{
		template: "The left-hand side of a for-of loop may not start with 'let'.",
		probe: "for (let.a of b);",
		sourceType: "script"
	},
	{
		template: "The only valid meta property for import is 'import.meta'",
		probe: "import.foo",
		sourceType: "module"
	},
	{
		template: "The only valid meta property for new is 'new.target'",
		probe: "new.foo",
		sourceType: "script"
	},
	{
		template: "Trailing comma is not allowed in import()",
		babel: "ImportCallArity"
	},
	{
		template: "Unexpected character '*'",
		probe: "\u0007",
		sourceType: "script"
	},
	{
		template: "Unexpected keyword '*'",
		probe: "var break",
		sourceType: "script"
	},
	{ template: "Unexpected token", probe: "a ~ ", sourceType: "script" },
	{ template: "Unsyntactic *", probe: "break", sourceType: "script" },
	{
		template: "Adjacent JSX elements must be wrapped in an enclosing tag",
		babel: "UnwrappedAdjacentJSXElements"
	},
	{
		template: "Expected corresponding JSX closing tag for <>",
		babel: "MissingClosingTagFragment"
	},
	{
		template: "Expected corresponding JSX closing tag for <*>",
		babel: "MissingClosingTagElement"
	},
	{
		template: "JSX attributes must only be assigned a non-empty expression",
		babel: "AttributeIsEmpty"
	},
	{ template: "Unterminated JSX contents", babel: "UnterminatedJsxContent" },
	{ template: "Unterminated comment", probe: "/* x", sourceType: "script" },
	{
		template: "Unterminated regular expression",
		probe: "/a",
		sourceType: "script"
	},
	{
		template: "Unterminated string constant",
		probe: "'a",
		sourceType: "script"
	},
	{ template: "Unterminated template", probe: "`a", sourceType: "script" },
	{
		template: "Unterminated template literal",
		probe: "`${`",
		sourceType: "script"
	},
	{
		template:
			"Using declaration cannot appear in the top level when source type is `script` or in the bare case statement",
		probe: "using x = y",
		sourceType: "script"
	},
	{
		template: "Using declaration is not allowed in for-in loops",
		probe: "for (using x in y);",
		sourceType: "module"
	},
	{
		template: "Using declaration is not allowed in single-statement positions",
		probe: "if (a) using x = y;",
		sourceType: "module"
	},
	{
		template: "Yield expression cannot be a default value",
		probe: "function* g(){ (a = yield) => 1 }",
		sourceType: "module"
	},
	{
		template: "getter should have no params",
		probe: "({get a(b){}})",
		sourceType: "script"
	},
	{
		template: "import call cannot be the target of `new`",
		babel: "ImportCallNotNewExpression"
	},
	{
		template: "let is disallowed as a lexically bound name",
		probe: "let let = 1",
		sourceType: "script"
	},
	{
		template: "setter should have exactly one param",
		probe: "({set a(){}})",
		sourceType: "script"
	},
	{
		template: "super() call outside constructor of a subclass",
		probe: "class A extends B { m() { super() } }",
		sourceType: "script"
	},
	// TypeScript's, raised only with `typescript`, which Babel's probes
	// here cannot read; Node.js strips none of the first, so Babel has no name
	{
		template: "TypeScript * is not supported in strip-only mode",
		own: "unsupported-typescript-syntax"
	},
	{
		template: "Abstract methods can only appear within an abstract class",
		babel: "NonAbstractClassHasAbstractMethod"
	},
	{
		template: "Abstract property cannot have an initializer",
		babel: "AbstractPropertyHasInitializer"
	},
	{
		template: "'*' modifier must precede 'static' modifier",
		babel: "InvalidModifiersOrder"
	},
	{
		template:
			"This member cannot have an 'override' modifier because its containing class does not extend another class",
		babel: "OverrideNotInSubClass"
	}
];

/**
 * @param {string} template a message, `*` standing for its variable parts
 * @returns {RegExp} what matches every message it stands for
 */
const parseErrorTemplateRegExp = (template) =>
	new RegExp(
		`^${template
			.replace(/[.+?^${}()|[\]\\]/g, "\\$&")
			.replace(/\*/g, "[\\s\\S]*")}$`
	);

/**
 * @param {string} name a Babel `reasonCode`
 * @returns {string} it kebab-cased
 */
const kebabCase = (name) =>
	name
		.replace(/([a-z0-9])([A-Z])/g, "$1-$2")
		.replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
		.toLowerCase();

/**
 * Every message the parser raises as a literal, `*` for each interpolation,
 * read off the calls to its raising methods.
 * @returns {Set<string>} the messages
 */
const collectRaisedMessages = () => {
	/** @type {Set<string>} */
	const messages = new Set();
	for (const file of ["syntax-core.js", "syntax-parser.js", "regexp.js"]) {
		const source = fs.readFileSync(
			path.resolve(__dirname, "../lib/javascript", file),
			"utf8"
		);
		const call = /\b(?:raise|raiseRecoverable|invalidStringToken)\(/g;
		for (
			let match = call.exec(source);
			match !== null;
			match = call.exec(source)
		) {
			let depth = 1;
			let end = call.lastIndex;
			while (depth > 0 && end < source.length) {
				const char = source[end];
				if (char === '"' || char === "'" || char === "`") {
					end++;
					while (end < source.length && source[end] !== char) {
						if (source[end] === "\\") end++;
						end++;
					}
				} else if (char === "(") {
					depth++;
				} else if (char === ")") {
					depth--;
				}
				end++;
			}
			const args = source.slice(call.lastIndex, end - 1);
			for (const literal of args.matchAll(
				/`(?:[^`\\]|\\[\s\S])*`|"(?:[^"\\]|\\[\s\S])*"/g
			)) {
				const text = literal[0]
					.slice(1, -1)
					.replace(/\$\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, "*")
					.replace(/\\\\/g, "\\")
					.replace(/\s+/g, " ");
				// Literals naming a node type ride along in casts; a message has a space.
				// The pattern validator's own reach the parser wrapped, as one error.
				if (!text.includes(" ")) continue;
				messages.add(
					file === "regexp.js" && literal.index === args.search(/\S/)
						? `Invalid regular expression: /*/: ${text}`
						: text
				);
			}
		}
	}
	return messages;
};

/**
 * The part of `@babel/parser` read here. It is the copy `@babel/core` resolves,
 * loaded by path, so the typings TypeScript finds may be another version's.
 * @typedef {object} BabelParser
 * @property {(code: string, options: { errorRecovery: boolean, sourceType: "script" | "module", plugins: string[] }) => { errors: { pos: number, reasonCode: string }[] }} parse
 */

/** @typedef {[string, string] | [string, string, string] | [string, string, string, true]} ParseErrorCode a message's template, its code and, where one message names two errors, what the source matches at the error and whether only strict code raises it */

/**
 * Each parse error message the parser raises paired with its code: Babel's
 * for the same error, read off a probe both parsers reject.
 * @returns {ParseErrorCode[]} the templates and their codes, in match order
 */
const collectParseErrorCodes = () => {
	/** @type {BabelParser} */
	const babel = require(BABEL_PARSER);

	const babelSource = fs.readFileSync(BABEL_PARSER, "utf8");

	const { parseProgram } = require("../lib/javascript/syntax").parser;

	const patterns = PARSE_ERRORS.map((entry) =>
		parseErrorTemplateRegExp(entry.template)
	);
	// A message built from interpolations alone is matched the other way round.
	for (const message of collectRaisedMessages()) {
		const asPattern = parseErrorTemplateRegExp(message.replace(/\*+/g, "*"));
		if (
			patterns.every((pattern) => !pattern.test(message)) &&
			PARSE_ERRORS.every((entry) => !asPattern.test(entry.template))
		) {
			throw new Error(`no PARSE_ERRORS template matches "${message}"`);
		}
	}
	/** @type {ParseErrorCode[]} */
	const codes = PARSE_ERRORS.map((entry, index) => {
		if (entry.own !== undefined) return [entry.template, entry.own];
		if (entry.babel !== undefined) {
			if (!new RegExp(`\\n\\s+${entry.babel}:`).test(babelSource)) {
				throw new Error(`Babel names no parse error ${entry.babel}`);
			}
			return [entry.template, kebabCase(entry.babel)];
		}
		const probe = /** @type {string} */ (entry.probe);
		const sourceType = entry.sourceType || "script";
		/** @type {{ message: string, pos: number } | undefined} */
		let raised;
		try {
			parseProgram(probe, 0, {
				sourceType,
				importPhases: entry.importPhases === true
			});
		} catch (error) {
			const syntaxError = /** @type {SyntaxError & { pos: number }} */ (error);
			raised = {
				message: syntaxError.message.replace(/ \(\d+:\d+\)$/, ""),
				pos: syntaxError.pos
			};
		}
		const matched =
			raised === undefined
				? -1
				: patterns.findIndex(
						(pattern, i) =>
							pattern.test(raised.message) &&
							(PARSE_ERRORS[i].at === undefined ||
								new RegExp(PARSE_ERRORS[i].at, "y").exec(
									probe.slice(raised.pos)
								) !== null)
					);
		if (matched !== index) {
			throw new Error(
				`probe ${JSON.stringify(probe)} raises ${
					raised ? `"${raised.message}"` : "nothing"
				}, not "${entry.template}"`
			);
		}
		const at = /** @type {{ message: string, pos: number }} */ (raised).pos;
		/** @type {string | undefined} */
		let reasonCode;
		try {
			const { errors } = babel.parse(probe, {
				errorRecovery: true,
				sourceType,
				plugins: entry.importPhases
					? ["sourcePhaseImports", "deferredImportEvaluation"]
					: []
			});
			const error =
				errors.find(
					/**
					 * @param {{ pos: number }} item a recovered error
					 * @returns {boolean} whether it is the one our parser raised
					 */
					(item) => item.pos === at
				) || errors[0];
			reasonCode = error && error.reasonCode;
		} catch (error) {
			reasonCode = /** @type {{ reasonCode?: string }} */ (error).reasonCode;
		}
		if (reasonCode === undefined) {
			throw new Error(`Babel raises no error for ${JSON.stringify(probe)}`);
		}
		const code = kebabCase(reasonCode);
		if (entry.at === undefined) return [entry.template, code];
		return entry.strict
			? [entry.template, code, entry.at, true]
			: [entry.template, code, entry.at];
	});
	// Last, for a message built at run time that no template above names.
	codes.push(["*", "syntax-error"]);
	return codes;
};

// Where a bundle may run, by the names `globals` gives the environments.
/** @type {("builtin" | "browser" | "worker" | "serviceworker" | "node" | "commonjs")[]} */
const GLOBAL_ENVIRONMENTS = [
	"builtin",
	"browser",
	"worker",
	"serviceworker",
	"node",
	"commonjs"
];

/**
 * The names of the globals a bundle may read, as a section of the data module.
 * @returns {string} its source
 */
const renderGlobalNames = () => {
	const globals = require("globals");

	/** @type {Set<string>} */
	const names = new Set();
	for (const environment of GLOBAL_ENVIRONMENTS) {
		for (const name of Object.keys(globals[environment])) names.add(name);
	}
	return `
// The globals of the language, browsers, workers and Node.js, space separated.
/**
 * @returns {string[]} the names, fresh on each call
 */
const globalNames = () => ${JSON.stringify([...names].sort().join(" "))}.split(" ");
`;
};

/**
 * Build the module the parser classifies with: the identifier ranges the
 * tokenizer reads and the property names `\\p{...}` accepts.
 * @returns {string} its source
 */
const renderData = () => {
	const tables = collectIdentifierTables();
	const nodeTables = collectNodeTables();
	const narrow = collectNarrowIdentifierTables();
	return `${renderHeader(
		`acorn ${acorn.version}, @unicode/unicode-8.0.0 ${require("@unicode/unicode-8.0.0/package.json").version}, globals ${require("globals/package.json").version}`
	)}
${renderTable(
	"IDENTIFIER_START_RANGES",
	"Non-ASCII code points in the BMP that may start an identifier.",
	tables.start,
	0x80
)}
${renderTable(
	"IDENTIFIER_PART_RANGES",
	"Non-ASCII code points in the BMP that may continue an identifier.",
	tables.part,
	0x80
)}
${renderTable(
	"ASTRAL_IDENTIFIER_START_RANGES",
	"Code points above the BMP that may start an identifier.",
	tables.astralStart,
	FIRST_ASTRAL
)}
${renderTable(
	"ASTRAL_IDENTIFIER_PART_RANGES",
	"Code points above the BMP that may continue an identifier.",
	tables.astralPart,
	FIRST_ASTRAL
)}
${renderTable(
	"NARROW_IDENTIFIER_START_RANGES",
	"Code points that may start an identifier as of Unicode 8.0, which the printer writes unescaped.",
	narrow.start,
	0
)}
${renderTable(
	"NARROW_IDENTIFIER_PART_RANGES",
	"Code points that may continue an identifier as of Unicode 8.0, which the printer writes unescaped.",
	narrow.part,
	0
)}
${renderUnicodeProperties()}
${renderNumberTable(
	"NodeType",
	"Every node type the parser makes, by its ESTree name.",
	nodeTables.types
)}
${renderNumberTable(
	"Field",
	"The fields that hold a node or a list of them, by their ESTree name.",
	nodeTables.fields
)}
${renderNumberTable(
	"Flag",
	"The boolean fields, as bits of a node's flags.",
	nodeTables.flags
)}
${renderNumberTable(
	"Part",
	"The text fields beyond an identifier's name and a literal's value.",
	nodeTables.parts
)}
// Each node type's fields as \`name:kind:slot[:from[:last]]\`, in its objects'
// order: a flag's slot is its \`Flag\` bit, else its place in the record. Acorn's
// objects hold it from edition \`from\`, after every other field below \`last\`.
/** @type {Record<string, string>} */
const NODE_FIELDS = ${JSON.stringify(collectNodeFields(), null, 1)};
${renderGlobalNames()}
module.exports.ASTRAL_IDENTIFIER_PART_RANGES = ASTRAL_IDENTIFIER_PART_RANGES;
module.exports.ASTRAL_IDENTIFIER_START_RANGES = ASTRAL_IDENTIFIER_START_RANGES;
module.exports.IDENTIFIER_PART_RANGES = IDENTIFIER_PART_RANGES;
module.exports.IDENTIFIER_START_RANGES = IDENTIFIER_START_RANGES;
module.exports.NARROW_IDENTIFIER_PART_RANGES = NARROW_IDENTIFIER_PART_RANGES;
module.exports.NARROW_IDENTIFIER_START_RANGES = NARROW_IDENTIFIER_START_RANGES;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.NODE_FIELDS = NODE_FIELDS;
module.exports.NodeType = NodeType;
module.exports.Part = Part;
module.exports.UNICODE_BINARY_PROPERTIES = UNICODE_BINARY_PROPERTIES;
module.exports.UNICODE_BINARY_PROPERTIES_OF_STRINGS =
	UNICODE_BINARY_PROPERTIES_OF_STRINGS;
module.exports.UNICODE_GENERAL_CATEGORY_VALUES = UNICODE_GENERAL_CATEGORY_VALUES;
module.exports.UNICODE_SCRIPT_VALUES = UNICODE_SCRIPT_VALUES;
module.exports.globalNames = globalNames;
`;
};

/**
 * Build the module only a full TypeScript parse reads, so a build that strips
 * types never loads its layouts: the types whose record it lays out itself.
 * @returns {string} its source
 */
const renderTypeScriptData = () => {
	const javascript = collectNodeFields();
	const typescript = collectNodeFields(true);
	/** @type {Record<string, string>} */
	const own = {};
	for (const name of Object.keys(typescript)) {
		if (typescript[name] !== javascript[name]) own[name] = typescript[name];
	}
	return `${renderHeader("the node types this script names")}
// The node types a full TypeScript tree lays out otherwise than \`NODE_FIELDS\`
// does, or alone holds, written the same way.
/** @type {Record<string, string>} */
const TYPESCRIPT_NODE_FIELDS = ${JSON.stringify(own, null, 1)};

module.exports.TYPESCRIPT_NODE_FIELDS = TYPESCRIPT_NODE_FIELDS;
`;
};

/**
 * Generate the public full-tree node types from the same layouts as the writer.
 * Child types are conservative where the layout itself does not name a grammar
 * category. No TypeScript parser package is needed by consumers.
 * @returns {string} the declaration source
 */
const renderTypeScriptEstree = () => {
	const types = collectNodeFields(true);
	/** @type {Record<string, string>} */
	const precise = {
		"Program.body": "TypeScriptEstreeNode[]",
		"Program.sourceType": '"script" | "module"',
		"Identifier.name": "string",
		"PrivateIdentifier.name": "string",
		"JSXIdentifier.name": "string",
		"JSXText.value": "string",
		"TSEnumDeclaration.id": "TypeScriptEstreeIdentifier",
		"TSEnumDeclaration.body": "TypeScriptEstreeTSEnumBody",
		"TSEnumBody.members": "TypeScriptEstreeTSEnumMember[]",
		"TSInterfaceDeclaration.id": "TypeScriptEstreeIdentifier",
		"TSTypeAliasDeclaration.id": "TypeScriptEstreeIdentifier",
		"TemplateElement.value": "{ raw: string; cooked: string | null }"
	};
	/** @type {Record<string, string>} */
	const fieldTypes = {
		node: "TypeScriptEstreeChild",
		list: "TypeScriptEstreeChild[]",
		flag: "boolean",
		string: "string | null",
		optional: "string | boolean",
		value: "string | number | bigint | boolean | RegExp | null"
	};
	const nodes = Object.entries(types).map(([name, layout]) => {
		const fields = layout
			.split(" ")
			.filter(Boolean)
			.map((part) => {
				const [field, kind, , edition] = part.split(":", 4);
				const optional =
					kind === "optional" || (edition !== undefined && edition !== "0");
				return `${field}${optional ? "?" : ""}: ${precise[`${name}.${field}`] || fieldTypes[kind]};`;
			});
		if (name === "Literal") {
			fields.push(
				"regex?: { pattern: string; flags: string };",
				"bigint?: string;"
			);
		}
		return `export interface TypeScriptEstree${name} extends TypeScriptEstreeBase { type: "${name}"; ${fields.join(" ")} }`;
	});
	return `/* GENERATED by tooling/generate-js-data.js - do not edit. */

/** Offsets of a full tree's materialized node. */
export interface TypeScriptEstreeBase {
	start: number;
	end: number;
	range?: [number, number];
	loc?: import("estree").SourceLocation;
}

/** Input is structural: external parsers need not depend on webpack's node types. */
export interface TypeScriptEstreeProgramInput {
	type: "Program";
	body: readonly { type: string }[];
	sourceType: "script" | "module";
}

/** A full TypeScript program's numeric handle, not a different runtime value. */
export type TypeScriptProgramHandle = number & { readonly __typescriptProgram: true };

/** The full tree's node kinds and fields. */
${nodes.join("\n")}

export type TypeScriptEstreeNode = ${Object.keys(types)
		.map((name) => `TypeScriptEstree${name}`)
		.join(" | ")};
export type TypeScriptEstreeChild = TypeScriptEstreeNode | null;
`;
};

/**
 * Build the module only the printer reads, so a build that parses without
 * minifying through it never loads these tables.
 * @returns {string} its source
 */
const renderPrinterData = () => `${renderHeader(
	[
		...["typescript", "@webref/idl", "globals"].map(
			(name) => `${name} ${require(`${name}/package.json`).version}`
		),
		`@mdn/browser-compat-data ${bcd.__meta.version}`
	].join(", ")
)}${renderNativeObjects()}${renderParserTables()}${renderDomProperties()}${renderFoldedBuiltIns()}${renderPureBuiltIns()}
module.exports.domProperties = domProperties;
module.exports.foldedBuiltIns = foldedBuiltIns;
module.exports.pureBuiltIns = pureBuiltIns;
module.exports.nativeObjectTables = nativeObjectTables;
module.exports.parserTables = parserTables;
`;

/**
 * The Unicode property names `\\p{...}` accepts, as a section of that module.
 * @returns {string} its source
 */
const renderUnicodeProperties = () => {
	const properties = collectUnicodeProperties();
	return `
// The Unicode property names each ECMAScript edition accepts in \\p{...}.
/** @type {Record<string, string>} */
const UNICODE_BINARY_PROPERTIES = ${JSON.stringify(properties.binary, null, 1)};

/** @type {Record<string, string>} */
const UNICODE_BINARY_PROPERTIES_OF_STRINGS = ${JSON.stringify(
		properties.binaryOfStrings,
		null,
		1
	)};

/** @type {string} */
const UNICODE_GENERAL_CATEGORY_VALUES = ${JSON.stringify(
		properties.generalCategory
	)};

/** @type {Record<string, string>} */
const UNICODE_SCRIPT_VALUES = ${JSON.stringify(properties.script, null, 1)};
`;
};

/**
 * Build the module only a parse reporting an error reads, so one reporting
 * none never loads its table.
 * @returns {string} its source
 */
const renderParseErrorCodes = () => `${renderHeader(
	`acorn ${acorn.version}, @babel/parser ${
		/** @type {{ version: string }} */ (
			require(path.join(BABEL_PARSER, "../../package.json"))
		).version
	}`
)}
// Each parse error message, \`*\` for its variable parts, with its code: Babel's
// \`reasonCode\` for the same error kebab-cased, where Babel has one, and
// where one message names two errors, what the source matches at the error.
/** @type {([string, string] | [string, string, string] | [string, string, string, true])[]} */
const PARSE_ERROR_CODES = ${JSON.stringify(collectParseErrorCodes(), null, 1)};

module.exports = PARSE_ERROR_CODES;
`;

/**
 * Build the module only a JSX text or attribute with an `&` reads.
 * @returns {string} its source
 */
const renderJsxData = () => {
	const entities = require("acorn-jsx/xhtml");

	return `${renderHeader(
		`acorn-jsx ${require("acorn-jsx/package.json").version}`
	)}
// What each entity JSX reads stands for: XHTML's, fewer than HTML's.
/** @type {Readonly<Record<string, string>>} */
const JSX_ENTITIES = Object.freeze(Object.assign(Object.create(null), ${JSON.stringify(
		entities,
		null,
		1
	).replace(
		/[^\n -~]/g,
		(character) =>
			`\\u${character.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`
	)}));

module.exports.JSX_ENTITIES = JSX_ENTITIES;
`;
};

/**
 * Build the module only an edit reads, so a parse whose visitors edit nothing
 * never loads these tables.
 * @returns {string} its source
 */
const renderFieldGoals = () => {
	const fieldGoals = collectFieldGoals();
	return `${renderHeader(
		`@types/estree ${
			JSON.parse(
				fs.readFileSync(require.resolve("@types/estree/package.json"), "utf8")
			).version
		}`
	)}
// Each node type's node and list fields as \`name:goal:set\`, read off
// @types/estree: what text written into the field parses as, \`goal?\` where it
// may hold none, and which of \`FIELD_TYPE_SETS\` holds the types it takes.
/** @type {Record<string, string>} */
const FIELD_GOALS = ${JSON.stringify(fieldGoals.goals, null, 1)};
// The node types a field takes, as \`FIELD_GOALS\` indexes them.
/** @type {string[]} */
const FIELD_TYPE_SETS = ${JSON.stringify(fieldGoals.types, null, 1)};

module.exports.FIELD_GOALS = FIELD_GOALS;
module.exports.FIELD_TYPE_SETS = FIELD_TYPE_SETS;
`;
};

/**
 * Write one generated module, or report that it is stale.
 * @param {string} target where it belongs
 * @param {string} source what it should hold
 * @returns {Promise<void>} settles once the file is written or checked
 */
const writeGenerated = async (target, source) => {
	const write = process.argv.includes("--write");
	const name = path.relative(path.resolve(__dirname, ".."), target);

	// Loaded here, not at the top: tests read this module's tables, and Bun's
	// worker threads exit when they load prettier.
	const prettier = require("prettier");
	const { toLatin1Source } = require("./latin1-source");

	const config = await prettier.resolveConfig(target);
	const formatted = await prettier.format(toLatin1Source(source), {
		...config,
		filepath: target
	});
	const current = fs.existsSync(target)
		? fs.readFileSync(target, "utf8")
		: null;
	if (current === formatted) {
		process.stdout.write(`${name} is up to date\n`);
		return;
	}
	if (write) {
		fs.writeFileSync(target, formatted);
		process.stdout.write(`${name} updated\n`);
		return;
	}
	process.stderr.write(`${name} is out of date — run \`yarn fix:special\`\n`);
	process.exitCode = 1;
};

/**
 * Write the generated modules, or report those that are stale.
 * @returns {Promise<void>} settles once each is written or checked
 */
const generate = async () => {
	await writeGenerated(DATA_TARGET, renderData());
	await writeGenerated(PRINTER_DATA_TARGET, renderPrinterData());
	await writeGenerated(PARSE_ERROR_CODES_TARGET, renderParseErrorCodes());
	await writeGenerated(FIELD_GOALS_TARGET, renderFieldGoals());
	await writeGenerated(JSX_DATA_TARGET, renderJsxData());
	await writeGenerated(TYPESCRIPT_DATA_TARGET, renderTypeScriptData());
	await writeGenerated(TYPESCRIPT_ESTREE_TARGET, renderTypeScriptEstree());
};

if (require.main === module) {
	// `generate` is async, so a failed generation has to be turned back into a
	// non-zero exit rather than left as an unhandled rejection.
	generate().catch((/** @type {ThrownValue} */ error) => {
		process.stderr.write(
			`${error instanceof Error ? error.stack : String(error)}\n`
		);
		process.exitCode = 1;
	});
}

module.exports.DATA_TARGET = DATA_TARGET;
module.exports.PRINTER_DATA_TARGET = PRINTER_DATA_TARGET;
module.exports.collectDomProperties = collectDomProperties;
module.exports.collectFieldGoals = collectFieldGoals;
module.exports.collectIdentifierTables = collectIdentifierTables;
module.exports.collectNarrowIdentifierTables = collectNarrowIdentifierTables;
module.exports.collectNativeObjects = collectNativeObjects;
module.exports.collectNodeFields = collectNodeFields;
module.exports.collectNodeTables = collectNodeTables;
module.exports.collectUnicodeProperties = collectUnicodeProperties;
module.exports.encodeRanges = encodeRanges;
module.exports.renderTypeScriptEstree = renderTypeScriptEstree;
