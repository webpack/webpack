/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

// Print `types.d.ts`, webpack's public type surface, from the types the sources
// under `lib/` declare, reading what `lib/index.js` exports.
//
//   node tooling/generate-types.js          # report whether it is stale
//   node tooling/generate-types.js --write  # write it
//
// WHY: the published types are one flat file, which `tsc` alone does not emit.

const fs = require("fs");
const path = require("path");
const prettier = require("prettier");
const {
	InternalSymbolName,
	ModifierFlags,
	NodeFlags,
	SyntaxKind,
	getJSDocCommentsAndTags,
	getJSDocTags,
	getTextOfJSDocComment
} = require("typescript/ast");
const is = require("typescript/ast/is");
const {
	getCombinedModifierFlags,
	unescapeLeadingUnderscores
} = require("typescript/ast/utils");
const { serverFS } = require("typescript/fs");
const {
	API,
	ElementFlags,
	ObjectFlags,
	Signature,
	SymbolFlags,
	TypeFlags
} = require("typescript/sync");
const argv = require("./argv");
const { openTypeScriptProjects } = require("./typescript-program");

/** @import * as ts from "typescript/ast" */
/** @import * as sync from "typescript/sync" */

/** @type {sync.Project | undefined} */
let openProject;
/** @type {sync.Checker | undefined} */
let openChecker;

/**
 * @template {ts.Node} T
 * @param {sync.NodeHandle<T> | undefined} handle a node the checker names
 * @returns {T | undefined} the node, read from the open project
 */
const resolveNode = (handle) => handle && handle.resolve(openProject);

/**
 * @param {sync.Symbol} symbol the symbol to look up
 * @returns {ts.Declaration[]} every node declaring it
 */
const getDeclarations = (symbol) => {
	/** @type {ts.Declaration[]} */
	const declarations = [];
	for (const handle of symbol.declarations) {
		const node = resolveNode(handle);
		if (node) declarations.push(node);
	}
	return declarations;
};

// The type an export of the entry file names, which the checker gives the
// declared type of the symbol without
/** @type {Map<sync.Type, sync.Symbol>} */
const exportAliasSymbols = new Map();

/**
 * @param {sync.Type} type the type
 * @returns {sync.Symbol | undefined} the alias it was named by
 */
const getAliasSymbol = (type) =>
	exportAliasSymbols.get(type) || type.getAliasSymbol();

/**
 * @param {sync.Type} type the type
 * @returns {readonly sync.Type[] | undefined} the arguments its alias was given
 */
const getAliasTypeArguments = (type) => {
	const typeArguments = type.getAliasTypeArguments();
	return typeArguments.length > 0 ? typeArguments : undefined;
};

/**
 * The checker can hand back a type parameter used inside its own declaration as
 * a copy, so two type parameters are the same when they share their symbol.
 * @param {sync.Type} type a type
 * @param {sync.Type} parameter a type parameter
 * @returns {boolean} whether `type` is that type parameter
 */
const isSameTypeParameter = (type, parameter) =>
	type === parameter ||
	((type.flags & TypeFlags.TypeParameter) !== 0 &&
		type.getSymbol() !== undefined &&
		type.getSymbol() === parameter.getSymbol());

/**
 * @param {sync.Type} type a type
 * @returns {readonly sync.Type[] | undefined} the type parameters a generic class or interface declares
 */
const getClassOrInterfaceTypeParameters = (type) => {
	if (!type.isClassOrInterface()) return undefined;
	const typeParameters = type.getTypeParameters();
	return typeParameters.length > 0 ? typeParameters : undefined;
};

/**
 * @param {sync.Type} type a type
 * @returns {boolean} whether it is a class's instance type
 */
const isClassType = (type) =>
	type.isObjectType() && (type.objectFlags & ObjectFlags.Class) !== 0;

// A `typeMapping` option renames the `symbol` type wherever it is printed
/** @type {Map<sync.Type, string>} */
const mappedIntrinsicNames = new Map();

/**
 * @param {sync.Type} type the type
 * @returns {string | undefined} the name of a built-in type, `error` for one the checker could not resolve
 */
const getIntrinsicName = (type) =>
	mappedIntrinsicNames.get(type) ||
	/** @type {sync.IntrinsicType} */ (type).intrinsicName;

// The node a type was written as, recorded by `getTypeOfSymbol` and `parseType`
/** @type {Map<sync.Type, ts.TypeNode>} */
const typeNodes = new Map();

// Ironclad's ownership aliases of `ironclad.d.ts`, `Borrowed<T>`: what a
// value's owner does with it, never part of the type webpack's users see.
const OWNERSHIP_TYPE_REGEXP =
	/\b(?:Borrowed|MutablyBorrowed|Mutable|Owned|ReferenceCounted|WeakReference|Cell|RefCell|RawPointer|Once|Move|Unsafe|CompiledAs)</g;

// `@implements {Shared}`: Ironclad's `Rc`, no interface webpack's users see.
const SHARED_IMPLEMENTS_REGEXP = /@implements\s*\{\s*Shared\s*\}/g;

/**
 * @param {string} inner an ownership alias's type arguments
 * @returns {string} the type it wraps, without a lifetime `Borrowed<T, "a">` names
 */
const withoutLifetime = (inner) => {
	let depth = 0;
	for (let index = 0; index < inner.length; index++) {
		const char = inner[index];
		if ("<({[".includes(char)) depth++;
		else if (">)}]".includes(char) && inner[index - 1] !== "=") depth--;
		else if (char === "," && depth === 0) return inner.slice(0, index);
	}
	return inner;
};

/**
 * @param {string} text a source file's text
 * @returns {string} it with each ownership alias replaced by the type it wraps
 */
const withoutOwnershipTypes = (text) => {
	text = text.replace(SHARED_IMPLEMENTS_REGEXP, "");
	if (!OWNERSHIP_TYPE_REGEXP.test(text)) return text;
	OWNERSHIP_TYPE_REGEXP.lastIndex = 0;
	let out = "";
	let kept = 0;
	for (const match of text.matchAll(OWNERSHIP_TYPE_REGEXP)) {
		/** @type {number} */
		const start = match.index;
		if (start < kept) continue;
		let depth = 0;
		let end = start + match[0].length - 1;
		for (; end < text.length; end++) {
			// An arrow's `=>` closes no type argument.
			if (text[end] === "<") {
				depth++;
			} else if (text[end] === ">" && text[end - 1] !== "=" && --depth === 0) {
				break;
			}
		}
		out += `${text.slice(kept, start)}${withoutOwnershipTypes(
			withoutLifetime(text.slice(start + match[0].length, end))
		)}`;
		kept = end + 1;
	}
	return out + text.slice(kept);
};

/** @type {Set<string> | undefined} */
let wellKnownSymbols;

/**
 * Returns the `Symbol.*` keys a declaration file can name: the unique symbols
 * the `SymbolConstructor` of TypeScript's own lib declares.
 * @param {sync.Checker} checker the type checker
 * @param {ts.Node} location any node of the program
 * @returns {Set<string>} their names, such as `iterator`
 */
const getWellKnownSymbols = (checker, location) => {
	if (wellKnownSymbols) return wellKnownSymbols;
	wellKnownSymbols = new Set();
	const symbol = checker
		.getSymbolsInScope(location, SymbolFlags.Variable)
		.find((s) => s.name === "Symbol");
	if (!symbol) return wellKnownSymbols;
	for (const property of checker.getTypeOfSymbol(symbol).getProperties()) {
		const type = checker.getTypeOfSymbol(property);
		if (type.flags & TypeFlags.UniqueESSymbol) {
			wellKnownSymbols.add(property.name);
		}
	}
	return wellKnownSymbols;
};

const {
	write: doWrite,
	verbose,
	root,
	declarations,
	types: outputFile,
	templateLiterals
} = argv;

const ROOT_PATH = path.resolve(root);

// Where the hand-written option types that are not a plugin's own live.
const DECLARATIONS_DIRECTORY = path.resolve(root, declarations);

// These recursive layouts are already generated from the parser's node table.
// Copy their declarations once rather than expanding each child union.
const TYPESCRIPT_ESTREE_DECLARATIONS = path.join(
	DECLARATIONS_DIRECTORY,
	"TypeScriptEstree.ts"
);

// A class's name qualified by its `lib/` directory (`css` + `Tokenizer` is
// `CssTokenizer`), the one `findName` tries first when the bare name clashes.
/** @type {WeakMap<string[], string>} */
const directoryQualifiedNames = new WeakMap();

/** @type {Map<string, string> | undefined} */
let declaring;

/**
 * @returns {Map<string, string>} the module under `lib/` declaring each schema
 */
const declaringModules = () => {
	if (declaring) return declaring;
	/** @type {Map<string, string>} */
	const found = new Map();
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
					found.set(named, absolute.replace(/\.js$/, ""));
				}
			}
		}
	};
	walk(path.resolve(root, "lib"));
	declaring = found;
	return found;
};

let exitCode = 0;
let hasUnresolvableTypes = false;

/** @typedef {ts.Declaration & { expression?: ts.Node }} DeclarationWithExpression */
/** @typedef {{ types?: string }} PackageJson the fields of a dependency's `package.json` read here */

const AnonymousType = "__Type";

/** @type {Record<number, string>} */
const SYNTAX_KIND_TO_NAME = {
	[SyntaxKind.ObjectLiteralExpression]: "Object",
	[SyntaxKind.TypeLiteral]: "TypeLiteral",
	[SyntaxKind.SourceFile]: "Module",
	[SyntaxKind.JSTypeAliasDeclaration]: "Object",
	[SyntaxKind.TypeAliasDeclaration]: "Alias",
	[SyntaxKind.FunctionDeclaration]: "Function",
	[SyntaxKind.FunctionExpression]: "Function",
	[SyntaxKind.ArrowFunction]: "Function",
	[SyntaxKind.FunctionType]: "Function",
	[SyntaxKind.MethodDeclaration]: "Method",
	[SyntaxKind.MethodSignature]: "Method",
	[SyntaxKind.EnumDeclaration]: "Enum",
	[SyntaxKind.ClassDeclaration]: "Class",
	[SyntaxKind.ClassExpression]: "Class",
	[SyntaxKind.InterfaceDeclaration]: "Interface"
};

const IDENTIFIER_NAME_REPLACE_REGEX = /^([^a-zA-Z$_])/;
const IDENTIFIER_ALPHA_NUMERIC_NAME_REPLACE_REGEX = /[^a-zA-Z0-9$]+/g;
/**
 * @param {string} str the name to sanitize
 * @returns {string} the name as a valid identifier
 */
const toIdentifier = (str) =>
	str
		.replace(IDENTIFIER_NAME_REPLACE_REGEX, "_$1")
		.replace(IDENTIFIER_ALPHA_NUMERIC_NAME_REPLACE_REGEX, "_");

/**
 * @param {string[]} list the identifier parts
 * @returns {string} the parts joined into one camel-cased identifier
 */
const joinIdentifier = (list) => {
	const str = list.join("_");
	return str.replace(
		/([^_])_+(.|$)/g,
		/**
		 * @param {string} m the whole match
		 * @param {string} a the character before the underscores
		 * @param {string} b the character after them
		 * @returns {string} the two characters joined
		 */
		(m, a, b) => (a !== a.toLowerCase() ? `${a}_${b}` : a + b.toUpperCase())
	);
};

/**
 * @template T
 * @param {Iterable<T>[]} iterable the lists to concatenate
 * @returns {T[]} every item of every list
 */
const flatten = (iterable) => {
	/** @type {T[]} */
	const array = [];
	for (const list of iterable) {
		array.push(...list);
	}
	return array;
};

/**
 * @param {string} str the text to quote
 * @returns {string} the text with every regexp metacharacter escaped
 */
const quoteMeta = (str) => str.replace(/[-[\]\\/{}()*+?.^$|]/g, "\\$&");

/** @typedef {string | number | boolean | sync.Type | undefined} HashPart */
/** @typedef {HashPart | MergedType} TupleElement */

/**
 * Every distinct tuple element, numbered, so a tuple can be a string key: a
 * `Map` compares an array key by identity, not by what the array holds.
 * @type {Map<TupleElement, number>}
 */
const tupleElements = new Map();

/**
 * @param {TupleElement} element a tuple element
 * @returns {number} its number, the same for the same element
 */
const tupleElementId = (element) => {
	let id = tupleElements.get(element);
	if (id === undefined) {
		id = tupleElements.size;
		tupleElements.set(element, id);
	}
	return id;
};

/**
 * @param {TupleElement[]} tuple the key tuple
 * @returns {string} a key equal for equal elements in equal order
 */
const tupleKey = (tuple) => {
	let key = "";
	for (const element of tuple) {
		// An id holds no comma, so no two tuples share a key
		key += `${tupleElementId(element)},`;
	}
	return key;
};

/**
 * A `Map` taking a tuple of anything as its key.
 * @template V
 */
class TupleMap {
	constructor() {
		/** @type {Map<string, V | undefined>} */
		this.map = new Map();
	}

	/**
	 * @param {TupleElement[]} tuple the key tuple
	 * @returns {V | undefined} the value held for it, or `undefined`
	 */
	get(tuple) {
		return this.map.get(tupleKey(tuple));
	}

	/**
	 * @param {TupleElement[]} tuple the key tuple
	 * @returns {boolean} whether the tuple is present
	 */
	has(tuple) {
		return this.map.has(tupleKey(tuple));
	}

	/**
	 * @param {TupleElement[]} tuple the key tuple
	 * @param {V} value the value to hold for it
	 * @returns {void}
	 */
	set(tuple, value) {
		this.map.set(tupleKey(tuple), value);
	}

	/**
	 * @param {TupleElement[]} tuple the key tuple
	 * @returns {void}
	 */
	add(tuple) {
		this.map.set(tupleKey(tuple), undefined);
	}

	/**
	 * @param {TupleElement[]} tuple the key tuple
	 * @returns {void}
	 */
	delete(tuple) {
		this.map.delete(tupleKey(tuple));
	}
}

/** @typedef {{ name: string, optional: boolean, spread: boolean, documentation: string, type: sync.Type }} ParsedParameter */
/** @typedef {{ documentation: string, typeParameters?: readonly sync.Type[], args: ParsedParameter[], thisType?: sync.Type, returnType: sync.Type, abstract: boolean }} ParsedSignature */
/** @typedef {string[]} SymbolName */
/** @typedef {Map<string, { type: sync.Type, method: boolean, optional: boolean, readonly: boolean, getter: boolean, documentation: string }>} PropertiesMap */

/** @typedef {{ type: "primitive", name: string }} ParsedPrimitiveType */
/** @typedef {{ type: "typeParameter", name: string, constraint?: sync.Type, defaultValue?: sync.Type }} ParsedTypeParameterType */
/** @typedef {{ type: "tuple", typeArguments: readonly sync.Type[] }} ParsedTupleType */
/** @typedef {{ type: "interface", symbolName: SymbolName, subtype: "class" | "module" | "literal" | undefined, properties: PropertiesMap, constructors: ParsedSignature[], calls: ParsedSignature[], numberIndex?: sync.Type, stringIndex?: sync.Type, typeParameters?: readonly sync.Type[], baseTypes: readonly sync.Type[], documentation: string, augmentable?: boolean }} ParsedInterfaceType */
/** @typedef {{ type: "class" | "typeof class", symbolName: SymbolName, properties: PropertiesMap, staticProperties: PropertiesMap, constructors: ParsedSignature[], numberIndex?: sync.Type, stringIndex?: sync.Type, typeParameters?: readonly sync.Type[], baseType: sync.Type, correspondingType: sync.Type | undefined, documentation: string }} MergedClassType */
/** @typedef {{ type: "namespace", symbolName: SymbolName, calls: ParsedSignature[], exports: PropertiesMap }} MergedNamespaceType */
/** @typedef {{ type: "reference", target: sync.Type, typeArguments: readonly sync.Type[], typeArgumentsWithoutDefaults: readonly sync.Type[] }} ParsedReferenceType */
/** @typedef {{ type: "union", symbolName: SymbolName, types: sync.Type[], typeParameters?: readonly sync.Type[] }} ParsedUnionType */
/** @typedef {{ type: "intersection", symbolName: SymbolName, types: sync.Type[], typeParameters?: readonly sync.Type[] }} ParsedIntersectionType */
/** @typedef {{ type: "index", symbolName: SymbolName, objectType: sync.Type, indexType: sync.Type }} ParsedIndexType */
/** @typedef {{ type: "template", texts: readonly string[], types: readonly sync.Type[] }} ParsedTemplateType */
/** @typedef {{ type: "import", symbolName: SymbolName, exportName: string, from: string, isValue: boolean }} ParsedImportType */
/** @typedef {{ type: "symbol", symbolName: SymbolName }} ParsedSymbolType */
/** @typedef {{ type: "keyof", target: sync.Type }} ParsedKeyofType */
/** @typedef {{ type: "conditional", symbolName: SymbolName, checkType: sync.Type, extendsType: sync.Type, trueType: sync.Type, falseType: sync.Type, typeParameters?: readonly sync.Type[] }} ParsedConditionalType */
/** @typedef {ParsedPrimitiveType | ParsedTypeParameterType | ParsedTupleType | ParsedInterfaceType | ParsedReferenceType | ParsedUnionType | ParsedIntersectionType | ParsedIndexType | ParsedTemplateType | ParsedImportType | ParsedSymbolType | ParsedConditionalType | ParsedKeyofType} ParsedType */
/** @typedef {ParsedType | MergedClassType | MergedNamespaceType} MergedType */

