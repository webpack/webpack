/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Writes `library/intl-data.js`, what the `Intl` of the dynamic mode knows of
 * languages, currencies and units in American English, from what the `Intl` of
 * Node.js answers:
 *
 *   node tooling/ironclad/dynamic/generate-intl-data.js --write
 *
 * Without `--write` it fails when the file is stale. A table is one string of
 * entries `|key=value`, which a program searches without reading it first.
 */

/* cspell:ignore Arev arevela arevmda CLDR guoyu Latn lojban und */

const fs = require("fs");
const path = require("path");
const prettier = require("prettier");

const TARGET = path.join(__dirname, "library/intl-data.js");
const LETTERS = [..."abcdefghijklmnopqrstuvwxyz"];

/** @type {(key: string) => string[]} */
const supportedValuesOf = (key) =>
	/** @type {{ supportedValuesOf: (key: string) => string[] }} */ (
		/** @type {unknown} */ (Intl)
	).supportedValuesOf(key);

/**
 * @param {string} tag a language tag
 * @returns {string} it as the specification writes it
 */
const canonical = (tag) => Intl.getCanonicalLocales(tag)[0];

/**
 * @param {string} tag a language tag
 * @returns {string} it with its likely script and region
 */
const maximal = (tag) => new Intl.Locale(tag).maximize().toString();

/**
 * @param {[string, string][]} entries keys and values
 * @returns {string} the table
 */
const table = (entries) =>
	`${entries.map(([key, value]) => `|${key}=${value}`).join("")}|`;

const twoLetters = LETTERS.flatMap((a) => LETTERS.map((b) => a + b));
const languages = [
	...twoLetters,
	...twoLetters.flatMap((two) => LETTERS.map((c) => two + c))
];
const regions = [
	...twoLetters.map((two) => two.toUpperCase()),
	...Array.from({ length: 1000 }, (_, i) => String(i).padStart(3, "0"))
];
const scripts = twoLetters.flatMap((first) =>
	twoLetters.map((last) => first[0].toUpperCase() + first[1] + last)
);

/** @type {[string, string][]} */
const languageAliases = [];
for (const language of [
	...languages,
	...regions.slice(0, 676).map((region) => `sgn-${region}`),
	"art-lojban",
	"cel-gaulish",
	"zh-guoyu",
	"zh-hakka",
	"zh-xiang",
	"hy-arevela",
	"hy-arevmda"
]) {
	const changed = canonical(language);
	if (changed !== language) languageAliases.push([language, changed]);
}

/** @type {[string, string][]} */
const regionAliases = [];
for (const region of regions) {
	const changed = canonical(`und-${region}`);
	if (changed !== `und-${region}`) {
		regionAliases.push([region, changed.slice(4)]);
	}
}

const aliased = new Set(languageAliases.map(([, value]) => value));
const knownRegions = regions.filter(
	(region) => canonical(`und-${region}`) === `und-${region}`
);
const likely = [
	...languages.filter(
		(language) =>
			canonical(language) === language &&
			(language.length === 2 || aliased.has(language))
	),
	"und"
]
	.map((language) => [language, maximal(language)])
	.filter(([, tag]) => tag.includes("-"));
const likelyScripts = scripts
	.map((script) => [`und-${script}`, maximal(`und-${script}`)])
	.filter(([, tag]) => !/^en-(?!Latn).*-US$/.test(tag));
const likelyRegions = knownRegions
	.map((region) => [`und-${region}`, maximal(`und-${region}`)])
	.filter(([, tag]) => !tag.startsWith("en-Latn-"));
