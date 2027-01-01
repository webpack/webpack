"use strict";

/** @import { CssNode, Declaration, Syntax } from "@eslint/css-tree" */
/** @typedef {Pick<Syntax, "fork" | "parse" | "walk" | "generate" | "toPlainObject" | "lexer" | "tokenize"> & { ident: { decode: (name: string) => string }, tokenTypes: typeof import("@eslint/css-tree").tokenTypes }} Reference */

/**
 * Fold ASCII letters without changing other Unicode code points.
 * @param {string} text a CSS spelling
 * @returns {string} its ASCII lowercase spelling
 */
const lower = (text) => text.replace(/[A-Z]/g, (char) => char.toLowerCase());

/**
 * Canonicalize structural fields whose CSS grammar defines insensitive casing.
 * @param {CssNode} node the node to normalize
 * @param {Set<string>} bindings case-sensitive module binding spellings
 * @param {Reference} reference the independent grammar implementation
 * @returns {void}
 */
const normalizeNode = (node, bindings, reference) => {
	if (
		node.type === "Atrule" &&
		lower(node.name) !== "charset" &&
		!/^(?:value|icss-import|icss-export)$/i.test(node.name)
	) {
		node.name = lower(node.name);
	}
	if (node.type === "Function" && !node.name.startsWith("--")) {
		node.name = lower(node.name);
	}
	if (
		(node.type === "PseudoClassSelector" ||
			node.type === "PseudoElementSelector") &&
		!node.name.startsWith("--") &&
		!/^(?:import|export)$/i.test(node.name)
	) {
		node.name = lower(node.name);
		if (
			(node.name === "dir" || node.name === "lang") &&
			node.children !== null
		) {
			for (const child of node.children) {
				if (child.type === "Identifier") child.name = lower(child.name);
			}
		}
	}
	if (node.type === "Dimension") {
		node.unit = lower(node.unit);
		node.value = String(Number(node.value));
	} else if (node.type === "Number" || node.type === "Percentage") {
		node.value = String(Number(node.value));
	} else if (node.type === "MediaQuery") {
		const media =
			/** @type {CssNode & { mediaType: string | null, modifier: string | null }} */ (
				node
			);
		if (
			media.mediaType !== null &&
			!media.mediaType.startsWith("--") &&
			!bindings.has(reference.ident.decode(media.mediaType))
		) {
			media.mediaType = lower(media.mediaType);
		}
		if (media.modifier !== null) media.modifier = lower(media.modifier);
	}
	if (node.type === "Feature" && !node.name.startsWith("--")) {
		node.name = lower(node.name);
		if (
			node.value !== null &&
			node.value.type === "Identifier" &&
			!bindings.has(reference.ident.decode(node.value.name))
		) {
			node.value.name = lower(node.value.name);
		}
	}
	if (node.type === "FeatureRange") {
		for (const part of [node.left, node.middle, node.right]) {
			if (
				part !== null &&
				part.type === "Identifier" &&
				!part.name.startsWith("--") &&
				!bindings.has(reference.ident.decode(part.name))
			) {
				part.name = lower(part.name);
			}
		}
	} else if (node.type === "FeatureFunction") {
		node.feature = lower(node.feature);
	} else if (node.type === "Condition") {
		for (const child of node.children) {
			if (
				child.type === "Identifier" &&
				!bindings.has(reference.ident.decode(child.name)) &&
				/^(?:and|or|not)$/i.test(child.name)
			) {
				child.name = lower(child.name);
			}
		}
	}
	if (node.type === "AttributeSelector" && node.flags !== null) {
		node.flags = lower(node.flags);
	}
};

/**
 * Tokenize module syntax without whitespace or comments.
 * @param {Reference} reference the independent grammar implementation
 * @param {string} source the module prelude
 * @returns {{ type: number, text: string }[]} its significant tokens
 */
const moduleTokens = (reference, source) => {
	/** @type {{ type: number, text: string }[]} */
	const tokens = [];
	reference.tokenize(source, (type, start, end) => {
		if (
			type !== reference.tokenTypes.WhiteSpace &&
			type !== reference.tokenTypes.Comment
		) {
			tokens.push({ type, text: source.slice(start, end) });
		}
	});
	return tokens;
};

