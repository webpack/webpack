/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore Zanb */

/**
 * `Intl.Locale`.
 */

const { defineMethods } = require("./define");
const { RangeError, TypeError } = require("./errors");
const {
	CALENDARS,
	HOUR_CYCLES,
	SCRIPT_NAMES,
	TIME_ZONES,
	WEEKS
} = require("./intl-data");
const {
	CLASS_LOCALE,
	checkNew,
	dataIn,
	defineClass,
	makeObject
} = require("./intl-objects");
const {
	addLikely,
	baseText,
	coerceOptions,
	flagOption,
	isIn,
	isLanguage,
	isPart,
	isRegion,
	isVariant,
	localeText,
	lookUp,
	renew,
	requireTag,
	sortTexts,
	splitTag,
	textOption,
	typeOption,
	valueIn,
	valueNow
} = require("./intl-tags");

/** @import { Locale } from "./intl-tags.js" */

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const RIGHT_TO_LEFT =
	// cspell:disable-next-line
	" Adlm Arab Armi Avst Chrs Cprt Elym Gara Hatr Hebr Hung Khar Lydi Mand Mani Mend Merc Mero Narb Nbat Nkoo Orkh Ougr Palm Phli Phlp Phnx Prti Rohg Samr Sarb Sidt Sogd Sogo Syrc Thaa Todr Yezi ";

/**
 * @param {unknown} value `this` of a method
 * @returns {Locale} what it says
 */
const localeIn = (value) => dataIn(value, CLASS_LOCALE);

/**
 * @param {Locale} locale a locale
 * @returns {Locale} a copy to change
 */
const copyOf = ({
	language,
	script,
	region,
	variants,
	attributes,
	keywords,
	extensions,
	privateUse
}) => ({
	language,
	script,
	region,
	variants,
	attributes,
	keywords,
	extensions,
	privateUse
});

/**
 * @param {string} name an option's name
 * @param {string} value what it is
 * @returns {Error} the error that says it cannot be that
 */
const wrongOption = (name, value) =>
	new RangeError(`Invalid ${name}: ${value}`);

/**
 * `UpdateLanguageId`.
 * @param {Locale} locale a locale
 * @param {object} options the options
 * @returns {Locale} it with the parts they ask for
 */
const applyOptions = (locale, options) => {
	const made = copyOf(locale);
	const language = textOption(options, "language", undefined);
	if (language !== undefined) {
		made.language = runtime.lowerText(language);
		if (!isLanguage(made.language)) throw wrongOption("language", language);
	}
	const script = textOption(options, "script", undefined);
	if (script !== undefined) {
		const lower = runtime.lowerText(script);
		if (!isPart(lower, 4, 4, false)) throw wrongOption("script", script);
		made.script =
			runtime.upperText(runtime.sliceText(lower, 0, 1)) +
			runtime.sliceText(lower, 1, 4);
	}
	const region = textOption(options, "region", undefined);
	if (region !== undefined) {
		if (!isRegion(runtime.lowerText(region))) {
			throw wrongOption("region", region);
		}
		made.region = runtime.upperText(region);
	}
	const variants = textOption(options, "variants", undefined);
	if (variants !== undefined) {
		const parts = splitTag(variants);
		/** @type {string[]} */
		const seen = [];
		for (let i = 0; i < parts.length; i++) {
			if (!isVariant(parts[i]) || isIn(seen, parts[i])) {
				throw wrongOption("variants", variants);
			}
			runtime.push(seen, parts[i]);
		}
		made.variants = seen;
	}
	return renew(made);
};

/**
 * `RegionPreference`.
 * @param {Locale} locale a locale
 * @returns {string} the region whose habits it has
 */
const regionOf = (locale) => {
	const { keywords, region } = locale;
	const override = valueIn(keywords, "rg");
	if (override !== undefined && isRegionOverride(override)) {
		return runtime.upperText(runtime.sliceText(override, 0, 2));
	}
	if (region !== "") return region;
	const subdivision = valueIn(keywords, "sd");
	if (subdivision !== undefined && subdivision.length > 2) {
		return runtime.upperText(runtime.sliceText(subdivision, 0, 2));
	}
	return addLikely(locale).region || "001";
};

