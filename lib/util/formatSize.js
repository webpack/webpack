/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sean Larkin @thelarkinn
*/

"use strict";

/**
 * Returns the formatted size.
 * @param {number=} size the size in bytes
 * @returns {string} the formatted size
 */
const formatSize = (size) => {
	if (typeof size !== "number" || Number.isNaN(size)) {
		return "unknown size";
	}

	if (size <= 0) {
		return "0 bytes";
	}

	const abbreviations = ["bytes", "KiB", "MiB", "GiB", "TiB", "PiB"];
	// clamp lower and upper index bounds to stay in table
	let index = Math.max(
		0,
		Math.min(
			Math.floor(Math.log(size) / Math.log(1024)),
			abbreviations.length - 1
		)
	);

	let value = size / 1024 ** index;
	// a value that rounds up to 1024 belongs to the next unit
	if (Math.round(value) >= 1024 && index < abbreviations.length - 1) {
		value /= 1024;
		index++;
	}
	// 3 significant digits would drop the last digit of a 4 digit value
	const rounded =
		value >= 1000 ? Math.round(value) : Number(value.toPrecision(3));

	return `${rounded} ${abbreviations[index]}`;
};

module.exports = formatSize;
