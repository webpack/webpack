/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore alalc alem amete cnbj cnckg cnsha ethioaa frges heploc iedub islamicc lucl papty prprname Subtags uksystem */

/**
 * The language tags of `Intl`: how they are read, made canonical and resolved.
 * The only locale there is data for is American English, which any other falls
 * back to.
 */

const { RangeError, TypeError } = require("./errors");
const {
	LANGUAGE_ALIASES,
	LIKELY,
	NUMBERING_SYSTEMS,
	REGION_ALIASES
} = require("./intl-data");

const CLASS_LOCALE = 140;
const DEFAULT_LOCALE = "en-US";

/**
 * @param {string} table entries `|key=value` of `intl-data.js`
 * @param {string} key a key
 * @returns {string | undefined} its value
 */
const lookUp = (table, key) => {
	const entry = `|${key}=`;
	const at = runtime.findText(table, entry, 0);
	if (at === -1) return undefined;
	const start = at + entry.length;
	return runtime.sliceText(table, start, runtime.findText(table, "|", start));
};

/**
 * What a language tag says, every part in its own case.
 * @typedef {object} Locale
 * @property {string} language the language
 * @property {string} script the script, `""` for none
 * @property {string} region the region, `""` for none
 * @property {string[]} variants the variants, sorted
 * @property {string[]} attributes the attributes of its Unicode extension, sorted
 * @property {string[][]} keywords the keys and values of its Unicode extension, sorted
 * @property {string[][]} extensions its other extensions, by their letter
 * @property {string} privateUse what follows `x`, with it
 */

/**
 * @param {string} text a text
 * @param {number} from the least units it has
 * @param {number} to the most
 * @param {boolean} hasDigits whether it may have digits, not only letters
 * @returns {boolean} whether it is of that many letters, in lower case
 */
const isPart = (text, from, to, hasDigits) => {
	const { length } = text;
	if (length < from || length > to) return false;
	for (let i = 0; i < length; i++) {
		const unit = runtime.unitAt(text, i);
		if (
			!(unit >= 97 && unit <= 122) &&
			!(hasDigits && unit >= 48 && unit <= 57)
		) {
			return false;
		}
	}
	return true;
};

/**
 * @param {string} text a text
 * @param {number} at a place in it
 * @returns {boolean} whether a digit is there
 */
const isDigitAt = (text, at) => {
	const unit = runtime.unitAt(text, at);
	return unit >= 48 && unit <= 57;
};

/**
 * @param {string} text a text in lower case
 * @returns {boolean} whether it is written as a region is
 */
const isRegion = (text) =>
	isPart(text, 2, 2, false) ||
	(text.length === 3 &&
		isDigitAt(text, 0) &&
		isDigitAt(text, 1) &&
		isDigitAt(text, 2));

/**
 * @param {string} text a text in lower case
 * @returns {boolean} whether it is written as a language is
 */
const isLanguage = (text) =>
	isPart(text, 2, 3, false) || isPart(text, 5, 8, false);

/**
 * @param {string} text a text in lower case
 * @returns {boolean} whether it is written as a variant is
 */
const isVariant = (text) =>
	isPart(text, 5, 8, true) || (isPart(text, 4, 4, true) && isDigitAt(text, 0));

/**
 * @param {string[]} list strings, which are sorted
 * @returns {string[]} it
 */
const sortTexts = (list) => {
	runtime.sortValues(list, undefined, (first, second) =>
		runtime.compareText(first, second)
	);
	return list;
};

/**
 * @param {string} text a word in lower case
 * @returns {string} it with a capital first letter
 */
const capitalize = (text) =>
	runtime.upperText(runtime.sliceText(text, 0, 1)) +
	runtime.sliceText(text, 1, text.length);

/**
 * @param {string} text a text
 * @returns {string[]} its parts, in lower case
 */
const splitTag = (text) =>
	runtime.splitText(runtime.lowerText(text), "-", 4294967295);

