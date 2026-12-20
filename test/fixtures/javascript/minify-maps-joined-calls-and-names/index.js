"use strict";

function report(longOriginalName, offset) {
	const adjusted = longOriginalName + offset;
	console.log(adjusted);
	return adjusted;
}

console.log(report(5, 100), report(15, 200), report(25, 300));
