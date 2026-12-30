/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore Alem Amete ethioaa Hijri Minguo Qura rgsa tbla umalqura */

/**
 * `Intl.DisplayNames`.
 */

const { defineMethods } = require("./define");
const { RangeError, TypeError } = require("./errors");
const {
	CURRENCY_NAMES,
	DIALECT_NAMES,
	LANGUAGE_NAMES,
	REGION_NAMES,
	SCRIPT_NAMES,
	SHORT_LANGUAGE_NAMES,
	SHORT_REGION_NAMES
} = require("./intl-data");
const {
	CLASS_DISPLAY_NAMES,
	checkNew,
	dataIn,
	defineClass,
	makeObject
} = require("./intl-objects");
const {
	baseText,
	canonicalizeList,
	isPart,
	isRegion,
	isType,
	lookUp,
	parseTag,
	readMatcher,
	requireOptions,
	resolveLocale,
	textOption
} = require("./intl-tags");

const CALENDAR_NAMES =
	"|buddhist=Buddhist Calendar|chinese=Chinese Calendar|coptic=Coptic Calendar|dangi=Dangi Calendar|ethioaa=Ethiopic Amete Alem Calendar|ethiopic=Ethiopic Calendar|gregory=Gregorian Calendar|hebrew=Hebrew Calendar|indian=Indian National Calendar|islamic=Hijri Calendar|islamic-civil=Hijri Calendar (tabular, civil epoch)|islamic-rgsa=Hijri Calendar (Saudi Arabia, sighting)|islamic-tbla=Hijri Calendar (tabular, astronomical epoch)|islamic-umalqura=Hijri Calendar (Umm al-Qura)|iso8601=Gregorian Calendar (ISO 8601 Weeks)|japanese=Japanese Calendar|persian=Persian Calendar|roc=Minguo Calendar|";
// Each as a long name, a short one and a narrow one.
const FIELD_NAMES =
	"|era=era;era;era|year=year;yr.;yr|quarter=quarter;qtr.;qtr|month=month;mo.;mo|weekOfYear=week;wk.;wk|weekday=day of the week;day of wk.;day of wk.|day=day;day;day|dayPeriod=AM/PM;AM/PM;AM/PM|hour=hour;hr.;hr|minute=minute;min.;min|second=second;sec.;sec|timeZoneName=time zone;zone;zone|";

/**
 * What an `Intl.DisplayNames` is.
 * @typedef {object} DisplayNamesData
 * @property {string} locale the locale
 * @property {string} style `long`, `short` or `narrow`
 * @property {string} type what is named
 * @property {string} fallback `code` or `none`, for what has no name
 * @property {string | undefined} languageDisplay `dialect` or `standard`, of languages
 */

/**
 * @param {string} region a region
 * @param {string} style how long its name is
 * @returns {string | undefined} its name
 */
const regionName = (region, style) =>
	(style === "long" ? undefined : lookUp(SHORT_REGION_NAMES, region)) ||
	lookUp(REGION_NAMES, region);

/**
 * @param {string} code a language tag
 * @param {string} style how long its name is
 * @param {boolean} isDialect whether a language of a region may have a name of its own
 * @param {boolean} hasFallback whether a language without a name is given by its code
 * @returns {string | undefined} its name
 */
const languageName = (code, style, isDialect, hasFallback) => {
	const locale = parseTag(code);
	if (locale === undefined) return undefined;
	const { language, variants } = locale;
	let { script, region } = locale;
	let name;
	if (isDialect && (script === "") !== (region === "")) {
		const part = script === "" ? region : script;
		name =
			style !== "long" && language === "en" && (part === "US" || part === "GB")
				? `${part === "GB" ? "UK" : part} English`
				: lookUp(DIALECT_NAMES, `${language}-${part}`);
		if (name !== undefined) {
			script = "";
			region = "";
		}
	}
	if (name === undefined && style !== "long") {
		name = lookUp(SHORT_LANGUAGE_NAMES, language);
	}
	if (name === undefined) name = lookUp(LANGUAGE_NAMES, language);
	if (name === undefined) {
		if (!hasFallback) return undefined;
		name = language;
	}
	let more = "";
	const add = (/** @type {string} */ text) => {
		more += more === "" ? text : `, ${text}`;
	};
	if (script !== "") add(lookUp(SCRIPT_NAMES, script) || script);
	if (region !== "") add(regionName(region, style) || region);
	for (let i = 0; i < variants.length; i++) {
		add(runtime.upperText(variants[i]));
	}
	return more === "" ? name : `${name} (${more})`;
};

