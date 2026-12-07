"use strict";

/**
 * @returns {string} a Shift_JIS page, one character per byte, as webpack holds it
 */
const source = () =>
	Buffer.concat([
		Buffer.from(
			'<meta charset="shift_jis">\n<!-- a comment -->\n<p   title="',
			"latin1"
		),
		// 日本
		Buffer.from([0x93, 0xfa, 0x96, 0x7b]),
		Buffer.from('" >', "latin1"),
		// ぜひ
		Buffer.from([0x82, 0xba, 0x82, 0xd0]),
		Buffer.from(" &amp; &copy; &#x41;</p>", "latin1")
	]).toString("latin1");

module.exports = { source };