/**
 * @param {string} value a value of `rg`
 * @returns {boolean} whether it names a whole region
 */
const isRegionOverride = (value) => value.length > 2;

/**
 * @param {Locale} locale a locale
 * @param {string} key a key
 * @returns {string | undefined} what its Unicode extension says of it, `undefined` for nothing
 */
const keywordOf = (locale, key) => valueIn(locale.keywords, key);

/**
 * @param {string | undefined} preferred what is asked for
 * @param {string[]} others what there is by default
 * @returns {string[]} the one, or the others
 */
const oneOr = (preferred, others) =>
	preferred === undefined ? others : [preferred];

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.LOCALE_PROTOTYPE(prototype);
const LocaleClass = defineClass(
	CLASS_LOCALE,
	1,
	function (tag, options = undefined) {
		checkNew(new.target, CLASS_LOCALE);
		// Made first, as the prototype is read before the arguments.
		const made = makeObject(CLASS_LOCALE, undefined, new.target);
		if (typeof tag !== "string" && !runtime.isObject(tag)) {
			throw new TypeError(
				"First argument to Intl.Locale constructor can't be empty or missing"
			);
		}
		const given = coerceOptions(options);
		const locale = applyOptions(
			runtime.classOf(tag) === CLASS_LOCALE
				? runtime.dataOf(tag)
				: requireTag(runtime.toText(tag)),
			given
		);
		/** @type {(string | undefined)[][]} */
		const changes = [];
		const change = (
			/** @type {string} */ key,
			/** @type {string | undefined} */ value
		) => {
			runtime.push(changes, [key, value]);
		};
		change("ca", typeOption(given, "calendar"));
		change("co", typeOption(given, "collation"));
		const firstDay = textOption(given, "firstDayOfWeek", undefined);
		if (firstDay !== undefined) {
			// A day by its number, `0` and `7` being Sunday.
			const day = firstDay.length === 1 ? runtime.unitAt(firstDay, 0) - 48 : -1;
			const name =
				day >= 0 && day <= 7 ? DAYS[day === 0 ? 6 : day - 1] : firstDay;
			change("fw", typeOption({ firstDayOfWeek: name }, "firstDayOfWeek"));
		}
		change("hc", textOption(given, "hourCycle", ["h11", "h12", "h23", "h24"]));
		change("kf", textOption(given, "caseFirst", ["upper", "lower", "false"]));
		const numeric = flagOption(given, "numeric");
		change("kn", numeric === undefined ? undefined : `${numeric}`);
		change("nu", typeOption(given, "numberingSystem"));
		/** @type {string[][]} */
		const keywords = [];
		for (let i = 0; i < changes.length; i++) {
			const key = /** @type {string} */ (changes[i][0]);
			const value = changes[i][1];
			if (value === undefined) continue;
			const now = valueNow(key, runtime.lowerText(value));
			runtime.push(keywords, [key, now === "true" ? "" : now]);
		}
		for (let i = 0; i < locale.keywords.length; i++) {
			const pair = locale.keywords[i];
			if (valueIn(keywords, pair[0]) === undefined) {
				runtime.push(keywords, pair);
			}
		}
		runtime.sortValues(keywords, undefined, (first, second) =>
			runtime.compareText(first[0], second[0])
		);
		locale.keywords = keywords;
		runtime.setData(made, locale);
		return made;
	},
	prototype
);
defineMethods(prototype, {
	get baseName() {
		return baseText(localeIn(this));
	},
	get calendar() {
		return keywordOf(localeIn(this), "ca");
	},
	get caseFirst() {
		return keywordOf(localeIn(this), "kf");
	},
	get collation() {
		return keywordOf(localeIn(this), "co");
	},
	get firstDayOfWeek() {
		return keywordOf(localeIn(this), "fw");
	},
	getCalendars() {
		const locale = localeIn(this);
		const own = keywordOf(locale, "ca");
		const known = lookUp(CALENDARS, regionOf(locale));
		return oneOr(
			own,
			runtime.splitText(known === undefined ? "gregory" : known, " ", 99)
		);
	},
	getCollations() {
		return oneOr(keywordOf(localeIn(this), "co"), ["emoji", "eor"]);
	},
	getHourCycles() {
		const locale = localeIn(this);
		const own = keywordOf(locale, "hc");
		const region = regionOf(locale);
		return oneOr(own, [
			lookUp(HOUR_CYCLES, `${locale.language}-${region}`) ||
				lookUp(HOUR_CYCLES, region) ||
				"h23"
		]);
	},
	getNumberingSystems() {
		const own = keywordOf(localeIn(this), "nu");
		return oneOr(own, ["latn"]);
	},
	getTextInfo() {
		const { script } = addLikely(localeIn(this));
		// Those of no script, or of one that is not known, start so.
		const isKnown =
			script !== "" &&
			(runtime.unitAt(script, 0) !== 90 || script === "Zanb") &&
			lookUp(SCRIPT_NAMES, script) !== undefined;
		return {
			direction: !isKnown
				? undefined
				: runtime.findText(RIGHT_TO_LEFT, ` ${script} `, 0) === -1
					? "ltr"
					: "rtl"
		};
	},
	getTimeZones() {
		const { region } = localeIn(this);
		if (region === "") return undefined;
		const known = lookUp(TIME_ZONES, region);
		return known === undefined
			? []
			: sortTexts(runtime.splitText(known, " ", 999));
	},
	getWeekInfo() {
		const locale = localeIn(this);
		const known = lookUp(WEEKS, regionOf(locale)) || "167";
		const own = keywordOf(locale, "fw");
		let firstDay = runtime.unitAt(known, 0) - 48;
		for (let i = 0; i < DAYS.length; i++) {
			if (DAYS[i] === own) firstDay = i + 1;
		}
		/** @type {number[]} */
		const weekend = [];
		for (let i = 1; i < known.length; i++) {
			runtime.push(weekend, runtime.unitAt(known, i) - 48);
		}
		return { firstDay, weekend };
	},
	get hourCycle() {
		return keywordOf(localeIn(this), "hc");
	},
	get language() {
		return localeIn(this).language;
	},
	maximize() {
		const locale = localeIn(this);
		const made = copyOf(locale);
		({
			language: made.language,
			script: made.script,
			region: made.region
		} = addLikely(locale));
		return makeObject(CLASS_LOCALE, made);
	},
	minimize() {
		const locale = localeIn(this);
		const full = addLikely(locale);
		const { language, script, region } = full;
		const made = copyOf(locale);
		/**
		 * @param {string} ownScript a script, or `""`
		 * @param {string} ownRegion a region, or `""`
		 * @returns {boolean} whether the rest follows from the language and those
		 */
		const isEnough = (ownScript, ownRegion) =>
			baseText(
				addLikely({ language, script: ownScript, region: ownRegion })
			) === baseText(full);
		made.language = language;
		made.script = script;
		made.region = region;
		if (isEnough("", "")) {
			made.script = "";
			made.region = "";
		} else if (isEnough("", region)) {
			made.script = "";
		} else if (isEnough(script, "")) {
			made.region = "";
		}
		return makeObject(CLASS_LOCALE, made);
	},
	get numberingSystem() {
		return keywordOf(localeIn(this), "nu");
	},
	get numeric() {
		const own = keywordOf(localeIn(this), "kn");
		return own === "" || own === "true";
	},
	get region() {
		return localeIn(this).region || undefined;
	},
	get script() {
		return localeIn(this).script || undefined;
	},
	toString() {
		return localeText(localeIn(this));
	},
	get variants() {
		const { variants } = localeIn(this);
		if (variants.length === 0) return undefined;
		let text = variants[0];
		for (let i = 1; i < variants.length; i++) text += `-${variants[i]}`;
		return text;
	}
});

module.exports = { LocaleClass };