// Where a language's script or region depends on the other one.
/** @type {string[][]} */
const likelyPairs = [];
for (const [language, tag] of [...likely, ...likelyScripts]) {
	const [own, script, region] = tag.split("-", 3);
	const others = language.includes("-")
		? knownRegions
		: language === "und"
			? []
			: [...likelyScripts.map(([key]) => key.slice(4)), ...knownRegions];
	for (const part of others) {
		// Those of nothing known.
		if (part === "ZZ" || part === "Zzzz") continue;
		const found = maximal(`${language}-${part}`);
		const byRegion = maximal(`und-${part}`);
		const composed =
			part.length === 4
				? `${own}-${part}-${region}`
				: language.includes("-") && byRegion.includes(`-${script}-`)
					? byRegion
					: `${own}-${script}-${part}`;
		if (found !== composed) likelyPairs.push([`${language}-${part}`, found]);
	}
}

/**
 * @param {Intl.DisplayNamesType} type what is named
 * @param {string[]} codes codes that may have a name
 * @param {Partial<Intl.DisplayNamesOptions>=} options the other options
 * @returns {[string, string][]} those that have one
 */
const namesOf = (type, codes, options) => {
	const names = new Intl.DisplayNames("en-US", {
		type,
		fallback: "none",
		...options
	});
	/** @type {[string, string][]} */
	const found = [];
	for (const code of codes) {
		const name = names.of(code);
		if (name !== undefined) found.push([code, name]);
	}
	return found;
};

const languageNames = namesOf(
	"language",
	[...languages, "zh-Hans", "zh-Hant"].filter(
		(language) => canonical(language) === language
	),
	{ languageDisplay: "standard" }
).filter(([code]) => !code.includes("-"));
const shortLanguageNames = namesOf(
	"language",
	languageNames.map(([language]) => language),
	{ style: "short" }
).filter(([language, name]) => new Map(languageNames).get(language) !== name);
const dialectNames = namesOf(
	"language",
	languageNames.flatMap(([language]) =>
		"Hans Hant Latn Cyrl Arab 419 150 US GB CA AU FR CH BE ES MX PT BR AT MD IR CD AF"
			.split(" ")
			.map((part) => `${language}-${part}`)
	)
).filter(([, name]) => !name.includes("("));
const regionNames = namesOf("region", knownRegions);
const shortRegionNames = namesOf(
	"region",
	regionNames.map(([region]) => region),
	{ style: "short" }
).filter(([region, name]) => new Map(regionNames).get(region) !== name);
const scriptNames = namesOf("script", scripts);

const currencies = supportedValuesOf("currency");
/**
 * @param {string} currency a currency
 * @param {"symbol" | "narrowSymbol" | "name"} currencyDisplay how it is shown
 * @param {number} number how many of it
 * @returns {string} what is written beside the number
 */
const currencyText = (currency, currencyDisplay, number) => {
	const part = new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
		currencyDisplay,
		maximumFractionDigits: 0
	})
		.formatToParts(number)
		.find(({ type }) => type === "currency");
	return part === undefined ? "" : part.value;
};
const currencyNames = namesOf("currency", currencies);
/** @type {[string, string][]} */
const currencyUnits = currencies.map((currency) => {
	const one = currencyText(currency, "name", 1);
	const other = currencyText(currency, "name", 2);
	return [currency, other === `${one}s` ? one : `${one}/${other}`];
});
/** @type {[string, string][]} */
const currencySymbols = [];
/** @type {[string, string][]} */
const currencyDigits = [];
for (const currency of currencies) {
	const symbol = currencyText(currency, "symbol", 1);
	const narrow = currencyText(currency, "narrowSymbol", 1);
	if (symbol !== currency || narrow !== currency) {
		currencySymbols.push([
			currency,
			symbol === narrow ? symbol : `${symbol}/${narrow}`
		]);
	}
	const { maximumFractionDigits } = new Intl.NumberFormat("en-US", {
		style: "currency",
		currency
	}).resolvedOptions();
	if (maximumFractionDigits !== 2) {
		currencyDigits.push([currency, String(maximumFractionDigits)]);
	}
}

/**
 * @param {string} unit a unit
 * @param {"long" | "short" | "narrow"} unitDisplay how it is shown
 * @returns {string} what follows one and several of it
 */
