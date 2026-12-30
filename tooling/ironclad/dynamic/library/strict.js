/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the dynamic side does where a program's dynamic files meet its strict
 * ones: the functions `boundary.js` makes call these when a value does not fit
 * a strict type, and for each error that crosses.
 */

const {
	Error,
	RangeError,
	SyntaxError,
	TypeError,
	URIError,
	showPlain
} = require("./errors");

const CLASS_ARRAY = 1;
const CLASS_ERROR = 3;

// A strict class's instance: see `instances.js`.
const CLASS_INSTANCE = 170;

// What `STRICT_DESCRIBE` is asked for.
const NAME = 0;

// What `STRICT_BUSY` tells of, and what `STRICT_LEND` is asked beside a loan.
const IS_MOVED = 1;
const IS_REFUSED = 2;
const LAST = -1;
const KNOWN = -2;
// What `STRICT_LIST` is asked beside whether an array is a typed one of a class.
const IS_ARRAY = 0;
const IS_UNCHANGED = -1;
const IS_APART = -2;

// By its number, what each strict function a dynamic file calls is.
const known = [];
// By its number, each function the strict files take of a dynamic one, and what it is.
const imported = [];
const declared = [];
// By its class's number, an object without an instance, which handles are made from.
const templates = [];
// By its number, what writes each field of those classes, and why one does not cross.
const writers = [];
const refused = [];
// By its number, what makes a function of a strict function value of one type.
const invokers = [];
// By its place in the table, each top-level strict function a dynamic one was given.
const given = [];
// What strict functions lend dynamic ones, the last on top.
const lent = [];
let lentCount = 0;

/**
 * @param {unknown[]} list a list
 * @param {number} place where in it
 * @param {unknown} value what goes there
 * @returns {void}
 */
const put = (list, place, value) => {
	while (list.length <= place) runtime.push(list, undefined);
	list[place] = value;
};

runtime.STRICT_IMPORTS(imported);

runtime.STRICT_TEMPLATES(templates);

runtime.STRICT_WRITERS(writers);

runtime.STRICT_REGISTER((place, name, parameters, types, value) => {
	put(known, place, { name, parameters, types, value });
});

runtime.STRICT_CLASS((kind, constructor) => {
	put(
		templates,
		kind,
		runtime.newObject(constructor.prototype, CLASS_INSTANCE)
	);
});

runtime.STRICT_FIELD((place, kind, name, writer, reason) => {
	runtime.addField(templates[kind], runtime.toKey(name), place);
	put(refused, place, reason);
	put(
		writers,
		place,
		writer === undefined
			? () => {
					throw new TypeError(reason);
				}
			: writer
	);
});

runtime.STRICT_UNREADABLE((place) => {
	throw new TypeError(refused[place]);
});

runtime.STRICT_REFUSE((message) => {
	throw new TypeError(message);
});

runtime.STRICT_BUSY((place, index, what) => {
	if (index === -1) {
		throw new TypeError(
			`${declared[place].name} returned an instance that strict code owns already, or that is in use`
		);
	}
	const { name, parameters } = known[place];
	if (what === IS_REFUSED) {
		throw new TypeError(
			`${name} does not enter a dynamic file: the strict compiler refuses what would call it`
		);
	}
	throw new TypeError(
		what === IS_MOVED
			? `${name} cannot take \`${parameters[index]}\` over: strict code owns it already, or it is in use`
			: `${name} cannot use \`${parameters[index]}\`: a strict function that still runs is using it`
	);
});

runtime.STRICT_LIST((value, owner, name, what, other) => {
	if (what === IS_APART) {
		const isView = runtime.classOf(value) !== CLASS_ARRAY;
		const isSame =
			value === other ||
			(isView &&
				runtime.classOf(other) !== CLASS_ARRAY &&
				runtime.dataOf(value) === runtime.dataOf(other));
		if (!isSame) return;
		throw new TypeError(
			`${owner} is given \`${name}\` twice, and writes one of the two copies it reads`
		);
	}
	if (what === IS_UNCHANGED) {
		let isSame = value.length === other.length;
		for (let i = 0; isSame && i < other.length; i++) {
			isSame = runtime.sameValueZero(value[i], other[i]);
		}
		if (isSame) return;
		throw new TypeError(
			`\`${name}\` was changed while ${owner} read a copy of it`
		);
	}
	if (
		!runtime.isObject(value) ||
		runtime.classOf(value) !== (what === IS_ARRAY ? CLASS_ARRAY : what)
	) {
		throw new TypeError(
			`${owner} takes ${what === IS_ARRAY ? "an array" : `${other[0] === "I" ? "an" : "a"} ${other}`} as \`${name}\`, not ${typeof value === "string" ? `"${value}"` : showPlain(value)}`
		);
	}
});

runtime.STRICT_INVOKER((place, make) => {
	put(invokers, place, make);
});

runtime.STRICT_LEND((kind, index, frame) => {
	if (kind === LAST) {
		const state = lent[--lentCount];
		lent[lentCount] = undefined;
		// What captured nothing has no frame that ends.
		if (state.frame !== 0) state.isLent = false;
		return undefined;
	}
	if (kind === KNOWN) return known[index].value;
	if (frame !== LAST) {
		const state = { isLent: true, frame };
		const made = invokers[kind](index, frame, state);
		put(lent, lentCount++, state);
		return made;
	}
	// A function declared at the top level is one object, however often it is given.
	for (let i = 0; i < given.length; i++) {
		if (given[i].index === index && given[i].kind === kind) {
			return given[i].made;
		}
	}
	const made = invokers[kind](index, 0, { isLent: true, frame: 0 });
	runtime.push(given, { index, kind, made });
	return made;
});

runtime.STRICT_IMPORT((place, name, type, value, owner) => {
	put(imported, place, value);
	put(declared, place, { name, type, owner });
});

runtime.STRICT_MISMATCH((place, index, value) => {
	const shown = typeof value === "string" ? `"${value}"` : showPlain(value);
	if (index === -1) {
		const { name, type, owner } = declared[place];
		if (owner !== undefined) {
			throw new TypeError(
				`${owner} takes ${type} as each item of \`${name}\`, not ${shown}`
			);
		}
		throw new TypeError(
			`${name} returned ${shown}, not ${type} as its strict caller declares`
		);
	}
	const { name, parameters, types } = known[place];
	throw new TypeError(
		`${name} takes ${types[index]} as \`${parameters[index]}\`, not ${shown}`
	);
});

runtime.STRICT_ERROR((name, message) => {
	switch (name) {
		case "Error":
			return new Error(message);
		case "RangeError":
			return new RangeError(message);
		case "SyntaxError":
			return new SyntaxError(message);
		case "TypeError":
			return new TypeError(message);
		case "URIError":
			return new URIError(message);
		default: {
			const error = new Error(message);
			error.name = name;
			return error;
		}
	}
});

runtime.STRICT_DESCRIBE((value, part) => {
	if (!runtime.isObject(value) || runtime.classOf(value) !== CLASS_ERROR) {
		return part === NAME ? "Error" : showPlain(value);
	}
	try {
		const found = part === NAME ? value.name : value.message;
		if (typeof found === "string") return found;
	} catch (_err) {
		// An accessor of the program's, whose own error would hide this one.
	}
	return part === NAME ? "Error" : "";
});