/**
 * Recognize a single ICSS pseudo, retaining names hidden by escapes or comments.
 * @param {Reference} reference the independent grammar implementation
 * @param {CssNode} node the potential ICSS rule
 * @returns {string} its import/export role, or an empty string
 */
const moduleRuleName = (reference, node) => {
	if (node.type !== "Rule") return "";
	if (node.prelude.type === "SelectorList") {
		const selectors = node.prelude.children.toArray();
		if (selectors.length !== 1 || selectors[0].type !== "Selector") return "";
		const parts = selectors[0].children.toArray();
		if (parts.length !== 1 || parts[0].type !== "PseudoClassSelector") {
			return "";
		}
		const pseudo = parts[0];
		const name = lower(reference.ident.decode(pseudo.name));
		return (name === "import" && pseudo.children !== null) ||
			(name === "export" && pseudo.children === null)
			? name
			: "";
	}
	if (node.prelude.type !== "Raw") return "";
	const tokens = moduleTokens(reference, node.prelude.value);
	const { tokenTypes } = reference;
	if (tokens.length < 2 || tokens[0].type !== tokenTypes.Colon) return "";
	if (
		tokens.length === 2 &&
		tokens[1].type === tokenTypes.Ident &&
		lower(reference.ident.decode(tokens[1].text)) === "export"
	) {
		return "export";
	}
	if (
		tokens[1].type !== tokenTypes.Function ||
		lower(reference.ident.decode(tokens[1].text.slice(0, -1))) !== "import"
	) {
		return "";
	}
	let depth = 0;
	for (let i = 1; i < tokens.length; i++) {
		const { type } = tokens[i];
		if (type === tokenTypes.Function || type === tokenTypes.LeftParenthesis) {
			depth++;
		} else if (type === tokenTypes.RightParenthesis) {
			depth--;
			if (depth === 0 && i !== tokens.length - 1) return "";
		}
	}
	return depth === 0 ? "import" : "";
};

/**
 * Read case-sensitive CSS Modules names with the independent parser.
 * @param {Reference} reference the independent grammar implementation
 * @param {CssNode} ast the stylesheet tree
 * @returns {{ bindings: Set<string>, rules: WeakSet<CssNode> }} declared names and ICSS rules
 */
const moduleBindings = (reference, ast) => {
	/** @type {Set<string>} */
	const bindings = new Set();
	/** @type {WeakSet<CssNode>} */
	const rules = new WeakSet();
	reference.walk(ast, (node) => {
		const role = moduleRuleName(reference, node);
		if (role !== "") rules.add(node);
		if (role === "import" && node.type === "Rule") {
			for (const declaration of node.block.children) {
				if (declaration.type === "Declaration") {
					bindings.add(reference.ident.decode(declaration.property));
				}
			}
		}
		if (
			node.type !== "Atrule" ||
			lower(node.name) !== "value" ||
			node.prelude === null
		) {
			return;
		}
		const source = reference.generate(node.prelude);
		const { tokenTypes } = reference;
		const tokens = moduleTokens(reference, source);
		if (
			tokens.length >= 2 &&
			tokens[0].type === tokenTypes.Ident &&
			tokens[1].type === tokenTypes.Colon
		) {
			bindings.add(reference.ident.decode(tokens[0].text));
			return;
		}
		let name = "";
		let alias = false;
		let colon = false;
		let depth = 0;
		for (const token of tokens) {
			if (token.type === tokenTypes.LeftParenthesis) {
				depth++;
			} else if (token.type === tokenTypes.RightParenthesis) {
				depth--;
			} else if (token.type === tokenTypes.Ident) {
				const word = lower(reference.ident.decode(token.text));
				if (depth === 0 && word === "from" && name !== "" && !alias) break;
				if (word === "as" && name !== "") {
					alias = true;
				} else if (!colon && (name === "" || alias)) {
					name = token.text;
					alias = false;
				}
			} else if (token.type === tokenTypes.Colon) {
				colon = true;
			} else if (token.type === tokenTypes.Comma) {
				if (name !== "") bindings.add(reference.ident.decode(name));
				name = "";
				alias = false;
				colon = false;
			}
		}
		if (name !== "") bindings.add(reference.ident.decode(name));
	});
	return { bindings, rules };
};