/**
 * @param {ts.SourceFile | undefined} source the file to test
 * @returns {sync.Symbol | undefined} its module's symbol, none for a script
 */
const getModuleSymbol = (source) =>
	source && /** @type {sync.Checker} */ (openChecker).getSymbolOfNode(source);

/**
 * @param {ts.SourceFile | undefined} source the file to test
 * @returns {boolean} true when the file is a module
 */
const isSourceFileModule = (source) => Boolean(getModuleSymbol(source));

/**
 * @param {ts.SourceFile} source a script, which declares into the global scope
 * @returns {Set<sync.Symbol>} the symbols its statements declare there
 */
const getScriptDeclarations = (source) => {
	const checker = /** @type {sync.Checker} */ (openChecker);
	/** @type {Set<sync.Symbol>} */
	const symbols = new Set();
	for (const statement of source.statements) {
		const declarations = is.isVariableStatement(statement)
			? statement.declarationList.declarations
			: [statement];
		for (const declaration of declarations) {
			const symbol = checker.getSymbolOfNode(declaration);
			if (symbol) symbols.add(symbol);
		}
	}
	return symbols;
};

/**
 * @param {sync.Symbol} symbol the symbol to name
 * @returns {string} the symbol's name, prefixed by every enclosing one
 */
const getFullEscapedName = (symbol) => {
	let current = symbol;
	/** @type {string} */
	let name = current.escapedName;
	let parent = current.getParent();
	while (parent) {
		current = parent;
		if (
			current.escapedName === undefined ||
			current.escapedName === "__global"
		) {
			break;
		}
		name = `${current.escapedName}.${name}`;
		parent = current.getParent();
	}
	return name;
};

/**
 * @param {sync.Symbol} symbol symbol
 * @returns {string} location of the symbol for error messages
 */
const getSymbolLocation = (symbol) => {
	const decl = getDeclarations(symbol)[0];
	if (!decl) return "<unknown location>";
	const source = decl.getSourceFile();
	const { line, character } = source.getLineAndCharacterOfPosition(
		decl.getStart()
	);
	return `${source.fileName} (${line + 1},${character + 1})`;
};

/**
 * Renders a documentation block onto one line, for a place that has no
 * line of its own — an export specifier inside `export { … }`.
 * @param {string} documentation a block from `getDocumentation`
 * @returns {string} the same content as a one-line block comment
 */
const toInlineDocumentation = (documentation) => {
	const content = documentation
		.split("\n")
		.map((line) => line.replace(/^\s*\/?\*+\/?/, "").trim())
		.filter(Boolean)
		.join(" ");
	return `/** ${content} */ `;
};

/**
 * @param {ts.SourceFile} sourceFile the file to test
 * @returns {boolean} true when it comes from node_modules
 */
const isNodeModulesSource = (sourceFile) =>
	sourceFile.isDeclarationFile &&
	sourceFile.fileName.slice(ROOT_PATH.length + 1).startsWith("node_modules/");

/**
 * @param {sync.Program} program the program the file was read into
 * @param {ts.SourceFile} sourceFile the file to look up
 * @returns {ts.SourceFile | undefined} the package's own type declarations
 */
const getRootPackage = (program, sourceFile) => {
	const match = /^(node_modules\/(@[^/]+\/)?[^/]+)/.exec(
		sourceFile.fileName.slice(ROOT_PATH.length + 1)
	);
	if (!match) return undefined;

	/** @type {PackageJson} */
	const pkg = require(`${ROOT_PATH}/${match[1]}/package.json`);

	const types = pkg.types || "index.d.ts";
	return program.getSourceFile(`${ROOT_PATH}/${match[1]}/${types}`);
};

/**
 * @param {string} name the type name to test
 * @returns {boolean} true when it is one of the typed array types
 */
const isArrayBufferLike = (name) =>
	[
		"Uint8Array",
		"Uint8ClampedArray",
		"Uint16Array",
		"Uint32Array",
		"Int8Array",
		"Int16Array",
		"Int32Array",
		"BigUint64Array",
		"BigInt64Array",
		"Float16Array",
		"Float32Array",
		"Float64Array",
		"DataView",
		"Buffer"
	].includes(name);

/**
 * @param {MergedType} parsed the parsed type
 * @returns {boolean} true when it is a bare call signature
 */
const isSimpleFunction = (parsed) =>
	parsed.type === "interface" &&
	parsed.properties.size === 0 &&
	parsed.constructors.length === 0 &&
	parsed.calls.length === 1 &&
	(!parsed.typeParameters || parsed.typeParameters.length === 0);

/**
 * @param {MergedType} parsed the parsed type
 * @returns {boolean} true when it is one abstract construct signature, which only a type alias can express
 */
const isAbstractConstructor = (parsed) =>
	parsed.type === "interface" &&
	parsed.properties.size === 0 &&
	parsed.calls.length === 0 &&
	parsed.constructors.length === 1 &&
	parsed.constructors[0].abstract &&
	!parsed.numberIndex &&
	!parsed.stringIndex &&
	parsed.baseTypes.length === 0;

/**
 * @param {string} prefix what kind of signature it is
 * @param {ParsedSignature} signature the signature to hash
 * @param {number} index its position among the type's signatures
 * @returns {HashPart[]} the hash parts
 */
const getSigHash = (prefix, signature, index) => {
	const { args, returnType, typeParameters, documentation } = signature;
	/** @type {Map<HashPart, number>} */
	const typeParametersMap = new Map(
		typeParameters && typeParameters.map((t, i) => [t, i])
	);
	return [
		"args",
		...flatten(
			args.map((arg) => [
				arg.name,
				arg.optional,
				arg.spread,
				arg.type,
				arg.documentation
			])
		),
		"return",
		returnType,
		"typeParameters",
		typeParameters ? typeParameters.length : 0,
		"documentation",
		documentation
	].map((item) => {
		const x = typeParametersMap.get(item);
		return x === undefined ? item : `${prefix}${index}_${x}`;
	});
};

/**
 * @param {MergedType} parsed type
 * @returns {HashPart[] | undefined} hash
 */
const getTypeHash = (parsed) => {
	switch (parsed.type) {
		case "primitive": {
			return [parsed.type, parsed.name];
		}
		case "typeParameter": {
			return [parsed.type, parsed.name, parsed.constraint, parsed.defaultValue];
		}
		case "template": {
			return [parsed.type, ...parsed.texts, ...parsed.types];
		}
		case "reference": {
			const { target, typeArgumentsWithoutDefaults } = parsed;
			if (typeArgumentsWithoutDefaults.length === 0) return undefined;
			return [parsed.type, target, ...typeArgumentsWithoutDefaults];
		}
		case "index": {
			const { objectType, indexType } = parsed;
			return [parsed.type, objectType, indexType];
		}
		case "union":
		case "intersection": {
			const { symbolName, types, typeParameters } = parsed;
			/** @type {Map<HashPart, number>} */
			const typeParametersMap = new Map(
				typeParameters && typeParameters.map((t, i) => [t, i])
			);
			return [
				parsed.type,
				symbolName[0],
				typeParameters ? typeParameters.length : 0,
				...types
			].map((item) => {
				const x = typeParametersMap.get(item);
				return x === undefined ? item : x;
			});
		}
		case "conditional": {
			const { symbolName, checkType, extendsType, trueType, falseType } =
				parsed;
			return [
				parsed.type,
				symbolName[0],
				checkType,
				extendsType,
				trueType,
				falseType
			];
		}
		case "interface": {
			const {
				symbolName,
				baseTypes,
				calls,
				constructors,
				properties,
				numberIndex,
				stringIndex,
				typeParameters,
				documentation
			} = parsed;
			if (
				calls.length === 0 &&
				constructors.length === 0 &&
				properties.size === 0 &&
				!numberIndex &&
				!stringIndex
			) {
				// need to have something unique
				return undefined;
			}
			const callHashes = calls.map(getSigHash.bind(null, "call"));
			if (callHashes.some((x) => !x)) return undefined;
			const constructorHashes = constructors.map(
				getSigHash.bind(null, "constructor")
			);
			if (constructorHashes.some((x) => !x)) return undefined;
			/** @type {Map<HashPart, number>} */
			const typeParametersMap = new Map(
				typeParameters && typeParameters.map((t, i) => [t, i])
			);
			return [
				parsed.type,
				symbolName[0],
				"base",
				...baseTypes,
				"calls",
				...flatten(callHashes),
				"constructors",
				...flatten(constructorHashes),
				"properties",
				...flatten(
					Array.from(properties, ([name, { type, optional }]) => [
						name,
						type,
						optional
					])
				),
				"numberIndex",
				numberIndex,
				"stringIndex",
				stringIndex,
				"typeParameters",
				typeParameters ? typeParameters.length : 0,
				"documentation",
				documentation
			].map((item) => {
				const x = typeParametersMap.get(item);
				return x === undefined ? item : x;
			});
		}
	}
	return undefined;
};

/**
 * @param {string} code the rendered type
 * @param {boolean=} optional whether it is already known to be optional
 * @returns {{ code: string, optional: boolean }} the type without its `undefined`
 */
const extractOptional = (code, optional = false) => {
	if (code.startsWith("(undefined | ")) {
		return {
			code: `(${code.slice("(undefined | ".length)}`,
			optional: true
		};
	} else if (code.endsWith(" | undefined)")) {
		return {
			code: `${code.slice(0, -" | undefined)".length)})`,
			optional: true
		};
	}
	return {
		code,
		optional
	};
};

/**
 * @typedef {object} GeneratorOptions
 * @property {Record<string, RegExp>} nameMapping preferred name per matching key
 * @property {Record<string, string>} typeMapping replacement type per matching name
 * @property {RegExp[]} exclude names to leave out
 * @property {RegExp[]} include names to keep
 */

// The tags a consumer acts on, so they are carried into the declarations
// rather than left behind in the source.
const FORWARDED_TAG_NAMES = ["since", "deprecated", "experimental"];
const FORWARDED_TAG_REGEXP = new RegExp(
	`@(?:${FORWARDED_TAG_NAMES.join("|")})\\b`
);

/**
 * @param {sync.Symbol | undefined} symbol the symbol to look up
 * @returns {ts.Declaration | undefined} the declaration it was declared by
 */
const getDeclaration = (symbol) => {
	if (!symbol) return undefined;
	const decl =
		resolveNode(symbol.valueDeclaration) || getDeclarations(symbol)[0];
	// An object type a typedef or type alias names is declared by that alias
	if (
		decl &&
		symbol.name === InternalSymbolName.Type &&
		decl.parent &&
		is.isTypeAliasDeclaration(decl.parent)
	) {
		return decl.parent;
	}
	return decl;
};

/**
 * `Class.member = function …` declares a method, though the checker flags it a
 * property as it does any other value assigned there.
 * @param {ts.Declaration | undefined} decl a member's declaration
 * @returns {boolean} whether it assigns a function to a member of a class or namespace
 */
const isAssignedFunction = (decl) => {
	if (!decl || !is.isBinaryExpression(decl)) return false;
	const { left } = decl;
	let { right } = decl;
	while (is.isParenthesizedExpression(right)) right = right.expression;
	return (
		is.isPropertyAccessExpression(left) &&
		left.expression.kind !== SyntaxKind.ThisKeyword &&
		(is.isFunctionExpression(right) || is.isArrowFunction(right))
	);
};

/**
 * The node a JavaScript parameter's `@param` tag writes its type as. The type
 * TypeScript reads stands for it, unless the tag wraps that type in a form only
 * JSDoc has, such as `{T=}`, which is then kept.
 * @param {ts.ParameterDeclaration} decl a parameter typed by JSDoc
 * @param {ts.TypeNode} written the type TypeScript reads from its tag
 * @returns {ts.TypeNode | undefined} the node, none without a typed tag
 */
const getParameterTypeNode = (decl, written) => {
	/** @type {ts.TypeNode | undefined} */
	let tagged;
	for (const tag of getJSDocTags(decl)) {
		if (
			is.isJSDocParameterTag(tag) &&
			tag.typeExpression &&
			is.isJSDocTypeExpression(tag.typeExpression)
		) {
			tagged = tag.typeExpression.type;
		}
	}
	if (!tagged) return undefined;
	return tagged.kind === written.kind ? written : tagged;
};

/**
 * An alias whose typedef carries `@internal` is written as `any`, so a module
 * can type its internals precisely without publishing those types.
 * @param {sync.Symbol} symbol the alias symbol
 * @returns {boolean} whether its declaration is tagged `@internal`
 */
const isInternalAlias = (symbol) => {
	const decl = getDeclaration(symbol);
	if (!decl) return false;
	return getJSDocTags(decl).some((tag) => tag.tagName.text === "internal");
};

/**
 * A type whose typedef carries `@augmentable` is declared as an exported
 * interface of the entry namespace, so users can extend it by declaration merging.
 * @param {sync.Symbol | undefined} symbol the type's symbol or alias symbol
 * @returns {boolean} whether its declaring JSDoc block is tagged `@augmentable`
 */
const isAugmentable = (symbol) => {
	const decl = getDeclaration(symbol);
	if (!decl) return false;
	return getJSDocTags(decl).some((tag) => tag.tagName.text === "augmentable");
};

/**
 * @param {sync.Symbol | undefined} symbol a type's alias symbol
 * @returns {ts.IndexedAccessTypeNode | undefined} the `T[keyof T]` its typedef names, `T` being augmentable
 */
const getAugmentableIndexedAccess = (symbol) => {
	const decl = getDeclaration(symbol);
	if (!decl || decl.kind !== SyntaxKind.JSTypeAliasDeclaration) return;
	const node = /** @type {ts.TypeAliasDeclaration} */ (decl).type;
	if (!is.isIndexedAccessTypeNode(node)) return;
	const { objectType, indexType } = node;
	if (
		!is.isTypeReferenceNode(objectType) ||
		!is.isTypeOperatorNode(indexType) ||
		indexType.operator !== SyntaxKind.KeyOfKeyword
	) {
		return;
	}
	return node;
};

/**
 * @param {sync.Type} type a member of a union as written
 * @returns {boolean} whether it is, or is a union naming, an alias of `T[keyof T]` over an augmentable `T`
 */
const namesAugmentableIndex = (type) => {
	if (getAugmentableIndexedAccess(getAliasSymbol(type))) return true;
	const origin = type.isUnionType() ? type.getOrigin() : undefined;
	return Boolean(
		origin &&
		origin.isUnionType() &&
		origin.getTypes().some(namesAugmentableIndex)
	);
};

/**
 * @param {sync.Checker} checker the type checker
 * @param {readonly sync.Type[] | undefined} typeParameters a signature's type parameters
 * @returns {readonly sync.Type[] | undefined} those a declaration still names, the internal ones being erased
 */
const publicTypeParameters = (checker, typeParameters) => {
	if (!typeParameters) return undefined;
	const kept = typeParameters.filter(
		(type) => !isInternalTypeParameter(checker, type)
	);
	return kept.length > 0 ? kept : undefined;
};

/**
 * @param {sync.Checker} checker the type checker
 * @param {ts.TypeNode | undefined} node a written type
 * @returns {boolean} whether it names only `@internal` aliases, `null`, `undefined` and arrays of them
 */
const isInternalTypeNode = (checker, node) => {
	if (!node) return false;
	if (
		is.isParenthesizedTypeNode(node) ||
		is.isJSDocOptionalType(node) ||
		is.isJSDocNullableType(node)
	) {
		return isInternalTypeNode(checker, node.type);
	}
	if (is.isArrayTypeNode(node)) {
		return isInternalTypeNode(checker, node.elementType);
	}
	if (is.isUnionTypeNode(node)) {
		const named = node.types.filter(
			(member) =>
				!(
					is.isLiteralTypeNode(member) &&
					member.literal.kind === SyntaxKind.NullKeyword
				) && member.kind !== SyntaxKind.UndefinedKeyword
		);
		return (
			named.length > 0 &&
			named.every((member) => isInternalTypeNode(checker, member))
		);
	}
	if (is.isTypeReferenceNode(node)) {
		const symbol = checker.getSymbolAtLocation(node.typeName);
		return Boolean(symbol && isInternalAlias(symbol));
	}
	return false;
};

/**
 * @param {sync.Checker} checker the type checker
 * @param {sync.Type} type a type
 * @returns {boolean} whether it is a type parameter bound by an `@internal` type, which declarations drop
 */
