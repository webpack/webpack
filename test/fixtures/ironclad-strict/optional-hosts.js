"use strict";

// An object JavaScript passes in, perhaps left out or `undefined`: read once
// tested, as Rust's `Option<&Host>`.

// call: read({ name: "a", size: 2 })
// call: read(undefined)
// call: read()
// call: asked({ name: "b", onRead: (text) => text + "!" }, "x")
// call: asked({ name: "b" }, "x")
// call: asked(undefined, "x")
// call: switched({ colors: false, level: "all" })
// call: switched({ comments: true, rules: true })
// call: switched(undefined)

/**
 * @typedef {object} Given
 * @property {string} name its name
 * @property {((text: string) => string)=} onRead asked for each text
 */

/**
 * @param {Given | undefined} given what is given, or nothing
 * @returns {string} its name
 */
const nameOf = (given) => (given === undefined ? "none" : given.name);

/**
 * @param {(Given | undefined)=} given what is given, or nothing
 * @returns {string} its name, twice
 */
const read = (given) => {
	if (!given) return nameOf(given);
	return nameOf(given) + nameOf(undefined) + given.name;
};

/**
 * @param {Given | undefined} given what is given, or nothing
 * @param {string} text a text
 * @returns {string} what it says of the text
 */
const asked = (given, text) => {
	if (given !== undefined && given.onRead !== undefined) {
		return given.onRead(text);
	}
	return text;
};

/**
 * @typedef {object} Switches
 * @property {boolean=} colors one
 * @property {(boolean | RegExp | ((text: string) => boolean))=} comments one no code here reads
 * @property {(boolean | "all")=} level one of three
 * @property {boolean=} rules one
 */

/** @type {Required<Switches>} */
const ALL = Object.freeze({
	colors: true,
	comments: false,
	level: true,
	rules: false
});

/**
 * @param {Switches | undefined} options what is given
 * @returns {Required<Switches>} every switch
 */
const switchesFrom = (options) => {
	/** @type {Mutable<Required<Switches>>} */
	const out = { ...ALL };
	if (options !== undefined) {
		for (const name of Object.keys(ALL)) {
			const value = options[/** @type {keyof Switches} */ (name)];
			if (value !== undefined) {
				/** @type {{ [name: string]: boolean | "all" }} */ (out)[name] = value;
			}
		}
	}
	return out;
};

/**
 * @param {Switches | undefined} options what is given
 * @returns {string} the switches
 */
const switched = (options) => {
	const { colors, level, rules } = switchesFrom(options);
	return `${colors} ${level === "all" ? "all" : String(level === true)} ${rules}`;
};

module.exports = { asked, read, switched };