/**
 * @param {unknown[]} list a list
 * @param {unknown} item a value
 * @returns {boolean} whether it is in the list
 */
const isIn = (list, item) => {
	for (let i = 0; i < list.length; i++) if (list[i] === item) return true;
	return false;
};

/**
 * Reads a language, with its script, region and variants.
 * @param {string[]} parts a tag's parts
 * @param {number} from where they start
 * @returns {{ locale: Locale, at: number } | undefined} them, and where the rest starts
 */
const readLanguage = (parts, from) => {
	let at = from;
	const next = () => (at < parts.length ? parts[at] : "");
	const language = next();
	if (!isLanguage(language)) return undefined;
	at++;
	let script = "";
	let region = "";
	/** @type {string[]} */
	const variants = [];
	if (isPart(next(), 4, 4, false)) script = capitalize(parts[at++]);
	if (isRegion(next())) region = runtime.upperText(parts[at++]);
	while (isVariant(next())) {
		if (isIn(variants, next())) return undefined;
		runtime.push(variants, parts[at++]);
	}
	return {
		locale: {
			language,
			script,
			region,
			variants,
			attributes: [],
			keywords: [],
			extensions: [],
			privateUse: ""
		},
		at
	};
};

// What a key's value is called now, by both.
const VALUE_ALIASES =
	"|ca-ethiopic-amete-alem=ethioaa|ca-islamicc=islamic-civil|kb-yes=true|kc-yes=true|kh-yes=true|kk-yes=true|kn-yes=true|ks-primary=level1|ks-tertiary=level3|ms-imperial=uksystem|m0-names=prprname|tz-cnckg=cnsha|tz-eire=iedub|tz-est=papty|tz-gmt0=gmt|tz-uct=utc|tz-zulu=utc|sd-no23=no50|sd-cn11=cnbj|sd-cz10a=cz110|sd-fra=frges|sd-frg=frges|sd-lud=lucl|";
// The regions one is now, of which a language's own is taken when it is there.
const REGION_PARTS =
	"|SU=RU AM AZ BY EE GE KZ KG LV LT MD TJ TM UA UZ|CS=RS ME|YU=RS ME|NT=SA IQ|AN=CW SX BQ|PC=FM MH MP PW|810=RU AM AZ BY EE GE KZ KG LV LT MD TJ TM UA UZ|891=RS ME|530=CW SX BQ|582=FM MH MP PW|";

/**
 * @param {string} key a key of an extension
 * @param {string} value its value
 * @returns {string} what that is called now
 */
const valueNow = (key, value) => {
	const now = lookUp(VALUE_ALIASES, `${key === "rg" ? "sd" : key}-${value}`);
	return now === undefined ? value : now;
};

/**
 * Reads the values of a key, up to the next key or extension.
 * @param {string[]} parts a tag's parts
 * @param {number} from where they start
 * @returns {{ value: string, at: number }} them with hyphens between, and where the rest starts
 */
const readValue = (parts, from) => {
	let at = from;
	let value = "";
	while (at < parts.length && isPart(parts[at], 3, 8, true)) {
		value += value === "" ? parts[at] : `-${parts[at]}`;
		at++;
	}
	return { value, at };
};

/**
 * @param {string[][]} pairs keys and values, which are sorted by key
 * @returns {string[][]} them
 */
const sortPairs = (pairs) => {
	runtime.sortValues(pairs, undefined, (first, second) =>
		runtime.compareText(first[0], second[0])
	);
	return pairs;
};

/**
 * @param {string[][]} pairs keys and values
 * @param {string} key a key
 * @returns {string | undefined} its value
 */
const valueIn = (pairs, key) => {
	for (let i = 0; i < pairs.length; i++) {
		if (pairs[i][0] === key) return pairs[i][1];
	}
	return undefined;
};

/**
 * Reads the extensions of a tag.
 * @param {string[]} parts its parts
 * @param {number} from where they start
 * @param {Locale} locale where they go
 * @returns {boolean} whether they are right
 */
