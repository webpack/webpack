/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised when two kinds of CSS module export declare the same name.
 */
class CssExportConflictWarning extends WebpackError {
	/**
	 * Builds the message from the name and the two declarations. A shadowed export stays in the CSS but leaves the JavaScript export.
	 * @param {string} name the export name
	 * @param {string} referenceKind the kind holding the name
	 * @param {string} at where that kind declares it, as `line:column`
	 * @param {string} kind the kind redeclaring the name
	 * @param {boolean} shadowed whether the redeclaration is shadowed rather than conflicting
	 */
	constructor(name, referenceKind, at, kind, shadowed) {
		super(
			shadowed
				? `CSS module export "${name}" is shadowed by ${referenceKind} at line ${at}: the ${kind} "${name}" is still scoped in the emitted CSS but is not accessible from the JavaScript export \u2014 rename one of them if both are needed`
				: `Conflicting CSS module export "${name}": already declared as ${referenceKind} at line ${at}, redeclared as ${kind}`
		);

		/** @type {string} */
		this.name = "CssExportConflictWarning";
		this.code = "WARN_WEBPACK_CSS_EXPORT_CONFLICT";
	}
}

makeSerializable(
	CssExportConflictWarning,
	"webpack/lib/errors/CssExportConflictWarning"
);

module.exports = CssExportConflictWarning;
