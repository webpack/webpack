/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Parses what the dynamic mode compiles with webpack's parser: takes a call as
 * what an assignment writes to, which outside strict mode is an error only once
 * it runs, and says what is wrong with a source as V8 does.
 */

const syntax = require("../../../lib/javascript/syntax");

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { JavascriptParseOptions, WebpackParser } from "../../../lib/javascript/syntax-parser.js" */

/** @typedef {{ root: number, site: SyntaxTree }} Parsed */
/** @typedef {SyntaxError & { pos?: number, target?: string }} ParseError */

// The start of what the parser says of a target that is none.
const BAD_TARGET = "Assigning to rvalue";
const BAD_PATTERN = "Invalid destructuring assignment target";

// What V8 says instead; what is not here it words the same way.
const MESSAGES = new Map([
	["Unterminated template", "Unexpected end of input"],
	["Unterminated string constant", "Invalid or unexpected token"],
	["Unterminated comment", "Invalid or unexpected token"],
	["Unterminated regular expression", "Invalid regular expression: missing /"],
	["Identifier directly after number", "Invalid or unexpected token"],
	["Expected number in radix 2", "Invalid or unexpected token"],
	["Expected number in radix 8", "Invalid or unexpected token"],
	["Expected number in radix 16", "Invalid or unexpected token"],
	["Code point out of bounds", "Undefined Unicode code-point"],
	[
		"Numeric separator is not allowed at the first of digits",
		"Invalid or unexpected token"
	],
	[
		"Octal literal in strict mode",
		"Octal escape sequences are not allowed in strict mode."
	],
	["Bad character escape sequence", "Invalid Unicode escape sequence"],
	["Expecting Unicode escape sequence \\uXXXX", "Invalid or unexpected token"],
	[
		"Bad escape sequence in untagged template literal",
		"Invalid Unicode escape sequence"
	],
	["Invalid regular expression flag", "Invalid regular expression flags"],
	["Duplicate regular expression flag", "Invalid regular expression flags"],
	[
		"Numeric separator is not allowed at the last of digits",
		"Numeric separators are not allowed at the end of numeric literals"
	],
	[
		"Numeric separator must be exactly one underscore",
		"Only one underscore is allowed as numeric separator"
	],
	[
		"Shorthand property assignments are valid only in destructuring patterns",
		"Invalid shorthand property initializer"
	],
	[
		"Optional chaining cannot appear in left-hand side",
		"Invalid left-hand side in assignment"
	],
	[
		"Optional chaining cannot appear in the callee of new expressions",
		"Invalid optional chain from new expression"
	],
	[
		"Optional chaining cannot appear in the tag of tagged template expressions",
		"Invalid tagged template on optional chain"
	],
	["Parenthesized pattern", BAD_PATTERN],
	["Binding rvalue", BAD_PATTERN],
	["Binding parenthesized expression", BAD_PATTERN],
	[
		"Argument name clash",
		"Duplicate parameter name not allowed in this context"
	],
	[
		"Cannot use 'await' as identifier inside an async function",
		"Unexpected reserved word"
	],
	["'return' outside of function", "Illegal return statement"],
	["'super' keyword outside a method", "'super' keyword unexpected here"],
	[
		"super() call outside constructor of a subclass",
		"'super' keyword unexpected here"
	],
	[
		"'new.target' can only be used in functions and class static block",
		"new.target expression is not allowed here"
	],
	[
		"'with' in strict mode",
		"Strict mode code may not include a with statement"
	],
	[
		"Deleting local variable in strict mode",
		"Delete of an unqualified identifier in strict mode."
	],
	["Private fields can not be deleted", "Private fields can not be deleted"],
	[
		"Duplicate constructor in the same class",
		"A class may only have one constructor"
	],
	[
		"Constructor can't be a generator",
		"Class constructor may not be a generator"
	],
	[
		"Constructor can't be an async method",
		"Class constructor may not be an async method"
	],
	[
		"Constructor can't have get/set modifier",
		"Class constructor may not be an accessor"
	],
	[
		"Classes can't have an element named '#constructor'",
		"Classes may not have a private field named '#constructor'"
	],
	[
		"Classes may not have a static property named prototype",
		"Classes may not have a static property named 'prototype'"
	],
	[
		"getter should have no params",
		"Getter must not have any formal parameters."
	],
	[
		"setter should have exactly one param",
		"Setter must have exactly one formal parameter."
	],
	[
		"Setter cannot use rest params",
		"Setter function argument must not be a rest parameter"
	],
	[
		"Multiple default clauses",
		"More than one default clause in switch statement"
	],
	["Missing catch or finally clause", "Missing catch or finally after try"],
	[
		"Redefinition of __proto__ property",
		"Duplicate __proto__ fields are not allowed in object literals"
	],
	[
		"for-of loop variable declaration may not have an initializer",
		"for-of loop variable declaration may not have an initializer."
	],
	[
		"for-in loop variable declaration may not have an initializer",
		"for-in loop variable declaration may not have an initializer."
	],
	[
		"Complex binding patterns require an initialization value",
		"Missing initializer in destructuring declaration"
	]
]);

