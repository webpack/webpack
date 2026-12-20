/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

// eslint-disable-next-line no-control-regex
const CONTROL_CHARACTER_REGEXP = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g;

/**
 * Escapes control characters other than tab and line feed, so a name from the
 * user's files in a message can't move the cursor or change the terminal colors.
 * @param {string} str a message
 * @returns {string} the message with control characters as `\xNN`
 */
const escapeControlCharacters = (str) =>
	str.replace(
		CONTROL_CHARACTER_REGEXP,
		(c) => `\\x${c.charCodeAt(0).toString(16).padStart(2, "0")}`
	);

module.exports = escapeControlCharacters;