const isInternalTypeParameter = (checker, type) => {
	if ((type.flags & TypeFlags.TypeParameter) === 0) return false;
	const constraint = checker.getBaseConstraintOfType(type);
	if (constraint && isInternalType(checker, constraint)) return true;
	const decl = getDeclaration(type.getSymbol());
	if (!decl || !is.isTypeParameterDeclaration(decl)) return false;
	const tag = decl.parent;
	return isInternalTypeNode(
		checker,
		is.isJSDocTemplateTag(tag) && tag.constraint
			? /** @type {ts.JSDocTypeExpression} */ (tag.constraint).type
			: decl.constraint
	);
};

/**
 * A type parameter's constraint. `getConstraint` gives the base one, none for
 * `R extends C` where `C` has none, so `C` is then taken as declared; else its
 * constraint is kept, instantiated where the declaration is used as another.
 * @param {sync.Checker} checker the type checker
 * @param {sync.Type} type a type parameter
 * @returns {sync.Type | undefined} its constraint
 */
const declaredConstraint = (checker, type) => {
	const constraint = checker.getBaseConstraintOfType(type);
	if (constraint) return constraint;
	const decl = getDeclaration(type.getSymbol());
	const node =
		decl && is.isTypeParameterDeclaration(decl) ? decl.constraint : undefined;
	if (node) {
		const declared = checker.getTypeFromTypeNode(node);
		if (declared.flags & TypeFlags.TypeParameter) return declared;
	}
	return undefined;
};

/**
 * A dropped type parameter is written as its constraint, widened from
 * literals, so `T extends "a" | "b"` reads `string`.
 * @param {sync.Checker} checker the type checker
 * @param {sync.Type} type a type parameter `isInternalTypeParameter` accepts
 * @returns {sync.Type} the type written in its place
 */
const eraseTypeParameter = (checker, type) =>
	checker.getBaseTypeOfLiteralType(
		/** @type {sync.Type} */ (checker.getBaseConstraintOfType(type))
	);

/**
 * @param {sync.Checker} checker the type checker
 * @param {sync.Type} type a type
 * @returns {boolean} whether it is written as `any` for being internal: an `@internal` alias, a union of them with `null` or `undefined`, or a dropped type parameter whose constraint is one
 */
const isInternalType = (checker, type) => {
	const aliasSymbol = getAliasSymbol(type);
	if (aliasSymbol && isInternalAlias(aliasSymbol)) return true;
	if ((type.flags & TypeFlags.TypeParameter) !== 0) {
		return (
			isInternalTypeParameter(checker, type) &&
			isInternalType(checker, eraseTypeParameter(checker, type))
		);
	}
	if (type.isUnionType()) {
		const named = type
			.getTypes()
			.filter(
				(member) =>
					(member.flags & (TypeFlags.Null | TypeFlags.Undefined)) === 0
			);
		return (
			named.length > 0 &&
			named.every((member) => isInternalType(checker, member))
		);
	}
	return false;
};

/**
 * @returns {GeneratorOptions} what `generate-types-config.js` says, defaulted
 */
const readGeneratorOptions = () => {
	/** @type {GeneratorOptions} */
	const options = {
		nameMapping: {},
		typeMapping: {},
		exclude: [],
		include: []
	};
	try {
		Object.assign(
			options,
			require(path.resolve(ROOT_PATH, "generate-types-config.js"))
		);
	} catch (err) {
		if (verbose) {
			console.log(`Can't read config file: ${err}`);
		}
	}
	return options;
};

/**
 * Reads every type the entry file exposes, and everything those reach, into the
 * shape the passes after this one work on.
 * @param {object} context the program to read
 * @param {sync.Program} context.program the program holding the sources
 * @param {sync.Checker} context.checker the program's type checker
 * @param {GeneratorOptions} context.options the generator's own options
 * @returns {{ typeReferencedBy: Map<sync.Type, Set<sync.Type>>, exposedType: sync.Type | undefined, typeExports: Map<string, sync.Type>, parsedCollectedTypes: Map<sync.Type, MergedType>, typeUsedAsArgument: Set<sync.Type>, typeUsedAsBaseType: Set<sync.Type>, typeUsedAsConstructedValue: Set<sync.Type>, typeUsedAsReturnValue: Set<sync.Type>, typeUsedAsTypeArgument: Set<sync.Type> }} every type, parsed, and how each is used
 */
