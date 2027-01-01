"use strict";

// A class of more fields than a shape of plain JavaScript has properties, and
// what may be `null` and `undefined`.

const {
	Wide,
	Wider,
	addTo,
	lengthOf,
	totalOf,
	wide
} = require("./files/wide");

exports.fields = () => {
	const own = wide();
	const other = new Wide();
	own.f299 = 1;
	own.f0 += 7;
	other.f256 = -1;
	other.extra = "extra";
	return [
		own.sum(),
		other.sum(),
		own.f298,
		own.extra,
		other.extra,
		Object.keys(own).length,
		Object.keys(other).slice(-2)
	];
};
exports.inherited = () => {
	const wider = new Wider();
	wider.name += "!";
	wider.f299++;
	return [wider.sum(), wider.name, wider.f299, wider instanceof Wide];
};
exports.absent = () => {
	const values = [1];
	return [
		lengthOf(null),
		lengthOf(undefined),
		lengthOf(),
		lengthOf({ start: 2, end: 5 }),
		addTo(null, 1),
		addTo(undefined, 1),
		addTo(values, 4),
		values,
		totalOf(null),
		totalOf(undefined),
		totalOf(new Map([["a", 1]]))
	];
};
