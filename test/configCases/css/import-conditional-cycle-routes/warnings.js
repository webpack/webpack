"use strict";

module.exports = [
	[
		// Only the "conflict" build: its two entries import the roots in different orders
		/Conflicting order between css \.\/roots-a\.css \(exportType: link\) and css \.\/roots-d\.css \(exportType: link\)/
	]
];