const collectTypes = ({ program, checker, options }) => {
	const exposedFiles = ["lib/index.js"];

	/** @type {Set<sync.Type>} */
	const collectedTypes = new Set();
	/** @type {Map<sync.Type, { source: ts.SourceFile, symbol?: sync.Symbol, name?: string }>} */
	const typeNameHints = new Map();
	/** @type {Map<sync.Type, Set<sync.Type>>} */
	const typeReferencedBy = new Map();

	/**
	 * @param {sync.Type | undefined} from source type
	 * @param {sync.Type} type type
	 * @param {ts.SourceFile=} source source file
	 * @param {sync.Symbol=} symbol declaration symbol
	 * @param {string=} name name hint
	 * @returns {void}
	 */
	const captureType = (from, type, source, symbol, name) => {
		if (from) {
			const set = typeReferencedBy.get(type);
			if (set === undefined) {
				typeReferencedBy.set(type, new Set([from]));
			} else {
				set.add(from);
			}
		}
		if (typeNameHints.has(type)) return;
		collectedTypes.add(type);
		const hint = typeNameHints.get(type);
		if (!hint) return;
		typeNameHints.set(type, {
			source: source || hint.source,
			symbol: symbol || hint.symbol,
			name: name || hint.name
		});
	};

	/**
	 * @param {ts.SourceFile} source source file
	 * @returns {sync.Type} the type
	 */
	const getTypeOfSourceFile = (source) => {
		const moduleSymbol = getModuleSymbol(source);
		if (moduleSymbol) {
			return checker.getTypeOfSymbolAtLocation(moduleSymbol, source);
		}
		throw new Error("Not a module");
	};

	/**
	 * @param {ts.SourceFile} source source file
	 * @returns {Map<string, sync.Type>} type exports
	 */
	const getTypeExportsOfSourceFile = (source) => {
		/** @type {Map<string, sync.Type>} */
		const map = new Map();
		const moduleSymbol = getModuleSymbol(source);
		if (moduleSymbol) {
			for (const [name, symbol] of moduleSymbol.getExports()) {
				if (name === InternalSymbolName.ExportEquals) continue;
				const exportName = unescapeLeadingUnderscores(name);
				if (exportName.startsWith("_")) continue;
				const type = checker.getDeclaredTypeOfSymbol(symbol);
				if (type.flags & TypeFlags.Any) continue;
				exportAliasSymbols.set(type, symbol);
				map.set(exportName, type);
			}
			return map;
		}
		throw new Error("Not a module");
	};

	/**
	 * Records the node a type was written as, unless the type is an instantiation of it.
	 * @param {sync.Type} type the type
	 * @param {ts.TypeNode} node the node it was written as
	 */
	const setTypeNode = (type, node) => {
		// WHY: a parameter of an instantiated signature keeps the generic
		// declaration, so its `Head<T>` would print in place of the `Buffer` it
		// resolved to, and on every other place `Buffer` appears.
		if (checker.getTypeAtLocation(node) === type) typeNodes.set(type, node);
	};

	/**
	 * @param {sync.Symbol} symbol the symbol to resolve
	 * @param {boolean} isValue whether the value side is wanted
	 * @param {boolean=} reportUnresolvable whether to report a failure
	 * @returns {sync.Type | undefined} the resolved type
	 */
	const getTypeOfSymbol = (symbol, isValue, reportUnresolvable = true) => {
		/** @type {ts.Declaration | undefined} */
		let decl;
		/** @type {sync.Type | undefined} */
		let errorType;
		const type = (() => {
			let type;
			if (!isValue) {
				type = checker.getDeclaredTypeOfSymbol(symbol);
				if (type && getIntrinsicName(type) !== "error") {
					return type;
				}
				errorType = errorType || type;
			}
			decl = getDeclarations(symbol)[0];
			// A mapped type's property has no declaration to read a type at.
			if (!decl) return checker.getTypeOfSymbol(symbol);
			type = checker.getTypeOfSymbol(symbol);
			if (type && getIntrinsicName(type) !== "error") {
				return type;
			}
			errorType = errorType || type;
			type = checker.getTypeAtLocation(decl);
			if (type && getIntrinsicName(type) !== "error") {
				return type;
			}
			errorType = errorType || type;
		})();
		if (!type) {
			if (reportUnresolvable) {
				// Reporting every unresolvable symbol beats failing on the first, so
				// continue with the error type and bail out before writing.
				hasUnresolvableTypes = true;
				console.error(
					`${getSymbolLocation(symbol)}: Unable to resolve the type of "${
						symbol.name
					}".`
				);
			}
			return errorType || checker.getDeclaredTypeOfSymbol(symbol);
		}
		if (type && decl) {
			// Learn about type nodes
			const written = /** @type {{ type?: ts.TypeNode }} */ (decl).type;
			const fromJSDoc =
				written !== undefined && (written.flags & NodeFlags.Reparsed) !== 0;
			if (
				written &&
				!fromJSDoc &&
				((decl.kind === SyntaxKind.TypeAliasDeclaration &&
					!(/** @type {ts.TypeAliasDeclaration} */ (decl).typeParameters)) ||
					(is.isParameterDeclaration(decl) && !decl.questionToken))
			) {
				setTypeNode(type, written);
			}
			const tagged =
				written && fromJSDoc && is.isParameterDeclaration(decl)
					? getParameterTypeNode(decl, written)
					: undefined;
			if (tagged) setTypeNode(type, tagged);
		}
		return type;
	};

	/**
	 * @param {ts.SourceFile} source source file
	 * @returns {Map<sync.Symbol, string>} exposed symbols with their names
	 */
	const getExportsOfSourceFile = (source) => {
		// TODO caching
		/** @type Map<sync.Symbol, string> */
		const map = new Map();
		const moduleSymbol = getModuleSymbol(source);
		if (moduleSymbol) {
			for (const [name, symbol] of moduleSymbol.getExports()) {
				map.set(symbol, unescapeLeadingUnderscores(name));
			}
		} else {
			for (const symbol of getScriptDeclarations(source)) {
				// An escaped name is kept escaped here, as a script's own names are
				map.set(symbol, symbol.escapedName);
			}
		}
		// Expand namespaces
		for (const [symbol, namespaceName] of map) {
			const flags = symbol.flags;
			if (
				flags & SymbolFlags.NamespaceModule ||
				flags & SymbolFlags.ValueModule
			) {
				for (const [name, exportedSymbol] of symbol.getExports()) {
					map.set(
						exportedSymbol,
						`${namespaceName}.${unescapeLeadingUnderscores(name)}`
					);
				}
			}
		}
		// Expand references
		for (const [symbol, name] of map) {
			/** @type {DeclarationWithExpression | undefined} */
			const decl = getDeclaration(symbol);
			if (decl && decl.expression) {
				const type = checker.getTypeAtLocation(decl.expression);
				const typeSymbol = type && type.getSymbol();
				if (typeSymbol && !map.has(typeSymbol)) {
					map.set(typeSymbol, name);
				}
			}
		}
		return map;
	};

	/** @type {sync.Type | undefined} */
	let exposedType;
	/** @type {Map<string, sync.Type>} */
	const typeExports = new Map();

	for (const exposedFile of exposedFiles) {
		const exposedSource = program.getSourceFile(
			path.resolve(ROOT_PATH, exposedFile)
		);
		if (!exposedSource) {
			console.error(
				`No source found for ${exposedFile}. These files are available:`
			);
			for (const fileName of program.getSourceFileNames()) {
				console.error(` - ${fileName}`);
			}
			continue;
		}

		const type = getTypeOfSourceFile(exposedSource);
		if (type && !exposedType) {
			captureType(undefined, type, exposedSource);
			exposedType = type;
		}

		for (const [name, type] of getTypeExportsOfSourceFile(exposedSource)) {
			captureType(undefined, type, exposedSource);
			typeExports.set(name, type);
		}
	}

	/**
	 * @param {string} name the name to test
	 * @returns {boolean} true when the name is excluded by the options
	 */
	const isExcluded = (name) =>
		options.exclude.some((/** @type {RegExp} */ e) => e.test(name));
	/**
	 * @param {string} name the name to test
	 * @returns {boolean} true when the name is included by the options
	 */
	const isIncluded = (name) =>
		options.include.some((/** @type {RegExp} */ e) => e.test(name));

	/**
	 * @param {sync.Type} type the type
	 * @param {string[]=} suffix additional suffix
	 * @returns {string[]} name of the symbol
	 */
	const parseName = (type, suffix = []) => {
		if (type === exposedType) return ["exports"];
		const symbol = type.getSymbol();
		const aliasSymbol = getAliasSymbol(type);
		/**
		 * @param {sync.Symbol | undefined} symbol the symbol to name
		 * @returns {string | undefined} its identifier, when it has one
		 */
		const getName = (symbol) => {
			if (!symbol) return undefined;
			if (symbol.flags & SymbolFlags.ValueModule) return sourceFile;
			const name = symbol.name;
			return name &&
				name !== InternalSymbolName.Type &&
				name !== InternalSymbolName.Object
				? toIdentifier(name)
				: undefined;
		};
		const valueDeclaration =
			getDeclaration(symbol) || getDeclaration(aliasSymbol) || undefined;
		const sourceFile =
			valueDeclaration &&
			toIdentifier(
				valueDeclaration
					.getSourceFile()
					.fileName.slice(ROOT_PATH.length + 1)
					.replace(/^.*\/(?!index)/, "")
					.replace(/^lib\./, "")
					.replace(/\.(js|(d\.)?ts)$/, "")
			);
		const syntaxType =
			valueDeclaration &&
			(SYNTAX_KIND_TO_NAME[valueDeclaration.kind] ||
				`Kind${valueDeclaration.kind}_`);
		const name1 = getName(symbol);
		const name2 = getName(aliasSymbol);
		const result = [name1, name2, ...suffix, sourceFile, syntaxType];
		if (!name1 && !name2) {
			result.unshift(AnonymousType);
		}
		const symbolName = [...new Set(result.filter((x) => x !== undefined))];
		if (
			name1 &&
			valueDeclaration &&
			valueDeclaration.kind === SyntaxKind.ClassDeclaration
		) {
			const parts = path
				.relative(ROOT_PATH, valueDeclaration.getSourceFile().fileName)
				.split(path.sep);
			if (parts.length > 2 && parts[0] === "lib") {
				const directory = parts[parts.length - 2]
					.split(/[^A-Za-z0-9]+/)
					.map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
					.join("");
				directoryQualifiedNames.set(symbolName, `${directory}${name1}`);
			}
		}
		return symbolName;
	};

	// WHY: a schema property written as a bare `$ref` says what its target says,
	// so a property named by a schema type shows that type's description where it
	// has none of its own. Only the schema sources count: elsewhere a property
	// named by a type says something else than the type does.
	const schemaSources = new Set([
		DECLARATIONS_DIRECTORY,
		...[...declaringModules().values()].map((one) => `${one}.js`)
	]);

	/**
	 * @param {sync.Symbol} prop the property to read the written type of
	 * @returns {sync.Symbol | undefined} the schema type it names, when it names one
	 */
	const schemaAlias = (prop) => {
		const declaration = getDeclarations(prop)[0];
		const written =
			declaration &&
			(is.isPropertySignatureDeclaration(declaration) ||
				is.isPropertyDeclaration(declaration)) &&
			declaration.type;
		if (!written || !is.isTypeReferenceNode(written)) return undefined;
		const alias = checker.getSymbolAtLocation(written.typeName);
		const declared = alias && getDeclarations(alias)[0];
		if (!declared) return undefined;
		const file = declared.getSourceFile().fileName;
		const fromSchemaSource = [...schemaSources].some(
			(source) => file === source || file.startsWith(`${source}${path.sep}`)
		);
		return fromSchemaSource ? alias : undefined;
	};

	/**
	 * A `@typedef {object}` declares its type with `@property` tags, and a JSDoc
	 * block attaches to the statement after it — so TypeScript documents that
	 * symbol with the next statement's comment, which says nothing about the type.
	 * The block the typedef is written in is the one that describes it.
	 * @param {sync.Symbol} symbol the symbol a type was read from
	 * @returns {ts.JSDoc | undefined} the block it was declared in, when it is one
	 */
	const declaringJsDoc = (symbol) => {
		const declaration = getDeclarations(symbol)[0];
		if (
			!declaration ||
			declaration.kind !== SyntaxKind.TypeLiteral ||
			(declaration.flags & NodeFlags.Reparsed) === 0
		) {
			return undefined;
		}
		const host = declaration.parent;
		const name = /** @type {{ name?: ts.Node }} */ (host).name;
		const hostName = name && is.isIdentifier(name) ? name.text : undefined;
		for (const tag of getJSDocTags(host)) {
			const tagName = /** @type {{ name?: ts.Node }} */ (tag).name;
			const typeExpression = /** @type {{ typeExpression?: ts.Node }} */ (tag)
				.typeExpression;
			if (
				(is.isJSDocTypedefTag(tag) || is.isJSDocParameterTag(tag)) &&
				tagName &&
				is.isIdentifier(tagName) &&
				tagName.text === hostName &&
				typeExpression &&
				is.isJSDocTypeLiteral(typeExpression) &&
				is.isJSDoc(tag.parent)
			) {
				return tag.parent;
			}
		}
		return undefined;
	};

	/**
	 * Reads the `@property` tag a reparsed property signature came from.
	 * @param {ts.Node | undefined} declaration the declaration
	 * @returns {string} the tag's text, links kept as written
	 */
	const getPropertyTagComment = (declaration) => {
		if (
			!declaration ||
			declaration.kind !== SyntaxKind.PropertySignature ||
			(declaration.flags & NodeFlags.Reparsed) === 0
		) {
			return "";
		}
		/** @type {readonly ts.Node[]} */
		let tags = [];
		for (let node = declaration.parent; node && tags.length === 0;) {
			tags = getJSDocTags(node);
			node = node.parent;
		}
		while (tags.length > 0) {
			/** @type {ts.Node[]} */
			const nested = [];
			for (const tag of tags) {
				if (tag.pos > declaration.pos || declaration.end > tag.end) continue;
				if (tag.kind === SyntaxKind.JSDocPropertyTag) {
					return (
						getTextOfJSDocComment(
							/** @type {ts.JSDocPropertyTag} */ (tag).comment
						) || ""
					);
				}
				const typeExpression = /** @type {{ typeExpression?: ts.Node }} */ (tag)
					.typeExpression;
				// WHY: the `jsdocPropertyTags` getter of this API version returns
				// the first tag alone rather than the list, so the tags are walked.
				if (typeExpression && is.isJSDocTypeLiteral(typeExpression)) {
					typeExpression.forEachChild((child) => {
						nested.push(child);
					});
				}
			}
			tags = nested;
		}
		return "";
	};

	/**
	 * Reads the `@typedef` or `@callback` tag declaring an alias: its own text, then its block's.
	 * @param {sync.Symbol} symbol the alias symbol
	 * @returns {string | undefined} the description, undefined when no such tag declares it
	 */
	const getAliasTagComment = (symbol) => {
		const declaration = getDeclarations(symbol)[0];
		if (
			!declaration ||
			declaration.kind !== SyntaxKind.JSTypeAliasDeclaration ||
			(declaration.flags & NodeFlags.Reparsed) === 0
		) {
			return undefined;
		}
		for (const tag of getJSDocTags(declaration)) {
			if (!is.isJSDocTypedefTag(tag) && !is.isJSDocCallbackTag(tag)) continue;
			const tagName = tag.name;
			if (tagName && is.isIdentifier(tagName) && tagName.text === symbol.name) {
				return [tag.comment, /** @type {ts.JSDoc} */ (tag.parent).comment]
					.map((comment) => getTextOfJSDocComment(comment))
					.filter(Boolean)
					.join("\n");
			}
		}
		return undefined;
	};

	/**
	 * @param {readonly ts.Node[]} declarations the nodes declaring something
	 * @returns {string} the descriptions of the JSDoc blocks they carry
	 */
	const getDeclarationsComment = (declarations) => {
		/** @type {string[]} */
		const comments = [];
		for (const declaration of declarations) {
			for (const node of getJSDocCommentsAndTags(declaration)) {
				if (!is.isJSDoc(node)) continue;
				// A block declaring a `@typedef` or `@callback` documents that alias,
				// unless its `@param` or `@returns` say it documents this node too.
				const tags = node.tags || [];
				if (
					tags.some(
						(tag) =>
							tag.kind === SyntaxKind.JSDocTypedefTag ||
							tag.kind === SyntaxKind.JSDocCallbackTag
					) &&
					tags.every(
						(tag) =>
							tag.kind !== SyntaxKind.JSDocParameterTag &&
							tag.kind !== SyntaxKind.JSDocReturnTag
					)
				) {
					continue;
				}
				const text = getTextOfJSDocComment(node.comment);
				if (text && !comments.includes(text)) comments.push(text);
			}
		}
		return comments.join("\n");
	};

	/**
	 * Reads the block holding the `@overload` tag a reparsed declaration came from.
	 * @param {ts.Node} declaration the reparsed overload declaration
	 * @returns {string} the block's description
	 */
	const getOverloadComment = (declaration) => {
		if ((declaration.flags & NodeFlags.Reparsed) === 0) return "";
		const { parent } = declaration;
		const siblings =
			/** @type {{ members?: readonly ts.Node[], statements?: readonly ts.Node[] }} */ (
				parent
			);
		for (const sibling of siblings.members || siblings.statements || []) {
			if ((sibling.flags & NodeFlags.Reparsed) !== 0) continue;
			for (const node of getJSDocCommentsAndTags(sibling)) {
				if (
					node.kind === SyntaxKind.JSDocOverloadTag &&
					node.pos <= declaration.pos &&
					declaration.end <= node.end
				) {
					return (
						getTextOfJSDocComment(
							/** @type {ts.JSDoc} */ (node.parent).comment
						) || ""
					);
				}
			}
		}
		return "";
	};

	/**
	 * What a signature's declaration says, as `getDocumentation` reads a symbol.
	 * @param {sync.Signature} signature the signature
	 * @returns {{ comment: string, tags: { name: string, text?: string }[] }} its description and tags
	 */
	const getSignatureDocumentation = (signature) => {
		const declaration = resolveNode(signature.declaration);
		if (!declaration) return { comment: "", tags: [] };
		return {
			comment:
				getDeclarationsComment([declaration]) ||
				getOverloadComment(declaration),
			tags: getJSDocTags(declaration).map((tag) => ({
				name: tag.tagName.text,
				text: getTextOfJSDocComment(tag.comment)
			}))
		};
	};

	/**
	 * @param {sync.Symbol | sync.Signature | undefined} symbol symbol
	 * @returns {string} documentation comment
	 */
	const getDocumentation = (symbol) => {
		if (!symbol) return "";
		/**
		 * @param {string | undefined} text the doc text
		 * @returns {string} the text normalized
		 */
		const normalizeText = (text) =>
			(text || "").replace(/\r\n?/g, "\n").replace(/\n+/g, "\n").trim();

		/** @type {string} */
		let comment;
		/** @type {readonly { name: string, text?: string }[]} */
		let jsDocTags;
		if (symbol instanceof Signature) {
			({ comment, tags: jsDocTags } = getSignatureDocumentation(symbol));
		} else {
			const block = declaringJsDoc(symbol);
			// WHY: the checker flattens `{@link x}` to `x` and describes no member
			// assigned outside its declaration (`Class.member = …`), so a node's own
			// JSDoc is read first; the checker's covers JSDoc rewritten into nodes
			// (a typedef's `@property`) and what a member inherits.
			comment = block
				? getTextOfJSDocComment(block.comment) || ""
				: getDeclarationsComment(
						getDeclarations(symbol).filter(
							(declaration) => (declaration.flags & NodeFlags.Reparsed) === 0
						)
					) ||
					getPropertyTagComment(getDeclarations(symbol)[0]) ||
					symbol.getDocumentationComment(checker);
			const aliasComment = getAliasTagComment(symbol);
			if (aliasComment !== undefined) comment = aliasComment;
			jsDocTags = block
				? (block.tags || []).map((tag) => ({
						name: tag.tagName.text,
						text: getTextOfJSDocComment(tag.comment)
					}))
				: symbol.getJsDocTags(checker);
		}
		const commentText = normalizeText(comment);
		const forwardedTags = FORWARDED_TAG_NAMES.flatMap((name) =>
			jsDocTags.filter((tag) => tag.name === name)
		);

		if (!commentText && forwardedTags.length === 0) {
			return "";
		}

		const lines = commentText ? commentText.split("\n") : [];

		for (const tag of forwardedTags) {
			const text = normalizeText(tag.text);
			if (
				text &&
				!commentText &&
				(tag.name === "deprecated" || tag.name === "experimental")
			) {
				lines.push(...text.split("\n"));
				lines.push(`@${tag.name}`);
			} else {
				lines.push(text ? `@${tag.name} ${text}` : `@${tag.name}`);
			}
		}

		return `\n/**\n${lines
			.map((line) => (line ? ` * ${line}` : " *"))
			.join("\n")}\n */\n`;
	};

	/**
	 * @param {sync.Signature} signature signature
	 * @returns {ParsedSignature} parsed signature
	 */
	const parseSignature = (signature) => {
		let canBeOptional = true;
		let rest = signature.hasRestParameter;
		/**
		 * @param {sync.Symbol} p parameter
		 * @returns {ParsedParameter} parsed
		 */
		const parseParameter = (p) => {
			const decl = getDeclaration(p);
			const paramDeclaration =
				decl && is.isParameterDeclaration(decl) ? decl : undefined;
			/** @type {ts.JSDocParameterTag | undefined} */
			let jsdocParamDeclaration;
			if (decl) {
				const jsdoc = getJSDocTags(decl);
				if (jsdoc.length > 0 && is.isJSDocParameterTag(jsdoc[0])) {
					jsdocParamDeclaration = jsdoc[0];
				}
			}
			const writtenType = paramDeclaration && paramDeclaration.type;
			let type = /** @type {sync.Type} */ (getTypeOfSymbol(p, false));
			// An array keeps its brackets: its `@internal` elements print as `any`.
			if (
				!checker.isArrayType(type) &&
				isInternalTypeNode(checker, writtenType)
			) {
				type = checker.getAnyType();
			}
			const optional = Boolean(
				canBeOptional &&
				((type.flags & TypeFlags.Any) !== 0 ||
					isInternalType(checker, type) ||
					(p.flags & SymbolFlags.Optional) !== 0 ||
					(paramDeclaration &&
						(Boolean(paramDeclaration.initializer) ||
							Boolean(paramDeclaration.questionToken))) ||
					(jsdocParamDeclaration &&
						jsdocParamDeclaration.typeExpression &&
						/** @type {ts.JSDocTypeExpression} */ (
							jsdocParamDeclaration.typeExpression
						).type.kind === SyntaxKind.JSDocOptionalType))
			);
			canBeOptional = canBeOptional && optional;
			const spread = rest;
			rest = false;
			const documentation = getDocumentation(p);
			return {
				name: p.name,
				optional,
				spread,
				documentation,
				type
			};
		};
		const params = [...signature.getParameters()];
		if (
			rest &&
			params.length > 0 &&
			params[params.length - 1].name === "args"
		) {
			const p = params[params.length - 1];
			const type = /** @type {sync.Type} */ (getTypeOfSymbol(p, false));
			if (getIntrinsicName(type) === "error") {
				// This fixes a problem that typescript adds `...args: any[]` to a signature when `arguments` as text is used in body
				params.pop();
				rest = false;
			}
		}
		const declaration = resolveNode(signature.declaration);
		let returnType = signature.getReturnType();
		const thisParameter = signature.getThisParameter();
		if (
			!checker.isArrayType(returnType) &&
			isInternalTypeNode(
				checker,
				declaration && /** @type {{ type?: ts.TypeNode }} */ (declaration).type
			)
		) {
			returnType = checker.getAnyType();
		}
		return {
			documentation: getDocumentation(signature),
			typeParameters: publicTypeParameters(
				checker,
				signature.getTypeParameters()
			),
			args: params.reverse().map(parseParameter).reverse(),
			returnType,
			thisType: thisParameter
				? getTypeOfSymbol(thisParameter, false)
				: undefined,
			abstract: Boolean(
				declaration &&
				is.isConstructorTypeNode(declaration) &&
				declaration.modifiers &&
				declaration.modifiers.some(
					(modifier) => modifier.kind === SyntaxKind.AbstractKeyword
				)
			)
		};
	};

	const { typeMapping } = options;

	/**
	 * @param {sync.Type} type type
	 * @returns {ParsedType | undefined} parsed type
	 */
	const parseType = (type) => {
		/**
		 * @param {readonly sync.Symbol[]} symbols list of symbols
		 * @param {readonly sync.Type[]=} baseTypes base types from which properties should be omitted
		 * @param {SymbolName} symbolName name
		 * @returns {PropertiesMap} map of types
		 */
		const toPropMap = (symbols, baseTypes = [], symbolName = []) => {
			/** @type {PropertiesMap} */
			const properties = new Map();
			for (const prop of symbols) {
				let name = prop.name;
				if (name === "prototype") continue;
				const nameForFilter = `${name} in ${symbolName.join(" ")}`;
				if (isExcluded(nameForFilter)) continue;
				if (
					!isIncluded(nameForFilter) &&
					name.startsWith("_") &&
					!name.startsWith("__")
				) {
					continue;
				}
				if (name.startsWith("__@") && (prop.flags & SymbolFlags.Method) === 0) {
					continue;
				}
				if (baseTypes.some((t) => t.getProperty(name))) continue;
				let modifierFlags = ModifierFlags.None;
				const innerType = getTypeOfSymbol(prop, true);
				const decl = getDeclaration(prop);
				if (decl) {
					modifierFlags = getCombinedModifierFlags(decl);
				}
				if (!innerType) continue;
				if (modifierFlags & ModifierFlags.Private) {
					continue;
				}
				const flags = isAssignedFunction(decl)
					? prop.flags | SymbolFlags.Method
					: prop.flags;
				if (name.startsWith("__@")) {
					const description = name.slice(3, name.lastIndexOf("@"));
					// Only `Symbol.*` keys can be written here; a module's own
					// symbol, such as `util.inspect.custom`, is left out.
					if (!decl || !getWellKnownSymbols(checker, decl).has(description)) {
						continue;
					}
					name = `[Symbol.${description}]`;
				} else if (!/^[_a-zA-Z$][_a-zA-Z$0-9]*$/.test(name)) {
					name = JSON.stringify(name);
				}

				let needContinue = false;

				for (const [regExp, newName] of Object.entries(typeMapping)) {
					if (new RegExp(regExp).test(nameForFilter)) {
						const newType = checker.getESSymbolType();
						mappedIntrinsicNames.set(newType, newName);
						properties.set(name, {
							type: newType,
							method: (flags & SymbolFlags.Method) !== 0,
							optional: (flags & SymbolFlags.Optional) !== 0,
							readonly: (modifierFlags & ModifierFlags.Readonly) !== 0,
							getter:
								(flags & SymbolFlags.GetAccessor) !== 0 &&
								(flags & SymbolFlags.SetAccessor) === 0,
							documentation: getDocumentation(prop)
						});
						needContinue = true;
						break;
					}
				}

				if (needContinue) {
					continue;
				}

				properties.set(name, {
					type: innerType,
					method: (flags & SymbolFlags.Method) !== 0,
					optional: (flags & SymbolFlags.Optional) !== 0,
					readonly: (modifierFlags & ModifierFlags.Readonly) !== 0,
					getter:
						(flags & SymbolFlags.GetAccessor) !== 0 &&
						(flags & SymbolFlags.SetAccessor) === 0,
					documentation:
						getDocumentation(prop) || getDocumentation(schemaAlias(prop))
				});
			}
			return properties;
		};

		/**
		 * @param {readonly sync.Type[]} args the type arguments
		 * @param {readonly sync.Type[] | undefined} parameters the type parameters
		 * @returns {readonly sync.Type[]} the arguments with trailing defaults dropped
		 */
		const omitDefaults = (args, parameters) => {
			if (!parameters) return args;
			const argsWithoutDefaults = [...args];
			for (let i = args.length - 1; i >= 0; i--) {
				const parameter = parameters[i];
				if (!parameter) {
					argsWithoutDefaults.length--;
					continue;
				}
				const defaultValue = checker.getDefaultFromTypeParameter(
					/** @type {sync.TypeParameter} */ (parameter)
				);
				const defaultAlias = defaultValue && getAliasSymbol(defaultValue);
				// An alias default can come back as a fresh instantiation of the alias
				const sameAlias =
					defaultValue !== undefined &&
					defaultAlias !== undefined &&
					getAliasSymbol(args[i]) === defaultAlias &&
					!getAliasTypeArguments(defaultValue) &&
					!getAliasTypeArguments(args[i]);
				if (
					args[i] === defaultValue ||
					sameAlias ||
					(defaultValue !== undefined &&
						isSameTypeParameter(args[i], parameter))
				) {
					argsWithoutDefaults.length--;
				} else {
					break;
				}
			}
			return argsWithoutDefaults;
		};

		const aliasSymbol = getAliasSymbol(type);
		const aliasTypeArguments = getAliasTypeArguments(type);
		const symbol = aliasSymbol || type.getSymbol();

		if (
			symbol &&
			(symbol.name.startsWith("TypeScriptEstree") ||
				symbol.name === "TypeScriptProgramHandle")
		) {
			const declaration = getDeclaration(symbol);
			if (
				declaration &&
				path.resolve(declaration.getSourceFile().fileName) ===
					TYPESCRIPT_ESTREE_DECLARATIONS
			) {
				return { type: "primitive", name: symbol.name };
			}
		}

		if (isInternalTypeParameter(checker, type)) {
			return parseType(eraseTypeParameter(checker, type));
		}
		if (isInternalType(checker, type)) {
			return { type: "primitive", name: "any" };
		}

		if ((type.flags & TypeFlags.TypeParameter) !== 0) {
			return {
				type: "typeParameter",
				name: /** @type {sync.Symbol} */ (type.getSymbol()).name,
				constraint: declaredConstraint(checker, type),
				defaultValue: checker.getDefaultFromTypeParameter(
					/** @type {sync.TypeParameter} */ (type)
				)
			};
		}

		// WHY: `any` is one type shared by every place that resolves to it, so the
		// node stamped on it last is some other place's, such as a generic
		// `Head<T>` that came out `any`, and would print there in its stead.
		const typeNode =
			type.flags & TypeFlags.Any ? undefined : typeNodes.get(type);
		if (aliasSymbol) {
			const fullEscapedName = getFullEscapedName(aliasSymbol);
			if (fullEscapedName.includes("NodeJS.")) {
				return {
					type: "primitive",
					name: fullEscapedName
				};
			}
			const aliasType = checker.getDeclaredTypeOfSymbol(aliasSymbol);
			if (aliasType && aliasType !== type) {
				const typeArguments = aliasTypeArguments || [];
				return {
					type: "reference",
					target: aliasType,
					typeArguments,
					typeArgumentsWithoutDefaults: omitDefaults(
						typeArguments,
						getClassOrInterfaceTypeParameters(aliasType)
					)
				};
			}
		}

		if (typeNode && !isNodeModulesSource(typeNode.getSourceFile())) {
			switch (typeNode.kind) {
				case SyntaxKind.IndexedAccessType: {
					const { objectType, indexType } =
						/** @type {ts.IndexedAccessTypeNode} */ (typeNode);
					const objectTypeType = checker.getTypeAtLocation(objectType);
					typeNodes.set(objectTypeType, objectType);
					const indexTypeType = checker.getTypeAtLocation(indexType);
					typeNodes.set(indexTypeType, indexType);
					if (objectTypeType && indexTypeType) {
						return {
							type: "index",
							symbolName: parseName(type),
							objectType: objectTypeType,
							indexType: indexTypeType
						};
					}
					break;
				}
				case SyntaxKind.TypeReference: {
					const { typeArguments, typeName } =
						/** @type {ts.TypeReferenceNode} */ (typeNode);
					const typeArgumentsTypes = typeArguments
						? typeArguments.map((node) => {
								const type = checker.getTypeAtLocation(node);
								if (type) typeNodes.set(type, node);
								return type;
							})
						: [];
					const targetSymbol = /** @type {sync.Symbol} */ (
						checker.getSymbolAtLocation(typeName)
					);
					const targetType = getTypeOfSymbol(targetSymbol, false);
					// WHY: a generic class named without type arguments resolves to its
					// defaults; the declared type would print its own type parameters.
					const bareGenericReference =
						typeArgumentsTypes.length === 0 &&
						type.isTypeReference() &&
						type.getTarget() === targetType;
					if (
						!bareGenericReference &&
						typeArgumentsTypes.every(Boolean) &&
						targetType &&
						targetType !== type
					) {
						return {
							type: "reference",
							target: targetType,
							typeArguments: typeArgumentsTypes,
							typeArgumentsWithoutDefaults: omitDefaults(
								typeArgumentsTypes,
								getClassOrInterfaceTypeParameters(targetType)
							)
						};
					}
					break;
				}
			}
		}

		if (type.isUnionType()) {
			let types = [...type.getTypes()];

			// `T[keyof T]` over an augmentable `T` stays indexed, so it takes merged entries
			const indexedAccess = getAugmentableIndexedAccess(aliasSymbol);
			if (indexedAccess) {
				const objectType = checker.getTypeAtLocation(indexedAccess.objectType);
				if (isAugmentable(objectType.getSymbol())) {
					return {
						type: "index",
						symbolName: parseName(type),
						objectType,
						indexType: checker.getTypeAtLocation(indexedAccess.indexType)
					};
				}
			}

			const origin = type.getOrigin();
			const originTypes =
				origin && origin.isUnionType() ? origin.getTypes() : undefined;
			// a union naming such an alias keeps naming it, which flattening would lose
			if (originTypes && originTypes.some(namesAugmentableIndex)) {
				types = [...originTypes];
			}
			const nodeJSOriginTypes =
				originTypes &&
				originTypes.filter((item) => {
					const itemAliasSymbol = getAliasSymbol(item);
					if (!itemAliasSymbol) {
						return false;
					}

					const fullEscapedName = getFullEscapedName(itemAliasSymbol);

					return fullEscapedName.includes("NodeJS.");
				});

			if (nodeJSOriginTypes && nodeJSOriginTypes.length > 0) {
				types = types.filter((item) => {
					const itemSymbol = item.getSymbol();
					if (!itemSymbol) {
						return true;
					}

					return !isArrayBufferLike(getFullEscapedName(itemSymbol));
				});

				types.push(...nodeJSOriginTypes);
			}

			// `keyof` an augmentable interface stays `keyof`, so it takes merged keys
			if (origin && origin.isIndexType()) {
				const target = origin.getTarget();
				if (isAugmentable(target.getSymbol() || getAliasSymbol(target))) {
					return { type: "keyof", target };
				}
			}

			return {
				type: "union",
				symbolName: parseName(type),
				types,
				typeParameters: aliasTypeArguments
			};
		}

		if (type.isIntersectionType()) {
			return {
				type: "intersection",
				symbolName: parseName(type),
				types: [...type.getTypes()],
				typeParameters: aliasTypeArguments
			};
		}

		const intrinsicName = getIntrinsicName(type);

		if (intrinsicName) {
			return {
				type: "primitive",
				name: intrinsicName === "error" ? "any" : intrinsicName
			};
		}

		const flags = type.flags;

		if (flags & TypeFlags.Literal) {
			return { type: "primitive", name: checker.typeToString(type) };
		}
		if (flags & TypeFlags.TemplateLiteral) {
			if (!templateLiterals) return { type: "primitive", name: "string" };
			const templateType = /** @type {sync.TemplateLiteralType} */ (type);
			return {
				type: "template",
				texts: templateType.texts,
				types: templateType.getTypes()
			};
		}
		if (flags & TypeFlags.Any) return { type: "primitive", name: "any" };
		if (flags & TypeFlags.Unknown) {
			return { type: "primitive", name: "unknown" };
		}
		if (flags & TypeFlags.String) {
			return { type: "primitive", name: "string" };
		}
		if (flags & TypeFlags.Number) {
			return { type: "primitive", name: "number" };
		}
		if (flags & TypeFlags.Boolean) {
			return { type: "primitive", name: "boolean" };
		}
		if (flags & TypeFlags.BigInt) {
			return { type: "primitive", name: "bigint" };
		}
		if (flags & TypeFlags.Void) return { type: "primitive", name: "void" };
		if (flags & TypeFlags.Undefined) {
			return { type: "primitive", name: "undefined" };
		}
		if (flags & TypeFlags.Null) return { type: "primitive", name: "null" };
		if (flags & TypeFlags.Never) return { type: "primitive", name: "never" };
		if (flags & TypeFlags.Void) return { type: "primitive", name: "void" };

		const objectFlags =
			flags & TypeFlags.Object
				? /** @type {sync.ObjectType} */ (type).objectFlags
				: 0;
		if (objectFlags & ObjectFlags.JSLiteral) {
			const props = type.getProperties();
			if (props.length === 0) {
				return {
					type: "primitive",
					name: "object"
				};
			}
			return {
				type: "interface",
				symbolName: [AnonymousType, "Literal"],
				subtype: "literal",
				properties: toPropMap(props, undefined, ["Literal"]),
				constructors: [],
				calls: [],
				baseTypes: [],
				// WHY: a type alias to an anonymous object holds the description, where
				// the type it names has none of its own.
				documentation:
					getDocumentation(type.getSymbol()) || getDocumentation(aliasSymbol)
			};
		}

		if (objectFlags & ObjectFlags.Reference) {
			const typeRef = /** @type {sync.TypeReference} */ (type);
			const typeArguments = checker.getTypeArguments(typeRef);
			if (objectFlags & ObjectFlags.Tuple) {
				const { elementFlags } = /** @type {sync.TupleType} */ (type);
				const hasRestElement = elementFlags.some(
					(flag) => (flag & (ElementFlags.Rest | ElementFlags.Variadic)) !== 0
				);
				return {
					type: "primitive",
					name: hasRestElement ? "[...]" : "[]"
				};
			}
			const target = typeRef.getTarget();
			if (typeRef !== target) {
				const typeParameters = target.getTypeParameters();
				return {
					type: "reference",
					target,
					typeArguments,
					typeArgumentsWithoutDefaults: omitDefaults(
						typeArguments,
						typeParameters.length > 0 ? typeParameters : undefined
					)
				};
			}
		}

		if (symbol) {
			// Handle `NodeJS` prefix for global types
			if (symbol.escapedName !== undefined) {
				const fullEscapedName = getFullEscapedName(symbol);

				if (fullEscapedName.includes("NodeJS.")) {
					return {
						type: "primitive",
						name: fullEscapedName
					};
				}
			}

			const decl = getDeclaration(symbol);
			if (decl && isNodeModulesSource(decl.getSourceFile())) {
				const symbol = checker.getSymbolOfDeclaration(decl);
				const isValue = Boolean(
					symbol &&
					symbol.valueDeclaration &&
					(symbol.flags & SymbolFlags.Function ||
						symbol.flags & SymbolFlags.Class)
				);
				const potentialSources = /** @type {ts.SourceFile[]} */ (
					[
						getRootPackage(program, decl.getSourceFile()),
						decl.getSourceFile()
					].filter(Boolean)
				);
				/** @type {ts.SourceFile | undefined} */
				let externalSource;
				let exportName;
				// Several exports can alias one type, so prefer the one named like the
				// symbol instead of whichever is declared first.
				const preferredName = symbol
					? unescapeLeadingUnderscores(symbol.escapedName)
					: undefined;
				outer: for (const source of potentialSources) {
					externalSource = source;
					const symbolToExport = getExportsOfSourceFile(externalSource);
					exportName = symbolToExport.get(symbol);
					if (exportName) break;
					let aliasName;
					for (const [key, name] of symbolToExport) {
						if (getTypeOfSymbol(key, false, false) !== type) continue;
						if (name.slice(name.lastIndexOf(".") + 1) === preferredName) {
							exportName = name;
							break outer;
						}
						if (aliasName === undefined) {
							aliasName = name;
						}
					}
					if (aliasName !== undefined) {
						exportName = aliasName;
						break;
					}
				}
				if (exportName === undefined) {
					if (verbose) {
						console.log(
							`${parseName(type).join(
								" "
							)} is an imported symbol, but couldn't find export in ${potentialSources.map(
								(source) => {
									const symbolToExport = getExportsOfSourceFile(source);
									return `${source.fileName} (exports: ${[
										...symbolToExport.values()
									]
										.sort()
										.join(", ")})`;
								}
							)}`
						);
					}
				} else if (exportName === InternalSymbolName.ExportEquals) {
					// A module written as `export = X` exports no name an import can
					// carry, so the type it declares is inlined below, as it was while
					// the same declaration sat in the package's entry file.
					if (verbose) {
						console.log(
							`${parseName(type).join(
								" "
							)} is exported with \`export =\` from ${
								/** @type {ts.SourceFile} */ (externalSource).fileName
							}, inlining it`
						);
					}
				} else if (isSourceFileModule(externalSource)) {
					const match =
						/^(.+\/node_modules\/(?:@types\/)?)((?:@[^/]+\/)?[^/]+)(.*?)(\.d\.ts)?$/.exec(
							/** @type {ts.SourceFile} */ (externalSource).fileName
						);
					if (!match) {
						console.error(
							`${
								/** @type {ts.SourceFile} */ (externalSource).fileName
							} doesn't match node_modules import schema`
						);
					} else {
						let from = match[2] + match[3];
						try {
							/** @type {PackageJson} */
							const pkg = require(`${match[1] + match[2]}/package.json`);

							const regExp = new RegExp(
								`^(\\.\\/)?${quoteMeta(match[3].slice(1))}(\\.d\\.ts)?$`
							);
							const types = pkg.types || "index.d.ts";
							if (regExp.test(types)) {
								from = match[2];
							}
						} catch (_err) {
							// sorry, doesn't work
						}
						return {
							type: "import",
							symbolName: parseName(type, [toIdentifier(exportName), "Import"]),
							exportName,
							from,
							isValue
						};
					}
				} else {
					const match = /"(.+?)"\.?(.*)$/.exec(exportName);
					if (match) {
						return {
							type: "import",
							symbolName: parseName(type, [toIdentifier(match[2]), "Import"]),
							exportName: match[2],
							from: match[1],
							isValue
						};
					}
					return {
						type: "primitive",
						name: exportName
					};
				}
			}
		}

		const symbolName = parseName(type);

		if (flags & TypeFlags.UniqueESSymbol) {
			return {
				type: "symbol",
				symbolName
			};
		}

		if (flags & TypeFlags.Conditional) {
			const conditional = /** @type {sync.ConditionalType} */ (type);
			const root = /** @type {ts.ConditionalTypeNode} */ (
				resolveNode(conditional.getRoot().node)
			);

			return {
				type: "conditional",
				symbolName,
				checkType: conditional.getCheckType(),
				extendsType: conditional.getExtendsType(),
				trueType: checker.getTypeAtLocation(root.trueType),
				falseType: checker.getTypeAtLocation(root.falseType),
				typeParameters: aliasTypeArguments
			};
		}

		if (flags & TypeFlags.IndexedAccess) {
			const indexedAccess = /** @type {sync.IndexedAccessType} */ (type);

			return {
				type: "index",
				symbolName: parseName(type),
				objectType: indexedAccess.getObjectType(),
				indexType: indexedAccess.getIndexType()
			};
		}

		const declaration = getDeclaration(symbol);

		return {
			type: "interface",
			symbolName,
			subtype:
				objectFlags & ObjectFlags.Class
					? "class"
					: declaration && declaration.kind === SyntaxKind.SourceFile
						? "module"
						: undefined,
			properties: toPropMap(
				type.getProperties(),
				type.getBaseTypes(),
				symbolName
			),
			constructors: type.getConstructSignatures().map(parseSignature),
			calls: type.getCallSignatures().map(parseSignature),
			numberIndex: type.getNumberIndexType(),
			stringIndex: type.getStringIndexType(),
			baseTypes: type.getBaseTypes() || [],
			typeParameters:
				getClassOrInterfaceTypeParameters(type) ||
				(aliasSymbol ? aliasTypeArguments : undefined),
			// WHY: a type alias to an anonymous object holds the description, where
			// the type it names has none of its own.
			documentation:
				getDocumentation(type.getSymbol()) || getDocumentation(aliasSymbol),
			augmentable: isAugmentable(type.getSymbol()) || isAugmentable(aliasSymbol)
		};
	};

	/** @type {Set<sync.Type>} */
	const typeUsedAsArgument = new Set();
	/** @type {Set<sync.Type>} */
	const typeUsedAsReturnValue = new Set();
	/** @type {Set<sync.Type>} */
	const typeUsedAsConstructedValue = new Set();
	/** @type {Set<sync.Type>} */
	const typeUsedAsBaseType = new Set();
	/** @type {Set<sync.Type>} */
	const typeUsedAsTypeArgument = new Set();
	/** @type {Set<sync.Type>} */
	const typeUsedInUnion = new Set();

	/** @type {Map<sync.Type, MergedType>} */
	const parsedCollectedTypes = new Map();

	for (const type of collectedTypes) {
		const parsed = parseType(type);
		if (!parsed) {
			console.error(checker.typeToString(type), "can't be parsed");
			continue;
		}
		parsedCollectedTypes.set(type, parsed);
		switch (parsed.type) {
			case "typeParameter":
				if (parsed.constraint) captureType(type, parsed.constraint);
				if (parsed.defaultValue) captureType(type, parsed.defaultValue);
				break;
			case "template":
				for (const inner of parsed.types) captureType(type, inner);
				break;
			case "union":
				for (const inner of parsed.types) {
					typeUsedInUnion.add(inner);
					captureType(type, inner);
				}
				for (const prop of parsed.typeParameters || []) captureType(type, prop);
				break;
			case "intersection":
				for (const inner of parsed.types) captureType(type, inner);
				for (const prop of parsed.typeParameters || []) captureType(type, prop);
				break;
			case "index":
				captureType(type, parsed.objectType);
				captureType(type, parsed.indexType);
				break;
			case "keyof":
				captureType(type, parsed.target);
				break;
			case "reference":
				captureType(type, parsed.target);
				for (const inner of parsed.typeArgumentsWithoutDefaults) {
					typeUsedAsTypeArgument.add(inner);
					captureType(type, inner);
				}
				break;
			case "conditional":
				captureType(type, parsed.checkType);
				captureType(type, parsed.extendsType);
				captureType(type, parsed.trueType);
				captureType(type, parsed.falseType);
				// The checker can hand back the check type as a copy of the alias's
				// own type parameter, which is then printed from the alias's one
				for (const prop of parsed.typeParameters || []) captureType(type, prop);
				break;
			case "interface":
				for (const prop of parsed.baseTypes) {
					typeUsedAsBaseType.add(prop);
					captureType(type, prop);
				}
				for (const prop of parsed.properties.values()) {
					captureType(type, prop.type);
				}
				for (const call of parsed.calls) {
					for (const arg of call.args) {
						typeUsedAsArgument.add(arg.type);
						captureType(type, arg.type);
					}
					typeUsedAsReturnValue.add(call.returnType);
					captureType(type, call.returnType);
					if (call.thisType) {
						typeUsedAsArgument.add(call.thisType);
						captureType(type, call.thisType);
					}
				}
				for (const construct of parsed.constructors) {
					for (const arg of construct.args) {
						typeUsedAsArgument.add(arg.type);
						captureType(type, arg.type);
					}
					typeUsedAsConstructedValue.add(construct.returnType);
					captureType(type, construct.returnType);
				}
				if (parsed.numberIndex) captureType(type, parsed.numberIndex);
				if (parsed.stringIndex) captureType(type, parsed.stringIndex);
				for (const prop of parsed.typeParameters || []) captureType(type, prop);
				break;
		}
	}

	return {
		typeReferencedBy,
		exposedType,
		typeExports,
		parsedCollectedTypes,
		typeUsedAsArgument,
		typeUsedAsBaseType,
		typeUsedAsConstructedValue,
		typeUsedAsReturnValue,
		typeUsedAsTypeArgument
	};
};