/**
 * Normalize legacy filter function names accepted by the independent grammar.
 * @param {Reference} reference the independent grammar implementation
 * @param {string} source the raw filter value
 * @returns {string} the value with its function names normalized
 */
const legacyFilterNames = (reference, source) => {
	const { tokenTypes } = reference;
	let text = "";
	let cursor = 0;
	let start = -1;
	let headEnd = -1;
	let depth = 0;
	let boundary = true;
	reference.tokenize(source, (type, from, to) => {
		if (type === tokenTypes.Comment) return;
		if (type === tokenTypes.WhiteSpace && depth === 0) {
			boundary = true;
			return;
		}
		if (type === tokenTypes.Function || type === tokenTypes.LeftParenthesis) {
			if (depth === 0) {
				start = boundary && type === tokenTypes.Function ? from : -1;
				headEnd = to - 1;
			}
			depth++;
		} else if (type === tokenTypes.RightParenthesis) {
			depth--;
			if (
				depth === 0 &&
				start !== -1 &&
				!reference.ident
					.decode(source.slice(start, headEnd))
					.startsWith("--") &&
				reference.lexer.matchType(
					"-ms-filter-function-legacy",
					source.slice(start, to)
				).matched !== null
			) {
				text +=
					source.slice(cursor, start) + lower(source.slice(start, headEnd));
				cursor = headEnd;
			}
		}
		if (depth === 0) boundary = false;
	});
	return text + source.slice(cursor);
};

// The longest text a parser of its own reads, short of its smallest buffer.
const FRAGMENT_LENGTH = 16000;

// Clearing its whole buffer for each parse, a parser that read one large
// stylesheet spends that on every fragment after it.
/** @type {WeakMap<Reference, Pick<Reference, "parse">>} */
const fragmentParsers = new WeakMap();

/**
 * @param {Reference} reference the css-tree package
 * @param {string} source a text
 * @returns {Pick<Reference, "parse">} the parser to read it with
 */
const parserFor = (reference, source) => {
	if (source.length > FRAGMENT_LENGTH) return reference;
	let parser = fragmentParsers.get(reference);
	if (parser === undefined) {
		parser = reference.fork({});
		fragmentParsers.set(reference, parser);
	}
	return parser;
};

/**
 * WORKAROUND(css-tree 3.2.1): the token buffer a parse reuses is read one slot
 * past its text, and an opener left there can make an unmatched closer loop.
 * @param {Reference} reference the css-tree package
 * @param {string} source the text
 * @param {string} context what it is parsed as
 * @returns {CssNode} its tree
 */
const parseReference = (reference, source, context) => {
	// One `;` for each character and one more leaves no opener in that slot.
	const parser = parserFor(reference, source);
	parser.parse(";".repeat(source.length + 1), { context: "declarationList" });
	return parser.parse(source, { context });
};

/**
 * Independently compare case changes through grammar matches. Author-defined
 * identifiers, opaque streams and unsupported grammars retain their spellings.
 * @param {Reference} reference the independent grammar implementation
 * @param {string} source the stylesheet or structural fragment
 * @param {"stylesheet" | "declarationList"=} context the reference parser entry
 * @returns {string} its canonical reference tree
 */
