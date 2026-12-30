/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Temporal`: the namespace, `Now`, and `Date.prototype.toTemporalInstant`. It
 * is linked only into a program that names it.
 */

const { DateClass: LegacyDateClass, timeIn } = require("./dates");
const {
	CONFIGURABLE,
	HIDDEN,
	defineGlobal,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError } = require("./errors");
const {
	DateClass,
	MonthDayClass,
	YearMonthClass
} = require("./temporal-dates");
const { DurationClass } = require("./temporal-durations");
const { InstantClass, instantOfMilliseconds } = require("./temporal-instants");
const {
	makeInstant,
	makePlainDate,
	makePlainDateTime,
	makePlainTime,
	makeZoned
} = require("./temporal-objects");
const { DateTimeClass, TimeClass } = require("./temporal-times");
const { ZonedClass } = require("./temporal-zoned");
const { dateTimeAt, toZone } = require("./temporal-zones");
const { localZone } = require("./zones");

/** @import { Span } from "./temporal-spans.js" */
/** @import { IsoDateTime } from "./temporal-zones.js" */

/**
 * @returns {Span} the time now
 */
const now = () => instantOfMilliseconds(runtime.floor(runtime.now()));

/**
 * @param {unknown} zone a time zone, `undefined` for the one clocks here show
 * @returns {IsoDateTime} what clocks show there now
 */
const dateTimeNow = (zone) =>
	dateTimeAt(zone === undefined ? localZone() : toZone(zone), now());

/**
 * @param {string} tag what its `Symbol.toStringTag` is
 * @returns {object} an object of functions
 */
const newNamespace = (tag) => {
	const namespace = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
	defineValue(namespace, runtime.SYMBOL_TO_STRING_TAG(), tag, CONFIGURABLE);
	return namespace;
};

const temporal = newNamespace("Temporal");
const nowNamespace = newNamespace("Temporal.Now");
defineMethods(nowNamespace, {
	instant() {
		return makeInstant(now());
	},
	plainDateISO(temporalTimeZoneLike = undefined) {
		const { date } = dateTimeNow(temporalTimeZoneLike);
		return makePlainDate(date, "iso8601");
	},
	plainDateTimeISO(temporalTimeZoneLike = undefined) {
		const dateTime = dateTimeNow(temporalTimeZoneLike);
		return makePlainDateTime(dateTime, "iso8601");
	},
	plainTimeISO(temporalTimeZoneLike = undefined) {
		return makePlainTime(dateTimeNow(temporalTimeZoneLike).time);
	},
	timeZoneId() {
		return localZone();
	},
	zonedDateTimeISO(temporalTimeZoneLike = undefined) {
		return makeZoned(
			now(),
			temporalTimeZoneLike === undefined
				? localZone()
				: toZone(temporalTimeZoneLike),
			"iso8601"
		);
	}
});

defineValue(temporal, "Duration", DurationClass, HIDDEN);
defineValue(temporal, "Instant", InstantClass, HIDDEN);
defineValue(temporal, "Now", nowNamespace, HIDDEN);
defineValue(temporal, "PlainDate", DateClass, HIDDEN);
defineValue(temporal, "PlainDateTime", DateTimeClass, HIDDEN);
defineValue(temporal, "PlainMonthDay", MonthDayClass, HIDDEN);
defineValue(temporal, "PlainTime", TimeClass, HIDDEN);
defineValue(temporal, "PlainYearMonth", YearMonthClass, HIDDEN);
defineValue(temporal, "ZonedDateTime", ZonedClass, HIDDEN);
defineGlobal("Temporal", temporal);

defineMethods(LegacyDateClass.prototype, {
	toTemporalInstant() {
		const time = timeIn(this);
		if (time !== time) throw new RangeError("Invalid time value");
		return makeInstant(instantOfMilliseconds(time));
	}
});
