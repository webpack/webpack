"use strict";

/**
 * @returns {string} an ISO-2022-JP page: 日本 behind the escapes to and from JIS X 0208
 */
const source = () =>
	'<meta charset="iso-2022-jp">\n<p   title="a" >\u001B$BF|K\\\u001B(B &amp;</p>';

module.exports = { source };
