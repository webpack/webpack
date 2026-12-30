/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore Ocdfijos

/**
 * `util.inspect` and `util.format`: any value as Node.js writes it.
 */

const types = require("./types");

// Kept, as a program may replace them.
const { getOwnPropertyDescriptor, getOwnPropertyNames } = Object;
const { getOwnPropertySymbols, getPrototypeOf, keys: namesOf } = Object;
const { hasOwnProperty, propertyIsEnumerable } = Object.prototype;

const CUSTOM = Symbol.for("nodejs.util.inspect.custom");
// Entries shorter than this are put on lines of several.
const SHORT_ENTRY = 6;
const MOST_COLUMNS = 16;
const LONG_TEXT = 16;

/**
 * How values are written, `INSPECT_DEFAULTS` with what a call changes.
 * @typedef {object} InspectOptions
 * @property {boolean} showHidden whether what is not enumerable is written
 * @property {number | null} depth how deep objects are written
 * @property {boolean} colors whether colors are
 * @property {boolean} customInspect whether an object may write itself
 * @property {boolean} showProxy whether a proxy is told from its target
 * @property {number | null} maxArrayLength how many items are written
 * @property {number | null} maxStringLength how many units of a string are
 * @property {number} breakLength how long a line may be
 * @property {number | boolean} compact how many inner levels share a line
 * @property {boolean | ((first: string, second: string) => number)} sorted whether properties are sorted
 * @property {boolean | "get" | "set"} getters whether getters are run
 * @property {boolean} numericSeparator whether digits are grouped
 */

/**
 * What one call of `inspect` keeps.
 * @typedef {object} InspectState
 * @property {unknown[]} seen the objects around the value
 * @property {Map<object, number> | undefined} circular the number of each object a cycle leads back to
 * @property {number} indentation how far the lines are indented
 * @property {number} currentDepth how deep the value is
 * @property {(text: string, style: string) => string} stylize colors a text
 */

/** @type {InspectOptions} */
const INSPECT_DEFAULTS = {
	showHidden: false,
	depth: 2,
	colors: false,
	customInspect: true,
	showProxy: false,
	maxArrayLength: 100,
	maxStringLength: 10000,
	breakLength: 80,
	compact: 3,
	sorted: false,
	getters: false,
	numericSeparator: false
};

const STYLES = {
	special: "cyan",
	number: "yellow",
	bigint: "yellow",
	boolean: "yellow",
	undefined: "grey",
	null: "bold",
	string: "green",
	symbol: "green",
	date: "magenta",
	regexp: "red",
	module: "underline"
};

const COLORS = {
	reset: [0, 0],
	bold: [1, 22],
	dim: [2, 22],
	italic: [3, 23],
	underline: [4, 24],
	blink: [5, 25],
	inverse: [7, 27],
	hidden: [8, 28],
	strikethrough: [9, 29],
	doubleunderline: [21, 24],
	black: [30, 39],
	red: [31, 39],
	green: [32, 39],
	yellow: [33, 39],
	blue: [34, 39],
	magenta: [35, 39],
	cyan: [36, 39],
	white: [37, 39],
	bgBlack: [40, 49],
	bgRed: [41, 49],
	bgGreen: [42, 49],
	bgYellow: [43, 49],
	bgBlue: [44, 49],
	bgMagenta: [45, 49],
	bgCyan: [46, 49],
	bgWhite: [47, 49],
	framed: [51, 54],
	overlined: [53, 55],
	gray: [90, 39],
	grey: [90, 39],
	redBright: [91, 39],
	greenBright: [92, 39],
	yellowBright: [93, 39],
	blueBright: [94, 39],
	magentaBright: [95, 39],
	cyanBright: [96, 39],
	whiteBright: [97, 39]
};