/**
 * Writes as a class every interface that is only ever used as one.
 * @param {object} context what the passes before this one worked out
 * @param {sync.Checker} context.checker the program's type checker
 * @param {Map<sync.Type, MergedType>} context.parsedCollectedTypes every type, parsed
 * @returns {void}
 */
const classifyInterfaces = ({ checker, parsedCollectedTypes }) => {
	/**
	 * @param {sync.Type} type the type
	 * @param {ParsedType | MergedType} parsed the parsed variant
	 * @returns {boolean} true, when it can be classified
	 */
	const canBeClassified = (
		type,
		parsed = /** @type {MergedType} */ (parsedCollectedTypes.get(type))
	) => {
		if (parsed === undefined) return false;
		if (parsed.type === "reference") return true;
		if (parsed.type === "class") return true;
		if (
			parsed.type !== "interface" ||
			parsed.calls.length !== 0 ||
			parsed.constructors.length !== 0 ||
			parsed.baseTypes.length > 1
		) {
			return false;
		}
		if (parsed.baseTypes.length === 0) return true;
		return parsed.baseTypes.length === 1 && canBeBaseClass(parsed.baseTypes[0]);
	};

	/**
	 * @param {sync.Type} type the type
	 * @returns {boolean} true, when it can be a base class
	 */
	const canBeBaseClass = (type) => {
		const baseType = type;
		const baseParsed = /** @type {MergedType} */ (
			parsedCollectedTypes.get(baseType)
		);
		return (
			baseParsed.type === "primitive" || canBeClassified(baseType, baseParsed)
		);
	};

	/** @type {Set<sync.Type>} */
	const toBeClassified = new Set();

	for (const [type, parsed] of parsedCollectedTypes) {
		if (
			parsed.type === "interface" &&
			parsed.constructors.length > 0 &&
			!parsed.typeParameters &&
			parsed.calls.length === 0 &&
			!parsed.numberIndex &&
			!parsed.stringIndex &&
			parsed.baseTypes.length === 0
		) {
			const instanceType = parsed.constructors[0].returnType;
			if (parsed.constructors.every((c) => c.returnType === instanceType)) {
				const instance = parsedCollectedTypes.get(instanceType);
				if (
					instance !== undefined &&
					instance.type === "interface" &&
					instance.calls.length === 0 &&
					instance.constructors.length === 0 &&
					((instance.baseTypes.length === 1 &&
						canBeBaseClass(instance.baseTypes[0])) ||
						instance.baseTypes.length === 0)
				) {
					/** @type {Omit<MergedClassType, "type" | "correspondingType">} */
					const merged = {
						symbolName: instance.symbolName,
						properties: instance.properties,
						staticProperties: parsed.properties,
						constructors: parsed.constructors,
						numberIndex: instance.numberIndex,
						stringIndex: instance.stringIndex,
						typeParameters: instance.typeParameters,
						baseType: instance.baseTypes[0],
						documentation: instance.documentation || parsed.documentation
					};
					parsedCollectedTypes.set(instanceType, {
						type: "class",
						correspondingType: type,
						...merged
					});
					parsedCollectedTypes.set(type, {
						type: "typeof class",
						correspondingType: instanceType,
						...merged
					});
					if (merged.baseType) toBeClassified.add(merged.baseType);
				}
			}
		} else if (parsed.type === "interface" && parsed.subtype === "class") {
			if (canBeClassified(type)) {
				toBeClassified.add(type);
			} else if (verbose) {
				console.log(
					`${checker.typeToString(
						type
					)} was a class in source code, but we are unable to generate a class for it.`
				);
			}
		}
	}

	for (const type of toBeClassified) {
		const parsed = parsedCollectedTypes.get(type);
		if (!parsed) continue;
		if (parsed.type !== "interface") continue;
		/** @type {MergedClassType} */
		const newParsed = {
			type: "class",
			correspondingType: undefined,
			symbolName: parsed.symbolName,
			properties: parsed.properties,
			staticProperties: new Map(),
			constructors: [],
			numberIndex: parsed.numberIndex,
			stringIndex: parsed.stringIndex,
			typeParameters: parsed.typeParameters,
			baseType: parsed.baseTypes[0],
			documentation: parsed.documentation
		};
		parsedCollectedTypes.set(type, newParsed);
	}
};