const canonicalMeaning = (reference, source, context = "stylesheet") => {
	const ast = parseReference(reference, source, context);
	const { bindings, rules } = moduleBindings(reference, ast);
	/** @type {CssNode[]} */
	const stack = [];
	/** @type {WeakSet<CssNode>} */
	const keywords = new WeakSet();
	/** @type {WeakSet<CssNode>} */
	const colors = new WeakSet();
	/** @type {WeakSet<CssNode>} */
	const opaque = new WeakSet();
	/** @type {WeakSet<Declaration>} */
	const invalid = new WeakSet();
	/** @type {WeakSet<CssNode>} */
	const keyframes = new WeakSet();
	reference.walk(ast, {
		enter(node) {
			// An escape spells the same property, which the grammar knows decoded.
			if (node.type === "Declaration" && node.property.includes("\\")) {
				node.property = reference.ident.decode(node.property);
			}
			const inIcss = stack.some((parent) => rules.has(parent));
			const protectedValue = stack.some(
				(parent) =>
					parent.type === "Declaration" && parent.property.startsWith("--")
			);
			if (
				inIcss ||
				protectedValue ||
				stack.some(
					(parent) => parent.type === "Atrule" && lower(parent.name) === "value"
				) ||
				(node.type === "Identifier" &&
					bindings.has(reference.ident.decode(node.name)))
			) {
				opaque.add(node);
			}
			if (
				node.type === "Hash" &&
				!inIcss &&
				!protectedValue &&
				/^[\da-f]{3,8}$/i.test(node.value) &&
				stack.every((parent) => parent.type !== "Function")
			) {
				colors.add(node);
			}
			const ruleIndex = stack.map((parent) => parent.type).lastIndexOf("Rule");
			const atIndex = stack.map((parent) => parent.type).lastIndexOf("Atrule");
			const atRule = atIndex === -1 ? undefined : stack[atIndex];
			const atGrammar =
				atRule !== undefined && atRule.type === "Atrule"
					? reference.lexer.getAtrule(atRule.name)
					: null;
			const descriptor =
				atIndex > ruleIndex &&
				atGrammar !== null &&
				atGrammar.descriptors !== null &&
				stack.slice(atIndex + 1).some((parent) => parent.type === "Block");
			if (
				node.type === "TypeSelector" &&
				atRule !== undefined &&
				atRule.type === "Atrule" &&
				/(?:^|-)keyframes$/i.test(atRule.name) &&
				/^(?:from|to)$/i.test(node.name)
			) {
				keyframes.add(node);
			}
			if (
				node.type === "Declaration" &&
				!inIcss &&
				!node.property.startsWith("--")
			) {
				// Grid placement reserves these words even beside a custom line name.
				if (
					/^grid-(?:area|(?:row|column)(?:-start|-end)?)$/i.test(
						node.property
					) &&
					node.value.type === "Value"
				) {
					for (const part of node.value.children) {
						if (
							part.type === "Identifier" &&
							/^(?:auto|span)$/i.test(part.name)
						) {
							keywords.add(part);
						}
					}
				}
				// Their grammars take no name of the author's, valid or not.
				if (
					/^(?:-webkit-border-(?:after|before|end|start)|override-colors|timeline-trigger-(?:activation|active)-range(?:-start|-end)?)$/i.test(
						node.property
					) &&
					node.value.type === "Value"
				) {
					for (const part of node.value.children) {
						if (part.type === "Identifier") keywords.add(part);
					}
				}
				if (
					node.value.type === "Raw" &&
					reference.lexer.matchProperty(node.property, node.value.value)
						.matched !== null
				) {
					node.value.value = legacyFilterNames(reference, node.value.value);
				}
				let match =
					descriptor && atRule !== undefined && atRule.type === "Atrule"
						? reference.lexer.matchAtruleDescriptor(
								atRule.name,
								node.property,
								node.value
							)
						: reference.lexer.matchProperty(node.property, node.value);
				const propertyGrammar =
					!descriptor ||
					(match.error !== null && match.error.name === "SyntaxReferenceError");
				if (descriptor && propertyGrammar) {
					match = reference.lexer.matchProperty(node.property, node.value);
				}
				if (match.matched !== null) {
					reference.walk(node.value, (value) => {
						if (
							value.type === "Identifier" &&
							(match.isKeyword(value) ||
								(match.isType(value, "-ms-filter-function-legacy") &&
									!reference.ident.decode(value.name).startsWith("--")) ||
								(!reference.ident.decode(value.name).startsWith("--") &&
									match.isType(value, "single-transition-property")))
						) {
							keywords.add(value);
						}
						if (value.type === "Hash" && match.isType(value, "color")) {
							colors.add(value);
						}
					});
				} else if (
					(propertyGrammar ||
						// These descriptors take no name of the author's either.
						/^font-(?:stretch|style|weight)$/i.test(node.property)) &&
					match.error !== null &&
					match.error.name === "SyntaxMatchError" &&
					reference.lexer.getProperty(node.property) !== null
				) {
					let raw = false;
					reference.walk(node.value, (value) => {
						if (
							value.type === "Raw" ||
							(value.type === "Identifier" &&
								bindings.has(reference.ident.decode(value.name))) ||
							(value.type === "Function" &&
								/^(?:var|env|attr)$/i.test(value.name))
						) {
							raw = true;
						}
					});
					if (!raw) invalid.add(node);
				}
			}
			if (
				node.type === "Function" &&
				!inIcss &&
				!protectedValue &&
				reference.lexer.getType(`${lower(node.name)}()`) !== null
			) {
				const match = reference.lexer.matchType(`${lower(node.name)}()`, node);
				if (match.matched !== null) {
					reference.walk(node, (value) => {
						if (value.type === "Identifier" && match.isKeyword(value)) {
							keywords.add(value);
						}
						if (value.type === "Hash" && match.isType(value, "color")) {
							colors.add(value);
						}
					});
				}
			}
			stack.push(node);
		},
		leave() {
			stack.pop();
		}
	});
	reference.walk(ast, (node) => {
		if (node.type === "Raw") {
			const raw = node.value.trim().replace(/;$/, "");
			if (!opaque.has(node)) {
				for (const entry of /** @type {const} */ ([
					"declarationList",
					"stylesheet"
				])) {
					try {
						const fragment = parseReference(reference, raw, entry);
						let structured = false;
						let complete = true;
						reference.walk(fragment, (part) => {
							if (
								part.type === "Declaration" ||
								part.type === "Rule" ||
								part.type === "Atrule"
							) {
								structured = true;
							}
							if (part.type === "Raw" && part.value.trim() === raw) {
								complete = false;
							}
						});
						if (structured && complete) {
							node.value = canonicalMeaning(reference, raw, entry);
							break;
						}
					} catch (_error) {
						/* Keep unsupported token streams exact. */
					}
				}
			}
			if (node.value.trim().replace(/;$/, "") === raw) node.value = raw;
		}
		if (opaque.has(node)) return;
		// A function's name has no case, in a selector css-tree cannot read too.
		if (node.type === "Rule" && node.prelude.type === "Raw") {
			node.prelude.value = node.prelude.value.replace(
				/"(?:[^"\\]|\\[\s\S])*"|'(?:[^'\\]|\\[\s\S])*'|[\w-]+\(/g,
				(part) => (part.endsWith("(") ? lower(part) : part)
			);
		}
		if (node.type === "Identifier" && keywords.has(node)) {
			node.name = lower(reference.ident.decode(node.name));
		}
		if (node.type === "Hash" && colors.has(node)) {
			node.value = lower(node.value);
		}
		if (node.type === "Declaration" && !node.property.startsWith("--")) {
			node.property = lower(node.property);
		}
		if (node.type === "TypeSelector" && keyframes.has(node)) {
			node.name = lower(node.name);
		}
		if (
			node.type === "Nth" &&
			node.nth.type === "Identifier" &&
			/^(?:odd|even)$/i.test(node.nth.name)
		) {
			node.nth.name = lower(node.nth.name);
		}
		if (
			node.type === "AttributeSelector" &&
			node.value !== null &&
			node.value.type === "Identifier"
		) {
			node.value = {
				type: "String",
				loc: null,
				value: reference.ident.decode(node.value.name)
			};
		}
		normalizeNode(node, bindings, reference);
		if (node.type === "Declaration" && invalid.has(node)) {
			node.value = {
				type: "Raw",
				loc: null,
				value: "<invalid-known-property>"
			};
		}
		if (node.type === "Declaration" && typeof node.important === "string") {
			node.important = false;
			node.value = { type: "Raw", loc: null, value: "<invalid-importance>" };
		}
		if (
			node.type === "Atrule" &&
			node.name === "custom-media" &&
			node.prelude !== null
		) {
			const named = /^(--[\w-]+)\s+([\s\S]*)$/.exec(
				reference.generate(node.prelude)
			);
			if (named !== null) {
				const query = parseReference(reference, named[2], "mediaQueryList");
				reference.walk(query, (part) =>
					normalizeNode(part, bindings, reference)
				);
				node.prelude = {
					type: "Raw",
					loc: null,
					value: `${named[1]} ${reference.generate(query)}`
				};
			}
		}
	});
	return reference.generate(ast).replace(/\s/g, "");
};

module.exports = { canonicalMeaning };