// eslint-disable-next-line no-control-regex
const COLOR_CODES = /\u001B\[\d+m/g;

/**
 * @param {string} text a text
 * @returns {string} it as it is
 */
const plain = (text) => text;

/**
 * @param {string} text a text
 * @param {string} style what it is, one of `STYLES`
 * @returns {string} it in that color
 */
const colored = (text, style) => {
	const color = COLORS[inspect.styles[style]];
	return color === undefined
		? text
		: `\u001B[${color[0]}m${text}\u001B[${color[1]}m`;
};

/**
 * @param {string} unit a unit no literal has as it is
 * @returns {string} it escaped
 */
const escapeUnit = (unit) => {
	const at = "\b\t\n\f\r\\".indexOf(unit);
	if (at !== -1) return `\\${["b", "t", "n", "f", "r", "\\"][at]}`;
	const code = unit.charCodeAt(0);
	const digits = code.toString(16);
	return code < 256
		? `\\x${digits.toUpperCase().padStart(2, "0")}`
		: `\\u${digits}`;
};

/**
 * @param {string} text a text
 * @returns {string} it as a literal, with the quotes it needs the fewest escapes for
 */
const quoted = (text) => {
	let quote = "'";
	if (text.includes("'")) {
		if (!text.includes('"')) quote = '"';
		else if (!text.includes("`") && !text.includes("${")) quote = "`";
	}
	let result = text.replace(
		// eslint-disable-next-line no-control-regex
		/[\0-\u001F\u007F-\u009F\\]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g,
		escapeUnit
	);
	if (quote === "'") result = result.replace(/'/g, "\\'");
	return `${quote}${result}${quote}`;
};

/**
 * @param {string} text digits
 * @returns {string} them in groups of three from the end
 */
const grouped = (text) => text.replace(/\B(?=(?:\d{3})+$)/g, "_");

/**
 * @param {number} value a number
 * @param {InspectOptions} options how
 * @returns {string} it
 */
const numberText = (value, options) => {
	if (Object.is(value, -0)) return "-0";
	const text = `${value}`;
	if (!options.numericSeparator || !/^-?\d+(?:\.\d+)?$/.test(text)) return text;
	const [integer, fraction] = text.split(".", 2);
	const first = grouped(integer);
	return fraction === undefined
		? first
		: `${first}.${fraction.replace(/\d{3}(?=\d)/g, "$&_")}`;
};

/**
 * @param {number} count how many more there are
 * @returns {string} the note saying so
 */
const more = (count) => `... ${count} more item${count > 1 ? "s" : ""}`;

/**
 * @param {unknown} value a primitive value
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @returns {string} it
 */
const formatPrimitive = (value, options, state) => {
	const { stylize } = state;
	if (typeof value === "string") {
		let text = value;
		let trailer = "";
		const most = options.maxStringLength;
		if (text.length > most) {
			const left = text.length - most;
			text = text.slice(0, most);
			trailer = `... ${left} more character${left > 1 ? "s" : ""}`;
		}
		if (
			options.compact !== true &&
			text.length > LONG_TEXT &&
			text.length > options.breakLength - state.indentation - 4
		) {
			return (
				text
					.split(/(?<=\n)/)
					.map((line) => stylize(quoted(line), "string"))
					.join(` +\n${" ".repeat(state.indentation + 2)}`) + trailer
			);
		}
		return stylize(quoted(text), "string") + trailer;
	}
	if (typeof value === "number") {
		return stylize(numberText(value, options), "number");
	}
	if (typeof value === "bigint") {
		return stylize(
			`${options.numericSeparator ? grouped(`${value}`) : value}n`,
			"bigint"
		);
	}
	if (typeof value === "boolean") return stylize(`${value}`, "boolean");
	if (value === undefined) return stylize("undefined", "undefined");
	return stylize(value.toString(), "symbol");
};

/**
 * @param {object} object an object
 * @param {string | symbol} name a property's name
 * @returns {unknown} its value, `undefined` when reading it throws
 */
const readSafely = (object, name) => {
	try {
		return object[name];
	} catch (_err) {
		return undefined;
	}
};

/**
 * @param {object} object an object
 * @returns {string | null} the name of the class it is of, `null` when it inherits from nothing with one
 */
const constructorName = (object) => {
	let holder = object;
	let first;
	while (holder !== null && holder !== undefined) {
		const own = getOwnPropertyDescriptor(holder, "constructor");
		if (
			own !== undefined &&
			typeof own.value === "function" &&
			own.value.name !== "" &&
			isInstance(object, own.value)
		) {
			return own.value.name;
		}
		holder = getPrototypeOf(holder);
		if (first === undefined) first = holder;
	}
	return null;
};

/**
 * @param {unknown} value any value
 * @param {Function} Class a class
 * @returns {boolean} whether it is one of its instances
 */
const isInstance = (value, Class) => {
	try {
		return value instanceof Class;
	} catch (_err) {
		return false;
	}
};

/**
 * @param {string | null} constructor its class's name
 * @param {string} tag what it is tagged, `""` for none
 * @param {string} fallback what it is when its class has no name
 * @param {string=} size how many items it has
 * @returns {string} what is written before its braces
 */
const prefixOf = (constructor, tag, fallback, size = "") => {
	const suffix = tag !== "" && constructor !== tag ? `[${tag}] ` : "";
	return constructor === null
		? `[${fallback}${size}: null prototype] ${suffix}`
		: `${constructor}${size} ${suffix}`;
};

/**
 * @param {object} value an object
 * @param {boolean} showHidden whether what is not enumerable counts
 * @returns {(string | symbol)[]} the names of the properties written
 */
const keysOf = (value, showHidden) => {
	const symbols = getOwnPropertySymbols(value);
	if (showHidden) return [...getOwnPropertyNames(value), ...symbols];
	return [
		...namesOf(value),
		...symbols.filter((key) => propertyIsEnumerable.call(value, key))
	];
};

/**
 * @param {string} name a name
 * @returns {boolean} whether it is an index of an array
 */
const isIndex = (name) =>
	typeof name === "string" && /^(?:0|[1-9]\d{0,9})$/.test(name);

/**
 * @param {Function} value a function
 * @param {string | null} constructor its class's name
 * @param {string} tag what it is tagged
 * @returns {string} what is written of it but its properties
 */
const functionBase = (value, constructor, tag) => {
	const own = getOwnPropertyDescriptor(value, "prototype");
	if (own !== undefined && !own.writable && runtime.objectFlags(value) & 128) {
		const hasName = hasOwnProperty.call(value, "name");
		let text = `[class ${(hasName && value.name) || "(anonymous)"}`;
		if (constructor !== "Function" && constructor !== null) {
			text += ` [${constructor}]`;
		}
		if (tag !== "" && constructor !== tag) text += ` [${tag}]`;
		if (constructor === null) {
			text += " extends [null prototype]";
		} else {
			const { name } = getPrototypeOf(value);
			if (name) text += ` extends ${name}`;
		}
		return `${text}]`;
	}
	const kind = `${types.isAsyncFunction(value) ? "Async" : ""}${
		types.isGeneratorFunction(value) ? "Generator" : ""
	}Function`;
	let text = `[${kind}`;
	if (constructor === null) text += " (null prototype)";
	text += value.name === "" ? " (anonymous)" : `: ${String(value.name)}`;
	text += "]";
	if (constructor !== kind && constructor !== null) text += ` ${constructor}`;
	if (tag !== "" && constructor !== tag) text += ` [${tag}]`;
	return text;
};

/**
 * @param {Error} error an error
 * @param {string | null} constructor its class's name
 * @param {string} tag what it is tagged
 * @param {(string | symbol)[]} keys its properties, those its stack shows taken out
 * @returns {string} what is written of it but its properties
 */
const errorBase = (error, constructor, tag, keys) => {
	const name =
		error.name === undefined || error.name === null
			? "Error"
			: String(error.name);
	const { stack } = error;
	let text =
		typeof stack === "string" && stack !== ""
			? stack
			: Error.prototype.toString.call(error);
	for (const key of ["name", "message", "stack"]) {
		const at = keys.indexOf(key);
		if (at !== -1 && text.includes(String(error[key]))) keys.splice(at, 1);
	}
	if (
		"cause" in error &&
		hasOwnProperty.call(error, "cause") &&
		!keys.includes("cause")
	) {
		keys.push("cause");
	}
	if (Array.isArray(error.errors) && !keys.includes("errors")) {
		keys.push("errors");
	}
	// The class, when the name does not say it.
	if (
		constructor !== null &&
		name.endsWith("Error") &&
		text.startsWith(name) &&
		(text.length === name.length ||
			text[name.length] === ":" ||
			text[name.length] === "\n") &&
		!name.includes(constructor)
	) {
		text =
			constructor.includes(name) || name === "Error"
				? `${constructor}${text.slice(name.length)}`
				: `${constructor} [${name}]${text.slice(name.length)}`;
	}
	const at = text.indexOf("\n    at");
	return at === -1 ? `[${text}]` : text;
};

/**
 * @param {unknown} value any value
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @param {number} recursion how deep it is
 * @param {boolean=} isEntry whether it is an array's or a collection's item
 * @returns {string} it
 */
const formatValue = (value, options, state, recursion, isEntry = false) => {
	if (typeof value !== "object" && typeof value !== "function") {
		return formatPrimitive(value, options, state);
	}
	if (value === null) return state.stylize("null", "null");
	const context = value;
	let target = value;
	if (types.isProxy(value)) {
		if (runtime.proxyTarget(value) === null) {
			return state.stylize("<Revoked Proxy>", "special");
		}
		if (options.showProxy) {
			return formatProxy(value, options, state, recursion);
		}
		while (types.isProxy(target) && runtime.proxyTarget(target) !== null) {
			target = runtime.proxyTarget(target);
		}
	}
	if (options.customInspect) {
		const custom = target[CUSTOM];
		if (
			typeof custom === "function" &&
			custom !== inspect &&
			!(target.constructor && target.constructor.prototype === target)
		) {
			const depth = options.depth === null ? null : options.depth - recursion;
			const written = custom.call(
				context,
				depth,
				{ ...options, stylize: state.stylize, depth },
				inspect
			);
			if (written !== target) {
				return typeof written === "object" && written !== null
					? formatValue(written, options, state, recursion)
					: String(written).replace(
							/\n/g,
							`\n${" ".repeat(state.indentation)}`
						);
			}
		}
	}
	if (state.seen.includes(target)) {
		if (state.circular === undefined) state.circular = new Map();
		if (!state.circular.has(target)) {
			state.circular.set(target, state.circular.size + 1);
		}
		return state.stylize(
			`[Circular *${state.circular.get(target)}]`,
			"special"
		);
	}
	return formatObject(target, options, state, recursion, isEntry);
};

/**
 * @param {object} proxy a proxy
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @param {number} recursion how deep it is
 * @returns {string} it with its target and its handler
 */
const formatProxy = (proxy, options, state, recursion) => {
	if (options.depth !== null && recursion > options.depth) {
		return state.stylize("Proxy [Array]", "special");
	}
	state.indentation += 2;
	const parts = [runtime.proxyTarget(proxy), runtime.proxyHandler(proxy)].map(
		(item) => formatValue(item, options, state, recursion + 1)
	);
	state.indentation -= 2;
	return joinParts(
		parts,
		"",
		["Proxy [", "]"],
		options,
		state,
		recursion,
		true,
		proxy
	);
};

/**
 * What is written of an object: its braces, what stands before them, and what
 * lists its items.
 * @typedef {object} Shape
 * @property {string} base what it is without them
 * @property {[string, string]} braces them
 * @property {(() => string[]) | null} items writes its items, `null` for none
 * @property {boolean} isList whether those are an array's
 * @property {(string | symbol)[]} keys its properties to write
 */

/**
 * @param {object} value an object
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @param {number} recursion how deep it is
 * @returns {Shape | string} its shape, or all of it
 */
const shapeOf = (value, options, state, recursion) => {
	const constructor = constructorName(value);
	let tag = readSafely(value, Symbol.toStringTag);
	if (
		typeof tag !== "string" ||
		tag === "" ||
		(options.showHidden ? hasOwnProperty : propertyIsEnumerable).call(
			value,
			Symbol.toStringTag
		)
	) {
		tag = "";
	}
	const { showHidden } = options;
	let keys = keysOf(value, showHidden);
	/** @type {(items: () => string[], braces: [string, string]) => Shape} */
	const collection = (items, braces) => ({
		base: "",
		braces,
		items,
		isList: false,
		keys
	});
	const inner = (/** @type {unknown} */ item) =>
		formatValue(item, options, state, recursion, true);
	if (Array.isArray(value)) {
		keys = keys.filter((key) => !isIndex(key));
		const prefix =
			constructor !== "Array" || tag !== ""
				? prefixOf(constructor, tag, "Array", `(${value.length})`)
				: "";
		if (value.length === 0 && keys.length === 0) return `${prefix}[]`;
		return {
			base: "",
			braces: [`${prefix}[`, "]"],
			items: () => listItems(value, options, state, recursion),
			isList: true,
			keys
		};
	}
	if (types.isSet(value)) {
		const prefix = prefixOf(constructor, tag, "Set", `(${sizeOf(value)})`);
		if (sizeOf(value) === 0 && keys.length === 0) return `${prefix}{}`;
		return collection(() => {
			const items = [];
			Set.prototype.forEach.call(value, (item) => items.push(item));
			return limited(items, inner, options, state);
		}, [`${prefix}{`, "}"]);
	}
	if (types.isMap(value)) {
		const prefix = prefixOf(constructor, tag, "Map", `(${sizeOf(value)})`);
		if (sizeOf(value) === 0 && keys.length === 0) return `${prefix}{}`;
		return collection(() => {
			const items = [];
			Map.prototype.forEach.call(value, (item, key) => items.push([key, item]));
			return limited(
				items,
				([key, item]) => `${inner(key)} => ${inner(item)}`,
				options,
				state
			);
		}, [`${prefix}{`, "}"]);
	}
	if (types.isTypedArray(value)) {
		keys = keys.filter((key) => !isIndex(key));
		const { length } = value;
		const prefix = prefixOf(
			constructor,
			tag,
			tag || "TypedArray",
			`(${length})`
		);
		if (length === 0 && keys.length === 0) return `${prefix}[]`;
		return {
			base: "",
			braces: [`${prefix}[`, "]"],
			items: () => {
				const most = Math.min(options.maxArrayLength, length);
				const items = [];
				for (let i = 0; i < most; i++) {
					items.push(formatPrimitive(value[i], options, state));
				}
				if (length > most) items.push(more(length - most));
				return items;
			},
			isList: true,
			keys
		};
	}
	const object = (
		/** @type {string} */ base,
		/** @type {string} */ fallback
	) => ({
		base,
		braces: /** @type {[string, string]} */ ([
			base === "" || fallback !== ""
				? `${prefixOf(constructor, tag, fallback || "Object")}{`
				: "{",
			"}"
		]),
		items: null,
		isList: false,
		keys
	});
	if (types.isArgumentsObject(value)) {
		if (keys.length === 0) return "[Arguments] {}";
		return { ...object("", ""), braces: ["[Arguments] {", "}"] };
	}
	if (typeof value === "function") {
		const base = functionBase(value, constructor, tag);
		return keys.length === 0
			? state.stylize(base, "special")
			: { base, braces: ["{", "}"], items: null, isList: false, keys };
	}
	if (types.isRegExp(value)) {
		const prefix = prefixOf(constructor, tag, "RegExp");
		const text = RegExp.prototype.toString.call(value);
		const base = prefix === "RegExp " ? text : `${prefix}${text}`;
		if (keys.length === 0) return state.stylize(base, "regexp");
		return { ...object(base, ""), braces: ["{", "}"] };
	}
	if (types.isDate(value)) {
		const prefix = prefixOf(constructor, tag, "Date");
		const text = Number.isNaN(Date.prototype.getTime.call(value))
			? "Invalid Date"
			: Date.prototype.toISOString.call(value);
		const base = prefix === "Date " ? text : `${prefix}${text}`;
		if (keys.length === 0) return state.stylize(base, "date");
		return { ...object(base, ""), braces: ["{", "}"] };
	}
	if (types.isNativeError(value)) {
		const base = errorBase(value, constructor, tag, keys);
		if (keys.length === 0) return base;
		return { ...object(base, ""), braces: ["{", "}"], keys };
	}
	if (types.isAnyArrayBuffer(value)) {
		const kind = types.isArrayBuffer(value)
			? "ArrayBuffer"
			: "SharedArrayBuffer";
		const prefix = prefixOf(constructor, tag, kind);
		return {
			base: "",
			braces: [`${prefix}{`, "}"],
			items: () => {
				const bytes = new Uint8Array(value);
				const most = Math.min(options.maxArrayLength, bytes.length, 50);
				let text = "";
				for (let i = 0; i < most; i++) {
					text += `${i > 0 ? " " : ""}${bytes[i].toString(16).padStart(2, "0")}`;
				}
				const left = bytes.length - most;
				if (left > 0) text += ` ... ${left} more byte${left > 1 ? "s" : ""}`;
				return [
					`${state.stylize("[Uint8Contents]", "special")}: <${text}>`,
					`${state.stylize("[byteLength]", "string")}: ${formatPrimitive(value.byteLength, options, state)}`
				];
			},
			isList: false,
			keys
		};
	}
	if (types.isDataView(value)) {
		return {
			base: "",
			braces: [`${prefixOf(constructor, tag, "DataView")}{`, "}"],
			items: () => {
				state.indentation += 2;
				const items = ["byteLength", "byteOffset", "buffer"].map(
					(name) =>
						`${state.stylize(`[${name}]`, "string")}: ${inner(value[name])}`
				);
				state.indentation -= 2;
				return items;
			},
			isList: false,
			keys
		};
	}
	if (types.isPromise(value)) {
		return {
			base: "",
			braces: [`${prefixOf(constructor, tag, "Promise")}{`, "}"],
			items: () => {
				const status = runtime.extraOf(value);
				if (status === 0) return [state.stylize("<pending>", "special")];
				state.indentation += 2;
				const text = inner(runtime.dataOf(value));
				state.indentation -= 2;
				return [
					status === 2
						? `${state.stylize("<rejected>", "special")} ${text}`
						: text
				];
			},
			isList: false,
			keys
		};
	}
	for (const [name, is] of [
		["WeakSet", types.isWeakSet],
		["WeakMap", types.isWeakMap]
	]) {
		if (!is(value)) continue;
		return {
			base: "",
			braces: [`${prefixOf(constructor, tag, name)}{`, "}"],
			items: () => [state.stylize("<items unknown>", "special")],
			isList: false,
			keys
		};
	}
	if (types.isModuleNamespaceObject(value)) {
		return {
			base: "",
			braces: [`${prefixOf(constructor, tag, "Module").trim()} {`, "}"],
			items: null,
			isList: false,
			keys
		};
	}
	if (types.isBoxedPrimitive(value)) {
		const held = value.valueOf();
		const type = types.isNumberObject(value)
			? "Number"
			: types.isStringObject(value)
				? "String"
				: types.isBooleanObject(value)
					? "Boolean"
					: types.isBigIntObject(value)
						? "BigInt"
						: "Symbol";
		if (type === "String") {
			keys = keys.filter((key) => !isIndex(key));
			if (showHidden) keys = keys.filter((key) => key !== "length");
		}
		let base = `[${type}`;
		if (type !== constructor) {
			base += constructor === null ? " (null prototype)" : ` (${constructor})`;
		}
		base += `: ${formatPrimitive(held, options, { ...state, stylize: plain })}]`;
		if (tag !== "" && tag !== constructor) base += ` [${tag}]`;
		if (keys.length === 0) {
			return state.stylize(base, type.toLowerCase());
		}
		return { ...object(base, ""), braces: ["{", "}"], keys };
	}
	if (constructor === "Object" && tag === "") {
		if (keys.length === 0) return "{}";
		return { ...object("", ""), braces: ["{", "}"] };
	}
	const prefix = prefixOf(constructor, tag, "Object");
	if (keys.length === 0) return `${prefix}{}`;
	return { ...object("", ""), braces: [`${prefix}{`, "}"] };
};

/**
 * @param {Map<unknown, unknown> | Set<unknown>} value a collection
 * @returns {number} how many items it has
 */
const sizeOf = (value) =>
	getOwnPropertyDescriptor(
		(types.isMap(value) ? Map : Set).prototype,
		"size"
	).get.call(value);

/**
 * @template T
 * @param {T[]} items a collection's items
 * @param {(item: T) => string} write writes one
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @returns {string[]} the first of them, and how many are left out
 */
const limited = (items, write, options, state) => {
	state.indentation += 2;
	const most = Math.min(options.maxArrayLength, items.length);
	const written = [];
	for (let i = 0; i < most; i++) written.push(write(items[i]));
	if (items.length > most) written.push(more(items.length - most));
	state.indentation -= 2;
	return written;
};

/**
 * @param {unknown[]} value an array, holes included
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @param {number} recursion how deep it is
 * @returns {string[]} its items
 */
const listItems = (value, options, state, recursion) => {
	const { length } = value;
	const most = Math.min(options.maxArrayLength, length);
	const written = [];
	let i = 0;
	for (; i < length && written.length < most; i++) {
		if (hasOwnProperty.call(value, i)) {
			written.push(
				formatProperty(value, `${i}`, options, state, recursion, true)
			);
			continue;
		}
		let end = i + 1;
		while (end < length && !hasOwnProperty.call(value, end)) {
			end++;
		}
		const count = end - i;
		written.push(
			state.stylize(`<${count} empty item${count > 1 ? "s" : ""}>`, "undefined")
		);
		i = end - 1;
	}
	if (i < length) written.push(more(length - i));
	return written;
};

/**
 * @param {object} value an object
 * @param {string | symbol} key one of its properties
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @param {number} recursion how deep it is
 * @param {boolean} isItem whether it is an array's item, written without its name
 * @returns {string} the property
 */
const formatProperty = (value, key, options, state, recursion, isItem) => {
	const own = getOwnPropertyDescriptor(value, key) || {
		value: value[key],
		enumerable: true
	};
	let text;
	if (own.value !== undefined || !(own.get || own.set)) {
		const step = options.compact !== true || isItem ? 2 : 3;
		state.indentation += step;
		text = formatValue(own.value, options, state, recursion, isItem);
		if (step === 3 && options.breakLength < text.length) {
			text = `\n${" ".repeat(state.indentation)}${text}`;
		}
		state.indentation -= step;
	} else if (own.get !== undefined) {
		const label = own.set !== undefined ? "Getter/Setter" : "Getter";
		const { getters } = options;
		if (
			getters &&
			(getters === true ||
				(getters === "get" && own.set === undefined) ||
				(getters === "set" && own.set !== undefined))
		) {
			try {
				const held = own.get.call(value);
				state.indentation += 2;
				text =
					held === null || typeof held !== "object"
						? `${state.stylize(`[${label}:`, "special")} ${
								held === null
									? state.stylize("null", "null")
									: formatPrimitive(held, options, state)
							}${state.stylize("]", "special")}`
						: `${state.stylize(`[${label}]`, "special")} ${formatValue(held, options, state, recursion)}`;
				state.indentation -= 2;
			} catch (err) {
				text = `${state.stylize(`[${label}: <Inspection threw (${err.message})>]`, "special")}`;
			}
		} else {
			text = state.stylize(`[${label}]`, "special");
		}
	} else {
		text = state.stylize("[Setter]", "special");
	}
	if (isItem) return text;
	let name;
	if (typeof key === "symbol") {
		name = `[${state.stylize(key.toString(), "symbol")}]`;
	} else if (key === "__proto__") {
		name = "['__proto__']";
	} else if (/^[a-zA-Z_][a-zA-Z_0-9]*$/.test(key)) {
		name = state.stylize(key, "name");
	} else {
		name = state.stylize(quoted(key), "string");
	}
	if (own.enumerable === false) {
		name = `[${typeof key === "string" ? key : key.toString()}]`;
	}
	return `${name}:${text[0] === "\n" ? "" : " "}${text}`;
};

/**
 * @param {string} text a text
 * @returns {number} how wide it is in a terminal, without its colors
 */
const widthOf = (text) => {
	const bare = text.replace(COLOR_CODES, "");
	let width = 0;
	for (const character of bare.normalize("NFC")) {
		const point = character.codePointAt(0);
		if (
			(point >= 0x300 && point <= 0x36f) ||
			(point >= 0x200b && point <= 0x200f) ||
			(point >= 0x20d0 && point <= 0x20ff) ||
			(point >= 0xfe00 && point <= 0xfe2f)
		) {
			continue;
		}
		width +=
			point >= 0x1100 &&
			(point <= 0x115f ||
				(point >= 0x2e80 && point <= 0x3247 && point !== 0x303f) ||
				(point >= 0x3250 && point <= 0x4dbf) ||
				(point >= 0x4e00 && point <= 0xa4c6) ||
				(point >= 0xac00 && point <= 0xd7a3) ||
				(point >= 0xf900 && point <= 0xfaff) ||
				(point >= 0xff01 && point <= 0xff60) ||
				(point >= 0xffe0 && point <= 0xffe6) ||
				(point >= 0x1f300 && point <= 0x1f64f) ||
				(point >= 0x1f900 && point <= 0x1f9ff) ||
				(point >= 0x20000 && point <= 0x3fffd))
				? 2
				: 1;
	}
	return width;
};

/**
 * @param {string} text a text
 * @param {InspectOptions} options how it was written
 * @returns {number} its length without its colors
 */
const lengthOf = (text, { colors }) =>
	colors ? text.replace(COLOR_CODES, "").length : text.length;

/**
 * Puts the short items of a long array in columns.
 * @param {string[]} items the items
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @param {unknown[]} value the array
 * @returns {string[]} the lines, or the items when they are too long
 */
const groupItems = (items, options, state, value) => {
	let total = 0;
	let longest = 0;
	const hasMore =
		options.maxArrayLength < value.length &&
		items.length > options.maxArrayLength;
	const count = hasMore ? items.length - 1 : items.length;
	const separatorWidth = 2;
	const widths = [];
	for (let i = 0; i < count; i++) {
		const width = widthOf(items[i]);
		widths.push(width);
		total += width + separatorWidth;
		if (longest < width) longest = width;
	}
	const actual = longest + separatorWidth;
	if (
		actual * 3 + state.indentation >= options.breakLength ||
		!(total / actual > 5 || longest <= SHORT_ENTRY)
	) {
		return items;
	}
	const bias = Math.sqrt(actual - total / items.length);
	const biased = Math.max(actual - 3 - bias, 1);
	const columns = Math.min(
		Math.round(Math.sqrt(2.5 * biased * count) / biased),
		Math.floor((options.breakLength - state.indentation) / actual),
		options.compact * 4,
		MOST_COLUMNS
	);
	if (columns <= 1) return items;
	const lines = [];
	const columnWidths = [];
	for (let i = 0; i < columns; i++) {
		let width = 0;
		for (let j = i; j < count; j += columns) {
			if (widths[j] > width) width = widths[j];
		}
		columnWidths.push(width + separatorWidth);
	}
	const isRight = value.every(
		(item) => typeof item === "number" || typeof item === "bigint"
	);
	const pad = (/** @type {string} */ text, /** @type {number} */ width) =>
		isRight ? text.padStart(width) : text.padEnd(width);
	for (let i = 0; i < count; i += columns) {
		const most = Math.min(i + columns, count);
		let line = "";
		let j = i;
		for (; j < most - 1; j++) {
			const item = `${items[j]}, `;
			line += pad(item, columnWidths[j - i] + items[j].length - widths[j]);
		}
		line += isRight
			? items[j].padStart(
					columnWidths[j - i] + items[j].length - widths[j] - separatorWidth
				)
			: items[j];
		lines.push(line);
	}
	if (hasMore) lines.push(items[count]);
	return lines;
};

/**
 * @param {string[]} parts what is written of an object
 * @param {string} base what stands before its braces
 * @param {[string, string]} braces them
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @param {number} recursion how deep it is
 * @param {boolean} isList whether its items are an array's
 * @param {object} value the object
 * @returns {string} it, on one line when that is short
 */
const joinParts = (
	parts,
	base,
	braces,
	options,
	state,
	recursion,
	isList,
	value
) => {
	let output = parts;
	const start = base === "" ? "" : `${base} `;
	if (options.compact !== true) {
		if (typeof options.compact === "number" && options.compact >= 1) {
			const entries = output.length;
			if (isList && entries > 6) {
				output = groupItems(output, options, state, value);
			}
			if (
				state.currentDepth - recursion < options.compact &&
				entries === output.length
			) {
				let total = output.length + (braces[0].length + base.length + 10);
				total += state.indentation;
				for (const part of output) total += lengthOf(part, options);
				if (total + output.length <= options.breakLength) {
					const joined = output.join(", ");
					if (!joined.includes("\n")) {
						return `${start}${braces[0]} ${joined} ${braces[1]}`;
					}
				}
			}
		}
		const indentation = `\n${" ".repeat(state.indentation)}`;
		return `${start}${braces[0]}${indentation}  ${output.join(
			`,${indentation}  `
		)}${indentation}${braces[1]}`;
	}
	let total = output.length;
	for (const part of output) total += lengthOf(part, options);
	if (total <= options.breakLength && (base === "" || !base.includes("\n"))) {
		return `${braces[0]}${base ? ` ${base}` : ""} ${output.join(", ")} ${braces[1]}`;
	}
	const indentation = " ".repeat(state.indentation);
	const line =
		base === "" && braces[0].length === 1
			? " "
			: `${base ? ` ${base}` : ""}\n${indentation}  `;
	return `${braces[0]}${line}${output.join(`,\n${indentation}  `)} ${braces[1]}`;
};

/**
 * @param {object} value an object
 * @param {InspectOptions} options how
 * @param {InspectState} state the call's
 * @param {number} recursion how deep it is
 * @param {boolean} isEntry whether it is an array's or a collection's item
 * @returns {string} it
 */
const formatObject = (value, options, state, recursion, isEntry) => {
	const shape = shapeOf(value, options, state, recursion + 1);
	if (typeof shape === "string") return shape;
	if (options.depth !== null && recursion > options.depth) {
		const name = constructorName(value);
		const tag = readSafely(value, Symbol.toStringTag);
		const known = Array.isArray(value)
			? "[Array]"
			: `[${prefixOf(name, typeof tag === "string" && tag !== "" ? tag : "", "Object").slice(0, -1)}]`;
		return state.stylize(known, "special");
	}
	state.seen.push(value);
	state.currentDepth = recursion + 1;
	const parts = shape.items === null ? [] : shape.items();
	for (const key of shape.keys) {
		parts.push(
			formatProperty(value, key, options, state, recursion + 1, false)
		);
	}
	state.seen.pop();
	let { base, braces } = shape;
	if (state.circular !== undefined && state.circular.has(value)) {
		const label = state.stylize(
			`<ref *${state.circular.get(value)}>`,
			"special"
		);
		if (options.compact !== true) {
			base = base === "" ? label : `${label} ${base}`;
		} else {
			braces = [`${label} ${braces[0]}`, braces[1]];
		}
	}
	if (options.sorted) {
		const compare = options.sorted === true ? undefined : options.sorted;
		if (shape.isList) {
			const from = parts.length - shape.keys.length;
			const named = parts.splice(from).sort(compare);
			parts.push(...named);
		} else {
			parts.sort(compare);
		}
	}
	return joinParts(
		parts,
		base,
		braces,
		options,
		state,
		recursion + 1,
		shape.isList,
		value
	);
};

/**
 * @param {unknown} value any value
 * @param {Partial<InspectOptions> | boolean=} options how it is written, or whether what is hidden is
 * @param {unknown[]} given the depth and whether to color, as they once were given
 * @returns {string} it
 */
const inspect = function (value, options, ...given) {
	/** @type {InspectOptions} */
	const all = { ...INSPECT_DEFAULTS };
	if (typeof options === "boolean") {
		all.showHidden = options;
		if (given[0] !== undefined) all.depth = given[0];
		if (given[1] !== undefined) all.colors = given[1];
	} else if (options) {
		for (const key of namesOf(options)) {
			if (key in INSPECT_DEFAULTS || key === "stylize") all[key] = options[key];
		}
	}
	if (all.maxArrayLength === null) all.maxArrayLength = Infinity;
	if (all.maxStringLength === null) all.maxStringLength = Infinity;
	if (all.depth === Infinity) all.depth = null;
	/** @type {InspectState} */
	const state = {
		seen: [],
		circular: undefined,
		indentation: 0,
		currentDepth: 0,
		stylize: all.colors ? colored : all.stylize || plain
	};
	return formatValue(value, all, state, 0);
};
inspect.custom = CUSTOM;
inspect.defaultOptions = INSPECT_DEFAULTS;
inspect.colors = COLORS;
inspect.styles = STYLES;

/**
 * @param {unknown} value what `%s` writes
 * @param {Partial<InspectOptions>} options how
 * @returns {string} it
 */
const formatText = (value, options) => {
	if (typeof value === "string") return value;
	if (typeof value === "number") return numberText(value, INSPECT_DEFAULTS);
	if (typeof value === "bigint") return `${value}n`;
	if (typeof value !== "object" || value === null) return String(value);
	// An object that says itself what it is, unless that is a built-in's word.
	const own =
		typeof value.toString === "function" &&
		(hasOwnProperty.call(value, "toString") ||
			(!isBuiltin(value) && value.toString !== Object.prototype.toString));
	if (own || types.isNativeError(value)) return String(value);
	return inspect(value, { ...options, depth: 0, colors: false, compact: 3 });
};

const BUILT_IN = new Set(
	getOwnPropertyNames(globalThis).filter((name) => /^[A-Z]/.test(name))
);

/**
 * @param {object} value an object
 * @returns {boolean} whether what it inherits `toString` from is a class of the language
 */
const isBuiltin = (value) => {
	let holder = value;
	while (!hasOwnProperty.call(holder, "toString")) {
		holder = getPrototypeOf(holder);
	}
	const own = getOwnPropertyDescriptor(holder, "constructor");
	return (
		own !== undefined &&
		typeof own.value === "function" &&
		BUILT_IN.has(own.value.name)
	);
};

/**
 * @param {Partial<InspectOptions>} options how objects are written
 * @param {unknown[]} args a format and what goes in it, or any values
 * @returns {string} the text
 */
const formatWithOptions = (options, ...args) => {
	const [first] = args;
	if (args.length === 1) {
		return typeof first === "string" ? first : inspect(first, options);
	}
	let text = "";
	let used = 0;
	if (typeof first === "string") {
		used = 1;
		let from = 0;
		for (let i = 0; i < first.length - 1; i++) {
			if (first[i] !== "%") continue;
			const kind = first[++i];
			if (kind === "%") {
				text += first.slice(from, i);
				from = i + 1;
				continue;
			}
			if (used === args.length || !/[Ocdfijos]/.test(kind)) continue;
			const value = args[used++];
			let written;
			if (kind === "s") {
				written = formatText(value, options);
			} else if (kind === "j") {
				try {
					written = JSON.stringify(value);
				} catch (err) {
					if (!/circular structure/i.test(err.message)) throw err;
					written = "[Circular]";
				}
			} else if (kind === "O") {
				written = inspect(value, options);
			} else if (kind === "o") {
				written = inspect(value, {
					...options,
					showHidden: true,
					showProxy: true,
					depth: 4
				});
			} else if (kind === "c") {
				written = "";
			} else if (typeof value === "bigint" && kind !== "f") {
				written = `${value}n`;
			} else if (typeof value === "symbol") {
				written = "NaN";
			} else if (kind === "d") {
				written =
					typeof value === "object" && value !== null
						? "NaN"
						: numberText(Number(value), INSPECT_DEFAULTS);
			} else if (kind === "i") {
				written =
					typeof value === "object" && value !== null
						? "NaN"
						: numberText(Number.parseInt(value, 10), INSPECT_DEFAULTS);
			} else {
				written = numberText(Number.parseFloat(value), INSPECT_DEFAULTS);
			}
			text += `${first.slice(from, i - 1)}${written}`;
			from = i + 1;
		}
		text += first.slice(from);
	}
	for (let i = used; i < args.length; i++) {
		if (i > 0) text += " ";
		text += typeof args[i] === "string" ? args[i] : inspect(args[i], options);
	}
	return text;
};

/**
 * @param {unknown[]} args a format and what goes in it, or any values
 * @returns {string} the text
 */
const format = (...args) => formatWithOptions(undefined, ...args);

module.exports = { COLORS, format, formatWithOptions, inspect };
