/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The differences of `Temporal`: from one date and time to another, counted in
 * calendar units, and rounded where the calendar says how long those are.
 */

const { TRUNCATE, roundsAway } = require("./rounding");
const {
	addToDate,
	checkedDateOfDay,
	compareDates,
	dateOfDay,
	dayOfDate,
	untilDate
} = require("./temporal-calendars");
const {
	DAY,
	DAY_LENGTH,
	MONTH,
	NANOSECOND,
	NO_TIME,
	WEEK,
	YEAR,
	addSpans,
	compareSpans,
	divide,
	makeSpan,
	nanosecondsOf,
	negateSpan,
	roundSpan,
	signOfSpan,
	subtractSpans,
	totalOfSpan
} = require("./temporal-spans");
const {
	COMPATIBLE,
	dateTimeAt,
	instantFor,
	spanOfDateTime
} = require("./temporal-zones");

/** @import { DateDuration } from "./temporal-calendars.js" */
/** @import { DifferenceSettings } from "./temporal-options.js" */
/** @import { Span } from "./temporal-spans.js" */
/** @import { IsoDateTime } from "./temporal-zones.js" */

/**
 * `Internal Duration Record`: calendar units, and an exact time of the same sign.
 * @typedef {object} MixedDuration
 * @property {DateDuration} date the calendar units
 * @property {Span} span the time
 */

/** @type {DateDuration} */
const NO_DATE = { years: 0, months: 0, weeks: 0, days: 0 };

/**
 * @param {DateDuration} date calendar units
 * @returns {number} `-1`, `0` or `1`
 */
const signOfDate = ({ years, months, weeks, days }) => {
	const some = years || months || weeks || days;
	return some < 0 ? -1 : some > 0 ? 1 : 0;
};

/**
 * @param {number} years years
 * @param {number} months months
 * @param {number} weeks weeks
 * @param {number} days days
 * @returns {DateDuration} them
 */
const newDate = (years, months, weeks, days) => ({
	years: years + 0,
	months: months + 0,
	weeks: weeks + 0,
	days: days + 0
});

/**
 * `DifferenceISODateTime`.
 * @param {IsoDateTime} first a date and time
 * @param {IsoDateTime} second another
 * @param {number} largest the largest unit
 * @returns {MixedDuration} the time from the first to the second
 */
const untilDateTime = (first, second, largest) => {
	let time = second.time - first.time;
	const order = compareDates(second.date, first.date);
	let { date } = second;
	// The time must not go the other way than the days do.
	if ((time < 0 && order > 0) || (time > 0 && order < 0)) {
		const way = time < 0 ? -1 : 1;
		date = checkedDateOfDay(dayOfDate(date) + way);
		time -= way * DAY_LENGTH;
	}
	const difference = untilDate(first.date, date, largest < DAY ? largest : DAY);
	return largest > DAY
		? { date: NO_DATE, span: makeSpan(difference.days, time) }
		: { date: difference, span: makeSpan(0, time) };
};

/**
 * `DifferenceZonedDateTime`.
 * @param {Span} first a time
 * @param {Span} second another
 * @param {string} zone the time zone
 * @param {number} largest the largest unit, a day or larger
 * @returns {MixedDuration} the time from the first to the second
 */
const untilZoned = (first, second, zone, largest) => {
	const difference = subtractSpans(second, first);
	const sign = signOfSpan(difference);
	if (sign === 0) return { date: NO_DATE, span: NO_TIME };
	const start = dateTimeAt(zone, first);
	const end = dateTimeAt(zone, second);
	if (compareDates(start.date, end.date) === 0) {
		return { date: NO_DATE, span: difference };
	}
	const day = dayOfDate(end.date);
	let correction = (end.time - start.time) * sign < 0 ? 1 : 0;
	for (;;) {
		const date = dateOfDay(day - correction * sign);
		const span = subtractSpans(
			second,
			instantFor(zone, { date, time: start.time }, COMPATIBLE)
		);
		if (signOfSpan(span) !== -sign || correction === 2) {
			return { date: untilDate(start.date, date, largest), span };
		}
		correction++;
	}
};

/**
 * Where a relative duration starts, and what it is rounded or counted by.
 * @typedef {object} Relation
 * @property {IsoDateTime} dateTime the date and time it starts at
 * @property {Span} from when that is
 * @property {Span} to when it ends
 * @property {string | undefined} zone the time zone, `undefined` for none
 */

/**
 * @param {Relation} relation where the duration starts
 * @param {DateDuration} duration calendar units
 * @returns {Span} when those end
 */
const endOf = ({ dateTime, zone }, duration) => {
	const end = {
		date: addToDate(dateTime.date, duration, false),
		time: dateTime.time
	};
	return zone === undefined
		? spanOfDateTime(end)
		: instantFor(zone, end, COMPATIBLE);
};

/**
 * What a rounded duration is.
 * @typedef {object} Nudged
 * @property {MixedDuration} duration the duration
 * @property {Span} to when it ends
 * @property {boolean} isExpanded whether it went on to the next larger unit
 */

