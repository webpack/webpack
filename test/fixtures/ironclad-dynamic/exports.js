"use strict";

// An export is read where it is, as it may change after its file ran.

const counted = () => 1;
const list = [1];

exports.changes = () => {
	exports.count++;
	exports.list = [exports.count];
	return exports.list;
};
exports.count = 0;
exports.list = list;
exports.counted = counted;
exports.sameCounted = counted;
exports.sum = () => exports.count + list.length;