const unitText = (unit, unitDisplay) => {
	const [one, other] = [1, 2].map((number) =>
		new Intl.NumberFormat("en-US", { style: "unit", unit, unitDisplay })
			.format(number)
			.slice(1)
	);
	return one === other ? one : `${one}/${other}`;
};
const STYLES = /** @type {const} */ (["long", "short", "narrow"]);
const units = supportedValuesOf("unit");
/**
 * @param {string} unit a unit
 * @returns {string} what follows it, long, short and narrow
 */
const unitTexts = (unit) =>
	STYLES.map((unitDisplay) => unitText(unit, unitDisplay)).join(";");
const unitTable = new Map(units.map((unit) => [unit, unitTexts(unit)]));
/**
 * @param {string} unit a unit
 * @param {"long" | "short" | "narrow"} unitDisplay how it is shown
 * @returns {string} what is written for one of it
 */
const oneOf = (unit, unitDisplay) =>
	new Intl.NumberFormat("en-US", { style: "unit", unit, unitDisplay }).format(
		1
	);
// What a unit after `per` adds to the one before, whichever that is.
/** @type {[string, string][]} */
const denominators = units.map((unit) => {
	const numerator = unit === "bit" ? "byte" : "bit";
	return [
		unit,
		STYLES.map((style) =>
			oneOf(`${numerator}-per-${unit}`, style).slice(
				oneOf(numerator, style).length
			)
		).join(";")
	];
});
const denominatorTable = new Map(denominators);
for (const numerator of units) {
	const own = /** @type {string} */ (unitTable.get(numerator)).split(";");
	for (const [denominator, added] of denominatorTable) {
		const unit = `${numerator}-per-${denominator}`;
		const texts = unitTexts(unit);
		const composed = own
			.map((text, i) =>
				text
					.split("/")
					.map((part) => part + added.split(";")[i])
					.join("/")
			)
			.join(";");
		// A percent sign has nothing after it, which the program knows.
		if (
			texts !== composed &&
			numerator !== denominator &&
			numerator !== "percent"
		) {
			unitTable.set(unit, texts);
		}
	}
}

// What regions prefer.
/** @typedef {{ weekInfo: { firstDay: number, weekend: number[] }, hourCycles: string[], calendars: string[], timeZones: string[] }} RegionInfo */
/**
 * @template {keyof RegionInfo} T
 * @param {string} tag a language tag
 * @param {T} name what of its region is asked for, a getter's name in older versions of Node.js
 * @returns {RegionInfo[T]} it
 */
const infoOf = (tag, name) => {
	const locale =
		/** @type {RegionInfo & Record<string, () => RegionInfo[T]>} */ (
			/** @type {unknown} */ (new Intl.Locale(tag))
		);
	const method = `get${name[0].toUpperCase()}${name.slice(1)}`;
	return method in locale ? locale[method]() : locale[name];
};
// Where CLDR has languages with a clock of their own.
const CLOCK_LANGUAGES =
	"ar br ca en es eu fr gl gu hi it kn ku lij ml mr pa sc ta te zu".split(" ");
const CLOCK_REGIONS = "001 BO BR CA CH EC ES FR GQ IN IT PE SY ZA".split(" ");
/** @type {[string, string][]} */
const weeks = [];
/** @type {[string, string][]} */
const hourCycles = [];
/** @type {[string, string][]} */
const calendars = [];
/** @type {[string, string][]} */
const timeZones = [];
for (const region of knownRegions) {
	const tag = `und-${region}`;
	const { firstDay, weekend } = infoOf(tag, "weekInfo");
	const week = `${firstDay}${weekend.join("")}`;
	if (week !== "167") weeks.push([region, week]);
	const [hourCycle] = infoOf(tag, "hourCycles");
	if (hourCycle !== "h23") hourCycles.push([region, hourCycle]);
	const preferred = infoOf(tag, "calendars").join(" ");
	if (preferred !== "gregory") calendars.push([region, preferred]);
	const zones = infoOf(tag, "timeZones");
	if (zones.length > 0) timeZones.push([region, zones.join(" ")]);
	if (!CLOCK_REGIONS.includes(region)) continue;
	for (const language of CLOCK_LANGUAGES) {
		const [own] = infoOf(`${language}-${region}`, "hourCycles");
		if (own !== hourCycle) hourCycles.push([`${language}-${region}`, own]);
	}
}

