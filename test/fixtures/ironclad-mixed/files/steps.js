"use strict";

const back = require("./back");

let count = 0;

exports.step = (value) => {
	if (value > 1) count += back.down(value - 1).length;
	return value === 1 ? count : back.before(value);
};