/**
 * Reads what each union and intersection is made of.
 * @param {object} context what the passes before this one worked out
 * @param {Map<sync.Type, MergedType>} context.parsedCollectedTypes every type, parsed
 * @param {Map<sync.Type, Set<sync.Type>>} context.typeReferencedBy what refers to each type
 * @param {Set<sync.Type>} context.typeUsedAsConstructedValue the types a constructor returns
 * @param {Set<sync.Type>} context.typeUsedAsReturnValue the types a call returns
 * @param {Set<sync.Type>} context.typeUsedAsTypeArgument the types passed as a type argument
 * @returns {void}
 */
const analyseUnionsAndIntersections = ({
	parsedCollectedTypes,
	typeReferencedBy,
	typeUsedAsConstructedValue,
	typeUsedAsReturnValue,
	typeUsedAsTypeArgument
}) => {
	for (const [type, parsed] of parsedCollectedTypes) {
		if (parsed.type === "union" || parsed.type === "intersection") {
			if (typeUsedAsTypeArgument.has(type)) {
				for (const t of parsed.types) {
					typeUsedAsTypeArgument.add(t);
				}
			}
			if (typeUsedAsReturnValue.has(type)) {
				for (const t of parsed.types) {
					typeUsedAsReturnValue.add(t);
				}
			}
			if (typeUsedAsConstructedValue.has(type)) {
				for (const t of parsed.types) {
					typeUsedAsConstructedValue.add(t);
				}
			}
		}
		if (parsed.type === "intersection") {
			/** @type {Set<string>} */
			const keys = new Set();
			/** @type {ParsedInterfaceType[]} */
			const subtypes = [];
			if (
				parsed.types.every((type) => {
					const parsed = /** @type {MergedType} */ (
						parsedCollectedTypes.get(type)
					);
					if (parsed.type !== "interface") return false;
					subtypes.push(parsed);
					const referencedBy = /** @type {Set<sync.Type>} */ (
						typeReferencedBy.get(type)
					);

					return (
						(referencedBy.size === 1 ||
							parsed.symbolName[0] === AnonymousType ||
							parsed.properties.size === 0) &&
						!parsed.subtype &&
						!parsed.typeParameters &&
						!parsed.stringIndex &&
						!parsed.numberIndex &&
						parsed.baseTypes.length === 0 &&
						[...parsed.properties.keys()].every((key) => {
							if (keys.has(key)) return false;
							keys.add(key);
							return true;
						})
					);
				})
			) {
				const interfaceSubtypes = subtypes;
				const symbol = type.getSymbol();
				const declaration = symbol && getDeclaration(symbol);
				/** @type {ParsedInterfaceType} */
				const newParsed = {
					type: "interface",
					subtype:
						declaration && declaration.kind === SyntaxKind.SourceFile
							? "module"
							: undefined,
					symbolName: parsed.symbolName,
					baseTypes: [],
					typeParameters: parsed.typeParameters,
					calls: flatten(interfaceSubtypes.map((p) => p.calls)),
					constructors: flatten(interfaceSubtypes.map((p) => p.constructors)),
					properties: new Map(
						flatten(interfaceSubtypes.map((p) => p.properties))
					),
					documentation: interfaceSubtypes
						.map((p) => p.documentation)
						.join("\n")
						.replace(/\n+/g, "\n")
				};
				parsedCollectedTypes.set(type, newParsed);
			}
		}
	}
};

/**
 * Writes as a namespace every interface only ever used to reach its members.
 * @param {object} context what the passes before this one worked out
 * @param {sync.Type | undefined} context.exposedType the type the entry file exports
 * @param {Map<sync.Type, MergedType>} context.parsedCollectedTypes every type, parsed
 * @param {Map<sync.Type, Set<sync.Type>>} context.typeReferencedBy what refers to each type
 * @param {Set<sync.Type>} context.typeUsedAsArgument the types taken by a parameter
 * @param {Set<sync.Type>} context.typeUsedAsBaseType the types something extends
 * @param {Set<sync.Type>} context.typeUsedAsConstructedValue the types a constructor returns
 * @param {Set<sync.Type>} context.typeUsedAsReturnValue the types a call returns
 * @param {Set<sync.Type>} context.typeUsedAsTypeArgument the types passed as a type argument
 * @returns {void}
 */
const convertInterfacesToNamespaces = ({
	exposedType,
	parsedCollectedTypes,
	typeReferencedBy,
	typeUsedAsArgument,
	typeUsedAsBaseType,
	typeUsedAsConstructedValue,
	typeUsedAsReturnValue,
	typeUsedAsTypeArgument
}) => {
	for (const [type, parsed] of parsedCollectedTypes) {
		if (parsed.type !== "interface") continue;
		if (
			parsed.numberIndex ||
			parsed.stringIndex ||
			parsed.baseTypes.length > 0 ||
			parsed.typeParameters ||
			parsed.constructors.length > 0 ||
			parsed.properties.size === 0 ||
			typeUsedAsBaseType.has(type) ||
			typeUsedAsConstructedValue.has(type) ||
			typeUsedAsArgument.has(type) ||
			typeUsedAsTypeArgument.has(type)
		) {
			continue;
		}
		if (
			parsed.subtype !== undefined &&
			parsed.subtype !== "module" &&
			parsed.subtype !== "literal" &&
			exposedType !== type
		) {
			continue;
		}
		if (exposedType !== type && parsed.subtype !== "module") {
			if (typeUsedAsReturnValue.has(type)) continue;
			// heuristic: only referenced from other namespaces
			if (
				Array.from(
					typeReferencedBy.get(type) || [],
					(t) => /** @type {MergedType} */ (parsedCollectedTypes.get(t))
				).some((p) => p.type !== "namespace")
			) {
				continue;
			}
		}
		/** @type {MergedNamespaceType} */
		const newParsed = {
			type: "namespace",
			symbolName: parsed.symbolName,
			calls: parsed.calls,
			exports: parsed.properties
		};
		parsedCollectedTypes.set(type, newParsed);
	}
};

/**
 * Points every type that says what another says at that one.
 * @param {object} context what the passes before this one worked out
 * @param {Map<sync.Type, MergedType>} context.parsedCollectedTypes every type, parsed
 * @returns {void}
 */
const mergeIdenticalTypes = ({ parsedCollectedTypes }) => {
	/** @type {TupleMap<sync.Type>} */
	const knownTypes = new TupleMap();
	let updates = true;
	while (updates) {
		updates = false;
		for (const [type, parsed] of parsedCollectedTypes) {
			const hash = getTypeHash(parsed);
			if (!hash) continue;
			const mappedHash = hash.map((item) => {
				let parsed =
					typeof item === "object" ? parsedCollectedTypes.get(item) : undefined;
				if (!parsed) return item;
				while (
					parsed.type === "reference" &&
					parsed.typeArgumentsWithoutDefaults.length === 0
				) {
					parsed = /** @type {MergedType} */ (
						parsedCollectedTypes.get(parsed.target)
					);
				}
				return parsed;
			});
			// WHY: the checker orders a union's members by no rule two equal unions
			// share, so members compare as a set; the first three parts are the
			// kind, the name and the count of type parameters.
			if (parsed.type === "union" || parsed.type === "intersection") {
				const members = mappedHash.splice(3);
				members.sort((a, b) => tupleElementId(a) - tupleElementId(b));
				mappedHash.push(...members);
			}
			const otherType = knownTypes.get(mappedHash);
			if (otherType && otherType !== type) {
				const otherParsed = /** @type {MergedType} */ (
					parsedCollectedTypes.get(otherType)
				);
				if (otherParsed === parsed) continue;
				if ("symbolName" in otherParsed && "symbolName" in parsed) {
					const commonSymbolName = otherParsed.symbolName.filter((n) =>
						parsed.symbolName.includes(n)
					);
					otherParsed.symbolName = commonSymbolName;
				}
				parsedCollectedTypes.set(
					type,
					otherParsed.type === "primitive" || otherParsed.type === "reference"
						? otherParsed
						: {
								type: "reference",
								target: otherType,
								typeArguments: [],
								typeArgumentsWithoutDefaults: []
							}
				);
				updates = true;
			} else {
				knownTypes.set(mappedHash, type);
			}
		}
	}
};
/**
 * Gives every type that needs one a name no other type has taken.
 * @param {object} context what the passes before this one worked out
 * @param {GeneratorOptions} context.options the generator's own options
 * @param {Map<sync.Type, MergedType>} context.parsedCollectedTypes every type, parsed
 * @param {sync.Type | undefined} context.exposedType the type the entry file exports
 * @returns {{ usedNames: Set<string>, findName: (symbolName: string[], requeueOnConflict?: boolean) => string, typeToVariable: Map<sync.Type, string | undefined> }} the names given
 */
const nameTypes = ({ options, parsedCollectedTypes, exposedType }) => {
	const usedNames = new Set([AnonymousType]);

	/** @type {[sync.Type, { symbolName: SymbolName }][]} */
	const needName = [];
	for (const [type, parsed] of parsedCollectedTypes) {
		switch (parsed.type) {
			case "conditional": {
				if (parsed.typeParameters) {
					needName.push([type, parsed]);
				}
				break;
			}
			case "interface": {
				if (
					parsed.typeParameters ||
					parsed.baseTypes.length > 0 ||
					(parsed.symbolName[0] !== AnonymousType &&
						!isSimpleFunction(parsed) &&
						exposedType !== type)
				) {
					needName.push([type, parsed]);
				}
				break;
			}
			case "union":
			case "intersection": {
				if (
					parsed.typeParameters ||
					(parsed.symbolName[0] !== AnonymousType && exposedType !== type)
				) {
					needName.push([type, parsed]);
				}
				break;
			}
			case "class":
			case "namespace":
			case "symbol":
			case "import": {
				needName.push([type, parsed]);
				break;
			}
		}
	}

	const { nameMapping } = options;

	/** @type {Map<string, [sync.Type, { symbolName: SymbolName }] | undefined>} */
	const nameToQueueEntry = new Map();
	/**
	 * @param {string[]} symbolName the name parts to pick from
	 * @param {boolean=} requeueOnConflict whether to requeue when the name is taken
	 * @returns {string} the chosen name
	 */
	const findName = (symbolName, requeueOnConflict = false) => {
		const qualified = directoryQualifiedNames.get(symbolName);
		const key = symbolName.join(" ");
		for (const wishedName of Object.keys(nameMapping)) {
			if (nameMapping[wishedName].test(key)) {
				symbolName = [wishedName, ...symbolName];
			}
		}
		/** @type {string[]} */
		const candidates = [];
		for (let i = 1; i <= symbolName.length; i++) {
			candidates.push(joinIdentifier(symbolName.slice(0, i)));
		}
		if (qualified !== undefined) candidates.splice(1, 0, qualified);
		let name;
		for (name of candidates) {
			if (!usedNames.has(name)) {
				usedNames.add(name);
				return name;
			}
			if (requeueOnConflict) {
				if (verbose) {
					console.log(
						`Naming conflict: ${name} can't be used for ${symbolName.join(" ")}`
					);
				}
				const item = nameToQueueEntry.get(name);
				if (item) {
					needName.push(item);
					nameToQueueEntry.set(name, undefined);
				}
			}
		}
		let i = 1;
		while (usedNames.has(`${name}_${i}`)) i++;
		usedNames.add(`${name}_${i}`);
		return `${name}_${i}`;
	};

	/** @type {Map<sync.Type, string | undefined>} */
	const typeToVariable = new Map();
	for (const entry of needName) {
		const [type, item] = entry;
		const { symbolName } = item;
		const name = findName(symbolName, true);
		typeToVariable.set(type, name);
		nameToQueueEntry.set(name, entry);
	}

	return { usedNames, findName, typeToVariable };
};