// The time zones of North America, by their names there.
/** @type {Map<string, string[]>} */
const zoneNames = new Map();
for (const timeZone of supportedValuesOf("timeZone")) {
	const nameAt = (
		/** @type {number} */ month,
		/** @type {"short" | "long" | "longOffset"} */ timeZoneName
	) =>
		new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName })
			.format(Date.UTC(2026, month, 1))
			.split(", ", 2)[1];
	if (/^(?:GMT|UTC)/.test(nameAt(0, "short"))) continue;
	const key = [
		nameAt(0, "short"),
		nameAt(6, "short"),
		nameAt(0, "long"),
		nameAt(6, "long"),
		nameAt(0, "longOffset").slice(3, 6)
	].join("/");
	zoneNames.set(key, [...(zoneNames.get(key) || []), timeZone]);
}

// Collation: the order of the characters letters and signs are made of.
const collator = new Intl.Collator("en-US");
const base = new Intl.Collator("en-US", { sensitivity: "base" });
const accent = new Intl.Collator("en-US", { sensitivity: "accent" });
/** @type {string[]} */
const sorted = [];
/** @type {[string, string][]} */
const expansions = [];
for (const [first, last] of [
	[0x09, 0x0d],
	[0x20, 0x7e],
	[0xa0, 0x24f],
	[0x250, 0x2ff],
	[0x370, 0x3ff],
	[0x400, 0x52f],
	[0x1d00, 0x1dbf],
	[0x2000, 0x206f],
	[0x20a0, 0x20cf],
	[0x2c60, 0x2c7f],
	[0x3041, 0x3096],
	[0x30a1, 0x30fe],
	[0xfb00, 0xfb06]
]) {
	for (let point = first; point <= last; point++) {
		const text = String.fromCodePoint(point);
		if (text.normalize("NFD") !== text || collator.compare(text, "") === 0) {
			continue;
		}
		if (!/\p{Assigned}/u.test(text)) continue;
		const wide = [
			text.normalize("NFKD"),
			"ae",
			"oe",
			"ss",
			"ij",
			"dz",
			"lj",
			"nj"
		].find((other) => other.length > 1 && base.compare(text, other) === 0);
		if (wide === undefined) sorted.push(text);
		else expansions.push([text, wide]);
	}
}
sorted.sort(collator.compare);
const NEXT_PRIMARY = "\u0001";
const NEXT_SECONDARY = "\u0002";
const collation = sorted
	.map((text, i) => {
		if (i === 0) return text;
		const before = sorted[i - 1];
		return base.compare(before, text) !== 0
			? NEXT_PRIMARY + text
			: accent.compare(before, text) !== 0
				? NEXT_SECONDARY + text
				: text;
	})
	.join("");

const digits = supportedValuesOf("numberingSystem")
	.map((numberingSystem) => {
		const zero = new Intl.NumberFormat("en-US", { numberingSystem }).format(0);
		return `${numberingSystem}=${/** @type {number} */ (zero.codePointAt(0)).toString(16)}`;
	})
	.join("|");