/**
 * `CanonicalCodeForDisplayNames`.
 * @param {string} type what is named
 * @param {string} code its code
 * @returns {string} it as it is written
 */
const canonicalCode = (type, code) => {
	const lower = runtime.lowerText(code);
	if (type === "language") {
		const locale = parseTag(code);
		if (
			locale !== undefined &&
			locale.keywords.length +
				locale.attributes.length +
				locale.extensions.length ===
				0 &&
			locale.privateUse === ""
		) {
			return baseText(locale);
		}
	} else if (type === "region") {
		if (isRegion(lower)) return runtime.upperText(code);
	} else if (type === "script") {
		if (isPart(lower, 4, 4, false)) {
			return (
				runtime.upperText(runtime.sliceText(lower, 0, 1)) +
				runtime.sliceText(lower, 1, 4)
			);
		}
	} else if (type === "calendar") {
		if (isType(code)) return lower;
	} else if (type === "currency") {
		if (isPart(lower, 3, 3, false)) return runtime.upperText(code);
	} else if (lookUp(FIELD_NAMES, code) !== undefined) {
		return code;
	}
	throw new RangeError(
		`Invalid argument ${code} of Intl.DisplayNames.prototype.of`
	);
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.DISPLAY_NAMES_PROTOTYPE(prototype);
const DisplayNamesClass = defineClass(
	CLASS_DISPLAY_NAMES,
	2,
	function (locales, options) {
		checkNew(new.target, CLASS_DISPLAY_NAMES);
		const made = makeObject(CLASS_DISPLAY_NAMES, undefined, new.target);
		const requested = canonicalizeList(locales);
		if (options === undefined) {
			throw new TypeError("Options are required for Intl.DisplayNames");
		}
		const given = requireOptions(options);
		readMatcher(given);
		const { locale } = resolveLocale(requested, []);
		const style = textOption(
			given,
			"style",
			["narrow", "short", "long"],
			"long"
		);
		const type = textOption(given, "type", [
			"language",
			"region",
			"script",
			"currency",
			"calendar",
			"dateTimeField"
		]);
		if (type === undefined) {
			throw new TypeError('Required option "type" must not be undefined');
		}
		const fallback = textOption(given, "fallback", ["code", "none"], "code");
		const languageDisplay = textOption(
			given,
			"languageDisplay",
			["dialect", "standard"],
			"dialect"
		);
		runtime.setData(made, {
			locale,
			style,
			type,
			fallback,
			languageDisplay: type === "language" ? languageDisplay : undefined
		});
		return made;
	},
	prototype
);
defineMethods(prototype, {
	of(code) {
		const { style, type, fallback, languageDisplay } = dataIn(
			this,
			CLASS_DISPLAY_NAMES
		);
		const known = canonicalCode(type, runtime.toText(code));
		let name;
		if (type === "language") {
			name = languageName(
				known,
				style,
				languageDisplay === "dialect",
				fallback === "code"
			);
		} else if (type === "region") {
			name = regionName(known, style);
		} else if (type === "script") {
			name = lookUp(SCRIPT_NAMES, known);
		} else if (type === "currency") {
			name = lookUp(CURRENCY_NAMES, known);
		} else if (type === "calendar") {
			name = lookUp(CALENDAR_NAMES, known);
		} else {
			const place = style === "long" ? 0 : style === "short" ? 1 : 2;
			const names = /** @type {string} */ (lookUp(FIELD_NAMES, known));
			name = runtime.splitText(names, ";", 3)[place];
		}
		return name === undefined && fallback === "code" ? known : name;
	},
	resolvedOptions() {
		const { locale, style, type, fallback, languageDisplay } = dataIn(
			this,
			CLASS_DISPLAY_NAMES
		);
		return languageDisplay === undefined
			? { locale, style, type, fallback }
			: { locale, style, type, fallback, languageDisplay };
	}
});

module.exports = { DisplayNamesClass };
