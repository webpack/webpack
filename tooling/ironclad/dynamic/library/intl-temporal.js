/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * How `Intl` writes the objects of `Temporal`: linked only into a program that
 * has both.
 */

const { defineMethods } = require("./define");
const { RangeError } = require("./errors");
const {
	ANY,
	DATE,
	TIME,
	ZONED,
	partsOfDate,
	readDateTimeFormat
} = require("./intl-dates");
const { textOfParts } = require("./intl-numbers");
const {
	DateClass,
	MonthDayClass,
	YearMonthClass
} = require("./temporal-dates");
const { InstantClass } = require("./temporal-instants");
const {
	CLASS_DATE,
	CLASS_DATE_TIME,
	CLASS_INSTANT,
	CLASS_MONTH_DAY,
	CLASS_TIME,
	CLASS_YEAR_MONTH,
	CLASS_ZONED,
	dataIn
} = require("./temporal-objects");
const { DateTimeClass, TimeClass } = require("./temporal-times");
const { ZonedClass } = require("./temporal-zoned");

/**
 * @param {unknown} value `this` of a method
 * @param {number} type the class it has to be of, one of `CLASS_*`
 * @param {unknown} locales the locales
 * @param {unknown} options the options
 * @param {number} required what is written by default, and must be asked for otherwise
 * @returns {string} it for people
 */
const localeText = (value, type, locales, options, required) => {
	dataIn(value, type);
	return textOfParts(
		partsOfDate(readDateTimeFormat(locales, options, required, required), value)
	);
};

defineMethods(InstantClass.prototype, {
	toLocaleString(locales = undefined, options = undefined) {
		return localeText(this, CLASS_INSTANT, locales, options, ANY);
	}
});
defineMethods(DateClass.prototype, {
	toLocaleString(locales = undefined, options = undefined) {
		return localeText(this, CLASS_DATE, locales, options, DATE);
	}
});
defineMethods(TimeClass.prototype, {
	toLocaleString(locales = undefined, options = undefined) {
		return localeText(this, CLASS_TIME, locales, options, TIME);
	}
});
defineMethods(DateTimeClass.prototype, {
	toLocaleString(locales = undefined, options = undefined) {
		return localeText(this, CLASS_DATE_TIME, locales, options, ANY);
	}
});
defineMethods(YearMonthClass.prototype, {
	toLocaleString(locales = undefined, options = undefined) {
		return localeText(this, CLASS_YEAR_MONTH, locales, options, DATE);
	}
});
defineMethods(MonthDayClass.prototype, {
	toLocaleString(locales = undefined, options = undefined) {
		return localeText(this, CLASS_MONTH_DAY, locales, options, DATE);
	}
});
defineMethods(ZonedClass.prototype, {
	toLocaleString(locales = undefined, options = undefined) {
		const { days, time } = dataIn(this, CLASS_ZONED);
		const { zone, calendar } = runtime.extraOf(this);
		const data = readDateTimeFormat(locales, options, ANY, ZONED, zone);
		if (calendar !== "iso8601" && calendar !== data.calendar) {
			throw new RangeError(
				`Calendar ${calendar} does not match the format's, ${data.calendar}`
			);
		}
		return textOfParts(
			partsOfDate(data, days * 86400000 + runtime.floor(time / 1e6))
		);
	}
});
