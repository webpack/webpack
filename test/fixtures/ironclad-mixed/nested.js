"use strict";

const { readAll, runWith, settingsOf } = require("./files/nested");

const seen = [];
const own = { log: (text) => void seen.push(text), level: 3 };
const all = [
	readAll({ name: "one", sink: own }),
	readAll({ name: "two", sink: own, other: own }),
	readAll(settingsOf(9))
];
module.exports.all = all;
module.exports.seen = seen;
const { sink } = settingsOf(2);
let what = "";
try {
	sink.log("ab");
	sink.log("abc");
} catch (error) {
	what = `${error.name}${error.message}`;
}
module.exports.what = what;
module.exports.keys = Object.keys(settingsOf(1)).join();

const told = [];
const report = (text) => told.push(text);
module.exports.ran = [
	runWith("a"),
	runWith("ab", { report }),
	runWith("abc", { range: { first: 1, last: 2 } }),
	runWith("abcd", { sink: own, report })
];
module.exports.told = told;
