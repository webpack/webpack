"use strict";

// A function that reads `this`, kept by strict code that calls it by a name
// alone: it has none, as in Node.js.

const { Holder } = require("./files/unbound");

exports.none = () => {
	const seen = [];
	const holder = new Holder(function change(value) {
		seen.push(this === undefined, typeof this);
		return this === undefined ? value + 1 : -1;
	});
	return [holder.apply(1), holder.apply(2), seen];
};
exports.bound = () => {
	const own = {
		by: 5,
		change(value) {
			return value * this.by;
		}
	};
	const holder = new Holder(own.change.bind(own));
	return holder.apply(3);
};
