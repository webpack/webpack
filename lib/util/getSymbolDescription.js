/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Reads a symbol's description, also where `Symbol#description` is missing.
 * There `Symbol("")` reads as `undefined`, like `Symbol()`: both print `Symbol()`.
 * @param {symbol} symbol a symbol
 * @returns {string | undefined} its description, `undefined` when it has none
 */
const getSymbolDescription = (symbol) => {
	const { description } = symbol;
	if (description !== undefined) return description;
	// TODO in the next major release: read `symbol.description` directly and remove this file, once every supported Node.js version has it
	const string = symbol.toString();
	return string === "Symbol()" ? undefined : string.slice(7, -1);
};

module.exports = getSymbolDescription;
