"use strict";
export function readItems(count) {
	function readValue(value) {
		console.log("read", value);
		return value + 1;
	}
	for (var index = 0; index < count; index++) {
		console.log(readValue(index));
	}
}
readItems(3);
