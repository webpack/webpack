/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const memoize = require("../util/memoize");

/** @import { SyntaxTree } from "../javascript/syntax-parser.js" */

const getJavascriptSyntaxParser = memoize(
	() => require("../javascript/syntax").parser
);

/**
 * Whether JavaScript parses only as a module, so a browser that skips modules fails on it as a classic script.
 * @param {string} code the script
 * @returns {boolean} true, when it uses `import`, `export`, `import.meta` or top-level `await`
 */
const usesModuleSyntax = (code) => {
	const { parseProgram, takeParsedTree } = getJavascriptSyntaxParser();
	/**
	 * @param {"script" | "module"} sourceType what to read the code as
	 * @returns {boolean} whether it parses as that, the tree let go once read
	 */
	const parsesAs = (sourceType) => {
		try {
			parseProgram(code, 0, { sourceType, allowHashBang: true });
		} catch (_err) {
			// a syntax error of any kind is kept as written, like before
			return false;
		}
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
		return true;
	};
	return !parsesAs("script") && parsesAs("module");
};

/**
 * Offsets of every `<` that ends an operator token (`<` or `<<`), from the
 * first goal the script parses as.
 * @param {string} code the script
 * @returns {Set<number> | undefined} the offsets, or undefined when it does not parse
 */
const lessThanOperators = (code) => {
	const { parseProgram, takeParsedTree } = getJavascriptSyntaxParser();
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		/** @type {Set<number>} */
		const offsets = new Set();
		try {
			parseProgram(code, 0, {
				sourceType,
				allowHashBang: true,
				onTokenRead: (parser) => {
					// no string, template, regex or name token ends in `<` before a `/` or `!`
					if (code.charCodeAt(parser.end - 1) === 60) {
						offsets.add(parser.end - 1);
					}
				}
			});
		} catch (_err) {
			continue;
		}
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
		return offsets;
	}
};

/**
 * Escapes what would end an inline `<script>`, or the element around it, early.
 * Inside a string, template, regex or comment `<\/` reads as `</`; after a `<`
 * operator a space keeps the code valid.
 * @param {string} code the script
 * @param {RegExp} closer a global pattern of `<` with the rest in group 1
 * @returns {string} the code, safe to inline
 */
const escapeScriptClosers = (code, closer) => {
	closer.lastIndex = 0;
	if (!closer.test(code)) return code;
	const operators = lessThanOperators(code);
	return code.replace(closer, (match, rest, offset) =>
		operators !== undefined && operators.has(offset)
			? `< ${rest}`
			: `<\\${rest}`
	);
};

const NOMODULE_MODULE_SYNTAX_MESSAGE =
	"A `nomodule` script that uses module syntax ('import', 'export', 'import.meta' or top-level 'await') is removed with `output.module`: the browsers that run `nomodule` scripts cannot parse it.";

module.exports.NOMODULE_MODULE_SYNTAX_MESSAGE = NOMODULE_MODULE_SYNTAX_MESSAGE;
module.exports.escapeScriptClosers = escapeScriptClosers;
module.exports.usesModuleSyntax = usesModuleSyntax;
