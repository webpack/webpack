"use strict";

const attempt = (run) => {
	try {
		return run();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};

let seed = 1;
const random = (limit) => {
	seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
	return (seed / 0x80000000) * limit;
};

const GETTERS = ["Date", "Day", "FullYear", "Month", "Hours", "Minutes", "Seconds", "Milliseconds"];
const describe = (date) => [
	date.getTime(), String(date), date.toDateString(), date.toTimeString(), date.toUTCString(), date.toLocaleString(), date.toLocaleDateString(), date.toLocaleTimeString(),
	attempt(() => date.toISOString()), date.toJSON(), date.getTimezoneOffset(), date.getYear(), ...GETTERS.map((name) => date[`get${name}`]()), ...GETTERS.map((name) => date[`getUTC${name}`]())
];
const TIMES = [0, -1, 1, 1e12, -1e12, 1.7e12 + 0.5, 8.64e15, 8.64e15 + 1, -8.64e15, NaN, Infinity, 951782400000, 951868799999, 4107542400000, -62198755200000 + 40 * 366 * 86400000, 253402300800000];

exports.fields = () => TIMES.map((time) => describe(new Date(time)));
exports.many = () => {
	seed = 4;
	const out = [];
	for (let i = 0; i < 400; i++) out.push(describe(new Date(random(6e12) - 3e12)));
	return out;
};
exports.changes = () => {
	// Every half hour around the days clocks change.
	const out = [];
	for (const start of [1710000000000, 1711800000000, 1729900000000, 1730600000000]) {
		for (let i = 0; i < 96; i++) {
			const date = new Date(start + i * 1800000);
			out.push([date.getHours(), date.getMinutes(), date.getTimezoneOffset(), new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes()).getTime()]);
		}
	}
	for (let hour = 0; hour < 5; hour++) out.push([2024, 2, 10, hour, 30], [2024, 2, 31, hour, 30], [2024, 9, 27, hour, 30], [2024, 10, 3, hour, 30]);
	return out.map((item) => (item.length === 5 ? new Date(...item).getTime() : item));
};
exports.made = () => {
	seed = 9;
	const out = [
		new Date(2020, 0), new Date(99, 0), new Date(100, 0), new Date(0, 0, 0), new Date(2020, 12, 35, 25, 61, 61, 1001), new Date(2020, -1, -1), new Date(2020, 1, 30.9), new Date(2020, NaN), new Date(275760, 8, 13), new Date(275761, 0), new Date(-1, 0), new Date(1883, 10, 18, 12, 0),
		new Date("2020"), new Date(null), new Date(undefined), new Date(true), new Date("5"), new Date(new Date(5)), new Date({ valueOf: () => 7 }), new Date([2020, 5, 5]),
		Date.UTC(2020), Date.UTC(2020, 1, 30), Date.UTC(70, 0, 1, 0, 0, 0, 0.9), Date.UTC(), Date.UTC(2020, 0, 1, 24), Date.UTC(1e8, 0), Date.UTC(2020, 1e9)
	];
	for (let i = 0; i < 200; i++) out.push(new Date(random(4000) - 500, random(40) - 20, random(80) - 40, random(60) - 30, random(200) - 100, random(200) - 100, random(3000)));
	return out.map(Number);
};
exports.changed = () => {
	seed = 12;
	const out = [];
	const names = GETTERS.filter((name) => name !== "Day");
	for (let i = 0; i < 600; i++) {
		const date = new Date(random(4e12) - 1e12);
		const name = names[i % names.length];
		const method = `set${i % 2 ? "UTC" : ""}${name}`;
		const args = [random(name === "FullYear" ? 3000 : 80) - (name === "FullYear" ? 0 : 20)];
		while (random(2) > 1) args.push(random(70) - 5);
		out.push([method, date[method](...args), date.getTime()]);
	}
	const none = new Date(NaN);
	out.push([none.setMonth(1), none.setHours(1), none.setFullYear(2020), none.getTime()], new Date(5).setTime(77.7), new Date(5).setYear(95), new Date(5).setHours());
	return out;
};