/**
 * Writes each collected type as TypeScript, naming what it references.
 * @param {object} context what the passes before this one worked out
 * @param {GeneratorOptions} context.options the generator's own options
 * @param {sync.Checker} context.checker the program's type checker
 * @param {Map<sync.Type, MergedType>} context.parsedCollectedTypes every type, parsed
 * @param {Map<sync.Type, string | undefined>} context.typeToVariable the name given to each type
 * @param {Set<string>} context.usedNames every name already taken
 * @param {(symbolName: string[], requeueOnConflict?: boolean) => string} context.findName takes the next free name
 * @param {sync.Type | undefined} context.exposedType the type the entry file exports
 * @param {Map<string, sync.Type>} context.typeExports what each exposed file exports
 * @returns {{ declarations: Set<string>, declarationKeys: Map<string, string | string[]>, imports: Map<string, Set<string>>, importDeclarations: Set<string>, exports: string[] }} the file's parts
 */
const generateDeclarations = ({
	options,
	checker,
	parsedCollectedTypes,
	typeToVariable,
	usedNames,
	findName,
	exposedType,
	typeExports
}) => {
	/** @type {Set<string>} */
	const declarations = new Set();
	/** @type {Map<string, string | string[]>} */
	const declarationKeys = new Map();
	/** @type {Map<string, Set<string>>} */
	const imports = new Map();
	/** @type {Set<string>} */
	const importDeclarations = new Set();
	/** @type {Map<sync.Type, () => void>} */
	const emitDeclarations = new Map();
	/** @type {Set<string>} */
	const augmentableVariables = new Set();
	/** @type {string[]} */
	const exports = [];
	/** @type {TupleMap<string | undefined>} */
	const typeToCode = new TupleMap();

	/**
	 * @param {string | string[]} key what the declaration is keyed by
	 * @param {string} text the declaration source
	 * @returns {void}
	 */
	const addDeclaration = (key, text) => {
		declarations.add(text);
		declarationKeys.set(text, key);
	};

	/**
	 * @param {sync.Type} type the type being declared
	 * @param {string | undefined} variable the name to declare it under
	 * @param {() => string} fn renders the declaration
	 * @returns {void}
	 */
	const queueDeclaration = (type, variable, fn) => {
		if (!variable) {
			throw new Error(
				`variable missing for queueDeclaration of ${checker.typeToString(type)}`
			);
		}
		emitDeclarations.set(type, () => {
			const oldCodeGenerationContext = codeGenerationContext;
			codeGenerationContext = variable;
			const text = fn();
			codeGenerationContext = oldCodeGenerationContext;
			declarations.add(text);
			declarationKeys.set(text, variable);
		});
	};

	/**
	 * @param {string} exportName exported name
	 * @param {string} name local identifier name
	 * @param {string} from source file
	 * @returns {void}
	 */
	const addImport = (exportName, name, from) => {
		if (from.startsWith("node:")) from = from.slice(5);
		if (!exportName.includes(".")) {
			let set = imports.get(from);
			if (set === undefined) {
				imports.set(from, (set = new Set()));
			}
			set.add(exportName === name ? name : `${exportName} as ${name}`);
		} else {
			importDeclarations.add(
				`type ${name} = import(${JSON.stringify(from)}).${exportName};`
			);
		}
	};

	/**
	 * @param {ParsedSignature} sig the signature
	 * @param {Set<sync.Type>} typeArgs type args specified in context
	 * @param {"arrow" | "constructor" | "class-constructor" | "method" | undefined} type type of generated code
	 * @returns {string} code
	 */
	const sigToString = (sig, typeArgs, type = undefined) => {
		const sigTypeArgs = sig.typeParameters
			? `<${sig.typeParameters
					.map((t) => getCode(t, typeArgs, "in type args"))
					.join(", ")}>`
			: "";
		const innerTypeArgs = new Set(typeArgs);
		for (const t of sig.typeParameters || []) innerTypeArgs.add(t);
		let canBeOptional = true;
		const args = `(${
			sig.thisType
				? `this: ${getCode(sig.thisType, innerTypeArgs)}${
						sig.args.length > 0 ? ", " : ""
					}`
				: ""
		} ${[...sig.args]
			.reverse()
			.map((arg) => {
				/** @type {{ code: string, optional: boolean }} */
				const { code, optional } = canBeOptional
					? extractOptional(getCode(arg.type, innerTypeArgs), arg.optional)
					: {
							code: getCode(arg.type, innerTypeArgs),
							optional: false
						};
				const isCurrentOptional = optional && !arg.spread;
				canBeOptional = canBeOptional && isCurrentOptional;
				return `${arg.spread ? "..." : ""}${arg.name}${
					isCurrentOptional ? "?" : ""
				}: ${code}`;
			})
			.reverse()
			.join(", ")})`;
		switch (type) {
			case "arrow":
				return `${sigTypeArgs}${args} => ${getCode(
					sig.returnType,
					innerTypeArgs
				)}`;
			case "class-constructor":
				return `constructor${args}`;
			case "constructor":
				return `new ${sigTypeArgs}${args}: ${getCode(
					sig.returnType,
					innerTypeArgs
				)}`;
			case "method":
				return `${sigTypeArgs}${args}: ${getCode(
					sig.returnType,
					innerTypeArgs
				)}`;
			default:
				return `${sigTypeArgs}${args}: ${getCode(
					sig.returnType,
					innerTypeArgs
				)}`;
		}
	};

	/**
	 * @param {sync.Type} type the type
	 * @param {ParsedInterfaceType | MergedClassType} parsed parsed type
	 * @param {Set<sync.Type>} typeArgs type args specified in context
	 * @returns {string[]} code items for interface
	 */
	const getInterfaceItems = (type, parsed, typeArgs) => {
		/** @type {string[]} */
		const items = Array.from(
			parsed.constructors,
			(construct) =>
				`${construct.documentation}${sigToString(
					construct,
					typeArgs,
					parsed.type === "interface" ? "constructor" : "class-constructor"
				)}`
		);
		if (parsed.type === "interface") {
			for (const call of parsed.calls) {
				items.push(`${call.documentation}${sigToString(call, typeArgs)}`);
			}
		}
		if (parsed.numberIndex) {
			items.push(`[index: number]: ${getCode(parsed.numberIndex, typeArgs)}`);
		}
		if (parsed.stringIndex) {
			items.push(`[index: string]: ${getCode(parsed.stringIndex, typeArgs)}`);
		}

		/**
		 * @param {sync.Type} type the type to test
		 * @returns {boolean} true when a base type declares an iterator
		 */
		const hasIteratorInBaseType = (type) => {
			const parsed = parsedCollectedTypes.get(type);
			if (!parsed || parsed.type !== "reference") return false;
			const parsedTarget = /** @type {MergedType} */ (
				parsedCollectedTypes.get(parsed.target)
			);
			return (
				parsedTarget.type === "primitive" &&
				[
					"Array",
					"Map",
					"Set",
					"String",
					"Int8Array",
					"Uint8Array",
					"Uint8ClampedArray",
					"Int16Array",
					"Uint16Array",
					"Int32Array",
					"Uint32Array",
					"Float16Array",
					"Float32Array",
					"Float64Array"
				].includes(parsedTarget.name)
			);
		};

		/**
		 * @param {PropertiesMap} properties the properties to render
		 * @param {string=} prefix rendered before each name
		 * @returns {void}
		 */
		const handleProperties = (properties, prefix = "") => {
			for (const [
				name,
				{ getter, type: propType, optional, readonly, method, documentation }
			] of properties) {
				if (method) {
					if (
						name === "[Symbol.iterator]" &&
						(parsed.type === "class"
							? parsed.baseType && hasIteratorInBaseType(parsed.baseType)
							: parsed.type === "interface" &&
								parsed.baseTypes.some(hasIteratorInBaseType))
					) {
						continue;
					}
					let methodInfo = /** @type {MergedType} */ (
						parsedCollectedTypes.get(propType)
					);
					while (
						methodInfo.type === "reference" &&
						methodInfo.typeArgumentsWithoutDefaults.length === 0
					) {
						methodInfo = /** @type {MergedType} */ (
							parsedCollectedTypes.get(methodInfo.target)
						);
					}
					if (
						methodInfo.type === "interface" &&
						methodInfo.baseTypes.length === 0 &&
						methodInfo.constructors.length === 0 &&
						!methodInfo.numberIndex &&
						!methodInfo.stringIndex &&
						methodInfo.properties.size === 0
					) {
						for (const call of methodInfo.calls) {
							const docs = new Set([
								documentation,
								methodInfo.documentation,
								call.documentation
							]);
							items.push(
								`${[...docs].join("")}${prefix}${name}${sigToString(
									call,
									typeArgs,
									"method"
								)}`
							);
						}
						continue;
					} else if (verbose) {
						console.log(
							`Method ${name} has weird type ${getCode(propType, typeArgs)} (${
								methodInfo.type
							})`
						);
					}
				}
				const { code, optional: opt } = extractOptional(
					getCode(propType, typeArgs),
					optional
				);
				if (!getter) {
					const p = prefix + (readonly ? "readonly " : "");
					if (opt) {
						items.push(`${documentation}${p}${name}?: ${code}`);
					} else {
						items.push(`${documentation}${p}${name}: ${code}`);
					}
				} else {
					items.push(`${documentation}get ${name}(): ${code}`);
				}
			}
		};

		handleProperties(parsed.properties);
		if (parsed.type === "class" && parsed.correspondingType) {
			handleProperties(parsed.staticProperties, "static ");
		}
		return items;
	};

	/**
	 * @param {sync.Type} type the type
	 * @param {Set<sync.Type>} typeArgs type args specified in context
	 * @param {string} state generation state
	 * @returns {string} code
	 */
	const getCodeInternal = (type, typeArgs, state) => {
		const parsed = parsedCollectedTypes.get(type);
		if (!parsed) return "unknown /* no parsed data */";
		switch (parsed.type) {
			case "primitive":
				return parsed.name;
			case "typeParameter": {
				let code = parsed.name;

				if (state === "in type args") {
					// A type parameter named inside a constraint or default is a
					// reference, which declares nothing of its own.
					if (parsed.constraint) {
						const constraint = getCode(parsed.constraint, typeArgs);
						code += ` extends ${constraint}`;
					}
					if (parsed.defaultValue) {
						const defaultValue = getCode(parsed.defaultValue, typeArgs);
						code += ` = ${defaultValue}`;
					}
				}

				return code;
			}
			case "template": {
				let code = "`";
				code += parsed.texts[0];
				for (let i = 0; i < parsed.types.length; i++) {
					code += `\${${getCode(parsed.types[i], typeArgs)}}`;
					code += parsed.texts[i + 1];
				}
				code += "`";
				return code;
			}
			case "keyof": {
				return `(keyof ${getCode(parsed.target, typeArgs)})`;
			}
			case "index": {
				const { objectType, indexType } = parsed;
				const getIndexTypeCode = () => {
					if (indexType.flags & TypeFlags.Substitution) {
						const baseType = /** @type {sync.SubstitutionType} */ (
							indexType
						).getBaseType();
						const symbol = baseType.getSymbol();
						if (symbol) {
							const name = symbol.name;
							if (name !== "__type" && name !== "unknown") return name;
						}
					}

					return getCode(indexType, typeArgs);
				};

				return `(${getCode(objectType, typeArgs)})[${getIndexTypeCode()}]`;
			}
			case "union":
			case "intersection": {
				/**
				 * @param {Set<sync.Type>} typeArgs type args specified in context
				 * @returns {string} code
				 */
				const code = (typeArgs) =>
					`(${[...new Set(parsed.types.map((t) => getCode(t, typeArgs)))]
						.join(parsed.type === "intersection" ? " & " : " | ")
						.replace(/(^|\| )false \| true($| \|)/g, "$1boolean$2")})`;

				const variable = typeToVariable.get(type);
				if (variable) {
					queueDeclaration(
						type,
						variable,
						() =>
							`type ${variable}${
								parsed.typeParameters
									? `<${parsed.typeParameters
											.map((t) => getCode(t, new Set(), "in type args"))
											.join(", ")}>`
									: ""
							} = ${code(new Set(parsed.typeParameters))};`
					);
					if (
						state !== "with type args" &&
						parsed.typeParameters &&
						parsed.typeParameters.every((t) => typeArgs.has(t))
					) {
						return `${variable}<${parsed.typeParameters.map((t) =>
							getCode(t, typeArgs)
						)}>`;
					}
					return variable;
				}
				return code(typeArgs);
			}
			case "reference": {
				if (parsed.typeArguments.length === 0) {
					return getCode(parsed.target, typeArgs, state);
				}
				if (parsed.typeArgumentsWithoutDefaults.length === 0) {
					return getCode(parsed.target, typeArgs, "with type args");
				}
				const parsedTarget = parsedCollectedTypes.get(parsed.target);
				if (parsedTarget && parsedTarget.type === "primitive") {
					if (parsedTarget.name === "[]") {
						return `[${parsed.typeArgumentsWithoutDefaults
							.map((t) => getCode(t, typeArgs))
							.join(", ")}]`;
					} else if (parsedTarget.name === "[...]") {
						// The rest element may sit anywhere, so each element prints by its own flag.
						const { elementFlags } = /** @type {sync.TupleType} */ (
							parsed.target
						);
						const items = parsed.typeArgumentsWithoutDefaults.map((t, i) => {
							const item = getCode(t, typeArgs);
							const flag = elementFlags[i];
							if (flag & ElementFlags.Rest) return `...(${item})[]`;
							if (flag & ElementFlags.Variadic) return `...${item}`;
							if (flag & ElementFlags.Optional) return `${item}?`;
							return item;
						});
						return `[${items.join(", ")}]`;
					} else if (
						parsedTarget.name === "Array" &&
						parsed.typeArgumentsWithoutDefaults.length === 1
					) {
						return `(${getCode(
							parsed.typeArgumentsWithoutDefaults[0],
							typeArgs
						)})[]`;
					}
				}

				const symbol = type.getSymbol();
				const typeArgumentsWithoutDefaults =
					symbol && isArrayBufferLike(getFullEscapedName(symbol))
						? ""
						: `<${parsed.typeArgumentsWithoutDefaults
								.map((t) => getCode(t, typeArgs))
								.join(", ")}>`;

				return `${getCode(
					parsed.target,
					typeArgs,
					"with type args"
				)}${typeArgumentsWithoutDefaults}`;
			}
			case "conditional": {
				/**
				 * @param {sync.Type} t the type to render
				 * @returns {string} the `extends` clause for it
				 */
				const getExtendsString = (t) => {
					if (t.flags & TypeFlags.TypeParameter) {
						const symbol = t.getSymbol();
						const decl = symbol && getDeclarations(symbol)[0];
						if (
							symbol &&
							decl &&
							is.isTypeParameterDeclaration(decl) &&
							decl.parent &&
							is.isInferTypeNode(decl.parent)
						) {
							return `infer ${symbol.name}`;
						}
						return symbol ? symbol.name : getCode(t, typeArgs, state);
					}

					// Tuples in `extends` position must be rendered element-wise so that
					// `infer` in an element/rest slot survives (getCode collapses it).
					const objectFlags =
						t.flags & TypeFlags.Object
							? /** @type {sync.ObjectType} */ (t).objectFlags
							: 0;
					if (objectFlags & ObjectFlags.Reference) {
						const target = /** @type {sync.TypeReference} */ (t).getTarget();
						if (target && target.objectFlags & ObjectFlags.Tuple) {
							const tupleTarget = /** @type {sync.TupleType} */ (target);
							const elements = checker.getTypeArguments(
								/** @type {sync.TypeReference} */ (t)
							);
							const parts = elements.map((el, i) => {
								const flag = tupleTarget.elementFlags[i];
								const inner = getExtendsString(el);
								// Rest `...x[]` carries the element type; Variadic `...x`
								// (incl. `...infer R`) carries the whole spread type.
								if (flag & ElementFlags.Rest) return `...(${inner})[]`;
								if (flag & ElementFlags.Variadic) return `...${inner}`;
								if (flag & ElementFlags.Optional) return `${inner}?`;
								return inner;
							});
							return `${tupleTarget.readonly ? "readonly " : ""}[${parts.join(
								", "
							)}]`;
						}
					}

					if (checker.isArrayType(t)) {
						const targetSymbol = /** @type {sync.TypeReference} */ (t)
							.getTarget()
							.getSymbol();
						// `isArrayType` covers both `T[]` and `readonly T[]`; only the
						// latter's target is the global `ReadonlyArray`.
						const readonly =
							Boolean(targetSymbol) &&
							unescapeLeadingUnderscores(
								/** @type {sync.Symbol} */ (targetSymbol).escapedName
							) === "ReadonlyArray";
						const elementType = checker.getTypeArguments(
							/** @type {sync.TypeReference} */ (t)
						)[0];
						return `${readonly ? "readonly " : ""}(${getExtendsString(
							elementType
						)})[]`;
					}

					const reference = parsedCollectedTypes.get(t);
					if (reference && reference.type === "reference") {
						const args = reference.typeArgumentsWithoutDefaults;
						return `${getCode(reference.target, typeArgs, "with type args")}${
							args.length === 0
								? ""
								: `<${args.map(getExtendsString).join(", ")}>`
						}`;
					}

					// An object literal is rendered property-wise too, so `infer` in a
					// property's type survives, e.g. `{ readonly key?: infer V }`.
					if (
						objectFlags & ObjectFlags.Anonymous &&
						!getAliasSymbol(t) &&
						t.getCallSignatures().length === 0 &&
						t.getConstructSignatures().length === 0 &&
						!checker.getIndexInfosOfType(t).length
					) {
						const members = checker.getPropertiesOfType(t).map((property) => {
							const declaration = getDeclarations(property)[0];
							const readonly =
								declaration &&
								getCombinedModifierFlags(declaration) & ModifierFlags.Readonly;
							const optional = property.flags & SymbolFlags.Optional;
							let propertyType = checker.getTypeOfSymbol(property);
							// An optional property's type includes the `undefined` its `?` adds.
							if (optional && propertyType.isUnionType()) {
								const kept = propertyType
									.getTypes()
									.filter((member) => !(member.flags & TypeFlags.Undefined));
								if (kept.length === 1) propertyType = kept[0];
							}
							return `${readonly ? "readonly " : ""}${property.name}${
								optional ? "?" : ""
							}: ${getExtendsString(propertyType)}`;
						});
						return `{ ${members.join("; ")} }`;
					}

					return getCode(t, typeArgs, state);
				};

				const checkType = getCode(parsed.checkType, typeArgs, state);
				const extendsType = getExtendsString(parsed.extendsType);
				const trueType = getCode(parsed.trueType, typeArgs, state);
				const falseType = getCode(parsed.falseType, typeArgs, state);

				const variable = typeToVariable.get(type);
				if (variable !== undefined) {
					queueDeclaration(
						type,
						variable,
						() =>
							`type ${variable}${
								parsed.typeParameters
									? `<${parsed.typeParameters
											.map((t) => getCode(t, new Set(), "in type args"))
											.join(", ")}>`
									: ""
							} = (${checkType} extends ${extendsType} ? ${trueType} : ${falseType});`
					);
					return variable;
				}

				return `(${checkType} extends ${extendsType} ? ${trueType} : ${falseType})`;
			}
			case "interface": {
				const variable = typeToVariable.get(type);
				if (variable !== undefined) {
					// An augmentable interface is declared inside the entry namespace,
					// so every reference goes through that namespace.
					const augmentable = Boolean(parsed.augmentable && exposedType);
					if (augmentable) augmentableVariables.add(variable);
					const name = augmentable
						? `${typeToVariable.get(
								/** @type {sync.Type} */ (exposedType)
							)}.${variable}`
						: variable;
					queueDeclaration(type, variable, () => {
						const typeArgs = new Set(parsed.typeParameters);
						if (isAbstractConstructor(parsed)) {
							return `${parsed.documentation}type ${variable}${
								parsed.typeParameters
									? `<${parsed.typeParameters
											.map((t) => getCode(t, new Set(), "in type args"))
											.join(", ")}>`
									: ""
							} = abstract new ${sigToString(
								parsed.constructors[0],
								typeArgs,
								"arrow"
							)};`;
						}
						return `${parsed.documentation}${
							augmentable ? "export" : "declare"
						} interface ${variable}${
							parsed.typeParameters
								? `<${parsed.typeParameters
										.map((t) => getCode(t, new Set(), "in type args"))
										.join(", ")}>`
								: ""
						}${
							parsed.baseTypes.length > 0
								? ` extends ${parsed.baseTypes
										.map((t) => getCode(t, typeArgs))
										.join(", ")}`
								: ""
						} {\n${getInterfaceItems(type, parsed, typeArgs)
							.map((i) => `\t${i};`)
							.join("\n")}\n}`;
					});
					if (
						state !== "with type args" &&
						parsed.typeParameters &&
						parsed.typeParameters.every((t) => typeArgs.has(t))
					) {
						return `${name}<${parsed.typeParameters.map((t) =>
							getCode(t, typeArgs)
						)}>`;
					}
					return name;
				}
				if (isSimpleFunction(parsed)) {
					return `(${sigToString(parsed.calls[0], typeArgs, "arrow")})`;
				}
				if (isAbstractConstructor(parsed)) {
					return `(abstract new ${sigToString(
						parsed.constructors[0],
						typeArgs,
						"arrow"
					)})`;
				}
				return `{ ${getInterfaceItems(type, parsed, typeArgs).join("; ")} }`;
			}
			case "typeof class":
			case "class": {
				const classType =
					parsed.type === "typeof class" ? parsed.correspondingType : type;
				const variable = typeToVariable.get(
					/** @type {sync.Type} */ (classType)
				);
				queueDeclaration(/** @type {sync.Type} */ (classType), variable, () => {
					const parsed = /** @type {MergedClassType} */ (
						parsedCollectedTypes.get(/** @type {sync.Type} */ (classType))
					);
					const typeArgs = new Set(parsed.typeParameters);
					return `${parsed.documentation}declare ${
						parsed.constructors.length === 0 ? "abstract class" : "class"
					} ${variable}${
						parsed.typeParameters
							? `<${parsed.typeParameters
									.map((t) => getCode(t, new Set(), "in type args"))
									.join(", ")}>`
							: ""
					}${
						parsed.baseType
							? ` extends ${getCode(parsed.baseType, typeArgs)}`
							: ""
					} {\n${getInterfaceItems(
						/** @type {sync.Type} */ (classType),
						parsed,
						typeArgs
					)
						.map((i) => `\t${i};`)
						.join("\n")}\n}`;
				});
				if (parsed.type === "typeof class") {
					return `typeof ${variable}`;
				}
				if (state !== "with type args" && parsed.typeParameters) {
					return `${variable}<${parsed.typeParameters.map((t) =>
						getCode(t, typeArgs)
					)}>`;
				}
				return String(variable);
			}
			case "namespace": {
				/**
				 * @param {string} variable the namespace's name
				 * @param {boolean=} exportNamespace whether to export it
				 * @returns {string} the rendered namespace
				 */
				const ns = (variable, exportNamespace) => {
					/** @type {string[]} */
					const exports = [];
					/** @type {string[]} */
					const declarations = [];
					/** @type {Set<string>} */
					const exposedNames = new Set();
					for (const [
						name,
						{ type: exportedType, readonly, getter, documentation }
					] of parsed.exports) {
						const code = getCode(
							exportedType,
							new Set(),
							`in namespace ${name}`
						);
						// Only a tag a consumer has to act on earns a comment here.
						// These positions hold no line of their own, so a description
						// would render as one very long one.
						const inlineDocumentation =
							documentation && FORWARDED_TAG_REGEXP.test(documentation)
								? toInlineDocumentation(documentation)
								: "";
						if (code.startsWith("export ")) {
							declarations.push(`${inlineDocumentation}${code}`);
						} else if (/^typeof [A-Za-z_0-9]+$/.test(code)) {
							const exportName = code.slice("typeof ".length);
							const specifier =
								exportName === name ? name : `${exportName} as ${name}`;
							// The comment goes inside the braces, on the specifier:
							// TypeScript reads an `@deprecated` there, and ignores one
							// written on the `export { … }` statement itself.
							exports.push(`${inlineDocumentation}${specifier}`);
						} else if (name === "default") {
							declarations.push(
								`${readonly || getter ? "const" : "let"} _default: ${code};\n`
							);
							exports.push("_default as default");
						} else {
							declarations.push(
								`${inlineDocumentation}export ${
									readonly || getter ? "const" : "let"
								} ${name}: ${code};\n`
							);
						}
					}
					if (type === exposedType) {
						for (const [name, type] of typeExports) {
							if (exposedNames.has(name)) continue;
							const code = getCode(type, new Set());
							const named = /^([A-Za-z_0-9]+)(?:<.+>)?$/.exec(code);
							if (named) {
								const [, codeWithoutTemplateArgs] = named;
								exports.push(
									codeWithoutTemplateArgs === name
										? name
										: `${codeWithoutTemplateArgs} as ${name}`
								);
							} else {
								declarations.push(`export type ${name} = ${code};\n`);
							}
						}
					}
					return `${parsed.calls
						.map(
							(call) =>
								`${
									exportNamespace ? "export" : "declare"
								} function ${variable}${sigToString(
									call,
									new Set(),
									"method"
								)};\n`
						)
						.join("")}${
						exportNamespace ? "export" : "declare"
					} namespace ${variable} {\n${declarations.join("")}${
						exports.length > 0 ? `export { ${exports.join(", ")} }` : ""
					}\n}`;
				};
				if (state.startsWith("in namespace ")) {
					return ns(state.slice("in namespace ".length), true);
				}
				const variable = typeToVariable.get(type);
				queueDeclaration(type, variable, () =>
					ns(/** @type {string} */ (variable))
				);
				return `typeof ${variable}`;
			}
			case "symbol": {
				const variable = typeToVariable.get(type);
				queueDeclaration(
					type,
					variable,
					() => `declare const ${variable}: unique symbol;`
				);
				return `typeof ${variable}`;
			}
			case "import": {
				const variable = typeToVariable.get(type);
				addImport(
					parsed.exportName,
					/** @type {string} */ (variable),
					parsed.from
				);
				return (
					(parsed.isValue && !isClassType(type) && state !== "with type args"
						? "typeof "
						: "") + variable
				);
			}
		}
		return `unknown /* failed to generate code: ${parsed.type} */`;
	};

	let codeGenerationContext = "";

	/** @type {TupleMap<undefined>} */
	const unusedTempNames = new TupleMap();

	/**
	 * @param {sync.Type} type the type
	 * @param {Set<sync.Type>} typeArgs type args specified in context
	 * @param {string} state generation state
	 * @returns {string} code
	 */
	const getCode = (type, typeArgs, state = "") => {
		const tuple = [type, ...typeArgs, state];
		const code = typeToCode.get(tuple);
		if (code !== undefined) {
			unusedTempNames.delete(tuple);
			return code;
		}
		const parsed = parsedCollectedTypes.get(type);
		const tempName = findName(
			(parsed && "symbolName" in parsed && parsed.symbolName) || [
				`${codeGenerationContext}AnonymousCircularType`
			]
		);
		typeToCode.set(tuple, tempName);
		unusedTempNames.add(tuple);
		const newCode = getCodeInternal(type, typeArgs, state);
		const used = !unusedTempNames.has(tuple);
		unusedTempNames.delete(tuple);
		if (used) {
			addDeclaration(tempName, `type ${tempName} = ${newCode};`);
		} else {
			usedNames.delete(tempName);
			typeToCode.set(tuple, newCode);
		}
		return newCode;
	};

	if (exposedType) {
		const code = getCode(exposedType, new Set());
		if (code.startsWith("typeof ")) {
			exports.push(`export = ${code.slice("typeof ".length)};`);
		} else {
			const exportsName = findName(["exports"]);
			exports.push(`declare const ${exportsName}: ${code};`);
			exports.push(`export = ${exportsName};`);
		}
	}

	for (const [, fn] of emitDeclarations) {
		fn();
	}

	if (augmentableVariables.size > 0) {
		const namespace = typeToVariable.get(
			/** @type {sync.Type} */ (exposedType)
		);
		/** @type {string[]} */
		const augmentable = [];
		/** @type {string | undefined} */
		let namespaceText;
		for (const text of declarations) {
			const key = /** @type {string} */ (declarationKeys.get(text));
			if (augmentableVariables.has(key)) {
				augmentable.push(text);
				declarations.delete(text);
			} else if (key === namespace) {
				namespaceText = text;
			}
		}
		const opening = `namespace ${namespace} {\n`;
		if (!namespaceText || !namespaceText.includes(opening)) {
			throw new Error(
				`no namespace ${namespace} to declare ${[...augmentableVariables].join(
					", "
				)} in`
			);
		}
		augmentable.sort((a, b) => {
			const ak = /** @type {string} */ (declarationKeys.get(a));
			const bk = /** @type {string} */ (declarationKeys.get(b));
			return ak < bk ? -1 : ak > bk ? 1 : 0;
		});
		declarations.delete(namespaceText);
		addDeclaration(
			/** @type {string} */ (namespace),
			namespaceText.replace(opening, `${opening}${augmentable.join("\n")}\n`)
		);
	}

	return {
		declarations,
		declarationKeys,
		imports,
		importDeclarations,
		exports
	};
};

