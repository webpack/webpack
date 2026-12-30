"use strict";

// Releases of Node.js differ in which space stands before AM.
const plain = (text) => text.replace(/\s/g, " ");

const attempt = (run) => {
	try {
		return run();
	} catch (err) {
		return err.name;
	}
};

const NUMBERS = [0, -0, 1, -1, 1.5, 1234.5678, 999999, 1e21, 0.000123456, -98765.4321, 1234567, NaN, Infinity, 12n, 123456789012345678901234567890n];
const NUMBER_OPTIONS = [
	undefined,
	{ style: "percent", maximumFractionDigits: 2 },
	{ style: "currency", currency: "USD" },
	{ style: "currency", currency: "EUR", currencySign: "accounting" },
	{ style: "currency", currency: "JPY", currencyDisplay: "name" },
	{ style: "unit", unit: "kilometer-per-hour" },
	{ style: "unit", unit: "liter", unitDisplay: "long" },
	{ notation: "compact" },
	{ notation: "compact", compactDisplay: "long" },
	{ notation: "scientific" },
	{ notation: "engineering", maximumSignificantDigits: 3 },
	{ maximumSignificantDigits: 3 },
	{ minimumFractionDigits: 2 },
	{ minimumIntegerDigits: 5, useGrouping: false },
	{ signDisplay: "exceptZero" }
];
exports.numbers = () =>
	NUMBER_OPTIONS.map((options) => {
		const format = new Intl.NumberFormat("en-US", options);
		return NUMBERS.map((number) => format.format(number));
	});
exports.numberParts = () =>
	NUMBER_OPTIONS.map((options) => new Intl.NumberFormat("en-US", options).formatToParts(-1234.5));

const TIMES = [0, Date.UTC(2020, 8, 5, 14, 5, 9, 123), Date.UTC(1999, 11, 31), Date.UTC(2024, 1, 29, 12, 0, 0, 7)];
const DATE_OPTIONS = [
	{},
	{ dateStyle: "full" },
	{ dateStyle: "medium", timeStyle: "short" },
	{ timeStyle: "medium" },
	{ weekday: "long", year: "numeric", month: "long", day: "numeric" },
	{ year: "2-digit", month: "2-digit", day: "2-digit" },
	{ year: "numeric", month: "short" },
	{ month: "long", day: "numeric" },
	{ hour: "numeric" },
	{ hour: "2-digit", minute: "2-digit", hourCycle: "h23" },
	{ minute: "numeric", second: "numeric", fractionalSecondDigits: 3 }
];
exports.dates = () =>
	["UTC", "America/New_York", "Asia/Kolkata"].map((timeZone) =>
		DATE_OPTIONS.map((options) => {
			const format = new Intl.DateTimeFormat("en-US", { timeZone, ...options });
			return TIMES.map((time) => plain(format.format(time)));
		})
	);
exports.dateRanges = () => {
	const format = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", year: "numeric", month: "short", day: "numeric" });
	return TIMES.map((time) => plain(format.formatRange(Math.min(time, TIMES[1]), Math.max(time, TIMES[1]))));
};

const WORDS = ["b", "A", "á", "a", "ab", "a b", "a-b", "", "10", "2", "z", "Z", "ß", "ss", "é", "e", "co-op", "coop"];
exports.collation = () =>
	[undefined, { sensitivity: "base" }, { numeric: true }, { caseFirst: "upper" }].map((options) => {
		const { compare } = new Intl.Collator("en", options);
		return WORDS.map((one) => WORDS.map((two) => Math.sign(compare(one, two))));
	});
exports.sorted = () => WORDS.slice().sort(new Intl.Collator("en").compare);

exports.words = () => [
	[0, 1, 2, 3, 11, 21, 1.5].map((count) => ["cardinal", "ordinal"].map((type) => new Intl.PluralRules("en", { type }).select(count))),
	["conjunction", "disjunction"].map((type) => [[], ["a"], ["a", "b"], ["a", "b", "c"]].map((list) => new Intl.ListFormat("en", { type }).format(list))),
	["always", "auto"].map((numeric) => [-2, -1, 0, 1, 10].map((count) => new Intl.RelativeTimeFormat("en", { numeric }).format(count, "day"))),
	["de", "fr-CA"].map((code) => new Intl.DisplayNames("en", { type: "language" }).of(code)),
	["US", "GB"].map((code) => new Intl.DisplayNames("en", { type: "region" }).of(code))
];
exports.segments = () =>
	["grapheme", "word", "sentence"].map((granularity) => {
		const segmenter = new Intl.Segmenter("en", { granularity });
		return [...segmenter.segment("Hello, world! It's 3.14. e\u0301 👍🏽🇺🇸")].map(({ segment, index }) => [segment, index]);
	});
exports.locales = () => {
	const locale = new Intl.Locale("en-latn-us", { hourCycle: "h12" });
	return [
		String(locale),
		locale.language,
		locale.script,
		locale.region,
		String(locale.minimize()),
		String(new Intl.Locale("zh").maximize()),
		Intl.getCanonicalLocales(["EN-us", "de-de", "en-US"]),
		attempt(() => new Intl.Locale("not a locale")),
		attempt(() => new Intl.NumberFormat("en", { style: "currency" })),
		attempt(() => new Intl.DateTimeFormat("en", { timeZone: "Mars/Base" })),
		attempt(() => Intl.Collator.prototype.compare)
	];
};

// The methods of other classes, which `Intl` does the work of.
exports.methods = () => {
	const date = new Date(TIMES[1]);
	const options = { timeZone: "America/New_York" };
	return [
		date.toLocaleString("en-US", options),
		date.toLocaleDateString("en-US", { ...options, month: "long" }),
		date.toLocaleTimeString("en-US", { ...options, hour: "numeric" }),
		(1234.5).toLocaleString("en-US", { style: "currency", currency: "USD" }),
		12345678901234567890n.toLocaleString("en-US"),
		[1234.5, new Date(0), "x", null].toLocaleString("en-US", { timeZone: "UTC" }),
		new Float64Array([1234.5, 2]).toLocaleString("en-US", { minimumFractionDigits: 2 }),
		"I".toLocaleLowerCase("en")
	].map(plain);
};
exports.comparisons = () => ["a".localeCompare("B"), "a".localeCompare("á", "en", { sensitivity: "base" }), "a10".localeCompare("a9", undefined, { numeric: true })];
