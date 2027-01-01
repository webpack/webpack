"use strict";

/**
 * @returns {string} two labels a URL would encode alike, one of them no file can hold
 */
exports.source = () =>
	"One[^a\uD800b] and two[^a\uFFFDb].\n\n[^a\uD800b]: First.\n\n[^a\uFFFDb]: Second.\n";