const RESERVED =
	/^(?:break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|false|finally|for|function|if|import|in|instanceof|new|null|return|super|switch|this|throw|true|try|typeof|var|void|while|with)$/;
const TOKEN =
	/(?:\/\/.*|\/\*[^]*?\*\/|\s)*([\p{ID_Start}$_\\][\p{ID_Continue}$\\\u200C\u200D]*|>>>=|\.\.\.|===|!==|\*\*=|<<=|>>=|>>>|&&=|\|\|=|\?\?=|=>|==|!=|<=|>=|&&|\|\||\?\?|\?\.|\+\+|--|[-+*/%&|^]=|<<|>>|\*\*|[^])?/uy;

/**
 * @param {string} text a source
 * @param {number} at where the parser met what may not be there
 * @returns {string} what V8 says of it
 */
const describeToken = (text, at) => {
	TOKEN.lastIndex = at;
	const [, token] = /** @type {RegExpExecArray} */ (TOKEN.exec(text));
	if (token === undefined) return "Unexpected end of input";
	if (token === "." && /\d/.test(text[TOKEN.lastIndex])) {
		return "Unexpected number";
	}
	if (token === '"' || token === "'") return "Unexpected string";
	if (token === "`") return "Unexpected template string";
	if (/^\d/.test(token)) return "Unexpected number";
	if (token === "enum") return "Unexpected reserved word";
	if (/^[@#]/.test(token)) return "Invalid or unexpected token";
	return /^[\p{ID_Start}$_\\]/u.test(token) && !RESERVED.test(token)
		? `Unexpected identifier '${token}'`
		: `Unexpected token '${token}'`;
};

/**
 * @param {string} text a source
 * @param {number} at a place in it
 * @returns {number} where the bracket open there is, as far as brackets alone tell, `-1` for none
 */
const openBracket = (text, at) => {
	let depth = 0;
	for (let i = at - 1; i >= 0; i--) {
		const unit = text[i];
		if (/[)\]}]/.test(unit)) depth++;
		else if (/[([{]/.test(unit) && depth-- === 0) return i;
	}
	return -1;
};

// A literal among the elements of what a pattern takes apart.
const LITERAL_ELEMENT =
	/(?:(?:^|[^\w$)\]\s])\s*\[|[,:])\s*(?:[\d"'`]|(?:false|null|true)\b)/;
// The keywords that are values.
const VALUE = /^(?:false|null|super|this|true)$/;
// What comes before a parenthesis that starts no arguments.
const NO_CALL =
	/(?:\bfunction\s*(?:\*\s*)?[\w$]*|\b(?:await|case|catch|delete|do|else|for|if|in|instanceof|new|of|return|switch|throw|typeof|void|while|with|yield))\s*$/;
// A number or a string where an object literal has a name, up to its end.
const LITERAL_NAME = /[{,]\s*(?:\d[\w.]*|(["'])(?:(?!\1)[^\\\n]|\\.)*\1)\s*$/;

/**
 * Words the errors V8 has a name for where the parser only met a token.
 * @param {string} text a source
 * @param {number} pos where the token is
 * @returns {string} what V8 says of it
 */
const describeUnexpected = (text, pos) => {
	const before = text.slice(Math.max(pos - 200, 0), pos);
	TOKEN.lastIndex = pos;
	const [, token = ""] = /** @type {RegExpExecArray} */ (TOKEN.exec(text));
	if (before.endsWith("/") && /^\w*\\/.test(token)) {
		return "Invalid regular expression flags";
	}
	if (/\bawait\s+$/.test(before)) {
		return "await is only valid in async functions and the top level bodies of modules";
	}
	if (token === "(" && /\bfunction\s*(?:\*\s*)?$/.test(before)) {
		return "Function statements require a function name";
	}
	const word = /(\.?)\s*([\w$]+)\s*$/.exec(before);
	const isWhole =
		word === null
			? /[)\]}"'`]\s*$/.test(before)
			: word[1] !== "" || !RESERVED.test(word[2]) || VALUE.test(word[2]);
	if (token !== "," && token !== "(" && isWhole) {
		const opener = openBracket(text, pos);
		if (
			text[opener] === "(" &&
			/[\w$)\]]\s*$/.test(text.slice(0, opener)) &&
			!NO_CALL.test(text.slice(0, opener))
		) {
			return "missing ) after argument list";
		}
	}
	const name =
		token === "}" || token === "," ? LITERAL_NAME.exec(before) : null;
	if (name !== null && text[openBracket(text, pos)] === "{") {
		return name[1] === undefined ? "Unexpected number" : "Unexpected string";
	}
	if (
		RESERVED.test(token) &&
		/[{,]\s*$/.test(before) &&
		/(?:[(,=:[?&|!+]|\b(?:await|case|delete|in|instanceof|new|of|return|throw|typeof|void|yield))\s*\{$/.test(
			text.slice(0, openBracket(text, pos) + 1)
		)
	) {
		// It is a name there, so what follows is wrong.
		const next = text.indexOf(token, pos) + token.length;
		if (!/^\s*[,}]/.test(text.slice(next))) return describeToken(text, next);
	}
	return describeToken(text, pos);
};

/**
 * @param {string} text a source
 * @param {number} pos the comma after a rest element
 * @returns {string} what V8 says of it
 */
const describeRest = (text, pos) => {
	const opener = openBracket(text, pos);
	if (text[opener] === "(") {
		return "Rest parameter must be last formal parameter";
	}
	return LITERAL_ELEMENT.test(text.slice(opener, pos))
		? BAD_PATTERN
		: "Rest element must be last element";
};

/**
 * @param {string} text a source
 * @param {ParseError} error what the parser said of it
 * @returns {string} what V8 says
 */
const describeParseError = (text, { message, pos = 0, target }) => {
	if (target !== undefined) return target;
	const own = message.replace(/ \(\d+:\d+\)$/, "");
	if (own === "Invalid number") {
		// V8 goes on, and tells of the last one.
		const numbers = text.slice(pos).match(/(?:^|[^\w$.])0\d+/g) || [""];
		return !/^0\d/.test(text.slice(pos))
			? "Invalid or unexpected token"
			: /[89]/.test(numbers[numbers.length - 1])
				? "Decimals with leading zeros are not allowed in strict mode."
				: "Octal literals are not allowed in strict mode.";
	}
	if (own === "Comma is not permitted after the rest element") {
		return describeRest(text, pos);
	}
	if (
		own === "Bad character escape sequence" &&
		/\\x[^\\]{0,2}$/.test(text.slice(0, pos + 1))
	) {
		return "Invalid hexadecimal escape sequence";
	}
	if (own.startsWith("Logical expressions and coalesce")) {
		return describeToken(text, pos);
	}
	if (own.startsWith("The only valid meta property for new")) {
		return describeToken(text, pos);
	}
	const known = MESSAGES.get(own);
	if (known !== undefined) return known;
	if (own === "Unexpected token") {
		if (text.startsWith("**", pos)) {
			return "Unary operator used immediately before exponentiation expression. Parenthesis must be used to disambiguate operator precedence";
		}
		return describeUnexpected(text, pos);
	}
	if (own.startsWith("Unexpected character")) {
		return "Invalid or unexpected token";
	}
	if (
		own === "'import' and 'export' may appear only with 'sourceType: module'"
	) {
		return text.startsWith("import", pos)
			? "Cannot use import statement outside a module"
			: "Unexpected token 'export'";
	}
	if (/^(?:Binding|Assigning to) \w+ in strict mode$/.test(own)) {
		return "Unexpected eval or arguments in strict mode";
	}
	const reserved = /^The keyword '(.+)' is reserved$/.exec(own);
	if (reserved !== null) {
		return reserved[1] === "enum"
			? "Unexpected reserved word"
			: "Unexpected strict mode reserved word";
	}
	const label = /^Label '(.+)' is already declared$/.exec(own);
	if (label !== null) return `Label '${label[1]}' has already been declared`;
	if (own === "Unsyntactic continue" || own === "Unsyntactic break") {
		const [, word, name] = /** @type {RegExpExecArray} */ (
			/^(continue|break)(?:[^\S\n\r]+([\p{ID_Start}$_][\p{ID_Continue}$]*))?/u.exec(
				text.slice(pos)
			)
		);
		if (name === undefined) {
			return word === "break"
				? "Illegal break statement"
				: "Illegal continue statement: no surrounding iteration statement";
		}
		// A label before it that is no loop's, unless there is none at all.
		return word === "continue" &&
			new RegExp(`(?:^|[^$\\w])${name.replace(/\$/g, "\\$")}\\s*:`).test(
				text.slice(0, pos)
			)
			? `Illegal continue statement: '${name}' does not denote an iteration statement`
			: `Undefined label '${name}'`;
	}
	if (own.startsWith("Unexpected keyword")) {
		return describeUnexpected(text, pos);
	}
	if (own.startsWith("Escape sequence in keyword")) {
		return "Keyword must not contain escaped characters";
	}
	return own;
};

/**
 * Has the parser take a call as a target while something runs, and say which
 * kind of target another one is not.
 * @template T
 * @param {() => T} run parses
 * @returns {T} what it returned
 */
const withCallTargets = (run) => {
	const { prototype } = syntax.parser.WebpackParser;
	const { checkLValSimple, toAssignable } = prototype;
	/**
	 * @template T
	 * @param {WebpackParser} parser the parser
	 * @param {Parameters<WebpackParser["checkLValSimple"]>[0]} node a target
	 * @param {boolean} isBinding whether it binds names
	 * @param {T} otherwise what a call gives
	 * @param {() => T} check what the parser does with it
	 * @returns {T} what that returned
	 */
	const checked = (parser, node, isBinding, otherwise, check) => {
		const type = parser._typeOf(node);
		const operator = String(parser.value);
		const isLogical = /^(?:&&|\|\||\?\?)=$/.test(operator);
		if (
			type === "CallExpression" &&
			!isBinding &&
			!parser.strict &&
			!isLogical
		) {
			return otherwise;
		}
		try {
			return check();
		} catch (err) {
			const error = /** @type {ParseError} */ (err);
			if (error.target === undefined && error.message.startsWith(BAD_TARGET)) {
				const isStep = operator === "++" || operator === "--";
				error.target =
					isBinding || /^(?:Array|Object)/.test(type)
						? BAD_PATTERN
						: operator === "in" || operator === "of"
							? "Invalid left-hand side in for-loop"
							: isStep
								? "Invalid left-hand side expression in postfix operation"
								: operator.endsWith("=")
									? "Invalid left-hand side in assignment"
									: "Invalid left-hand side expression in prefix operation";
			}
			throw error;
		}
	};
	/**
	 * @this {WebpackParser}
	 * @param {Parameters<WebpackParser["checkLValSimple"]>[0]} node a target
	 * @param {number=} bindingType what kind of binding it introduces
	 * @param {Parameters<WebpackParser["checkLValSimple"]>[2]=} clashes where parameters' names are kept
	 * @returns {void}
	 */
	function checkTarget(node, bindingType, clashes) {
		checked(this, node, Boolean(bindingType), undefined, () =>
			checkLValSimple.call(this, node, bindingType, clashes)
		);
	}
	/**
	 * @this {WebpackParser}
	 * @param {Parameters<WebpackParser["checkLValSimple"]>[0] | null} node an expression
	 * @param {boolean=} isBinding whether it binds rather than assigns
	 * @param {Parameters<WebpackParser["toAssignable"]>[2]=} errors what the expression parser recorded
	 * @returns {typeof node} it as a target
	 */
	function makeTarget(node, isBinding, errors) {
		const make = () => toAssignable.call(this, node, isBinding, errors);
		return node ? checked(this, node, isBinding === true, node, make) : make();
	}
	prototype.checkLValSimple = checkTarget;
	prototype.toAssignable = /** @type {typeof toAssignable} */ (makeTarget);
	try {
		return run();
	} finally {
		prototype.checkLValSimple = checkLValSimple;
		prototype.toAssignable = toAssignable;
	}
};

/**
 * @param {string} text a source
 * @param {JavascriptParseOptions} options how it is parsed
 * @returns {Parsed} its tree
 */
const parseSource = (text, options) => {
	const parse = () =>
		/** @type {number} */ (syntax.parser.parseProgram(text, 0, options));
	/** @type {number} */
	let root;
	try {
		root = parse();
	} catch (err) {
		// Rare enough to be read again for.
		if (!(/** @type {Error} */ (err).message.startsWith(BAD_TARGET))) {
			throw err;
		}
		root = withCallTargets(parse);
	}
	return {
		root,
		site: /** @type {SyntaxTree} */ (syntax.parser.takeParsedTree())
	};
};

module.exports = { describeParseError, parseSource };
