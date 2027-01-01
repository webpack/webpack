const seen = [];
function tails(flag) {
	let read;
	if (flag) {
		seen.push(1);
		read = function () {
			"use strict";
			return this === null;
		};
	} else {
		seen.push(2);
		read = function () {
			"use\x20strict";
			return this === null;
		};
	}
	return read.call(null);
}
function values(flag) {
	return (
		flag
			? function () {
					"use strict";
					return this === null;
				}
			: function () {
					"use\x20strict";
					return this === null;
				}
	).call(null);
}
console.log(tails(true), tails(false), values(true), values(false), seen.join());
