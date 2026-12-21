/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Derive every option schema from the module that declares it: a plugin's
// options are JSDoc typedefs in its own `lib/` module, named by an `@schema`
// tag, and `declarations/WebpackOptions.ts` holds the configuration itself.
// Both are written by hand; nothing here writes them.
//
//   node tooling/generate-schemas.js          # report what each source derives
//   node tooling/generate-schemas.js --write  # write those schemas
//
// WHY: the report holds each derived schema against the committed one, so a
// source that stops deriving what webpack validates says so rather than
// rewriting it on the next run.

const fs = require("fs");
const path = require("path");
const prettier = require("prettier");
const { useTypeScript7 } = require("./typescript-api");

/** @import * as ts from "typescript" */
/** @import { JSONSchema7, JSONSchema7Object, JSONSchema7Type, JSONSchema7TypeName } from "json-schema" */

/**
 * The keywords webpack's schemas add to JSON Schema draft 7.
 * @typedef {object} WebpackKeywords
 * @property {string=} tsType the TypeScript type the declarations state for the value
 * @property {boolean=} absolutePath whether a string is an absolute path, or a relative one when false
 * @property {string=} instanceof the class the value is an instance of
 * @property {{ helper?: boolean, exclude?: boolean }=} cli how the command line offers the option
 * @property {string=} added the release that added the option
 * @property {boolean=} experimental whether the option is experimental
 * @property {boolean=} undefinedAsNull whether `undefined` is validated as `null`
 * @property {string=} link where the option is documented
 * @property {boolean=} deprecated whether the option is deprecated
 * @property {string[]=} implements the definitions whose properties the object holds
 */

/**
 * The keywords a declaration states for this tooling alone, which no written
 * schema carries.
 * @typedef {object} ToolingKeywords
 * @property {boolean=} typeOnly whether the `tsType` names the value rather than validates it
 * @property {boolean=} inline whether the definition is written in place of every reference to it
 */

/**
 * The schema keywords nested schemas sit under, at every depth. `type` also
 * names what JSON has no name for, and `required` holds an `@required` tag's order.
 * @typedef {object} NestedKeywords
 * @property {JSONSchema7TypeName | "unknown" | "undefined"=} type the JSON type, or the TypeScript keyword JSON has no type for
 * @property {string[] | string=} required the required properties, or the order an `@required` tag lists them in
 * @property {Record<string, Schema>=} definitions the definitions, by name
 * @property {Record<string, Schema>=} properties the properties, by name
 * @property {Schema | boolean=} additionalProperties what the object admits beyond its properties
 * @property {Schema=} items what every item of the array is
 * @property {Schema[]=} anyOf the schemas of which at least one holds
 * @property {Schema[]=} oneOf the schemas of which exactly one holds
 * @property {Schema=} not the schema that must not hold
 */

/**
 * A schema node as webpack writes one: the JSON Schema draft 7 keywords it uses
 * and its own, at every depth.
 * @typedef {Pick<JSONSchema7, "$id" | "$ref" | "title" | "description" | "enum" | "minItems" | "minLength" | "minProperties" | "minimum" | "pattern" | "uniqueItems"> & WebpackKeywords & ToolingKeywords & NestedKeywords} Schema
 */

const ROOT = path.resolve(__dirname, "..");
const SCHEMAS_DIRECTORY = path.resolve(ROOT, "schemas");
const TYPES_DIRECTORY = path.resolve(ROOT, "declarations");

const write = process.argv.includes("--write");
const verbose = process.argv.includes("--verbose");

// The order every committed schema already writes its keywords in: a
// topological sort of the corpus, which has no conflicting pair, so a
// generated file is comparable to a committed one byte for byte.
const KEY_ORDER = [
	"$ref",
	"definitions",
	"exclude",
	"helper",
	"title",
	"description",
	"instanceof",
	"type",
	"absolutePath",
	"cli",
	"anyOf",
	"enum",
	"implements",
	"additionalProperties",
	"items",
	"minItems",
	"minLength",
	"minProperties",
	"minimum",
	"not",
	"oneOf",
	"experimental",
	"properties",
	"required",
	"added",
	"pattern",
	"undefinedAsNull",
	"tsType",
	"deprecated",
	"uniqueItems"
];

/**
 * Walks a directory tree and answers with every JSON schema below it.
 * @param {string} directory the directory to read
 * @returns {string[]} absolute paths, sorted so a run reports in a stable order
 */
const findSchemas = (directory) => {
	/** @type {string[]} */
	const found = [];
	for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
		const absolute = path.resolve(directory, entry.name);
		if (entry.isDirectory() && absolute !== TYPES_DIRECTORY) {
			found.push(...findSchemas(absolute));
		} else if (entry.name.endsWith(".json")) {
			found.push(absolute);
		}
	}
	return found.sort();
};

/**
 * A schema, any part of one, or nothing where a schema has no such key.
 * @typedef {string | number | boolean | null | undefined | SchemaParts | SchemaObject} SchemaPart
 */

/** @typedef {SchemaPart[]} SchemaParts */
/** @typedef {{ [key: string]: SchemaPart }} SchemaObject */

/**
 * @param {SchemaPart} value any part of a schema
 * @returns {value is SchemaObject} whether it is a plain object
 */
const isObject = (value) =>
	typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Walks every node of a schema, replacing each with what the transform answers.
 * @param {SchemaPart} value the schema, or any part of one
 * @param {(node: SchemaObject) => SchemaObject} transform what each node becomes
 * @returns {SchemaPart} the rewritten schema
 */
const walkSchema = (value, transform) => {
	if (Array.isArray(value)) {
		return value.map((one) => walkSchema(one, transform));
	}
	if (!isObject(value)) return value;
	const node = transform(value);
	/** @type {SchemaObject} */
	const walked = {};
	for (const [keyword, nested] of Object.entries(node)) {
		if (keyword !== "properties" && keyword !== "definitions") {
			walked[keyword] = walkSchema(nested, transform);
			continue;
		}
		/** @type {SchemaObject} */
		const inner = {};
		// `properties` and `definitions` hold schemas by name.
		for (const [name, schema] of Object.entries(
			/** @type {SchemaObject} */ (nested)
		)) {
			inner[name] = walkSchema(schema, transform);
		}
		walked[keyword] = inner;
	}
	return walked;
};

/**
 * @param {Schema} node a schema node
 * @param {string[]} keywords the keywords to leave out
 * @returns {Schema} the node without them
 */
const omit = (node, keywords) => {
	/** @type {SchemaObject} */
	const kept = {};
	for (const [keyword, value] of Object.entries(node)) {
		if (!keywords.includes(keyword)) kept[keyword] = value;
	}
	return kept;
};

/**
 * Rewrites a schema so its keywords appear in the order the corpus uses.
 * @param {SchemaPart} value the schema, or any part of one
 * @returns {SchemaPart} the same schema with every object's keys reordered
 */
const orderKeys = (value) =>
	walkSchema(value, (node) => {
		/** @type {SchemaObject} */
		const ordered = {};
		const rank = (/** @type {string} */ keyword) => {
			const at = KEY_ORDER.indexOf(keyword);
			return at === -1 ? KEY_ORDER.length : at;
		};
		for (const keyword of Object.keys(node).sort((a, b) => rank(a) - rank(b))) {
			ordered[keyword] = node[keyword];
		}
		return ordered;
	});

/**
 * Strips a pair of parentheses that wraps a whole type, which changes nothing
 * about what the type is.
 * @param {string} text a type's source text
 * @returns {string} the same type, unwrapped
 */
const unwrapType = (text) => {
	let current = text.trim();
	while (current.startsWith("(") && current.endsWith(")")) {
		let depth = 0;
		let wraps = true;
		for (let at = 0; at < current.length; at++) {
			if (current[at] === "(") depth++;
			if (current[at] === ")") depth--;
			if (depth === 0 && at < current.length - 1) wraps = false;
		}
		if (!wraps) return current;
		current = current.slice(1, -1).trim();
	}
	return current;
};

