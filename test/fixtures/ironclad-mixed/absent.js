"use strict";

// Strict code holds `null` and `undefined` as one value: where the program can
// make only one of them, dynamic code gets that one.

const {
	Shelf,
	countOf,
	itemOf,
	listOf,
	mapOf,
	setOf
} = require("./files/absent");

exports.lists = () => [listOf(-1), listOf(0), listOf(3)];
exports.maps = () => [mapOf(-1), mapOf(2) instanceof Map, ...mapOf(2)];
exports.sets = () => [setOf(-1), setOf(3) instanceof Set, ...setOf(3)];
exports.records = () => [itemOf(-1), itemOf(4), Object.keys(itemOf(1))];
exports.fields = () => {
	const full = new Shelf(true);
	const none = new Shelf(false);
	return [full.label, none.label, full.numbers.join(), none.numbers];
};
exports.taken = () => [countOf(null), countOf(undefined), countOf([1, 2])];
