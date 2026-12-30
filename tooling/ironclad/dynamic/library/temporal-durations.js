/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore YMWDHM */

/**
 * `Temporal.Duration`.
 */

const { defineMethods } = require("./define");
const { RangeError, TypeError } = require("./errors");
const { HALF_EXPAND, TRUNCATE } = require("./rounding");
const { addToDate, compareDates, dayOfDate } = require("./temporal-calendars");
const {
	CLASS_DURATION,
	DURATION_PARTS,
	addToZoned,
	checkNew,
	checkParts,
	dataIn,
	defineClass,
	makeDuration,
	makeObject,
	mixedOfParts,
	negateParts,
	partsOfSpan,
	readParts,
	relativeOption,
	signOfParts,
	spanOfParts,
	toDuration,
	toIntegral
} = require("./temporal-objects");
const {
	AUTO,
	DATES,
	DIGITS_AUTO,
	TIMES,
	checkIncrement,
	checkOptions,
	checkUnit,
	checkWritten,
	digitsOption,
	incrementOption,
	modeOption,
	optionsOf,
	precisionOf,
	requireUnit,
	unitOption
} = require("./temporal-options");
const {
	NO_DATE,
	differenceOfDateTimes,
	differenceOfZoned,
	newDate,
	totalRelative,
	untilDateTime,
	untilZoned
} = require("./temporal-rounding");
const {
	COUNTS,
	DAY,
	HOUR,
	NANOSECOND,
	SECOND,
	addSpans,
	compareSpans,
	isSpanAllowed,
	makeSpan,
	negateSpan,
	roundSpan,
	signOfSpan,
	subtractSpans,
	totalOfSpan
} = require("./temporal-spans");
const { fractionText } = require("./temporal-texts");
const {
	checkDateTime,
	dateTimeAt,
	spanOfDateTime
} = require("./temporal-zones");

/** @import { IsoDate } from "./temporal-calendars.js" */
/** @import { MixedDuration } from "./temporal-rounding.js" */
/** @import { Span } from "./temporal-spans.js" */
/** @import { DurationParts } from "./temporal-texts.js" */
/** @import { IsoDateTime } from "./temporal-zones.js" */

/**
 * `DefaultTemporalLargestUnit`.
 * @param {DurationParts} parts a duration
 * @returns {number} its largest unit
 */
const largestOf = (parts) => {
	let unit = 0;
	while (unit < NANOSECOND && parts[DURATION_PARTS[unit]] === 0) unit++;
	return unit;
};

/**
 * @param {Span} span a span
 * @returns {Span} it, once known to be one a duration can hold
 */
const checkSpan = (span) => {
	if (!isSpanAllowed(span)) throw new RangeError("Not a valid duration");
	return span;
};

/**
 * `ToSecondsStringPrecisionRecord` applied: `TemporalDurationToString`.
 * @param {DurationParts} parts a duration
 * @param {number} digits how many digits seconds have after the point, `DIGITS_AUTO` for as many as needed
 * @returns {string} it as ISO 8601 writes it
 */
const durationText = (parts, digits) => {
	const sign = signOfParts(parts);
	const letters = "YMWDHM";
	let date = "";
	let time = "";
	for (let unit = 0; unit < SECOND; unit++) {
		const count = parts[DURATION_PARTS[unit]] * sign;
		if (count === 0) continue;
		const text = `${count}${runtime.unitTextAt(letters, unit)}`;
		if (unit <= DAY) date += text;
		else time += text;
	}
	const { seconds, milliseconds, microseconds, nanoseconds } = parts;
	const small = spanOfParts(
		{
			years: 0,
			months: 0,
			weeks: 0,
			days: 0,
			hours: 0,
			minutes: 0,
			seconds,
			milliseconds,
			microseconds,
			nanoseconds
		},
		false
	);
	const size = sign < 0 ? negateSpan(small) : small;
	if (signOfSpan(size) !== 0 || (date === "" && time === "") || digits >= 0) {
		const whole = size.days * 86400 + runtime.floor(size.time / 1e9);
		time += `${whole}${fractionText(size.time % 1e9, digits)}S`;
	}
	return `${sign < 0 ? "-" : ""}P${date}${time === "" ? "" : `T${time}`}`;
};

/**
 * What a duration is from and to, once it is relative to a date.
 * @param {IsoDate} date the date
 * @param {MixedDuration} duration the duration
 * @returns {{ first: IsoDateTime, second: IsoDateTime }} the start of that day, and what is a duration later
 */