// The quote a module specifier takes on each side: TypeScript source is written
// with double quotes, and `webpack/format-schema` writes a schema with single.
const IMPORT_SPECIFIER_REGEXP = /import\(\s*(["'])([^"']+)\1\s*\)/g;

/**
 * @param {string} text source text holding `import("…")` specifiers
 * @param {string} quote the quote to write each specifier with
 * @returns {string} the text, with every specifier quoted that way
 */
const quoteImports = (text, quote) =>
	text.replace(
		IMPORT_SPECIFIER_REGEXP,
		(whole, /** @type {string} */ held, /** @type {string} */ specifier) =>
			`import(${quote}${specifier}${quote})`
	);

/**
 * A `tsType` is source text, so the same type reads differently depending on
 * which quote its author reached for.
 * @param {SchemaPart} value the schema, or any part of one
 * @returns {SchemaPart} the same schema with every `tsType` quoted one way
 */
const normalizeTsTypes = (value) =>
	walkSchema(value, (node) =>
		typeof node.tsType === "string"
			? {
					...node,
					tsType: unwrapType(node.tsType)
						.replace(IMPORT_SPECIFIER_REGEXP, "import($2)")
						.replace(/\s+/g, " ")
						.replace(/;\s*/g, ", ")
						.replace(/,\s*}/g, " }")
				}
			: node
	);

/**
 * @param {SchemaPart} left one value
 * @param {SchemaPart} right the other
 * @returns {boolean} whether the two are structurally equal
 */
const deepEqual = (left, right) =>
	JSON.stringify(orderKeys(normalizeTsTypes(left))) ===
	JSON.stringify(orderKeys(normalizeTsTypes(right)));

/**
 * Names every place two schemas stop agreeing, deepest first, so a file that
 * does not round trip reports what is left to do rather than one path of it.
 * @param {SchemaPart} expected the committed schema
 * @param {SchemaPart} actual the generated one
 * @param {string} at the path walked so far
 * @returns {string[]} one line per difference, empty when the two are equal
 */
const findDifferences = (expected, actual, at = "") => {
	if (deepEqual(expected, actual)) return [];
	/** @type {string[]} */
	const found = [];
	if (isObject(expected) && isObject(actual)) {
		const keys = new Set([...Object.keys(expected), ...Object.keys(actual)]);
		for (const key of [...keys].sort()) {
			found.push(
				...findDifferences(expected[key], actual[key], `${at}/${key}`)
			);
		}
	} else if (Array.isArray(expected) && Array.isArray(actual)) {
		for (let i = 0; i < Math.max(expected.length, actual.length); i++) {
			found.push(...findDifferences(expected[i], actual[i], `${at}/${i}`));
		}
	}
	if (found.length > 0) return found;
	const show = (/** @type {SchemaPart} */ value) =>
		value === undefined ? "(missing)" : JSON.stringify(value).slice(0, 90);
	return [
		`${at || "/"}: expected ${show(expected)}, generated ${show(actual)}`
	];
};

// #region TypeScript's syntax API

/**
 * The type guards this script reads nodes with, as TypeScript 6 names them.
 * @typedef {Pick<typeof import("typescript"), "isArrayTypeNode" | "isBinaryExpression" | "isClassDeclaration" | "isClassExpression" | "isConstructorTypeNode" | "isExportDeclaration" | "isExpressionStatement" | "isFunctionDeclaration" | "isFunctionExpression" | "isFunctionTypeNode" | "isIdentifier" | "isImportTypeNode" | "isIndexSignatureDeclaration" | "isIndexedAccessTypeNode" | "isInterfaceDeclaration" | "isIntersectionTypeNode" | "isJSDocCallbackTag" | "isJSDocImportTag" | "isJSDocOptionalType" | "isJSDocParameterTag" | "isJSDocPropertyTag" | "isJSDocTypeLiteral" | "isJSDocTypedefTag" | "isLiteralTypeNode" | "isNamespaceImport" | "isNumericLiteral" | "isParenthesizedTypeNode" | "isPropertySignature" | "isQualifiedName" | "isStringLiteral" | "isTypeAliasDeclaration" | "isTypeLiteralNode" | "isTypeQueryNode" | "isTypeReferenceNode" | "isUnionTypeNode">} Guards
 */

/**
 * The part of a TypeScript API this script parses with: it reads syntax alone.
 * @typedef {object} SyntaxApi
 * @property {Guards} is the type guards
 * @property {typeof ts.SyntaxKind} SyntaxKind the node kinds, whose values differ between versions
 * @property {(fileName: string, text: string) => ts.SourceFile} parse parses a file, with parent pointers
 * @property {(node: ts.Node) => boolean} isReparsed whether 7.1 made the node again from a JSDoc block it also keeps, which TypeScript 6 never does
 * @property {(node: ts.Node, visit: (child: ts.Node) => void) => void} forEachChild calls `visit` on each child that is not reparsed
 * @property {() => void} close releases the parser
 */

/**
 * TypeScript 6's compiler API.
 * TODO when every tooling script runs on TypeScript 7.1: remove this and its caller's switch.
 * @returns {SyntaxApi} the API
 */
const typeScript6Syntax = () => {
	const typescript = require("typescript");

	return {
		is: typescript,
		SyntaxKind: typescript.SyntaxKind,
		parse: (fileName, text) =>
			typescript.createSourceFile(
				fileName,
				text,
				typescript.ScriptTarget.Latest,
				true
			),
		isReparsed: () => false,
		forEachChild: (node, visit) => {
			typescript.forEachChild(node, visit);
		},
		close: () => {}
	};
};

/**
 * TypeScript 7.1's API, whose nodes are read through TypeScript 6's types:
 * every field this script reads has the same name and meaning in both, except
 * those `commentText`, `propertyTagsOf` and `isOptionalMember` read either way.
 * @returns {SyntaxApi} the API
 */
const typeScript7Syntax = () => {
	const is = require("typescript7/ast/is");
	const { NodeFlags, SyntaxKind } = require("typescript7/ast");

	const api = new (require("typescript7/sync").API)({ cwd: ROOT });
	/**
	 * @param {string} fileName the file's name
	 * @param {string} text its source
	 * @returns {import("typescript7/ast").SourceFile} it parsed
	 */
	const parse = (fileName, text) =>
		api.createSourceFile(fileName, text).sourceFile;
	/**
	 * WHY: 7.1 also re-parses JSDoc into declarations, each carrying the block it
	 * came from, so reading them as well would read every block twice.
	 * @param {import("typescript7/ast").Node} node a node
	 * @returns {boolean} whether it was made from a JSDoc block
	 */
	const isReparsed = (node) => (node.flags & NodeFlags.Reparsed) !== 0;
	/**
	 * @param {import("typescript7/ast").Node} node the node to walk
	 * @param {(child: import("typescript7/ast").Node) => void} visit called on each child
	 * @returns {void}
	 */
	const forEachChild = (node, visit) => {
		node.forEachChild((child) => {
			if (!isReparsed(child)) visit(child);
		});
	};
	// WHY: `unknown` bridges two declarations of the same nodes, which TypeScript
	// cannot compare. TODO when every tooling script runs on TypeScript 7.1: type
	// the nodes as 7.1's and drop this cast.
	return /** @type {SyntaxApi} */ (
		/** @type {unknown} */ ({
			is: { ...is, isPropertySignature: is.isPropertySignatureDeclaration },
			SyntaxKind,
			parse,
			isReparsed,
			forEachChild,
			close: () => api.close()
		})
	);
};

const { is, SyntaxKind, parse, isReparsed, forEachChild, close } =
	useTypeScript7 ? typeScript7Syntax() : typeScript6Syntax();

/**
 * A JSDoc comment's text, as TypeScript 6 states it: 6 gives a string unless the
 * comment holds a link, and 7.1 always gives its parts.
 * @param {string | ts.NodeArray<ts.JSDocComment> | undefined} comment the comment
 * @returns {string} its text, or the empty string where it holds a link
 */
const commentText = (comment) => {
	if (typeof comment === "string") return comment;
	if (!comment) return "";
	let text = "";
	for (const part of comment) {
		if (part.kind !== SyntaxKind.JSDocText) return "";
		text += part.text;
	}
	return text;
};

/**
 * A `@typedef`'s `@property` tags, read as its children: 7.1's nodes do not
 * expose the field TypeScript 6 also holds them in.
 * @param {ts.JSDocTypeLiteral} literal the type a `@typedef` declares
 * @returns {ts.JSDocPropertyLikeTag[]} its `@property` tags
 */
const propertyTagsOf = (literal) => {
	/** @type {ts.JSDocPropertyLikeTag[]} */
	const tags = [];
	forEachChild(literal, (child) => {
		if (is.isJSDocPropertyTag(child) || is.isJSDocParameterTag(child)) {
			tags.push(child);
		}
	});
	return tags;
};

/**
 * A property signature, with the field 7.1 holds its `?` in.
 * @typedef {ts.PropertySignature & { postfixToken?: ts.QuestionToken }} PostfixTokenHolder
 */

/**
 * @param {ts.PropertySignature} member a member of an interface or type literal
 * @returns {boolean} whether it is written with `?`
 */
const isOptionalMember = (member) =>
	Boolean(
		member.questionToken ||
		/** @type {PostfixTokenHolder} */ (member).postfixToken
	);

// #endregion

// #region schema to TypeScript

/**
 * @param {string} text prose read back out of a comment
 * @returns {string} the same prose, as the schema states it
 */
const unescapeComment = (text) => text.replace(/\*\\\//g, "*/");

/**
 * A reference either points inside the same schema or at a definition of
 * another one, which is an import rather than a local name.
 * @param {string} reference the pointer a `$ref` holds
 * @returns {{ name: string, from: string }} the name, and the module it comes from
 */
const readReference = (reference) => {
	const [file, pointer] = reference.split("#/definitions/", 2);
	return { name: pointer, from: file.replace(/\.json$/, "") };
};

/**
 * @typedef {object} EmitContext
 * @property {{ text: string, name: string }[]} lifted declarations pulled out of a nested node
 * @property {Map<string, Set<string>>} imports names to import, keyed by module
 * @property {Map<string, Schema>} said the definitions by name
 */

/**
 * Every name a declaration writes in its own types, so a module holding types of
 * its own is read for the ones its schema reaches rather than all of them.
 * @param {Declared} declared the declaration to read
 * @returns {string[]} the names it refers to
 */
const referencedNames = (declared) => {
	/** @type {string[]} */
	const names = [];
	/**
	 * @param {ts.Node} node the node to walk
	 * @returns {void}
	 */
	const walk = (node) => {
		if (is.isTypeReferenceNode(node)) names.push(node.typeName.getText());
		// WHY: a `tsType` names a type the module itself declares, so what that
		// type is made of is the schema's too.
		if (is.isImportTypeNode(node) && node.qualifier) {
			names.push(node.qualifier.getText());
		}
		forEachChild(node, walk);
	};
	// WHY: a declaration the schema states as a `tsType` is named as text, so the
	// types its text is written from are not the schema's to define.
	if (declared.tags.has("tsType")) return names;
	for (const member of declared.members || []) walk(member);
	for (const tag of declared.propertyTags || []) walk(tag);
	if (declared.type) walk(declared.type);
	return names;
};

/**
 * @param {string} rootName the name the `@schema` tag is on
 * @param {Map<string, Declared>} declaredByName what the file declares, by name
 * @returns {Set<string>} that declaration and everything it reaches
 */
const reachableFrom = (rootName, declaredByName) => {
	/** @type {Set<string>} */
	const reached = new Set();
	/** @type {string[]} */
	const pending = [rootName];
	while (pending.length > 0) {
		const name = /** @type {string} */ (pending.pop());
		if (reached.has(name)) continue;
		reached.add(name);
		const declared = declaredByName.get(name);
		if (declared) pending.push(...referencedNames(declared));
	}
	return reached;
};

/**
 * What an `@implements` intersection is written out as: the members of every
 * definition it names, in the order they are named, each property once.
 * @param {ts.IntersectionTypeNode} node the intersection the declaration is
 * @param {Map<string, Declared>} declaredByName what the file declares, by name
 * @returns {ts.TypeElement[] | undefined} their members, when all of them resolve
 */
const implementedMembers = (node, declaredByName) => {
	/** @type {ts.TypeElement[]} */
	const members = [];
	/** @type {Set<string>} */
	const seen = new Set();
	for (const one of node.types) {
		if (!is.isTypeReferenceNode(one)) return undefined;
		const declared = declaredByName.get(one.typeName.getText());
		if (!declared || !declared.members) return undefined;
		for (const member of declared.members) {
			const name = member.name && member.name.getText();
			if (!name || seen.has(name)) continue;
			seen.add(name);
			members.push(member);
		}
	}
	return members;
};

/**
 * Whether a type is the `Record<string, …>` half of an object that admits keys
 * the schema does not name.
 * @param {ts.TypeNode} node the type to read
 * @returns {boolean} whether it stands for the unknown keys
 */
const isUnknownKeyRecord = (node) => {
	if (!is.isTypeReferenceNode(node)) return false;
	if (node.typeName.getText() !== "Record") return false;
	const args = node.typeArguments || [];
	if (args.length !== 2) return false;
	if (args[0].kind !== SyntaxKind.StringKeyword) return false;
	const value = args[1].getText();
	return (
		args[1].kind === SyntaxKind.AnyKeyword ||
		args[1].kind === SyntaxKind.UnknownKeyword ||
		value === "EXPECTED_ANY"
	);
};

/**
 * The two halves of one definition, or an empty name for anything else.
 * @param {ts.IntersectionTypeNode} node the intersection to read
 * @param {Map<string, string>} known what each name the file declares says
 * @returns {string} the definition both halves belong to
 */
const halvedReference = (node, known) => {
	if (node.types.length !== 2) return "";
	const [first, second] = node.types.map((one) =>
		is.isTypeReferenceNode(one) ? one.typeName.getText() : ""
	);
	const base = first.replace(/Known$/, "");
	return first === `${base}Known` &&
		second === `${base}Unknown` &&
		known.has(first) &&
		known.has(second)
		? base
		: "";
};

// #endregion

// #region TypeScript to schema

/**
 * A node as the parser leaves it: TypeScript's public types leave out the JSDoc
 * blocks it attaches to the node written after them.
 * @typedef {ts.Node & { jsDoc?: ts.JSDoc[] }} DocumentedNode
 */

/**
 * @param {ts.Node} node any node
 * @returns {{ description: string, tags: Map<string, string> }} what its JSDoc says
 */
const readJsDoc = (node) => {
	const blocks = /** @type {DocumentedNode} */ (node).jsDoc;
	/** @type {Map<string, string>} */
	const tags = new Map();
	if (!blocks || blocks.length === 0) return { description: "", tags };
	const block = blocks[blocks.length - 1];
	for (const tag of block.tags || []) {
		tags.set(tag.tagName.text, commentText(tag.comment).trim());
	}
	return {
		description: unescapeComment(commentText(block.comment).trim()),
		tags
	};
};

// The keywords a declaration states as a tag rather than through an alias.
// The keywords an array states about itself rather than about its items, which
// share one comment position with it.
/** @type {("minItems" | "uniqueItems")[]} */
const ARRAY_CONSTRAINTS = ["minItems", "uniqueItems"];

// The keywords a source states as a tag of the same name. Adding one here is
// all a new keyword needs: what the tag says is what the schema says.
const KEYWORD_TAGS = [
	"instanceof",
	"title",
	"deprecated",
	"experimental",
	"undefinedAsNull",
	"additionalProperties",
	"properties",
	"not",
	"typeOnly",
	"tsType",
	"inline",
	"required",
	"minLength",
	"uniqueItems",
	"absolutePath",
	"pattern",
	"minimum",
	"minItems",
	"minProperties"
];

// The keywords a tag states by being there: what follows one is prose about it,
// which the schema does not carry — `@deprecated` says a reason as often as not.
const FLAG_TAGS = [
	"deprecated",
	"experimental",
	"undefinedAsNull",
	"typeOnly",
	"inline",
	"additionalProperties",
	"uniqueItems"
];

// The keywords a source states by another name, or in another shape.
const TRANSLATED_TAGS = [
	"since",
	"cliHelper",
	"cliExclude",
	"emptyProperties",
	"implements",
	"jsonType"
];

// The tags the tooling reads: they say where a definition lives, not what it
// validates, so no schema carries them.
const TOOLING_TAGS = ["schema", "publishes", "definition"];

/**
 * What a tag says, as the schema states it: a value written as JSON is that
 * value, a tag written with nothing is `true`, and anything else is its text.
 * @param {string} written what the tag says
 * @returns {JSONSchema7Type} the value it stands for
 */
const toKeywordValue = (written) => {
	if (written === "") return true;
	if (!/^[-\d{["]|^(?:true|false|null)$/.test(written)) return written;
	try {
		return /** @type {JSONSchema7Type} */ (JSON.parse(written));
	} catch (_err) {
		return written;
	}
};

/**
 * @param {Map<string, string>} tags the tags a declaration carries
 * @returns {Schema} the keywords they become
 */
const fromDocumentationTags = (tags) => {
	/** @type {JSONSchema7Object} */
	const tagged = {};
	for (const keyword of KEYWORD_TAGS) {
		const written = tags.get(keyword);
		if (written === undefined) continue;
		tagged[keyword] = FLAG_TAGS.includes(keyword)
			? true
			: toKeywordValue(written);
	}
	// What a keyword tag says is the JSON its author wrote for that keyword.
	/** @type {Schema} */
	const keywords = tagged;
	if (tags.has("since")) {
		keywords.added = /** @type {string} */ (tags.get("since"));
	}
	if (tags.has("jsonType")) {
		keywords.type = /** @type {JSONSchema7TypeName} */ (tags.get("jsonType"));
	}
	if (tags.has("cliHelper")) keywords.cli = { ...keywords.cli, helper: true };
	if (tags.has("cliExclude")) keywords.cli = { ...keywords.cli, exclude: true };
	if (tags.has("emptyProperties")) keywords.properties = {};
	if (tags.has("implements")) {
		keywords.implements = /** @type {string} */ (tags.get("implements"))
			.split(",")
			.map((one) => one.trim());
	}
	return keywords;
};

/**
 * An array's item type, carrying the description written in front of it.
 * @param {ts.TypeNode} node the item type
 * @param {Map<string, string>} known what each name declared in the same file says
 * @returns {Schema} the schema for the items
 */
/**
 * Whether the tags alone say what the node is, because the source wrote its
 * `tsType` in place of a shape it has none of.
 * @param {Schema} stated what the tags say
 * @returns {boolean} whether the parsed type underneath adds nothing
 */
const tagsAreWholeType = (stated) =>
	Boolean(stated.tsType) &&
	stated.type === "object" &&
	isObject(stated.properties) &&
	Object.keys(stated.properties).length === 0;

/**
 * The item type of an array, with the description written in front of it.
 * @param {ts.TypeNode} node the item type
 * @param {Map<string, string>} known what each name declared in the same file says
 * @returns {Schema} the schema the items are
 */
const describedItems = (node, known) => {
	const items = fromTypeNode(node, known, 1);
	const held = is.isUnionTypeNode(node) ? node.types[0] : node;
	const { description, tags } = readLeadingComment(held, 0, node.pos);
	const stated = omit(fromDocumentationTags(tags), ARRAY_CONSTRAINTS);
	const carries = description !== "" || Object.keys(stated).length > 0;
	return carries
		? {
				...(description && { description }),
				...stated,
				...wrapReference(items, carries)
			}
		: items;
};

// The tags a leading comment may carry, matched by name so prose holding an
// "@" is left alone. `not` takes JSON, so it reads to the end of the comment.
const KNOWN_TAG_REGEXP = new RegExp(
	`@(${[...TOOLING_TAGS, ...TRANSLATED_TAGS, ...KEYWORD_TAGS].join(
		"|"
	)})(?:[ \\t]+([^@]*))?`
);

/**
 * The description a source wrote in front of a type, where no JSDoc block can
 * attach: a union branch, or the item type of an array.
 * @param {ts.TypeNode} node the type to read in front of
 * @param {number} at which of the comments there to read, when several share it
 * @param {number} from where to start looking, for a caller that knows better
 * @returns {{ description: string, tags: Map<string, string> }} what it says
 */
const readLeadingComment = (node, at = 0, from = node.pos) => {
	const text = node.getSourceFile().text.slice(from, node.getStart());
	const blocks = [...text.matchAll(/\/\*\*([\s\S]*?)\*\//g)];
	/** @type {{ description: string, tags: Map<string, string> }} */
	const empty = { description: "", tags: new Map() };
	if (at >= blocks.length) return empty;
	const inside = unescapeComment(blocks[at][1].trim());
	/** @type {Map<string, string>} */
	const tags = new Map();
	for (const tag of inside.matchAll(new RegExp(KNOWN_TAG_REGEXP, "g"))) {
		tags.set(tag[1], tag[2] ? tag[2].trim() : "");
	}
	const starts = inside.search(KNOWN_TAG_REGEXP);
	return {
		description: (starts === -1 ? inside : inside.slice(0, starts)).trim(),
		tags
	};
};

/**
 * @typedef {object} ImportedName
 * @property {string} specifier the module an `@import` tag names
 * @property {string=} member the export it binds, or none for the module itself
 */

/** @type {WeakMap<ts.SourceFile, Map<string, ImportedName>>} */
const importedNamesBySource = new WeakMap();

/**
 * Every local name the `@import` tags of a module bind, and what each one means.
 * @param {ts.SourceFile} source the module
 * @returns {Map<string, ImportedName>} what each bound name stands for
 */
const importedNamesOf = (source) => {
	const cached = importedNamesBySource.get(source);
	if (cached) return cached;
	/** @type {Map<string, ImportedName>} */
	const imported = new Map();
	/**
	 * @param {ts.Node} node the node to walk
	 * @returns {void}
	 */
	const visit = (node) => {
		for (const block of /** @type {DocumentedNode} */ (node).jsDoc || []) {
			for (const tag of block.tags || []) {
				if (!is.isJSDocImportTag(tag) || !tag.importClause) continue;
				const specifier = /** @type {ts.StringLiteral} */ (tag.moduleSpecifier)
					.text;
				const { name, namedBindings } = tag.importClause;
				if (name) imported.set(name.text, { specifier });
				if (namedBindings && is.isNamespaceImport(namedBindings)) {
					imported.set(namedBindings.name.text, { specifier });
				} else if (namedBindings) {
					for (const element of namedBindings.elements) {
						imported.set(element.name.text, {
							specifier,
							member: (element.propertyName || element.name).text
						});
					}
				}
			}
		}
		forEachChild(node, visit);
	};
	visit(source);
	importedNamesBySource.set(source, imported);
	return imported;
};

/**
 * Schemas name a module without its extension, which an `@import` path writes.
 * @param {string} specifier the module as the `@import` names it
 * @returns {string} the module as a schema's `tsType` names it
 */
const schemaSpecifier = (specifier) =>
	specifier.startsWith(".") ? specifier.replace(/\.js$/, "") : specifier;

/**
 * What a name written in a type refers to outside the schema: an `@import`
 * binding, or a type its own module declares that the schema does not define.
 * @param {ts.EntityName} name the name as written
 * @param {Map<string, string>} known what each name declared in the same file says
 * @returns {ImportedName | undefined} the module and export it means, if any
 */
const resolveWrittenName = (name, known) => {
	/** @type {ts.EntityName} */
	let head = name;
	while (is.isQualifiedName(head)) head = head.left;
	const source = head.getSourceFile();
	const imported = importedNamesOf(source).get(head.text);
	if (imported) return imported;
	if (head !== name || known.has(head.text)) return;
	if (!declaredTypeIn(source, head.text)) return;
	const own = path.basename(source.fileName).replace(/\.(?:d\.)?[jt]s$/, "");
	return { specifier: `./${own}`, member: head.text };
};

/**
 * The text of a type with every name it borrows written as the `import()` it
 * stands for, since a schema's `tsType` is read where no `@import` binds it.
 * @param {ts.TypeNode} node the type to write out
 * @param {Map<string, string>} known what each name declared in the same file says
 * @returns {string} its text
 */
const expandImportedNames = (node, known) => {
	const start = node.getStart();
	/** @type {[number, number, string][]} */
	const edits = [];
	/**
	 * @param {ts.Node} child the node to walk
	 * @returns {void}
	 */
	const visit = (child) => {
		const name = is.isTypeReferenceNode(child)
			? child.typeName
			: is.isTypeQueryNode(child)
				? child.exprName
				: undefined;
		if (name) {
			/** @type {ts.EntityName} */
			let head = name;
			while (is.isQualifiedName(head)) head = head.left;
			const imported = resolveWrittenName(name, known);
			if (imported) {
				edits.push([
					head.getStart() - start,
					head.getEnd() - start,
					`import("${schemaSpecifier(imported.specifier)}")${imported.member ? `.${imported.member}` : ""}`
				]);
			}
		}
		forEachChild(child, visit);
	};
	visit(node);
	let text = node.getText();
	edits.sort((left, right) => right[0] - left[0]);
	for (const [from, to, replacement] of edits) {
		text = text.slice(0, from) + replacement + text.slice(to);
	}
	return text;
};

/**
 * A type's own source text, as a schema states it: prettier is free to wrap a
 * long one across lines, and the keyword is a single-line string.
 * @param {ts.TypeNode} node the type to write out
 * @param {Map<string, string>=} known what each name declared in the same file says
 * @returns {string} its text
 */
const toTsType = (node, known = new Map()) =>
	quoteImports(
		expandImportedNames(node, known)
			.replace(/\s+/g, " ")
			.replace(/([<(])\s+/g, "$1")
			.replace(/\s+([>)])/g, "$1")
			.replace(/(=>|[(<:,])\s*\|\s*/g, "$1 ")
			// WHY: the corpus writes a type in one spelling and TypeScript prints it
			// in another, so what a source round-trips through is put back.
			.replace(/"([^"\\]*)"/g, "'$1'")
			.replace(/;\s*/g, ", ")
			.replace(/,\s*\}/g, " }"),
		"'"
	);

// A type is written where it is declared, so whether it can be called is read
// from its declaration rather than resolved: the schema only needs to know
// whether to say `instanceof: "Function"` or `type: "object"`.

// Stands for a signature written as a `@callback`, which has no type node.
const CALLABLE = Symbol("callable");

/** @type {Map<string, ts.SourceFile | undefined>} */
const parsedFiles = new Map();

/**
 * @param {string} file the file to read
 * @returns {ts.SourceFile | undefined} it parsed, or nothing when it is not ours
 */
const parseFile = (file) => {
	if (parsedFiles.has(file)) return parsedFiles.get(file);
	/** @type {ts.SourceFile | undefined} */
	let parsed;
	try {
		parsed = parse(file, fs.readFileSync(file, "utf8"));
	} catch (_err) {
		parsed = undefined;
	}
	parsedFiles.set(file, parsed);
	return parsed;
};

/**
 * @param {string} specifier what an `import()` names
 * @param {string} from the file naming it
 * @returns {string | undefined} the file it means, when the repository holds it
 */
const resolveSpecifier = (specifier, from) => {
	if (!specifier.startsWith(".")) return undefined;
	const base = path.resolve(path.dirname(from), specifier);
	for (const candidate of [
		base,
		`${base}.js`,
		`${base}.ts`,
		`${base}.d.ts`,
		path.join(base, "index.js")
	]) {
		if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
			return candidate;
		}
	}
	return undefined;
};

/**
 * @param {ts.SourceFile} source the file to look in
 * @param {string} name the type it declares
 * @param {number} depth how many aliases have been followed
 * @returns {ts.TypeNode | typeof CALLABLE | undefined} what the name is written as
 */
const declaredTypeIn = (source, name, depth = 0) => {
	/** @type {ts.TypeNode | typeof CALLABLE | undefined} */
	let written;
	/**
	 * @param {ts.Node} node the node to walk
	 * @returns {void}
	 */
	const visit = (node) => {
		if (written) return;
		const blocks = /** @type {DocumentedNode} */ (node).jsDoc;
		for (const block of blocks || []) {
			for (const tag of block.tags || []) {
				// A function type is written either way round: as the type a
				// `@typedef` names, or as the signature a `@callback` spells out.
				if (
					is.isJSDocCallbackTag(tag) &&
					tag.name &&
					tag.name.getText() === name
				) {
					written = CALLABLE;
				}
				if (
					is.isJSDocTypedefTag(tag) &&
					tag.name &&
					tag.name.getText() === name &&
					tag.typeExpression &&
					"type" in tag.typeExpression
				) {
					written = tag.typeExpression.type;
				}
			}
		}
		if (is.isTypeAliasDeclaration(node) && node.name.getText() === name) {
			written = node.type;
		}
		forEachChild(node, visit);
	};
	visit(source);
	return written;
};

/**
 * @param {ts.TypeNode | typeof CALLABLE | undefined} node what a name is written as
 * @param {ts.SourceFile} source the file writing it
 * @param {number} depth how many names have been followed
 * @returns {boolean} whether the schema should call it a function
 */
const isWrittenCallable = (node, source, depth = 0) => {
	if (!node || depth > 4) return false;
	if (node === CALLABLE) return true;
	if (is.isParenthesizedTypeNode(node)) {
		return isWrittenCallable(node.type, source, depth);
	}
	if (is.isFunctionTypeNode(node) || is.isConstructorTypeNode(node)) {
		return true;
	}
	// A union is callable where every one of its members is.
	if (is.isUnionTypeNode(node)) {
		return node.types.every((one) => isWrittenCallable(one, source, depth + 1));
	}
	if (is.isTypeReferenceNode(node)) {
		const next = declaredTypeIn(source, node.typeName.getText());
		return isWrittenCallable(next, source, depth + 1);
	}
	return false;
};

/**
 * @param {ts.SourceFile} source a module
 * @returns {boolean} whether what it exports is a class or a function
 */
const exportsSomethingCallable = (source) => {
	/** @type {Set<string>} */
	const names = new Set();
	/** @type {string | undefined} */
	let exported;
	/**
	 * @param {ts.Node} node the node to walk
	 * @returns {void}
	 */
	const visit = (node) => {
		if (
			(is.isClassDeclaration(node) || is.isFunctionDeclaration(node)) &&
			node.name
		) {
			names.add(node.name.getText());
		}
		if (
			is.isExpressionStatement(node) &&
			is.isBinaryExpression(node.expression) &&
			node.expression.left.getText() === "module.exports"
		) {
			const value = node.expression.right;
			if (is.isClassExpression(value) || is.isFunctionExpression(value)) {
				exported = "";
				names.add("");
			} else if (is.isIdentifier(value)) {
				exported = value.getText();
			}
		}
		forEachChild(node, visit);
	};
	visit(source);
	return exported !== undefined && names.has(exported);
};

/**
 * @param {string} specifier the module a type names
 * @param {string | undefined} member the export it names, or none for the module
 * @param {boolean} isTypeOf whether it is the value, as `typeof` reads it
 * @param {string} from the file naming it
 * @returns {boolean} whether the schema should call it a function
 */
const namesCallableExport = (specifier, member, isTypeOf, from) => {
	const file = resolveSpecifier(specifier, from);
	if (!file) return false;
	const source = parseFile(file);
	if (!source) return false;
	// `typeof import(…)` is the module itself, which is callable when what it
	// exports is a class or a function.
	if (!member) return isTypeOf ? exportsSomethingCallable(source) : false;
	return isWrittenCallable(declaredTypeIn(source, member), source);
};

/**
 * @param {ts.TypeNode} node a type naming something in another file
 * @returns {boolean} whether the schema should call it a function
 */
const namesCallable = (node) => {
	if (!is.isImportTypeNode(node)) return false;
	const literal = node.argument;
	if (!is.isLiteralTypeNode(literal) || !is.isStringLiteral(literal.literal)) {
		return false;
	}
	return namesCallableExport(
		literal.literal.text,
		node.qualifier ? node.qualifier.getText() : undefined,
		Boolean(node.isTypeOf),
		node.getSourceFile().fileName
	);
};

/**
 * Turns one TypeScript type node into a schema node.
 * @param {ts.TypeNode} node the type to read
 * @param {Map<string, string>} known what each name declared in the same file says
 * @param {number} spoken how many comments in front of it a caller already read
 * @returns {Schema} the schema node
 */
const fromTypeNode = (node, known, spoken = 0) => {
	// WHY: a function type written out is a `tsType` like a named one, and the
	// parentheses around it are part of what the schema states.
	const callable = is.isParenthesizedTypeNode(node) ? node.type : node;
	if (is.isFunctionTypeNode(callable) || is.isConstructorTypeNode(callable)) {
		return { instanceof: "Function", tsType: toTsType(node, known) };
	}
	if (is.isParenthesizedTypeNode(node)) {
		return fromTypeNode(node.type, known);
	}
	if (is.isUnionTypeNode(node)) {
		const branches = node.types.map((one) => {
			const described = fromTypeNode(one, known);
			// WHY: prettier moves the bar between two comments that meet, so where
			// the first branch's own comment starts is not fixed. Reading from the
			// union's start covers both layouts, and the caller's comes first.
			const first = one === node.types[0];
			const { description, tags } = readLeadingComment(
				one,
				first ? spoken : 0,
				first ? node.pos : one.pos
			);
			const stated = fromDocumentationTags(tags);
			const carries = description !== "" || Object.keys(stated).length > 0;
			const body = wrapReference(described, carries);
			return carries
				? {
						...(description && { description }),
						...stated,
						...(!tagsAreWholeType(stated) &&
							// WHY: the branch's `@additionalProperties` keeps it open
							// though the type names only the keys webpack reads.
							(stated.additionalProperties === true &&
							body.additionalProperties === false
								? omit(body, ["additionalProperties"])
								: body))
					}
				: described;
		});
		// WHY: a union of nothing but literals is one `enum`, which is how the
		// corpus writes it — an `anyOf` of single-valued branches says the same
		// thing in more keywords and would not round-trip.
		// WHY: no JSON value is `undefined`, so a union naming it states the one
		// keyword that stands for it and keeps its own text as the type.
		const absent = node.types.some(
			(one) => one.kind === SyntaxKind.UndefinedKeyword
		);
		const named = absent
			? branches.filter((branch) => branch.type !== "undefined")
			: branches;
		const grouped = node.types.some((one) => is.isParenthesizedTypeNode(one));
		const plain =
			!grouped &&
			named.every(
				(branch) => Array.isArray(branch.enum) && !branch.description
			);
		if (!absent) {
			return plain
				? {
						// Every branch of a `plain` union states an `enum`.
						enum: named.flatMap(
							(branch) => /** @type {JSONSchema7Type[]} */ (branch.enum)
						)
					}
				: { anyOf: named };
		}
		// WHY: schema-utils writes `null` for `undefined` only when the schema
		// that carries `undefinedAsNull` is an `enum` with `null` and annotation
		// keys alone. A definition also states `cli` / `tsType` / a description,
		// so the keyword sits on a nested `{ enum: [null] }` and the other
		// literals stay a sibling `enum` the parent `anyOf` still names.
		const literals = plain
			? named.flatMap(
					(branch) => /** @type {JSONSchema7Type[]} */ (branch.enum)
				)
			: undefined;
		const withoutNull = literals
			? literals.filter((value) => value !== null)
			: undefined;
		return {
			anyOf: plain
				? [
						{ enum: [null], undefinedAsNull: true },
						...(withoutNull && withoutNull.length > 0
							? [{ enum: withoutNull }]
							: [])
					]
				: named,
			tsType: toTsType(node, known)
		};
	}
	if (is.isArrayTypeNode(node)) {
		// WHY: an array and its item share one comment position, so what the array
		// itself states is taken here and left out of the items below.
		const { tags } = readLeadingComment(node.elementType, 0, node.pos);
		const stated = fromDocumentationTags(tags);
		/** @type {SchemaObject} */
		const constraints = {};
		for (const keyword of ARRAY_CONSTRAINTS) {
			if (stated[keyword] !== undefined) constraints[keyword] = stated[keyword];
		}
		return {
			type: "array",
			...constraints,
			items: describedItems(node.elementType, known)
		};
	}
	if (is.isLiteralTypeNode(node)) {
		const literal = node.literal;
		if (literal.kind === SyntaxKind.NullKeyword) return { enum: [null] };
		if (literal.kind === SyntaxKind.TrueKeyword) return { enum: [true] };
		if (literal.kind === SyntaxKind.FalseKeyword) return { enum: [false] };
		if (is.isStringLiteral(literal)) return { enum: [literal.text] };
		if (is.isNumericLiteral(literal)) return { enum: [Number(literal.text)] };
	}
	// WHY: an intersection names a value the schema has no vocabulary for, so it
	// travels as its own text the way a reference to one does.
	if (is.isIntersectionTypeNode(node)) {
		const base = halvedReference(node, known);
		if (base !== "") return { $ref: `#/definitions/${base}` };
		// WHY: JSDoc has no index signature of its own, so an object that admits
		// unknown keys is written as itself intersected with `Record`. What the
		// schema says about those keys is the `@additionalProperties` tag, so the
		// `Record` half says nothing the schema reads.
		const named = node.types.filter((one) => !isUnknownKeyRecord(one));
		if (named.length === 1 && named.length < node.types.length) {
			return fromTypeNode(named[0], known);
		}
		if (node.types.every((one) => is.isTypeLiteralNode(one))) {
			const members = node.types.flatMap((one) => [
				.../** @type {ts.TypeLiteralNode} */ (one).members
			]);
			return fromMembers(members, known, {});
		}
		return { type: "object", tsType: toTsType(node, known) };
	}
	if (is.isTypeLiteralNode(node)) {
		return fromMembers(node.members, known, {});
	}
	if (is.isImportTypeNode(node)) {
		const tsType = toTsType(node, known);
		return namesCallable(node)
			? { instanceof: "Function", tsType }
			: { type: "object", tsType };
	}
	if (is.isTypeReferenceNode(node)) {
		const name = node.typeName.getText();
		if (name === "Array") {
			const argument = /** @type {ts.NodeArray<ts.TypeNode>} */ (
				node.typeArguments
			)[0];
			return {
				type: "array",
				items: describedItems(argument, known)
			};
		}
		if (name === "RegExp") return { instanceof: "RegExp", tsType: "RegExp" };
		if (known.has(name)) return { $ref: `#/definitions/${name}` };
		if (name === "Record") {
			return { type: "object", tsType: toTsType(node, known) };
		}
		const imported = resolveWrittenName(node.typeName, known);
		const tsType = toTsType(node, known);
		// A name from outside the file, which the schema can only carry as text.
		return imported &&
			is.isIdentifier(node.typeName) &&
			namesCallableExport(
				imported.specifier,
				imported.member,
				false,
				node.getSourceFile().fileName
			)
			? { instanceof: "Function", tsType }
			: { type: "object", tsType };
	}
	if (is.isTypeQueryNode(node) && is.isIdentifier(node.exprName)) {
		const imported = resolveWrittenName(node.exprName, known);
		if (imported) {
			const tsType = toTsType(node, known);
			return namesCallableExport(
				imported.specifier,
				imported.member,
				true,
				node.getSourceFile().fileName
			)
				? { instanceof: "Function", tsType }
				: { type: "object", tsType };
		}
	}
	switch (node.kind) {
		case SyntaxKind.StringKeyword:
			return { type: "string" };
		case SyntaxKind.NumberKeyword:
			return { type: "number" };
		case SyntaxKind.BooleanKeyword:
			return { type: "boolean" };
		case SyntaxKind.NullKeyword:
			return { enum: [null] };
		case SyntaxKind.AnyKeyword:
		case SyntaxKind.UnknownKeyword:
			return { type: "unknown" };
		case SyntaxKind.UndefinedKeyword:
			return { type: "undefined" };
		default:
			return { type: "unknown" };
	}
};

/**
 * Whether a type is `XKnown["key"]`, or that type wrapped in `NonNullable`.
 * @param {ts.TypeNode} type a member of an index signature's union
 * @returns {boolean} whether it names a property of a `Known` half
 */
const isKnownProperty = (type) => {
	const accessed =
		is.isTypeReferenceNode(type) &&
		type.typeName.getText() === "NonNullable" &&
		type.typeArguments
			? type.typeArguments[0]
			: type;
	return (
		is.isIndexedAccessTypeNode(accessed) &&
		is.isTypeReferenceNode(accessed.objectType) &&
		accessed.objectType.typeName.getText().endsWith("Known")
	);
};

/**
 * Drops the `XKnown["key"]` members of an index signature's union. TypeScript
 * needs them for the keys the `Known` half names; `additionalProperties`
 * never applies to those keys.
 * @param {ts.TypeNode} node the index signature's value type
 * @returns {ts.TypeNode} the type the other keys hold
 */
const withoutKnownProperties = (node) => {
	if (!is.isUnionTypeNode(node)) return node;
	const rest = node.types.filter((type) => !isKnownProperty(type));
	if (rest.length === node.types.length) return node;
	if (rest.length !== 1) {
		throw new Error(
			`${node.getText()}: an index signature keeps one type beside its Known members`
		);
	}
	return rest[0];
};

/**
 * @param {readonly ts.TypeElement[]} members the members of an interface or type literal
 * @param {Map<string, string>} known what each name declared in the same file says
 * @param {Schema} head keywords the declaration itself carries
 * @returns {Schema} the object schema they become
 */
const fromMembers = (members, known, head) => {
	/** @type {Record<string, Schema>} */
	const properties = {};
	/** @type {string[]} */
	const required = [];
	// WHY: an index signature says nothing a schema keyword does not, so what it
	// holds is read from the `@additionalProperties` tag rather than from it.
	// The tag alone keeps the object open, as a typedef's does, so the type can
	// name only the keys webpack reads while validation still admits the rest.
	/** @type {Schema | boolean | undefined} */
	let additionalProperties =
		head.additionalProperties === true ? undefined : false;
	for (const member of members) {
		if (is.isIndexSignatureDeclaration(member)) {
			/** @type {ts.TypeNode} */
			const valueType = member.type;
			if (
				valueType.kind === SyntaxKind.AnyKeyword ||
				valueType.kind === SyntaxKind.UnknownKeyword ||
				// The spelling `lib/` uses for a value no type describes.
				valueType.getText() === "EXPECTED_ANY"
			) {
				additionalProperties = undefined;
				continue;
			}
			const { description, tags } = readJsDoc(member);
			const value = fromTypeNode(withoutKnownProperties(valueType), known);
			additionalProperties = {
				...(description && { description }),
				...fromDocumentationTags(tags),
				...wrapReference(value, Boolean(description))
			};
			continue;
		}
		if (!is.isPropertySignature(member) || !member.type) continue;
		const name = is.isIdentifier(member.name)
			? member.name.text
			: /** @type {ts.StringLiteral} */ (member.name).text;
		const { description: written, tags } = readJsDoc(member);
		const value = fromTypeNode(member.type, known);
		// WHY: a member written as a bare reference carries the definition's own
		// documentation, which the schema states there rather than twice.
		const echoed = Boolean(
			value.$ref && known.get(readReference(value.$ref).name) === written
		);
		const description = echoed ? "" : written;
		const stated = echoed ? {} : fromDocumentationTags(tags);
		const carries = description !== "" || Object.keys(stated).length > 0;
		properties[name] = applyTypeOnly({
			...(description && { description }),
			...stated,
			...wrapReference(value, carries)
		});
		if (!isOptionalMember(member)) required.push(name);
	}
	return toObjectSchema(head, properties, required, additionalProperties);
};

/**
 * @typedef {object} Declared
 * @property {string} name what it is declared as
 * @property {string} description what it says about itself
 * @property {Map<string, string>} tags the keywords beside that
 * @property {ts.NodeArray<ts.TypeElement>=} members an interface's members
 * @property {readonly ts.JSDocPropertyLikeTag[]=} propertyTags a typedef's members
 * @property {ts.TypeNode=} type the type it is an alias for
 */

/**
 * Every option type a file declares, written either as TypeScript or as a JSDoc
 * `@typedef` in the module that reads it.
 * @param {ts.SourceFile} source the file to read
 * @returns {Declared[]} what it declares, in the order it declares them
 */
const declarationsOf = (source) => {
	/** @type {Declared[]} */
	const declared = [];
	for (const statement of source.statements) {
		if (isReparsed(statement)) continue;
		if (is.isInterfaceDeclaration(statement)) {
			const { description, tags } = readJsDoc(statement);
			declared.push({
				name: statement.name.getText(),
				description,
				tags,
				members: statement.members
			});
		} else if (is.isTypeAliasDeclaration(statement)) {
			const { description, tags } = readJsDoc(statement);
			declared.push({
				name: statement.name.getText(),
				description,
				tags,
				type: statement.type
			});
		}
	}
	if (declared.length > 0) return declared;
	/**
	 * @param {ts.Node} node the node to read the blocks of
	 * @returns {void}
	 */
	const visit = (node) => {
		const blocks = /** @type {DocumentedNode} */ (node).jsDoc;
		for (const block of blocks || []) {
			const typedef = /** @type {ts.JSDocTypedefTag | undefined} */ (
				(block.tags || []).find((tag) => is.isJSDocTypedefTag(tag))
			);
			if (!typedef || !typedef.name) continue;
			/** @type {Map<string, string>} */
			const tags = new Map();
			for (const tag of block.tags || []) {
				if (tag === typedef || tag.tagName.text === "property") continue;
				tags.set(tag.tagName.text, commentText(tag.comment).trim());
			}
			const held = typedef.typeExpression;
			declared.push({
				name: typedef.name.getText(),
				description: unescapeComment(commentText(block.comment).trim()),
				tags,
				...(held && is.isJSDocTypeLiteral(held)
					? { propertyTags: propertyTagsOf(held) }
					: {
							type: /** @type {ts.JSDocTypeExpression} */ (held).type
						})
			});
		}
		forEachChild(node, visit);
	};
	visit(source);
	return declared;
};

/**
 * @param {Schema} head keywords the declaration carries
 * @param {Record<string, Schema>} properties the members it declares
 * @param {string[]} required the members it does not make optional
 * @param {Schema | boolean | undefined} additionalProperties what else it admits
 * @returns {Schema} the object schema they are
 */
const toObjectSchema = (head, properties, required, additionalProperties) => {
	const stated = head.required;
	if (typeof stated === "string") {
		const order = stated.split(",").map((name) => name.trim());
		required.sort((a, b) => order.indexOf(a) - order.indexOf(b));
	}
	const named = Object.keys(properties).length > 0;
	return {
		...omit(head, ["required"]),
		type: "object",
		...(additionalProperties !== undefined && { additionalProperties }),
		...(named && { properties }),
		...(required.length > 0 && { required })
	};
};

/**
 * The same as `fromMembers`, for an object written as a JSDoc `@typedef` whose
 * members are `@property` tags rather than an interface's.
 * @param {readonly ts.JSDocPropertyLikeTag[]} propertyTags the `@property` tags
 * @param {Map<string, string>} known what each name declared in the file says
 * @param {Schema} head keywords the typedef carries
 * @returns {Schema} the object schema they are
 */
const fromPropertyTags = (propertyTags, known, head) => {
	/** @type {Record<string, Schema>} */
	const properties = {};
	/** @type {string[]} */
	const required = [];
	for (const tag of propertyTags) {
		const held = /** @type {ts.JSDocTypeExpression} */ (tag.typeExpression);
		const optional = is.isJSDocOptionalType(held.type);
		const node = optional ? held.type.type : held.type;
		const name = tag.name.getText();
		const written = unescapeComment(commentText(tag.comment).trim());
		const value = fromTypeNode(node, known);
		// WHY: a member written as a bare reference carries the definition's own
		// documentation, which the schema states there rather than twice.
		const echoed = Boolean(
			value.$ref && known.get(readReference(value.$ref).name) === written
		);
		const description = echoed ? "" : written;
		properties[name] = applyTypeOnly({
			...(description && { description }),
			...wrapReference(value, description !== "")
		});
		if (!optional && !tag.isBracketed) required.push(name);
	}
	// WHY: what the object admits beyond its properties is the typedef's own
	// `@additionalProperties`, which `head` already carries — saying it again here
	// would overwrite it.
	return toObjectSchema(
		head,
		properties,
		required,
		head.additionalProperties === true ? undefined : false
	);
};

/**
 * Drops the `type` a schema would otherwise state, for a node whose `tsType` is
 * there to name the value rather than to validate it.
 * @param {Schema} schema a node built from a declaration
 * @returns {Schema} the node the source asked for
 */
const applyTypeOnly = (schema) =>
	schema.typeOnly ? omit(schema, ["type", "typeOnly"]) : schema;

/**
 * A `$ref` takes no siblings, so one that needs a description is wrapped.
 * @param {Schema} schema the node a member became
 * @param {boolean} described whether it carries a description
 * @returns {Schema} the node, wrapped where it has to be
 */
const wrapReference = (schema, described) =>
	described && schema.$ref && Object.keys(schema).length === 1
		? { oneOf: [schema] }
		: schema;

/**
 * Derives a schema from one source file.
 * @param {ts.SourceFile} source the file to read
 * @param {Map<string, string>} schemaOf the schema each module declares, by module
 * @returns {Schema} the schema it describes
 */
const typeScriptToSchema = (source, schemaOf = new Map()) => {
	// WHY: a schema that is nothing but a reference to another one is written as
	// a re-export, which is the whole file and carries no title of its own.
	for (const statement of source.statements) {
		if (!is.isExportDeclaration(statement) || !statement.moduleSpecifier) {
			continue;
		}
		const { tags } = readJsDoc(statement);
		if (!tags.has("schema")) continue;
		const exported = /** @type {ts.NamedExports} */ (statement.exportClause);
		const from = /** @type {ts.StringLiteral} */ (statement.moduleSpecifier)
			.text;
		// WHY: the target is a module now, where it used to be the declarations file
		// beside the schema. What the reference names is the schema that module
		// declares, reached the way one schema reaches another.
		const resolved = path.resolve(path.dirname(source.fileName), from);
		const named = schemaOf.get(resolved);
		const here = path
			.relative(TYPES_DIRECTORY, path.dirname(source.fileName))
			.split(path.sep)
			.join("/");
		const target = named
			? path
					.relative(here || ".", named)
					.split(path.sep)
					.join("/")
			: from;
		return {
			$ref: `${target.startsWith(".") ? target : `./${target}`}.json#/definitions/${exported.elements[0].name.text}`
		};
	}
	const declarations = declarationsOf(source);
	const known = new Map(
		declarations.map((declaration) => [
			declaration.name,
			declaration.description
		])
	);
	/** @type {Record<string, Schema>} */
	const definitions = {};
	/** @type {Map<string, Schema>} */
	const inlined = new Map();
	/** @type {Schema | undefined} */
	let root;
	/** @type {string} */
	let rootName = "";
	const declaredByName = new Map(
		declarations.map((declaration) => [declaration.name, declaration])
	);
	// WHY: a plugin's module declares the types its own code reads as well as the
	// ones its options are made of, so only what the schema reaches is the schema.
	// A declarations file is the schema's own, every declaration in it included.
	const schemaRoot = source.fileName.endsWith(".js")
		? declarations.find((one) => one.tags.has("schema"))
		: undefined;
	// WHY: a definition the root does not reach is still the schema's when it says
	// so — a type the schema names only through a `tsType` is reached no other way.
	const reached = schemaRoot
		? new Set([
				...reachableFrom(schemaRoot.name, declaredByName),
				...declarations
					.filter((one) => one.tags.has("definition"))
					.flatMap((one) => [...reachableFrom(one.name, declaredByName)])
			])
		: undefined;
	for (const declaration of declarations) {
		if (reached && !reached.has(declaration.name)) continue;
		const { name, description, tags, members, propertyTags, type } =
			declaration;
		const keywords = fromDocumentationTags(tags);
		// WHY: a definition written as the intersection of the ones it implements
		// is the object holding all of their properties, not a type the schema has
		// no vocabulary for.
		const implemented =
			tags.has("implements") && type && is.isIntersectionTypeNode(type)
				? implementedMembers(type, declaredByName)
				: undefined;
		const body = implemented
			? fromMembers(implemented, known, keywords)
			: propertyTags
				? fromPropertyTags(propertyTags, known, keywords)
				: members
					? fromMembers(members, known, keywords)
					: fromTypeNode(/** @type {ts.TypeNode} */ (type), known);
		const stated = omit(keywords, ["required"]);
		const carries = description !== "" || Object.keys(stated).length > 0;
		const schema = applyTypeOnly({
			...(description && { description }),
			...stated,
			...wrapReference(body, carries),
			// WHY: a type the source names for the schema is what the schema says,
			// where the type it is written as is what the module reads it by.
			...(stated.tsType && { tsType: stated.tsType })
		});
		if (
			type &&
			is.isIntersectionTypeNode(type) &&
			halvedReference(type, known) === name
		) {
			continue;
		}
		const half = /^(.+)(Known|Unknown)$/.exec(name);
		const base = half ? half[1] : "";
		if (half && known.has(`${base}Known`) && known.has(`${base}Unknown`)) {
			if (half[2] === "Known") {
				definitions[base] = schema;
			} else if (definitions[base]) {
				definitions[base].additionalProperties = schema.additionalProperties;
			}
			continue;
		}
		if (tags.has("schema")) {
			root = schema;
			rootName = name;
		} else if (tags.has("inline")) {
			inlined.set(name, omit(schema, ["inline"]));
		} else {
			definitions[name] = schema;
		}
	}
	const document = root
		? {
				...(Object.keys(definitions).length > 0 && { definitions }),
				title: rootName,
				...(root.description && { description: root.description }),
				...wrapReference(omit(root, ["description"]), true)
			}
		: { definitions };
	/**
	 * @param {Schema} node a node that may name an inlined type
	 * @returns {Schema} what it says once put back
	 */
	const substitute = (node) => {
		// WHY: a reference written with a description of its own is wrapped in a
		// `oneOf`, which an inlined body does not need: it merges in place.
		if (Array.isArray(node.oneOf) && node.oneOf.length === 1) {
			const one = node.oneOf[0];
			const body = one && one.$ref && inlined.get(readReference(one.$ref).name);
			if (body) return { ...omit(node, ["oneOf"]), ...body };
		}
		const held = node.$ref && inlined.get(readReference(node.$ref).name);
		return held || node;
	};
	/**
	 * The inlined type a node names, from either place a reference may sit.
	 * @param {Schema} node a node being put back
	 * @returns {string} the name, or the empty string where it names none
	 */
	const namedInline = (node) => {
		const one =
			Array.isArray(node.oneOf) && node.oneOf.length === 1
				? node.oneOf[0]
				: undefined;
		const written = node.$ref || (one && one.$ref);
		if (!written) return "";
		const { name } = readReference(written);
		return inlined.has(name) ? name : "";
	};
	// WHY: one inlined type is written as another — a name for a constraint is
	// itself a name — so a body is put back until it names none of them. A type
	// written as itself, directly or through the properties of others, would never
	// stop: TypeScript would refuse the same pair, but nothing here resolves a
	// type, so this is the only place it is caught. It says which name comes back
	// to itself, where the recursion running out said only how it ended.
	/**
	 * @param {SchemaPart} value a schema, or any part of one
	 * @param {Set<string>} naming the inlined types this part is written inside
	 * @returns {SchemaPart} it, with every inlined body put back
	 */
	const putBack = (value, naming) => {
		if (Array.isArray(value)) return value.map((one) => putBack(one, naming));
		if (!isObject(value)) return value;
		/** @type {Schema} */
		let node = value;
		/** @type {string[]} */
		const entered = [];
		for (let name = namedInline(node); name !== ""; name = namedInline(node)) {
			if (naming.has(name)) {
				throw new Error(
					`${name} is written as itself: an inlined type cannot name itself, by any number of steps or through what any of them holds`
				);
			}
			naming.add(name);
			entered.push(name);
			node = substitute(node);
		}
		/** @type {SchemaObject} */
		const walked = {};
		for (const [keyword, nested] of Object.entries(node)) {
			if (keyword !== "properties" && keyword !== "definitions") {
				walked[keyword] = putBack(nested, naming);
				continue;
			}
			/** @type {SchemaObject} */
			const inner = {};
			// `properties` and `definitions` hold schemas by name.
			for (const [name, schema] of Object.entries(
				/** @type {Record<string, Schema>} */ (nested)
			)) {
				inner[name] = putBack(schema, naming);
			}
			walked[keyword] = inner;
		}
		// A name is only being written inside for as long as this part is: the same
		// one is free to stand in a part beside it.
		for (const name of entered) naming.delete(name);
		return walked;
	};
	const resolved = putBack(document, new Set());
	// Putting back what a document holds answers a document.
	return /** @type {Schema} */ (resolved);
};

// #endregion

/**
 * A `tsType` names a module the way the schema's own directory reaches it, so a
 * source at another depth has to say the same thing its own way.
 * @param {string} text source text holding `import("…")` specifiers
 * @param {string} fromDirectory the directory the specifiers are relative to
 * @param {string} toDirectory the directory they should be relative to
 * @returns {string} the text, with every relative specifier re-pointed
 */
const repointImports = (text, fromDirectory, toDirectory) =>
	text.replace(
		IMPORT_SPECIFIER_REGEXP,
		(whole, /** @type {string} */ held, /** @type {string} */ specifier) => {
			if (!specifier.startsWith(".")) return whole;
			const target = path.resolve(fromDirectory, specifier);
			const next = path.relative(toDirectory, target).split(path.sep).join("/");
			return `import(${held}${next.startsWith(".") ? next : `./${next}`}${held})`;
		}
	);

/**
 * @param {string} filePath the file the text is written to
 * @param {string} text the text to format
 * @returns {Promise<string>} the text, formatted the way the repository writes it
 */
const format = async (filePath, text) => {
	const options = await prettier.resolveConfig(filePath);
	const once = await prettier.format(text, { ...options, filepath: filePath });
	// WHY: where two comments meet at one position prettier moves the bar between
	// them on a second pass, so a file is written at that second pass's shape.
	return prettier.format(once, { ...options, filepath: filePath });
};

/**
 * @param {string} filePath where to write
 * @param {string} text what to write
 * @returns {boolean} whether the file changed
 */
const writeFile = (filePath, text) => {
	if (fs.existsSync(filePath) && fs.readFileSync(filePath, "utf8") === text) {
		return false;
	}
	fs.mkdirSync(path.dirname(filePath), { recursive: true });
	fs.writeFileSync(filePath, text);
	return true;
};

/**
 * Bootstraps every committed schema into TypeScript, derives the schema back
 * out of it, and reports where the two disagree.
 * @returns {Promise<void>}
 */
/**
 * Every module under `lib/` that declares a schema, by the name its `@schema`
 * tag gives — which is what makes the declaration find its own schema.
 * @returns {Map<string, string>} the module declaring each schema
 */
/**
 * The schemas a declaration publishes besides the one its own file derives: an
 * `@publishes` tag names a schema that is nothing but a reference to it.
 * @returns {Map<string, { file: string, name: string }>} the declaration each one names
 */
const findPublishedSchemas = () => {
	/** @type {Map<string, { file: string, name: string }>} */
	const published = new Map();
	/**
	 * @param {string} directory the directory to read
	 * @param {string} extension the files to read in it
	 * @returns {void}
	 */
	const walk = (directory, extension) => {
		for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
			const absolute = path.resolve(directory, entry.name);
			if (entry.isDirectory()) {
				walk(absolute, extension);
				continue;
			}
			if (!entry.name.endsWith(extension)) continue;
			const text = fs.readFileSync(absolute, "utf8");
			if (!text.includes("@publishes ")) continue;
			// The name is the one the block itself declares: a `@typedef` inside it,
			// or the declaration the block is written in front of.
			for (const block of text.matchAll(
				/\/\*\*([\s\S]*?)\*\/([^\n]*\n[^\n]*)/g
			)) {
				const inside = block[1];
				const said = /@publishes[ \t]+([\w/-]+)/.exec(inside);
				if (!said) continue;
				const typedef = /@typedef \{[\s\S]*\}[ \t]+(\w+)/.exec(inside);
				const exported = /export (?:interface|type) (\w+)/.exec(block[2]);
				const name = typedef ? typedef[1] : exported && exported[1];
				if (name) published.set(said[1], { file: absolute, name });
			}
		}
	};
	walk(path.resolve(ROOT, "lib"), ".js");
	walk(TYPES_DIRECTORY, ".ts");
	return published;
};

const findDeclaringModules = () => {
	/** @type {Map<string, string>} */
	const declaring = new Map();
	/**
	 * @param {string} directory the directory to read
	 * @returns {void}
	 */
	const walk = (directory) => {
		for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
			const absolute = path.resolve(directory, entry.name);
			if (entry.isDirectory()) {
				walk(absolute);
			} else if (entry.name.endsWith(".js")) {
				const text = fs.readFileSync(absolute, "utf8");
				if (!text.includes("@schema ")) continue;
				for (const [, named] of text.matchAll(/@schema[ \t]+([\w/-]+)/g)) {
					declaring.set(named, absolute);
				}
			}
		}
	};
	walk(path.resolve(ROOT, "lib"));
	return declaring;
};

const main = async () => {
	const schemaFiles = findSchemas(SCHEMAS_DIRECTORY);
	/** @type {Map<string, string>} */
	const sourceOf = new Map();

	const declaredInLib = findDeclaringModules();
	// The schema each module declares, keyed the way a re-export names the module.
	/** @type {Map<string, string>} */
	const schemaOf = new Map(
		[...declaredInLib].map(([named, file]) => [
			file.replace(/\.js$/, ""),
			named
		])
	);
	const published = findPublishedSchemas();
	/** @type {Map<string, Schema>} */
	const referenced = new Map();
	for (const schemaFile of schemaFiles) {
		const name = path
			.relative(SCHEMAS_DIRECTORY, schemaFile)
			.replace(/\.json$/, "")
			.split(path.sep)
			.join("/");
		// WHY: a schema that is nothing but a reference to a definition of another
		// one is said where that definition is, as an `@publishes` tag.
		const says = published.get(name);
		if (says) {
			const host = says.file.endsWith(".js")
				? /** @type {string} */ (schemaOf.get(says.file.replace(/\.js$/, "")))
				: path
						.relative(TYPES_DIRECTORY, says.file)
						.replace(/\.ts$/, "")
						.split(path.sep)
						.join("/");
			const from = path.posix.dirname(name);
			const to = path.posix.relative(from === "." ? "" : from, host);
			referenced.set(schemaFile, {
				$ref: `${to.startsWith(".") ? to : `./${to}`}.json#/definitions/${says.name}`
			});
			continue;
		}
		// WHY: a plugin declares its own options beside the code that reads them;
		// what has not moved there yet is still read from `declarations/`.
		const target =
			declaredInLib.get(name) || path.resolve(TYPES_DIRECTORY, `${name}.ts`);
		if (!fs.existsSync(target)) {
			throw new Error(`${name} declares no options in lib/`);
		}
		sourceOf.set(target, schemaFile);
	}

	let matching = 0;
	let identical = 0;
	/** @type {string[]} */
	const failures = [];
	/** @type {string[]} */
	const reordered = [];

	/**
	 * Holds one derived schema against the committed one.
	 * @param {string} schemaFile the committed schema
	 * @param {SchemaPart} generated what its source derives
	 * @returns {Promise<void>} once it has been reported, and written when asked
	 */
	const hold = async (schemaFile, generated) => {
		/** @type {Schema} */
		const committed = JSON.parse(fs.readFileSync(schemaFile, "utf8"));
		const name = path.relative(SCHEMAS_DIRECTORY, schemaFile);
		if (!deepEqual(committed, generated)) {
			const differences = findDifferences(committed, generated);
			failures.push(
				`${name}: ${differences.length} difference(s)\n${differences
					.map((difference) => `    ${difference}`)
					.join("\n")}`
			);
			return;
		}
		matching++;
		const text = await format(
			schemaFile,
			JSON.stringify(orderKeys(generated), null, 2)
		);
		if (text === fs.readFileSync(schemaFile, "utf8")) {
			identical++;
		} else {
			reordered.push(name);
		}
		if (write) writeFile(schemaFile, text);
	};

	// A schema that is only a reference to a definition of another one is said
	// where that definition is, so there is nothing of its own to read.
	for (const [schemaFile, generated] of referenced) {
		await hold(schemaFile, generated);
	}
	for (const [target, schemaFile] of sourceOf) {
		const source = /** @type {ts.SourceFile} */ (parseFile(target));
		const name = path.relative(SCHEMAS_DIRECTORY, schemaFile);
		/** @type {SchemaPart} */
		let generated;
		try {
			generated = walkSchema(typeScriptToSchema(source, schemaOf), (node) =>
				typeof node.tsType === "string"
					? {
							...node,
							tsType: repointImports(
								node.tsType,
								path.dirname(target),
								path.dirname(schemaFile)
							)
						}
					: node
			);
		} catch (err) {
			failures.push(`${name}: ${/** @type {Error} */ (err).message}`);
			continue;
		}
		await hold(schemaFile, generated);
	}

	console.log(
		`${matching} of ${referenced.size + sourceOf.size} schemas derive from their sources, ${identical} byte for byte.`
	);
	// Informational only: it reads like a failure, so only `--verbose` lists them.
	if (verbose && reordered.length > 0) {
		console.log(
			`\n${reordered.length} round-trip but are written differently:`
		);
		for (const file of reordered) console.log(`  ${file}`);
	}
	if (failures.length > 0) console.log("");
	for (const failure of failures) {
		console.log(`  ${failure}`);
	}
	if (verbose) {
		const sample = [...sourceOf.keys()][0];
		console.log(
			`\n--- ${path.relative(ROOT, sample)}\n${fs.readFileSync(sample, "utf8")}`
		);
	}
	process.exitCode = failures.length > 0 ? 1 : 0;
};

main()
	.catch((/** @type {ThrownValue} */ err) => {
		console.error(err);
		process.exitCode = 1;
	})
	.finally(close);