const readExtensions = (parts, from, locale) => {
	let at = from;
	/** @type {string[]} */
	const seen = [];
	while (at < parts.length) {
		const letter = parts[at++];
		const start = at;
		if (letter === "x") {
			let text = "x";
			while (at < parts.length && isPart(parts[at], 1, 8, true)) {
				text += `-${parts[at++]}`;
			}
			locale.privateUse = text;
			return at > start && at === parts.length;
		}
		if (!isPart(letter, 1, 1, true) || isIn(seen, letter)) return false;
		runtime.push(seen, letter);
		if (letter === "u") {
			while (at < parts.length && isPart(parts[at], 3, 8, true)) {
				if (!isIn(locale.attributes, parts[at])) {
					runtime.push(locale.attributes, parts[at]);
				}
				at++;
			}
			while (
				at < parts.length &&
				isPart(parts[at], 2, 2, true) &&
				!isDigitAt(parts[at], 1)
			) {
				const key = parts[at];
				const read = readValue(parts, at + 1);
				({ at } = read);
				if (valueIn(locale.keywords, key) !== undefined) continue;
				const value = valueNow(key, read.value);
				runtime.push(locale.keywords, [key, value === "true" ? "" : value]);
			}
			sortTexts(locale.attributes);
			sortPairs(locale.keywords);
		} else if (letter === "t") {
			let text = "";
			if (at < parts.length && isLanguage(parts[at])) {
				const read = readLanguage(parts, at);
				if (read === undefined) return false;
				({ at } = read);
				text = `-${runtime.lowerText(baseText(renew(read.locale)))}`;
			}
			/** @type {string[][]} */
			const fields = [];
			while (
				at < parts.length &&
				isPart(parts[at], 2, 2, true) &&
				!isDigitAt(parts[at], 0) &&
				isDigitAt(parts[at], 1)
			) {
				const key = parts[at];
				const read = readValue(parts, at + 1);
				if (read.value === "") return false;
				({ at } = read);
				runtime.push(fields, [key, valueNow(key, read.value)]);
			}
			sortPairs(fields);
			for (let i = 0; i < fields.length; i++) {
				text += `-${fields[i][0]}-${fields[i][1]}`;
			}
			runtime.push(locale.extensions, [letter, `t${text}`]);
		} else {
			let text = letter;
			while (at < parts.length && isPart(parts[at], 2, 8, true)) {
				text += `-${parts[at++]}`;
			}
			runtime.push(locale.extensions, [letter, text]);
		}
		if (at === start) return false;
	}
	return true;
};

/**
 * Makes a language, script, region and variants the ones they are called now.
 * @param {Locale} locale a locale, which is changed
 * @returns {Locale} it
 */
const renew = (locale) => {
	const { variants } = locale;
	/**
	 * @param {string | undefined} now a tag a language is called now
	 * @returns {boolean} whether there is one
	 */
	const take = (now) => {
		if (now === undefined) return false;
		const parts = runtime.splitText(now, "-", 9);
		locale.language = parts[0];
		for (let i = 1; i < parts.length; i++) {
			if (parts[i].length === 4) {
				if (locale.script === "") locale.script = parts[i];
			} else if (locale.region === "") {
				locale.region = parts[i];
			}
		}
		return true;
	};
	if (
		locale.language === "sgn" &&
		locale.region !== "" &&
		take(lookUp(LANGUAGE_ALIASES, `sgn-${locale.region}`))
	) {
		locale.region = "";
	}
	/** @type {string[]} */
	const kept = [];
	for (let i = 0; i < variants.length; i++) {
		if (!take(lookUp(LANGUAGE_ALIASES, `${locale.language}-${variants[i]}`))) {
			runtime.push(kept, variants[i]);
		}
	}
	take(lookUp(LANGUAGE_ALIASES, locale.language));
	if (isIn(kept, "heploc")) {
		/** @type {string[]} */
		const others = [];
		for (let i = 0; i < kept.length; i++) {
			if (kept[i] !== "heploc" && kept[i] !== "hepburn") {
				runtime.push(others, kept[i]);
			}
		}
		if (!isIn(others, "alalc97")) runtime.push(others, "alalc97");
		locale.variants = others;
	} else {
		locale.variants = kept;
	}
	sortTexts(locale.variants);
	const region = lookUp(REGION_ALIASES, locale.region);
	if (region !== undefined) {
		const several = lookUp(REGION_PARTS, locale.region);
		const own = regionOf(locale.language, locale.script);
		locale.region =
			several !== undefined && runtime.findText(several, own, 0) !== -1
				? own
				: region;
	}
	return locale;
};