/**
 * `ComputeNudgeWindow`.
 * @param {number} sign the duration's sign
 * @param {MixedDuration} duration the duration
 * @param {Relation} relation where it starts
 * @param {number} unit the unit to round to, a day or larger
 * @param {number} increment how many of it
 * @param {boolean} isShifted whether to take the next multiples
 * @returns {{ low: number, start: DateDuration, end: DateDuration, from: Span, to: Span }} the multiples around it and their times
 */
const windowOf = (sign, duration, relation, unit, increment, isShifted) => {
	const { years, months, weeks, days } = duration.date;
	/**
	 * @param {number} count how many of the unit
	 * @returns {DateDuration} the duration with that many, and nothing smaller
	 */
	const withCount = (count) =>
		unit === YEAR
			? newDate(count, 0, 0, 0)
			: unit === MONTH
				? newDate(years, count, 0, 0)
				: unit === WEEK
					? newDate(years, months, count, 0)
					: newDate(years, months, weeks, count);
	const count =
		unit === YEAR
			? years
			: unit === MONTH
				? months
				: unit === WEEK
					? // All days are of the weeks, as weeks are counted by days.
						weeks + runtime.trunc(days / 7)
					: days;
	let low = runtime.trunc(count / increment) * increment;
	if (isShifted) low += increment * sign;
	const start = withCount(low);
	const end = withCount(low + increment * sign);
	return {
		low,
		start,
		end,
		from: signOfDate(start) === 0 ? relation.from : endOf(relation, start),
		to: endOf(relation, end)
	};
};

/**
 * `NudgeToCalendarUnit`.
 * @param {number} sign the duration's sign
 * @param {MixedDuration} duration the duration
 * @param {Relation} relation where it starts and ends
 * @param {number} unit the unit to round to, a day or larger
 * @param {number} increment how many of it
 * @param {number} mode a rounding mode
 * @returns {Nudged & { total: number }} it rounded, and how many of the unit it is exactly
 */
const nudgeToCalendar = (sign, duration, relation, unit, increment, mode) => {
	const { to } = relation;
	const isWithin = (/** @type {{ from: Span, to: Span }} */ range) =>
		compareSpans(range.from, to) * sign <= 0 &&
		compareSpans(to, range.to) * sign <= 0;
	let range = windowOf(sign, duration, relation, unit, increment, false);
	let isExpanded = false;
	if (!isWithin(range)) {
		range = windowOf(sign, duration, relation, unit, increment, true);
		isExpanded = true;
	}
	const { low } = range;
	const past = subtractSpans(to, range.from);
	const length = subtractSpans(range.to, range.from);
	const isWhole = compareSpans(to, range.to) === 0;
	let isAway = isWhole;
	if (!isWhole && signOfSpan(past) !== 0) {
		const half = compareSpans(addSpans(past, past), length) * sign;
		isAway = roundsAway(
			mode,
			sign < 0,
			half,
			runtime.trunc(low / increment) % 2 !== 0
		);
	}
	const { start, end } = range;
	const size = nanosecondsOf(sign < 0 ? negateSpan(length) : length);
	return {
		duration: { date: isAway ? end : start, span: NO_TIME },
		to: isAway ? range.to : range.from,
		isExpanded: isExpanded || isAway,
		total:
			mode !== TRUNCATE
				? 0
				: divide(
						runtime.bigIntOfNumber(low) * size +
							nanosecondsOf(past) * runtime.bigIntOfNumber(increment),
						size
					)
	};
};

/**
 * `NudgeToZonedTime`.
 * @param {number} sign the duration's sign
 * @param {MixedDuration} duration the duration
 * @param {Relation} relation where it starts and ends
 * @param {DifferenceSettings} settings how to round it
 * @returns {Nudged} it rounded
 */
const nudgeToTime = (
	sign,
	duration,
	relation,
	{ smallest, increment, mode }
) => {
	const { years, months, weeks, days } = duration.date;
	const { dateTime } = relation;
	const zone = /** @type {string} */ (relation.zone);
	const startDate = addToDate(dateTime.date, duration.date, false);
	const start = instantFor(
		zone,
		{ date: startDate, time: dateTime.time },
		COMPATIBLE
	);
	const end = instantFor(
		zone,
		{
			date: checkedDateOfDay(dayOfDate(startDate) + sign),
			time: dateTime.time
		},
		COMPATIBLE
	);
	const rounded = roundSpan(duration.span, smallest, increment, mode);
	const beyond = subtractSpans(rounded, subtractSpans(end, start));
	if (signOfSpan(beyond) === -sign) {
		return {
			duration: { date: duration.date, span: rounded },
			to: addSpans(start, rounded),
			isExpanded: false
		};
	}
	const span = roundSpan(beyond, smallest, increment, mode);
	return {
		duration: { date: newDate(years, months, weeks, days + sign), span },
		to: addSpans(end, span),
		isExpanded: true
	};
};

/**
 * `NudgeToDayOrTime`.
 * @param {MixedDuration} duration the duration
 * @param {Relation} relation where it starts and ends
 * @param {DifferenceSettings} settings how to round it
 * @returns {Nudged} it rounded
 */
