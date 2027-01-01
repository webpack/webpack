"use strict";

// Files that are owned, plain or both, each using the others.

const { total } = require("./files/lists");
const { Node, sumOf, describe } = require("./files/tree");

exports.total = () => total([1, 2, 3]);
exports.sum = () => {
	const left = new Node(2);
	return [sumOf(left), describe(left).text];
};
exports.chain = () => require("./files/owned").chain(4);
exports.shown = () => require("./files/owned").shown(7);