/**
 * @param {string} language a language
 * @param {string} script a script, `""` for none
 * @returns {string} the region they are most likely of
 */
const regionOf = (language, script) =>
	addLikely({ language, script, region: "" }).region;

/**
 * `Add Likely Subtags`.
 * @param {{ language: string, script: string, region: string }} locale a language, `und` for none, a script and a region, `""` for none
 * @returns {{ language: string, script: string, region: string }} them, all known when that is likely
 */
const addLikely = ({ language, script, region }) => {
	const own = language === "und" ? "" : language;
	/**
	 * @param {string} key what is known
	 * @returns {string | undefined} the parts that goes with
	 */
	const find = (key) => lookUp(LIKELY, key);
	let likely;
	if (script !== "" && region !== "") {
		if (own !== "") return { language, script, region };
		likely = find(`-${script}-${region}`);
		if (likely === undefined) {
			likely = find(`-${region}`);
			// Only that region's own script says the language.
			if (
				likely === undefined ||
				runtime.findText(likely, `-${script}-`, 0) === -1
			) {
				likely = find(`-${script}`);
			}
		}
	}
	if (likely === undefined && region !== "") {
		likely = find(`${own}-${region}`);
	}
	if (likely === undefined && script !== "") {
		likely = find(`${own}-${script}`);
	}
	if (likely === undefined) {
		likely = find(language);
		if (likely === undefined) return { language, script, region };
	}
	const parts = runtime.splitText(likely, "-", 3);
	const rest = runtime.splitText(
		find(own === "" ? "und" : own) || "--",
		"-",
		3
	);
	const choose = (/** @type {string} */ given, /** @type {number} */ i) =>
		given !== "" ? given : parts[i] !== "" ? parts[i] : rest[i];
	return {
		language: own !== "" ? own : parts[0] === "" ? "en" : parts[0],
		script: choose(script, 1),
		region: choose(region, 2)
	};
};

/**
 * @param {{ language: string, script: string, region: string, variants?: string[] }} locale a locale
 * @returns {string} its tag without extensions
 */
const baseText = ({ language, script, region, variants }) => {
	let text = language;
	if (script !== "") text += `-${script}`;
	if (region !== "") text += `-${region}`;
	if (variants !== undefined) {
		for (let i = 0; i < variants.length; i++) text += `-${variants[i]}`;
	}
	return text;
};

/**
 * @param {Locale} locale a locale
 * @returns {string} its tag
 */
const localeText = (locale) => {
	const { attributes, keywords, extensions, privateUse } = locale;
	/** @type {string[][]} */
	const all = [];
	for (let i = 0; i < extensions.length; i++) runtime.push(all, extensions[i]);
	if (attributes.length + keywords.length > 0) {
		let text = "u";
		for (let i = 0; i < attributes.length; i++) text += `-${attributes[i]}`;
		for (let i = 0; i < keywords.length; i++) {
			const key = keywords[i][0];
			const value = keywords[i][1];
			text += value === "" ? `-${key}` : `-${key}-${value}`;
		}
		runtime.push(all, ["u", text]);
	}
	sortPairs(all);
	let text = baseText(locale);
	for (let i = 0; i < all.length; i++) text += `-${all[i][1]}`;
	return privateUse === "" ? text : `${text}-${privateUse}`;
};

/**
 * @param {string} tag a language tag
 * @returns {Locale | undefined} what it says, by the names used now, `undefined` when it is none
 */