const nudgeToDay = (
	duration,
	relation,
	{ largest, smallest, increment, mode }
) => {
	const { years, months, weeks, days } = duration.date;
	const span = addSpans(duration.span, makeSpan(days, 0));
	const rounded = roundSpan(span, smallest, increment, mode);
	const sign = signOfSpan(span);
	const daysOf = (/** @type {Span} */ any) =>
		signOfSpan(any) < 0 ? 0 - negateSpan(any).days : any.days;
	const whole = daysOf(rounded);
	const hasDays = largest <= DAY;
	return {
		duration: {
			date: newDate(years, months, weeks, hasDays ? whole : 0),
			span: hasDays ? subtractSpans(rounded, makeSpan(whole, 0)) : rounded
		},
		to: addSpans(relation.to, subtractSpans(rounded, span)),
		isExpanded: (whole - daysOf(span)) * sign > 0
	};
};

/**
 * `RoundRelativeDuration`.
 * @param {MixedDuration} duration the duration
 * @param {Relation} relation where it starts and ends
 * @param {DifferenceSettings} settings how to round it
 * @returns {MixedDuration} it rounded
 */
const roundRelative = (duration, relation, settings) => {
	const { largest, smallest, increment, mode } = settings;
	const sign =
		signOfDate(duration.date) < 0 || signOfSpan(duration.span) < 0 ? -1 : 1;
	const nudged =
		smallest < DAY || (smallest === DAY && relation.zone !== undefined)
			? nudgeToCalendar(sign, duration, relation, smallest, increment, mode)
			: relation.zone === undefined
				? nudgeToDay(duration, relation, settings)
				: nudgeToTime(sign, duration, relation, settings);
	let rounded = nudged.duration;
	if (!nudged.isExpanded || smallest === WEEK) return rounded;
	// `BubbleRelativeDuration`: full smaller units are one of the next larger.
	for (
		let unit = (smallest < DAY ? smallest : DAY) - 1;
		unit >= largest;
		unit--
	) {
		if (unit === WEEK && largest !== WEEK) continue;
		const { years, months, weeks } = rounded.date;
		const end =
			unit === YEAR
				? newDate(years + sign, 0, 0, 0)
				: unit === MONTH
					? newDate(years, months + sign, 0, 0)
					: newDate(years, months, weeks + sign, 0);
		const beyond = compareSpans(nudged.to, endOf(relation, end));
		if (beyond * sign < 0) break;
		rounded = { date: end, span: NO_TIME };
	}
	return rounded;
};

/**
 * `TotalRelativeDuration`.
 * @param {MixedDuration} duration the duration
 * @param {Relation} relation where it starts and ends
 * @param {number} unit a unit
 * @returns {number} how many of it that is, with a fraction
 */
const totalRelative = (duration, relation, unit) => {
	if (unit < DAY || (unit === DAY && relation.zone !== undefined)) {
		const sign =
			signOfDate(duration.date) < 0 || signOfSpan(duration.span) < 0 ? -1 : 1;
		return nudgeToCalendar(sign, duration, relation, unit, 1, TRUNCATE).total;
	}
	return totalOfSpan(
		addSpans(duration.span, makeSpan(duration.date.days, 0)),
		unit
	);
};

/**
 * `DifferencePlainDateTimeWithRounding`.
 * @param {IsoDateTime} first a date and time
 * @param {IsoDateTime} second another
 * @param {DifferenceSettings} settings what is asked for
 * @returns {MixedDuration} the time from the first to the second
 */
const differenceOfDateTimes = (first, second, settings) => {
	const from = spanOfDateTime(first);
	const to = spanOfDateTime(second);
	if (compareSpans(from, to) === 0) return { date: NO_DATE, span: NO_TIME };
	const difference = untilDateTime(first, second, settings.largest);
	if (settings.smallest === NANOSECOND && settings.increment === 1) {
		return difference;
	}
	return roundRelative(
		difference,
		{ dateTime: first, from, to, zone: undefined },
		settings
	);
};

/**
 * `DifferenceZonedDateTimeWithRounding`.
 * @param {Span} from a time
 * @param {Span} to another
 * @param {string} zone the time zone
 * @param {DifferenceSettings} settings what is asked for
 * @returns {MixedDuration} the time from the first to the second
 */
const differenceOfZoned = (from, to, zone, settings) => {
	const { largest, smallest, increment, mode } = settings;
	if (largest > DAY) {
		return {
			date: NO_DATE,
			span: roundSpan(subtractSpans(to, from), smallest, increment, mode)
		};
	}
	const difference = untilZoned(from, to, zone, largest);
	if (smallest === NANOSECOND && increment === 1) return difference;
	return roundRelative(
		difference,
		{ dateTime: dateTimeAt(zone, from), from, to, zone },
		settings
	);
};

module.exports = {
	NO_DATE,
	differenceOfDateTimes,
	differenceOfZoned,
	newDate,
	totalRelative,
	untilDateTime,
	untilZoned
};