/** @type {[string, string, string][]} */
const tables = [
	[
		"LANGUAGE_ALIASES",
		"What languages, and tags no longer used, are called now.",
		table(languageAliases)
	],
	[
		"REGION_ALIASES",
		"What regions are called now, those of some languages apart.",
		table(regionAliases)
	],
	[
		"LIKELY",
		"The script and region a language, a script or a region goes with.",
		table(
			/** @type {[string, string][]} */ ([
				...likely,
				...likelyScripts,
				...likelyRegions,
				...likelyPairs
			]).map(([key, tag]) => {
				// A part that the key has is left out.
				const known = key.split("-");
				return [
					key.replace("und-", "-"),
					tag
						.split("-")
						.map((part) => (known.includes(part) ? "" : part))
						.join("-")
				];
			})
		)
	],
	["LANGUAGE_NAMES", "The names of languages.", table(languageNames)],
	[
		"SHORT_LANGUAGE_NAMES",
		"Their short names, when there are.",
		table(shortLanguageNames)
	],
	[
		"DIALECT_NAMES",
		"The names of languages of a script or a region.",
		table(dialectNames)
	],
	["REGION_NAMES", "The names of regions.", table(regionNames)],
	[
		"SHORT_REGION_NAMES",
		"Their short names, when there are.",
		table(shortRegionNames)
	],
	["SCRIPT_NAMES", "The names of scripts.", table(scriptNames)],
	["CURRENCY_NAMES", "The names of currencies.", table(currencyNames)],
	[
		"CURRENCY_UNITS",
		"What follows one and several of a currency.",
		table(currencyUnits)
	],
	[
		"CURRENCY_SYMBOLS",
		"The symbols of currencies, a narrow one after the usual one.",
		table(currencySymbols)
	],
	[
		"CURRENCY_DIGITS",
		"How many digits a currency has after the point, when not two.",
		table(currencyDigits)
	],
	[
		"UNITS",
		"What follows one and several of a unit, long, short and narrow.",
		table([...unitTable])
	],
	[
		"DENOMINATORS",
		"What a unit after `per` adds to the one before, long, short and narrow.",
		table(denominators)
	],
	[
		"NUMBERING_SYSTEMS",
		"The code point of zero in each numbering system.",
		`|${digits}|`
	],
	[
		"WEEKS",
		"The first day of a region's week, then its weekend, when not 1 and 67.",
		table(weeks)
	],
	[
		"HOUR_CYCLES",
		"The clock of a region, and that of a language there, when not h23.",
		table(hourCycles)
	],
	[
		"CALENDARS",
		"The calendars of a region, when not only gregory.",
		table(calendars)
	],
	["TIME_ZONES", "The time zones of a region.", table(timeZones)],
	[
		"ZONE_NAMES",
		"The names of time zones in winter and summer, short and long, their offset in winter, and the zones.",
		`|${[...zoneNames].map(([key, zones]) => `${key}= ${zones.join(" ")} `).join("|")}|`
	],
	[
		"COLLATION",
		"Characters in the order they sort in, a unit 1 before what is another letter and a unit 2 before what has another mark.",
		collation
	],
	["EXPANSIONS", "Characters that sort as several.", table(expansions)]
];

/**
 * @param {string} text a text
 * @returns {string} the literal that is it, without white space no reader sees
 */
const literal = (text) =>
	JSON.stringify(text)
		.split("\\u000b")
		.join("\\v")
		.replace(
			/[\u00A0\u2000-\u200A\u2028\u2029\u202F\u205F]/g,
			(space) => `\\u{${space.charCodeAt(0).toString(16).toUpperCase()}}`
		);

const source = `/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:disable */

/**
 * What \`Intl\` knows of languages, currencies and units, of CLDR
 * ${process.versions.cldr}, written by \`generate-intl-data.js\`.
 */

${tables
	.map(
		([name, about, text]) =>
			`/** ${about} */\nconst ${name} =\n\t${literal(text)};`
	)
	.join("\n\n")}

module.exports = {
${tables
	.map(([name]) => `\t${name}`)
	.sort()
	.join(",\n")}
};
`;

/**
 * Writes the file, or compares it with the one there.
 * @returns {Promise<void>} once done
 */
const run = async () => {
	const config = await prettier.resolveConfig(TARGET);
	const formatted = await prettier.format(source, {
		...config,
		filepath: TARGET
	});
	if (process.argv.includes("--write")) {
		fs.writeFileSync(TARGET, formatted);
		console.log(
			tables.map(([name, , text]) => `${name} ${text.length}`).join(", ")
		);
	} else if (fs.readFileSync(TARGET, "utf8") !== formatted) {
		console.error("dynamic/library/intl-data.js needs to be updated");
		process.exitCode = 1;
	}
};

run();