const parseTag = (tag) => {
	const parts = splitTag(tag);
	const read = readLanguage(parts, 0);
	if (read === undefined) return undefined;
	const { locale, at } = read;
	return readExtensions(parts, at, locale) ? renew(locale) : undefined;
};

/**
 * @param {unknown} tag a language tag
 * @returns {Locale} what it says
 */
const requireTag = (tag) => {
	const locale = parseTag(tag);
	if (locale === undefined) {
		throw new RangeError("Incorrect locale information provided");
	}
	return locale;
};

/**
 * `CanonicalizeLocaleList`.
 * @param {unknown} locales what a method is given
 * @returns {string[]} the tags
 */
const canonicalizeList = (locales) => {
	if (locales === undefined) return [];
	if (typeof locales === "string") return [localeText(requireTag(locales))];
	if (runtime.classOf(locales) === CLASS_LOCALE) {
		return [localeText(runtime.dataOf(locales))];
	}
	/** @type {string[]} */
	const seen = [];
	const object = runtime.toObject(locales);
	const count = runtime.lengthOfObject(object);
	for (let i = 0; i < count; i++) {
		if (!(i in object)) continue;
		const value = object[i];
		if (typeof value !== "string" && !runtime.isObject(value)) {
			throw new TypeError("Language ID should be string or object.");
		}
		const tag = localeText(
			runtime.classOf(value) === CLASS_LOCALE
				? runtime.dataOf(value)
				: requireTag(runtime.toText(value))
		);
		if (!isIn(seen, tag)) runtime.push(seen, tag);
	}
	return seen;
};

/**
 * @param {Locale} locale a locale
 * @returns {string} the one there is data for that it falls back to, `""` for none
 */
const availableOf = ({ language, script, region, variants }) => {
	if (language !== "en") return "";
	return region === "US" && script === "" && variants.length === 0
		? "en-US"
		: "en";
};

/**
 * What of a keyword a locale may be asked for.
 * @typedef {object} KeywordRequest
 * @property {string} key the key
 * @property {string | undefined} option the value an option asks for
 * @property {(value: string) => boolean} isKnown whether there is data for a value
 */

/**
 * `ResolveLocale`.
 * @param {string[]} requested the tags asked for
 * @param {KeywordRequest[]} keywords the keywords that matter
 * @returns {{ locale: string, values: (string | undefined)[] }} the locale, and each keyword's value, `undefined` for the usual one
 */
const resolveLocale = (requested, keywords) => {
	/** @type {string[][]} */
	let own = [];
	let found = DEFAULT_LOCALE;
	for (let i = 0; i < requested.length; i++) {
		const locale = /** @type {Locale} */ (parseTag(requested[i]));
		const available = availableOf(locale);
		if (available !== "") {
			found = available;
			own = locale.keywords;
			break;
		}
	}
	/** @type {(string | undefined)[]} */
	const values = [];
	let extension = "";
	for (let i = 0; i < keywords.length; i++) {
		const { key, option, isKnown } = keywords[i];
		const given = valueIn(own, key);
		let value;
		let text = "";
		if (given !== undefined) {
			const wanted = given === "" ? "true" : given;
			if (isKnown(wanted)) {
				value = wanted;
				text = given === "" ? `-${key}` : `-${key}-${given}`;
			}
		}
		if (option !== undefined) {
			const wanted = valueNow(key, runtime.lowerText(option));
			if (isKnown(wanted) && wanted !== value) {
				value = wanted;
				text = "";
			}
		}
		runtime.push(values, value);
		extension += text;
	}
	return {
		locale: extension === "" ? found : `${found}-u${extension}`,
		values
	};
};

/**
 * @param {string} name a numbering system's name
 * @returns {boolean} whether there are digits for it
 */
const isNumberingSystem = (name) =>
	lookUp(NUMBERING_SYSTEMS, name) !== undefined;

/**
 * @param {string} text a text
 * @returns {boolean} whether it is written as the value of a keyword is
 */
