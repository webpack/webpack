"use strict";

/** @import { CssNode, Declaration, Syntax } from "@eslint/css-tree" */
/** @typedef {Pick<Syntax, "parse" | "walk" | "generate" | "toPlainObject" | "lexer"> & { ident: { decode: (name: string) => string } }} Reference */

/**
 * Fold ASCII letters without changing other Unicode code points.
 * @param {string} text a CSS spelling
 * @returns {string} its ASCII lowercase spelling
 */
const lower = (text) => text.replace(/[A-Z]/g, (char) => char.toLowerCase());

/**
 * Canonicalize structural fields whose CSS grammar defines insensitive casing.
 * @param {CssNode} node the node to normalize
 * @returns {void}
 */
const normalizeNode = (node) => {
	if (
		node.type === "Atrule" &&
		lower(node.name) !== "charset" &&
		!/^(?:value|icss-import|icss-export)$/i.test(node.name)
	)
		node.name = lower(node.name);
	if (node.type === "Function" && !node.name.startsWith("--"))
		node.name = lower(node.name);
	if (
		(node.type === "PseudoClassSelector" ||
			node.type === "PseudoElementSelector") &&
		!node.name.startsWith("--") &&
		!/^(?:import|export|local|global)$/i.test(node.name)
	) {
		node.name = lower(node.name);
		if (
			(node.name === "dir" || node.name === "lang") &&
			node.children !== null
		) {
			for (const child of node.children)
				if (child.type === "Identifier") child.name = lower(child.name);
		}
	}
	if (node.type === "Dimension") {
		node.unit = lower(node.unit);
		node.value = String(Number(node.value));
	}
	if (node.type === "Number" || node.type === "Percentage")
		node.value = String(Number(node.value));
	if (node.type === "MediaQuery") {
		const media =
			/** @type {CssNode & { mediaType: string | null, modifier: string | null }} */ (
				node
			);
		if (media.mediaType !== null && !media.mediaType.startsWith("--"))
			media.mediaType = lower(media.mediaType);
		if (media.modifier !== null) media.modifier = lower(media.modifier);
	}
	if (node.type === "Feature" && !node.name.startsWith("--")) {
		node.name = lower(node.name);
		if (node.value !== null && node.value.type === "Identifier")
			node.value.name = lower(node.value.name);
	}
	if (node.type === "FeatureRange") {
		for (const part of [node.left, node.middle, node.right])
			if (
				part !== null &&
				part.type === "Identifier" &&
				!part.name.startsWith("--")
			)
				part.name = lower(part.name);
	}
	if (node.type === "FeatureFunction") node.feature = lower(node.feature);
	if (node.type === "Condition") {
		for (const child of node.children)
			if (child.type === "Identifier" && /^(?:and|or|not)$/i.test(child.name))
				child.name = lower(child.name);
	}
	if (node.type === "AttributeSelector" && node.flags !== null)
		node.flags = lower(node.flags);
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
	const ast = reference.parse(source, { context });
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
			const inIcss = stack.some(
				(parent) =>
					parent.type === "Rule" &&
					/^:(?:import\([\s\S]*\)|export)$/i.test(
						reference.generate(parent.prelude)
					)
			);
			const protectedValue = stack.some(
				(parent) =>
					parent.type === "Declaration" && parent.property.startsWith("--")
			);
			if (inIcss || protectedValue) opaque.add(node);
			if (
				node.type === "Hash" &&
				!inIcss &&
				!protectedValue &&
				/^[\da-f]{3,8}$/i.test(node.value) &&
				!stack.some((parent) => parent.type === "Function")
			)
				colors.add(node);
			const ruleIndex = stack.map((parent) => parent.type).lastIndexOf("Rule");
			const atIndex = stack.map((parent) => parent.type).lastIndexOf("Atrule");
			const atRule = atIndex === -1 ? undefined : stack[atIndex];
			const descriptor =
				atIndex > ruleIndex &&
				stack.slice(atIndex + 1).some((parent) => parent.type === "Block");
			if (
				node.type === "TypeSelector" &&
				atRule !== undefined &&
				atRule.type === "Atrule" &&
				/(?:^|-)keyframes$/i.test(atRule.name) &&
				/^(?:from|to)$/i.test(node.name)
			)
				keyframes.add(node);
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
						)
							keywords.add(part);
					}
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
				if (descriptor && propertyGrammar)
					match = reference.lexer.matchProperty(node.property, node.value);
				if (match.matched !== null) {
					reference.walk(node.value, (value) => {
						if (
							value.type === "Identifier" &&
							(match.isKeyword(value) ||
								(!reference.ident.decode(value.name).startsWith("--") &&
									match.isType(value, "single-transition-property")))
						)
							keywords.add(value);
						if (value.type === "Hash" && match.isType(value, "color"))
							colors.add(value);
					});
				} else if (
					propertyGrammar &&
					match.error !== null &&
					match.error.name === "SyntaxMatchError" &&
					reference.lexer.getProperty(node.property) !== null
				) {
					let raw = false;
					reference.walk(node.value, (value) => {
						if (
							value.type === "Raw" ||
							(value.type === "Function" &&
								/^(?:var|env|attr)$/i.test(value.name))
						)
							raw = true;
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
				if (match.matched !== null)
					reference.walk(node, (value) => {
						if (value.type === "Identifier" && match.isKeyword(value))
							keywords.add(value);
						if (value.type === "Hash" && match.isType(value, "color"))
							colors.add(value);
					});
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
						const fragment = reference.parse(raw, { context: entry });
						let structured = false;
						let complete = true;
						reference.walk(fragment, (part) => {
							if (
								part.type === "Declaration" ||
								part.type === "Rule" ||
								part.type === "Atrule"
							)
								structured = true;
							if (part.type === "Raw" && part.value.trim() === raw)
								complete = false;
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
		if (node.type === "Identifier" && keywords.has(node))
			node.name = lower(reference.ident.decode(node.name));
		if (node.type === "Hash" && colors.has(node))
			node.value = lower(node.value);
		if (node.type === "Declaration" && !node.property.startsWith("--"))
			node.property = lower(node.property);
		if (node.type === "TypeSelector" && keyframes.has(node))
			node.name = lower(node.name);
		if (
			node.type === "Nth" &&
			node.nth.type === "Identifier" &&
			/^(?:odd|even)$/i.test(node.nth.name)
		)
			node.nth.name = lower(node.nth.name);
		normalizeNode(node);
		if (node.type === "Declaration" && invalid.has(node))
			node.value = {
				type: "Raw",
				loc: null,
				value: "<invalid-known-property>"
			};
		if (node.type === "Declaration" && typeof node.important === "string") {
			node.important = false;
			node.value = { type: "Raw", loc: null, value: "<invalid-importance>" };
		}
		if (
			node.type === "Atrule" &&
			node.name === "custom-media" &&
			node.prelude !== null &&
			node.prelude.type === "Raw"
		) {
			const named = /^(--[\w-]+)\s+([\s\S]*)$/.exec(node.prelude.value);
			if (named !== null) {
				const query = reference.parse(named[2], { context: "mediaQueryList" });
				reference.walk(query, (part) => normalizeNode(part));
				node.prelude.value = `${named[1]} ${reference.generate(query)}`;
			}
		}
	});
	return reference.generate(ast).replace(/\s/g, "");
};

module.exports = { canonicalMeaning };
