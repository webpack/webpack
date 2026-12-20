"use strict";

/**
 * @returns {string} a Shift_JIS page whose scripts a renderer answers, one character per byte
 */
const source = () =>
	Buffer.concat([
		Buffer.from(
			'<meta charset="shift_jis"><script>var a = "\\u00e9", b = "',
			"latin1"
		),
		// 日本
		Buffer.from([0x93, 0xfa, 0x96, 0x7b]),
		Buffer.from('"</script><script>var c = "', "latin1"),
		// ぜひ
		Buffer.from([0x82, 0xba, 0x82, 0xd0]),
		Buffer.from('"</script>', "latin1")
	]).toString("latin1");

module.exports = { source };