const isType = (text) => {
	const parts = splitTag(text);
	for (let i = 0; i < parts.length; i++) {
		if (!isPart(parts[i], 3, 8, true)) return false;
	}
	return true;
};

// Options

/**
 * `CoerceOptionsToObject`.
 * @param {unknown} options what is given
 * @returns {object} it as an object
 */
const coerceOptions = (options) =>
	options === undefined
		? runtime.newObject(null, 0)
		: runtime.toObject(options);

/**
 * `GetOptionsObject`.
 * @param {unknown} options what is given
 * @returns {object} it as an object
 */
const requireOptions = (options) => {
	if (options === undefined) return runtime.newObject(null, 0);
	if (!runtime.isObject(options)) {
		throw new TypeError("Incorrect options information provided");
	}
	return options;
};

/**
 * `GetOption`, of a string.
 * @param {object} options the options
 * @param {string} name an option's name
 * @param {string[] | undefined} values what it may be, `undefined` for anything
 * @param {string=} fallback what it is by default
 * @returns {string | undefined} its value
 */
const textOption = (options, name, values, fallback = undefined) => {
	const given = options[name];
	if (given === undefined) return fallback;
	const value = runtime.toText(given);
	if (values !== undefined && !isIn(values, value)) {
		throw new RangeError(
			`Value ${value} out of range for Intl options property ${name}`
		);
	}
	return value;
};

/**
 * `GetOption`, of a boolean.
 * @param {object} options the options
 * @param {string} name an option's name
 * @returns {boolean | undefined} its value
 */
const flagOption = (options, name) => {
	const given = options[name];
	return given === undefined ? undefined : runtime.toBoolean(given);
};

/**
 * `GetOption`, of what a keyword may be.
 * @param {object} options the options
 * @param {string} name an option's name
 * @returns {string | undefined} its value
 */
const typeOption = (options, name) => {
	const value = textOption(options, name, undefined);
	if (value !== undefined && !isType(value)) {
		throw new RangeError(`Invalid ${name} : ${value}`);
	}
	return value;
};

/**
 * `DefaultNumberOption`.
 * @param {unknown} value a value
 * @param {number} from the least it may be
 * @param {number} to the most
 * @param {string} name the option's name
 * @param {number=} fallback what it is by default
 * @returns {number | undefined} it as an integer
 */
const numberValue = (value, from, to, name, fallback = undefined) => {
	if (value === undefined) return fallback;
	const number = runtime.toNumber(value);
	if (!(number >= from && number <= to)) {
		throw new RangeError(`${name} value is out of range.`);
	}
	return runtime.floor(number);
};

/**
 * Reads `localeMatcher`, which makes no difference with one locale.
 * @param {object} options the options
 * @returns {void}
 */
const readMatcher = (options) => {
	textOption(options, "localeMatcher", ["lookup", "best fit"]);
};

/**
 * `SupportedLocales`.
 * @param {unknown} locales the locales asked about
 * @param {unknown} options the options
 * @returns {string[]} those there is data for
 */
const supportedLocales = (locales, options) => {
	const requested = canonicalizeList(locales);
	if (options !== undefined) readMatcher(runtime.toObject(options));
	/** @type {string[]} */
	const found = [];
	for (let i = 0; i < requested.length; i++) {
		if (availableOf(/** @type {Locale} */ (parseTag(requested[i]))) !== "") {
			runtime.push(found, requested[i]);
		}
	}
	return found;
};

module.exports = {
	addLikely,
	baseText,
	canonicalizeList,
	coerceOptions,
	flagOption,
	isIn,
	isLanguage,
	isNumberingSystem,
	isPart,
	isRegion,
	isType,
	isVariant,
	localeText,
	lookUp,
	numberValue,
	parseTag,
	readMatcher,
	renew,
	requireOptions,
	requireTag,
	resolveLocale,
	sortTexts,
	splitTag,
	supportedLocales,
	textOption,
	typeOption,
	valueIn,
	valueNow
};
