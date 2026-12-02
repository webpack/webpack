"use strict";

const fs = require("fs");
const path = require("path");

/**
 * @returns {string} Scour's raster-format SVG with its images embedded
 */
const source = () => {
	let svg = fs.readFileSync(
		path.join(__dirname, "../scour-raster-formats/index.xml"),
		"utf8"
	);
	for (const [extension, mediaType] of [
		["png", "png"],
		["gif", "gif"],
		["jpg", "jpeg"]
	]) {
		const bytes = fs.readFileSync(
			path.join(__dirname, `../scour/raster.${extension}`)
		);
		svg = svg.replace(
			`xlink:href="raster.${extension}"`,
			`xlink:href="data:image/${mediaType};base64,${bytes.toString("base64")}"`
		);
	}
	return svg;
};

module.exports = { source };