const TEXTS = [
	"2020-01-01", "2020-01", "2020", "2020-01-01T00:00", "2020-01-01T00:00:00Z", "2020-01-01T00:00:00.1Z", "2020-01-01T00:00:00.123456789+05:30", "2020-01-01T24:00", "2020-01-01T24:01", "2020-01-01T10:20:30-0800", "+002020-01-01T00:00:00Z", "-000001-01-01T00:00:00Z", "-000000-01-01T00:00:00Z", "+275760-09-13T00:00:00.000Z", "+275760-09-13T00:00:00.001Z",
	"2020-1-1", "2020-13-01", "2020-02-30", "2020-02-32", "2020-01-01 10:20", "2020-01-01 10:20:30.5", "2020-01-01T10", "2020-01-01T10:20Z ", "2020-01-01t10:20z", "2020-01-01T1:20", "2020-01-01 10:20 +0300", "2020-01-01 10:20 UTC", "2020/01/02", "1/2/2020", "1/2/20", "1/2/70", "1/2", "13/2/2020", "31/12/2020", "2020 1 2",
	"Jan 5 2020", "5 Jan 2020", "January 5, 2020", "Jan 5", "Jan 2020", "Tue Mar 01 2022 10:20:30 GMT+0100 (Central European Standard Time)", "Tue, 01 Mar 2022 10:20:30 GMT", "Tue Mar 01 2022", "Mar 1 2022 10:20 PM", "Mar 1 2022 12:20 AM", "Mar 1 2022 13:20 PM", "Mar 1 2022 10:20 pm EST", "Mar 1 2022 10:20 PDT", "Mar 1 2022 10:20 GMT-8", "Mar 1 2022 10:20 GMT-08:30", "Mar 1 2022 10:20 GMT+123", "Mar 1 2022 10:20 GMT+12345",
	"foo", "foo 2020", "foo2020", "2020 foo", "2020-01-01 foo", "", " ", "0", "1", "12", "13", "31", "32", "50", "99", "100", "1000", "12345", "2020-01-01T10:20:30+01", "10:20", "10:20 2020-01-01", "2020-01-01 10:20:30:40", "2020-01-01 25:00", "2020-01-01 10::", "(comment) Jan 1 2020", "Jan 1 (a (nested) one) 2020", "Jan 1 2020)", "Jan 1 2020 (", "Sept 5 2020", "Septembre 5 2020", "2020-Jan-05", "05-Jan-2020", "Jan-05-2020", "1.5.2020", "2020.5.1", "2020,5,1", "20200501", "2020-01-01T10:20:30.Z", "2020-01-01T10:20:60Z", "2020-01-01T10:20:30,5Z", "2020-001", "2020-01-01Z", "2020-01-01+01:00", "Thu, 01 Jan 1970 00:00:00 GMT+0200", "Thu Jan 01 1970 00:00:00 UTC+2", "1/1/2020 5:06:07.089", "1/1/2020 5:06:07.0891234", "Mon 1 Jan 2020 noon", "2020-01-01\u00a010:20", "2020-01-01\t10:20", "\u200e1/1/2020", "Date.parse", "1970-01-01T00:00:00.000+00:00", "-1", "+1", "2020-", "2020-01-", "--2020", "2020-01-01T00:00:00.000z"
];
exports.texts = () => TEXTS.map((text) => [text, Date.parse(text)]);
exports.mangled = () => {
	seed = 77;
	const out = [];
	const pieces = [" ", "-", "+", ":", ".", "/", ",", "T", "Z", "(", ")", "PM", "am", "GMT", "Jan", "x", "0", "1", "12", "59", "2020", "é", "\n"];
	for (let i = 0; i < 4000; i++) {
		let text = TEXTS[Math.floor(random(TEXTS.length))];
		const at = Math.floor(random(text.length + 1));
		const piece = pieces[Math.floor(random(pieces.length))];
		text = text.slice(0, at) + piece + text.slice(at + Math.floor(random(3)));
		// How V8 reads a point before a minus sign has no rule.
		if (!text.includes(".-")) out.push([text, Date.parse(text)]);
	}
	return out;
};
exports.conversions = () => {
	const date = new Date(86400000);
	return [
		`${date}`, date + 1, date - 1, +date, date > 5, date[Symbol.toPrimitive]("number"), date[Symbol.toPrimitive]("default"), attempt(() => date[Symbol.toPrimitive]("x")), attempt(() => Date.prototype.getTime.call({})), attempt(() => new Date(NaN).toISOString()), attempt(() => Date.prototype[Symbol.toPrimitive].call(1, "number")),
		JSON.stringify({ date }), JSON.stringify(new Date(NaN)), Object.prototype.toString.call(date), typeof Date(), typeof Date.now(), Date.length, Date.UTC.length, Date.prototype.setHours.length, Date.prototype.setUTCMinutes.length, Date.prototype.toGMTString === Date.prototype.toUTCString, date.toISOString(), String(new Date(-1e14)), new Date(-1e14).toISOString(), new Date(1e15).toISOString(), Object.getOwnPropertyNames(Date.prototype).length, date instanceof Date
	];
};
exports.subclass = () => {
	class Mine extends Date {
		get double() {
			return this.getTime() * 2;
		}
	}
	return [new Mine(5).double, new Mine(5) instanceof Date, Object.prototype.toString.call(new Mine(5))];
};
