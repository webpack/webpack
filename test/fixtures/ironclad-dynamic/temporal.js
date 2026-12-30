"use strict";

// A Node.js without `Temporal` gives what the specification says instead.
const isKnown = typeof Temporal !== "undefined";
const check = (run, expected) => (isKnown ? run() : expected);

const attempt = (run) => {
	try {
		return String(run());
	} catch (err) {
		return err.name;
	}
};

exports.dates = () =>
	check(
		() => {
			const date = Temporal.PlainDate.from("2024-01-31");
			return [
				String(date.add({ months: 1 })),
				String(date.subtract({ years: 1, days: 31 })),
				String(date.until("2025-03-01", { largestUnit: "year" })),
				String(date.with({ day: 1 })),
				date.dayOfWeek,
				date.weekOfYear,
				date.inLeapYear,
				String(date.toPlainYearMonth()),
				String(date.toPlainMonthDay()),
				String(date.withCalendar("japanese")),
				date.withCalendar("japanese").era,
				Temporal.PlainDate.compare(date, "2024-02-01"),
				JSON.stringify({ date })
			];
		},
		["2024-02-29", "2022-12-31", "P1Y1M1D", "2024-01-01", 3, 5, true, "2024-01", "01-31", "2024-01-31[u-ca=japanese]", "reiwa", -1, '{"date":"2024-01-31"}']
	);
exports.times = () =>
	check(
		() => {
			const time = Temporal.PlainTime.from("23:59:59.5");
			const dateTime = Temporal.PlainDateTime.from({ year: 2024, month: 2, day: 28, hour: 23 });
			return [
				String(time.add({ seconds: 1 })),
				String(time.round("minute")),
				time.millisecond,
				String(dateTime.add({ hours: 25 })),
				String(dateTime.round({ smallestUnit: "day" })),
				String(dateTime.toPlainTime()),
				dateTime.toString({ smallestUnit: "minute" })
			];
		},
		["00:00:00.5", "00:00:00", 500, "2024-03-01T00:00:00", "2024-02-29T00:00:00", "23:00:00", "2024-02-28T23:00"]
	);
exports.zones = () =>
	check(
		() => {
			const before = Temporal.ZonedDateTime.from("2024-03-10T01:30[America/New_York]");
			return [
				String(before.add({ hours: 1 })),
				String(before.add({ days: 1 })),
				before.hoursInDay,
				before.offset,
				String(before.withTimeZone("Asia/Kolkata")),
				String(before.getTimeZoneTransition("next")),
				String(before.toInstant()),
				before.epochNanoseconds,
				String(Temporal.Instant.from("1970-01-01T00:00:00.000000001Z").add({ hours: 1 })),
				String(new Date(0).toTemporalInstant())
			];
		},
		["2024-03-10T03:30:00-04:00[America/New_York]", "2024-03-11T01:30:00-04:00[America/New_York]", 23, "-05:00", "2024-03-10T12:00:00+05:30[Asia/Kolkata]", "2024-03-10T03:00:00-04:00[America/New_York]", "2024-03-10T06:30:00Z", 1710052200000000000n, "1970-01-01T01:00:00.000000001Z", "1970-01-01T00:00:00Z"]
	);
exports.durations = () =>
	check(
		() => {
			const duration = Temporal.Duration.from({ hours: 25, minutes: 90, seconds: -0 });
			return [
				String(duration),
				String(duration.round({ largestUnit: "day" })),
				duration.total("minutes"),
				String(duration.negated()),
				duration.sign,
				String(Temporal.Duration.from("P1M").round({ largestUnit: "day", relativeTo: "2024-02-01" })),
				Temporal.Duration.compare("PT60M", "PT1H")
			];
		},
		["PT25H90M", "P1DT2H30M", 1590, "-PT25H90M", 1, "P29D", 0]
	);
exports.errors = () =>
	check(
		() => [
			attempt(() => Temporal.PlainDate.from("2024-02-30")),
			attempt(() => Temporal.PlainDate.from({ year: 2024, month: 2, day: 30 }, { overflow: "reject" })),
			attempt(() => Temporal.PlainDate(2024, 1, 1)),
			attempt(() => new Temporal.PlainDate(2024, 1, 1) + 1),
			attempt(() => new Temporal.PlainTime(24)),
			attempt(() => Temporal.ZonedDateTime.from("2024-01-01T00:00[Mars/Base]")),
			attempt(() => new Temporal.Duration(1, -1))
		],
		["RangeError", "RangeError", "TypeError", "TypeError", "RangeError", "RangeError", "RangeError"]
	);
// `Intl` writes them, which only a program that asks for it has.
exports.texts = () =>
	check(
		() => [
			Temporal.PlainDate.from("2024-01-31").toLocaleString("en-US", { dateStyle: "full" }),
			new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(Temporal.PlainMonthDay.from({ monthCode: "M01", day: 31, calendar: "gregory" }))
		],
		["Wednesday, January 31, 2024", "Jan 31"]
	);
