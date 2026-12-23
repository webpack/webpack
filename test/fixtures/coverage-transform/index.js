"use strict";
const pick = (value, fallback = "none") => {
	if (value === 0) return "zero";
	switch (value) {
		case 1:
			return "one";
		default:
			return value && fallback ? value : fallback;
	}
};
function unused() {
	return 1;
}
module.exports = [pick(1), pick(1), pick(0), pick(undefined), "cov_example().s[0]++"];