const endsOf = (date, { date: units, span }) => {
	const { years, months, weeks, days } = units;
	const last = addToDate(
		date,
		newDate(years, months, weeks, days + span.days),
		false
	);
	const first = { date, time: 0 };
	const second = { date: last, time: span.time };
	if (compareDates(date, last) !== 0 || span.time !== 0) {
		checkDateTime(first);
		checkDateTime(second);
	}
	return { first, second };
};

/**
 * @returns {Error} the error that says a duration needs a date
 */
const needsRelation = () =>
	new RangeError("A duration with years, months or weeks needs relativeTo");

/**
 * @param {DurationParts} one a duration
 * @param {DurationParts} other another
 * @returns {object} the `Duration` that is their sum
 */
const addDurations = (one, other) => {
	const first = largestOf(one);
	const second = largestOf(other);
	const largest = first < second ? first : second;
	if (largest < DAY) {
		throw new RangeError(
			"Durations with years, months or weeks are added to a date"
		);
	}
	const sum = checkSpan(
		addSpans(spanOfParts(one, true), spanOfParts(other, true))
	);
	return makeDuration(partsOfSpan(NO_DATE, sum, largest));
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.DURATION_PROTOTYPE(prototype);
const DurationClass = defineClass(
	CLASS_DURATION,
	0,
	function () {
		checkNew(new.target, CLASS_DURATION);
		const args = runtime.argumentList(0);
		const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
		for (let unit = 0; unit < counts.length && unit < args.length; unit++) {
			const value = args[unit];
			if (value !== undefined) counts[unit] = toIntegral(value);
		}
		const parts = {
			years: counts[0],
			months: counts[1],
			weeks: counts[2],
			days: counts[3],
			hours: counts[4],
			minutes: counts[5],
			seconds: counts[6],
			milliseconds: counts[7],
			microseconds: counts[8],
			nanoseconds: counts[9]
		};
		return makeObject(CLASS_DURATION, checkParts(parts), undefined, new.target);
	},
	prototype
);
defineMethods(DurationClass, {
	compare(one, two, options = undefined) {
		const first = toDuration(one);
		const second = toDuration(two);
		const { date, zoned } = relativeOption(checkOptions(options));
		let isSame = true;
		for (let unit = 0; unit <= NANOSECOND; unit++) {
			const name = DURATION_PARTS[unit];
			if (first[name] !== second[name]) isSame = false;
		}
		if (isSame) return 0;
		const a = largestOf(first);
		const b = largestOf(second);
		const largest = a < b ? a : b;
		/**
		 * @param {DurationParts} parts a duration
		 * @returns {Span} its length, or when it ends
		 */
		const lengthOf = (parts) => {
			const duration = mixedOfParts(parts);
			if (zoned !== undefined && largest <= DAY) {
				return addToZoned(zoned.instant, zoned.zone, duration, false);
			}
			if (largest >= DAY) return spanOfParts(parts, true);
			if (date === undefined) throw needsRelation();
			const { years, months, weeks, days } = duration.date;
			const later = addToDate(date, newDate(years, months, weeks, 0), false);
			const more = dayOfDate(later) - dayOfDate(date) + days;
			return checkSpan(addSpans(duration.span, makeSpan(more, 0)));
		};
		const order = compareSpans(lengthOf(first), lengthOf(second));
		return order < 0 ? -1 : order > 0 ? 1 : 0;
	},
	from(item) {
		return makeDuration(toDuration(item));
	}
});
defineMethods(prototype, {
	abs() {
		const parts = dataIn(this, CLASS_DURATION);
		return makeDuration(signOfParts(parts) < 0 ? negateParts(parts) : parts);
	},
	add(other) {
		const parts = dataIn(this, CLASS_DURATION);
		return addDurations(parts, toDuration(other));
	},
	get blank() {
		return signOfParts(dataIn(this, CLASS_DURATION)) === 0;
	},
	negated() {
		return makeDuration(negateParts(dataIn(this, CLASS_DURATION)));
	},
	round(roundTo) {
		const parts = dataIn(this, CLASS_DURATION);
		const options = optionsOf(roundTo, "smallestUnit");
		const asked = unitOption(options, "largestUnit");
		const { date, zoned } = relativeOption(options);
		const increment = incrementOption(options);
		const mode = modeOption(options, HALF_EXPAND);
		const given = checkUnit(
			unitOption(options, "smallestUnit"),
			"smallestUnit",
			DATES | TIMES
		);
		const smallest = given === undefined ? NANOSECOND : given;
		const existing = largestOf(parts);
		if (given === undefined && asked === undefined) {
			throw new RangeError("smallestUnit or largestUnit is required");
		}
		const largest =
			asked === undefined || asked === AUTO
				? existing < smallest
					? existing
					: smallest
				: asked;
		if (largest > smallest) {
			throw new RangeError("smallestUnit is larger than largestUnit");
		}
		if (smallest > DAY) checkIncrement(increment, COUNTS[smallest], false);
		if (increment > 1 && largest !== smallest && smallest <= DAY) {
			throw new RangeError(
				"Only the largest unit of a date is rounded to more than one"
			);
		}
		const settings = { largest, smallest, increment, mode };
		const duration = mixedOfParts(parts);
		let rounded;
		let largestTime = largest;
		if (zoned !== undefined) {
			const { instant, zone } = zoned;
			rounded = differenceOfZoned(
				instant,
				addToZoned(instant, zone, duration, false),
				zone,
				settings
			);
			if (largest <= DAY) largestTime = HOUR;
		} else if (date !== undefined) {
			const { first, second } = endsOf(date, duration);
			rounded = differenceOfDateTimes(first, second, settings);
		} else {
			if (existing < DAY || largest < DAY) throw needsRelation();
			rounded = {
				date: NO_DATE,
				span: roundSpan(spanOfParts(parts, true), smallest, increment, mode)
			};
		}
		return makeDuration(partsOfSpan(rounded.date, rounded.span, largestTime));
	},
	get sign() {
		return signOfParts(dataIn(this, CLASS_DURATION));
	},
	subtract(other) {
		const parts = dataIn(this, CLASS_DURATION);
		return addDurations(parts, negateParts(toDuration(other)));
	},
	toJSON() {
		return durationText(dataIn(this, CLASS_DURATION), DIGITS_AUTO);
	},
	toLocaleString() {
		return durationText(dataIn(this, CLASS_DURATION), DIGITS_AUTO);
	},
	toString(options = undefined) {
		const parts = dataIn(this, CLASS_DURATION);
		const given = checkOptions(options);
		const asked = digitsOption(given);
		const mode = modeOption(given, TRUNCATE);
		const { unit, increment, digits } = precisionOf(
			checkWritten(unitOption(given, "smallestUnit"), true),
			asked
		);
		if (unit === NANOSECOND && increment === 1) {
			return durationText(parts, digits);
		}
		const { date, span } = mixedOfParts(parts);
		const largest = largestOf(parts);
		return durationText(
			partsOfSpan(
				date,
				roundSpan(span, unit, increment, mode),
				largest < SECOND ? largest : SECOND
			),
			digits
		);
	},
	total(totalOf) {
		const parts = dataIn(this, CLASS_DURATION);
		const options = optionsOf(totalOf, "unit");
		const { date, zoned } = relativeOption(options);
		const unit = requireUnit(
			checkUnit(unitOption(options, "unit"), "unit", DATES | TIMES),
			"unit"
		);
		const duration = mixedOfParts(parts);
		if (zoned !== undefined) {
			const { instant: from, zone } = zoned;
			const to = addToZoned(from, zone, duration, false);
			if (unit > DAY) return totalOfSpan(subtractSpans(to, from), unit);
			return totalRelative(
				untilZoned(from, to, zone, unit),
				{ dateTime: dateTimeAt(zone, from), from, to, zone },
				unit
			);
		}
		if (date !== undefined) {
			const { first, second } = endsOf(date, duration);
			const from = spanOfDateTime(first);
			const to = spanOfDateTime(second);
			if (compareSpans(from, to) === 0) return 0;
			return totalRelative(
				untilDateTime(first, second, unit),
				{ dateTime: first, from, to, zone: undefined },
				unit
			);
		}
		if (unit < DAY || largestOf(parts) < DAY) throw needsRelation();
		return totalOfSpan(spanOfParts(parts, true), unit);
	},
	with(temporalDurationLike) {
		const {
			years,
			months,
			weeks,
			days,
			hours,
			minutes,
			seconds,
			milliseconds,
			microseconds,
			nanoseconds
		} = dataIn(this, CLASS_DURATION);
		if (!runtime.isObject(temporalDurationLike)) {
			throw new TypeError("The properties to change must be in an object");
		}
		return makeDuration(
			readParts(temporalDurationLike, {
				years,
				months,
				weeks,
				days,
				hours,
				minutes,
				seconds,
				milliseconds,
				microseconds,
				nanoseconds
			})
		);
	}
});
for (let unit = 0; unit <= NANOSECOND; unit++) {
	const name = DURATION_PARTS[unit];
	defineMethods(prototype, {
		get [name]() {
			return dataIn(this, CLASS_DURATION)[name];
		}
	});
}

module.exports = { DurationClass };
