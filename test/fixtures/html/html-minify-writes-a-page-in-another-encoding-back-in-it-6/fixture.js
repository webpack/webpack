"use strict";

/**
 * @returns {string} an ISO-8859-1 page whose script holds a NUL, which a parse reads as U+FFFD
 */
const source = () =>
	'<meta charset="iso-8859-1">\n<p   title="a" >café</p><script>var a = "\u0000"</script>';

module.exports = { source };