/**
 * @param {string} fileName a file the declarations' project reads
 * @returns {string | undefined | typeof serverFS.useOS} its text without ownership aliases, or the file as is
 */
const readWithoutOwnershipTypes = (fileName) => {
	/** @type {string} */
	let text;
	try {
		text = fs.readFileSync(fileName, "utf8");
	} catch (_err) {
		return undefined;
	}
	const rewritten = withoutOwnershipTypes(text);
	return rewritten === text ? serverFS.useOS : rewritten;
};

const api = new API({
	cwd: ROOT_PATH,
	fs: {
		readFile: readWithoutOwnershipTypes,
		fileExists: serverFS.useOS,
		directoryExists: serverFS.useOS,
		getAccessibleEntries: serverFS.useOS,
		realpath: serverFS.useOS,
		stat: serverFS.useOS,
		writeFile: serverFS.useOS,
		removeFile: serverFS.useOS
	}
});

(async () => {
	// Failing until the run says otherwise, so a throw on the way is a failure too
	process.exitCode = 1;

	const options = readGeneratorOptions();

	[openProject] = openTypeScriptProjects(api, ["tsconfig.types.json"]);
	const { program, checker } = openProject;
	openChecker = checker;

	const {
		typeReferencedBy,
		exposedType,
		typeExports,
		parsedCollectedTypes,
		typeUsedAsArgument,
		typeUsedAsBaseType,
		typeUsedAsConstructedValue,
		typeUsedAsReturnValue,
		typeUsedAsTypeArgument
	} = collectTypes({ program, checker, options });

	classifyInterfaces({
		checker,
		parsedCollectedTypes
	});

	analyseUnionsAndIntersections({
		parsedCollectedTypes,
		typeReferencedBy,
		typeUsedAsConstructedValue,
		typeUsedAsReturnValue,
		typeUsedAsTypeArgument
	});

	convertInterfacesToNamespaces({
		exposedType,
		parsedCollectedTypes,
		typeReferencedBy,
		typeUsedAsArgument,
		typeUsedAsBaseType,
		typeUsedAsConstructedValue,
		typeUsedAsReturnValue,
		typeUsedAsTypeArgument
	});

	mergeIdenticalTypes({
		parsedCollectedTypes
	});

	const { usedNames, findName, typeToVariable } = nameTypes({
		options,
		parsedCollectedTypes,
		exposedType
	});

	const {
		declarations,
		declarationKeys,
		imports,
		importDeclarations,
		exports
	} = generateDeclarations({
		options,
		checker,
		parsedCollectedTypes,
		typeToVariable,
		usedNames,
		findName,
		exposedType,
		typeExports
	});

	if (hasUnresolvableTypes) {
		console.error(
			"Some types can't be resolved, so no declarations are generated."
		);
		console.error(
			"Note that a type imported with `@import` is only a local alias, it's not re-exported from the module like a `@typedef` is."
		);
		return;
	}

	const outputFilePath = path.resolve(root, outputFile);

	const sortedDeclarations = [...declarations].sort((a, b) => {
		const ak = /** @type {string} */ (declarationKeys.get(a));
		const bk = /** @type {string} */ (declarationKeys.get(b));
		if (ak < bk) return -1;
		if (ak > bk) return 1;
		return 0;
	});

	let source = [
		"/*",
		" * This file was automatically generated.",
		" * DO NOT MODIFY BY HAND.",
		" * Run `yarn fix:special` to update",
		" */",
		"",
		...[...imports.keys()]
			.sort()
			.map(
				(from) =>
					`import { ${[.../** @type {Set<string>} */ (imports.get(from))]
						.sort()
						.join(", ")} } from ${JSON.stringify(from)}`
			),
		...[...importDeclarations].sort(),
		"",
		...sortedDeclarations,
		"",
		fs
			.readFileSync(TYPESCRIPT_ESTREE_DECLARATIONS, "utf8")
			.replace(/^export (?=interface |type )/gm, ""),
		"",
		...exports
	].join("\n");
	try {
		const prettierOptions = await prettier.resolveConfig(outputFilePath);
		if (!prettierOptions) {
			console.error("Prettier options not found");
			return;
		}

		source = await prettier.format(source, prettierOptions);
	} catch (err) {
		exitCode = 1;
		console.error(/** @type {Error} */ (err).message);
	}

	let needUpdate = true;
	try {
		if ((await fs.promises.readFile(outputFilePath, "utf8")) === source) {
			needUpdate = false;
		}
	} catch (_err) {
		// ignore
	}

	if (needUpdate) {
		if (doWrite) {
			await fs.promises.writeFile(outputFilePath, source);
			console.error("types.d.ts updated.");
		} else {
			exitCode = 1;
			console.error("types.d.ts need to be updated.");
			console.error("run 'yarn fix:special' to update.");
		}
	}

	process.exitCode = exitCode;
})().finally(() => api.close());
