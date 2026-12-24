/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// WHY: webpack's threads load this file to run its export, and a thread writes
// every module it loaded to Node.js's compile cache before it can exit. So it
// requires nothing: `SourceMapDevToolPlugin.js` would load most of webpack.

/**
 * Stringifies the `sourcesContent` of a source map; webpack's threads run it for large maps.
 * @param {(string | null)[]} sourcesContent the `sourcesContent` of a source map
 * @returns {string} it as JSON
 */
const stringifySourcesContent = (sourcesContent) =>
	JSON.stringify(sourcesContent);

module.exports.stringifySourcesContent = stringifySourcesContent;
