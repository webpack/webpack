/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Fails `yarn lint` on a variable typed by a cast of its initializer,
// `let x = /** @type {T} */ (init);`, when `init` already fits `T`: the type
// belongs on the declaration. `--write` moves it there.

const fs = require("fs");
const path = require("path");
const ts = require("typescript");
const { root, write } = require("./argv");
const createTypeScriptProgram = require("./typescript-program");

const program = createTypeScriptProgram("tsconfig.json");
const checker = program.getTypeChecker();

/**
 * @typedef {object} DeclarationCast
 * @property {ts.SourceFile} sourceFile file holding the declaration
 * @property {ts.VariableStatement} statement statement declaring the variable
 * @property {ts.ParenthesizedExpression} node the cast initializing it
 * @property {ts.JSDoc} comment the comment holding the cast's `@type`
 * @property {string} type the asserted type, as written
 * @property {boolean} union whether the declared type narrows to the initializer's
 * @property {number} newStart where the statement starts once rewritten
 * @property {DeclarationCast[]} nested the casts inside its initializer, checked once it stays
 */

/**
 * @param {ts.Type} type a type
 * @returns {type is ts.TypeReference} true for an instantiation of a generic class or interface
 */
const isReference = (type) => {
	if ((type.flags & ts.TypeFlags.Object) === 0) return false;
	const { objectFlags } = /** @type {ts.ObjectType} */ (type);
	return (objectFlags & ts.ObjectFlags.Reference) !== 0;
};

/**
 * Whether two instantiations of one generic type are assignable both ways
 * only because TypeScript compares their type arguments loosely, as with an
 * `ObjectDeserializerContext` read as a tuple: that cast narrows.
 * @param {ts.Type} actual the initializer's type
 * @param {ts.Type} asserted the cast's type
 * @returns {boolean} true when the cast picks type arguments the value lacks
 */
const isVarianceShortcut = (actual, asserted) => {
	if (actual === asserted) return false;
	const sameAlias =
		actual.aliasSymbol !== undefined &&
		actual.aliasSymbol === asserted.aliasSymbol;
	const sameTarget =
		isReference(actual) &&
		isReference(asserted) &&
		actual.target === asserted.target;
	if (
		(!sameAlias && !sameTarget) ||
		!checker.isTypeAssignableTo(asserted, actual)
	) {
		return false;
	}
	/**
	 * @param {ts.Type} type an instantiation of the generic type
	 * @returns {readonly ts.Type[]} its type arguments
	 */
	const argumentsOf = (type) =>
		sameAlias
			? type.aliasTypeArguments || []
			: checker.getTypeArguments(/** @type {ts.TypeReference} */ (type));
	const actualArguments = argumentsOf(actual);
	const assertedArguments = argumentsOf(asserted);
	// Equivalent arguments, `any` included, make the two the same type
	return assertedArguments.some(
		(type, index) =>
			index >= actualArguments.length ||
			!checker.isTypeAssignableTo(type, actualArguments[index]) ||
			!checker.isTypeAssignableTo(actualArguments[index], type)
	);
};

/**
 * Finds the cast a declaration's type could replace: the only declarator of
 * a statement without its own `@type`, initialized by a widening cast.
 * @param {ts.SourceFile} sourceFile the file
 * @param {ts.VariableStatement} statement the statement
 * @returns {DeclarationCast | undefined} the cast, when it can move
 */
const getDeclarationCast = (sourceFile, statement) => {
	const { declarations } = statement.declarationList;
	if (declarations.length !== 1 || ts.getJSDocTypeTag(statement)) return;
	const [declaration] = declarations;
	const node = declaration.initializer;
	if (
		!node ||
		!ts.isParenthesizedExpression(node) ||
		!ts.isIdentifier(declaration.name)
	) {
		return;
	}
	const tag = ts.getJSDocTypeTag(node);
	if (
		!tag ||
		!ts.isJSDoc(tag.parent) ||
		tag.parent.parent !== node ||
		/** @type {ts.NodeArray<ts.JSDocTag>} */ (tag.parent.tags).length !== 1
	) {
		return;
	}
	// A comment inside the parens has no clear place once they go: a leading
	// `eslint-disable-next-line` moves off its line, a trailing `//` comment
	// swallows the code after it
	if (
		/\S/.test(
			sourceFile.text.slice(
				node.getStart(sourceFile) + 1,
				node.expression.getStart(sourceFile)
			)
		) ||
		/\S/.test(sourceFile.text.slice(node.expression.end, node.end - 1))
	) {
		return;
	}
	const typeNode = tag.typeExpression.type;
	// `@type {const}` has no declaration form
	if (
		ts.isTypeReferenceNode(typeNode) &&
		ts.isIdentifier(typeNode.typeName) &&
		typeNode.typeName.text === "const"
	) {
		return;
	}
	const asserted = checker.getTypeFromTypeNode(typeNode);
	const actual = checker.getTypeAtLocation(node.expression);
	// A narrowing cast is a real assertion, a declaration type can't make it
	if (
		!checker.isTypeAssignableTo(actual, asserted) ||
		isVarianceShortcut(actual, asserted)
	) {
		return;
	}
	return {
		sourceFile,
		statement,
		node,
		comment: tag.parent,
		type: typeNode.getText(sourceFile),
		union: asserted.isUnion(),
		newStart: -1,
		nested: []
	};
};

/**
 * Moves each cast's comment above its statement and drops the cast's parens,
 * recording where each statement starts in the result.
 * @param {ts.SourceFile} sourceFile the file
 * @param {DeclarationCast[]} items the casts in it, in source order
 * @returns {string} the rewritten source
 */
const rewrite = (sourceFile, items) => {
	const source = sourceFile.text;
	let result = "";
	let last = 0;
	for (const item of items) {
		const { statement, node, comment } = item;
		const { expression } = node;
		const start = statement.getStart(sourceFile);
		const lineStart = source.lastIndexOf("\n", start - 1) + 1;
		const indent = source.slice(lineStart, start).replace(/\S[\s\S]*$/, "");
		const inner = source
			.slice(expression.getStart(sourceFile), node.end - 1)
			.trimEnd();
		result += `${source.slice(last, start)}${comment.getText(sourceFile)}\n${indent}`;
		item.newStart = result.length;
		result += source.slice(start, comment.getStart(sourceFile));
		// Only a comma expression needs its parens as an initializer
		result +=
			ts.isBinaryExpression(expression) &&
			expression.operatorToken.kind === ts.SyntaxKind.CommaToken
				? `(${inner})`
				: inner;
		last = node.end;
	}
	return result + source.slice(last);
};

/**
 * @param {ts.Diagnostic} diagnostic a diagnostic
 * @returns {string} its code and message, without the position a rewrite moves
 */
const diagnosticKey = (diagnostic) =>
	`${diagnostic.code} ${ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")}`;

/**
 * Finds the rewritten variables an error is about: the ones named in the
 * smallest node around the error that names any.
 * @param {ts.TypeChecker} rewrittenChecker checker of the rewritten program
 * @param {ts.SourceFile} file the rewritten file
 * @param {number} position where the error starts
 * @param {Map<number, DeclarationCast>} byStart casts by rewritten statement start
 * @returns {Set<DeclarationCast>} the casts the error depends on
 */
const blame = (rewrittenChecker, file, position, byStart) => {
	/** @type {Set<DeclarationCast>} */
	const blamed = new Set();
	/**
	 * @param {ts.Node} node a node around the error
	 * @returns {void}
	 */
	const collect = (node) => {
		if (ts.isIdentifier(node)) {
			const symbol = rewrittenChecker.getSymbolAtLocation(node);
			const declaration = symbol && symbol.valueDeclaration;
			if (declaration && ts.isVariableDeclaration(declaration)) {
				const statement = declaration.parent.parent;
				const cast = byStart.get(statement.getStart(file));
				if (cast) blamed.add(cast);
			}
		}
		ts.forEachChild(node, collect);
	};
	/** @type {ts.Node} */
	let node = file;
	// Descend to the innermost node holding the error, then widen back out
	/** @type {ts.Node[]} */
	const ancestors = [file];
	for (;;) {
		const child = ts.forEachChild(node, (child) =>
			child.getStart(file) <= position && position < child.end
				? child
				: undefined
		);
		if (!child) break;
		ancestors.push(child);
		node = child;
	}
	for (let i = ancestors.length - 1; i > 0 && blamed.size === 0; i--) {
		collect(ancestors[i]);
	}
	return blamed;
};

/**
 * Prints the types a moved cast can reach beyond its own function: the return
 * type of every function around it, the members of every class around it and,
 * for one at the top level, what the module exports.
 * @param {ts.TypeChecker} typeChecker the checker of the file's program
 * @param {ts.SourceFile & { symbol?: ts.Symbol }} file the module, with the symbol TypeScript binds a CommonJS one to
 * @param {number[]} starts where the moved statements start in this file
 * @returns {string} those types, in a fixed order
 */
const reachableTypes = (typeChecker, file, starts) => {
	/** @type {string[]} */
	const lines = [];
	/**
	 * @param {ts.Type} type a type
	 * @returns {string} the type, printed in full
	 */
	const print = (type) =>
		typeChecker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation);
	/**
	 * @param {string} prefix what the members belong to
	 * @param {ts.Type} type a type
	 * @returns {void}
	 */
	const printMembers = (prefix, type) => {
		for (const property of type.getProperties()) {
			lines.push(
				`${prefix}.${property.name}: ${print(typeChecker.getTypeOfSymbolAtLocation(property, file))}`
			);
		}
	};
	for (const start of starts) {
		/** @type {ts.Node} */
		let node = file;
		/** @type {ts.Node[]} */
		const ancestors = [];
		for (;;) {
			const child = ts.forEachChild(node, (child) =>
				child.getStart(file) <= start && start < child.end ? child : undefined
			);
			if (!child) break;
			ancestors.push(child);
			node = child;
		}
		let topLevel = true;
		for (const ancestor of ancestors) {
			if (ts.isFunctionLike(ancestor)) {
				topLevel = false;
				const signature = typeChecker.getSignatureFromDeclaration(ancestor);
				if (signature) lines.push(`() => ${print(signature.getReturnType())}`);
			} else if (ts.isClassLike(ancestor)) {
				topLevel = false;
				printMembers("class", typeChecker.getTypeAtLocation(ancestor));
			}
		}
		const moduleSymbol = file.symbol;
		if (!topLevel || !moduleSymbol || !moduleSymbol.exports) continue;
		// `exports` holds `export=` too, which `getExportsOfModule` leaves out
		for (const symbol of moduleSymbol.exports.values()) {
			const type = typeChecker.getTypeOfSymbolAtLocation(symbol, file);
			lines.push(`${symbol.name}: ${print(type)}`);
			printMembers(symbol.name, type);
		}
	}
	return lines.join("\n");
};

/** @type {Map<ts.SourceFile, DeclarationCast[]>} */
const byFile = new Map();

for (const sourceFile of program.getSourceFiles()) {
	if (
		sourceFile.isDeclarationFile ||
		program.isSourceFileFromExternalLibrary(sourceFile)
	) {
		continue;
	}
	/** @type {DeclarationCast[]} */
	const casts = [];
	/**
	 * @param {DeclarationCast[]} list where the casts found go
	 * @returns {(node: ts.Node) => void} a walker filling it
	 */
	const walkInto = (list) => {
		/**
		 * @param {ts.Node} node the node to be walked
		 * @returns {void}
		 */
		const walk = (node) => {
			const cast =
				ts.isVariableStatement(node) && getDeclarationCast(sourceFile, node);
			if (!cast) {
				ts.forEachChild(node, walk);
				return;
			}
			list.push(cast);
			// Moving this one rewrites them from the original text, so they
			// are checked only if it stays, or on the next run
			ts.forEachChild(cast.node, walkInto(cast.nested));
		};
		return walk;
	};
	walkInto(casts)(sourceFile);
	if (casts.length > 0) byFile.set(sourceFile, casts);
}

const options = program.getCompilerOptions();
const host = ts.createCompilerHost(options);
const getSourceFile = host.getSourceFile.bind(host);
/** @type {Map<string, string>} */
const rewrittenTexts = new Map();
/** @type {ts.CompilerHost["getSourceFile"]} */
host.getSourceFile = (fileName, languageVersion, ...rest) => {
	const text = rewrittenTexts.get(path.resolve(fileName));
	return text === undefined
		? getSourceFile(fileName, languageVersion, ...rest)
		: ts.createSourceFile(fileName, text, languageVersion, true);
};

// The declared type narrows on initialization where the cast's did not, so
// re-check the rewritten files and keep each cast an error depends on
for (;;) {
	rewrittenTexts.clear();
	for (const [sourceFile, casts] of byFile) {
		rewrittenTexts.set(
			path.resolve(sourceFile.fileName),
			rewrite(sourceFile, casts)
		);
	}
	if (rewrittenTexts.size === 0) break;
	const rewrittenProgram = ts.createProgram({
		rootNames: program.getRootFileNames(),
		options,
		host,
		oldProgram: program
	});
	const rewrittenChecker = rewrittenProgram.getTypeChecker();
	let changed = false;
	for (const [sourceFile, casts] of byFile) {
		/** @type {Map<string, number>} */
		const baseline = new Map();
		for (const diagnostic of program.getSemanticDiagnostics(sourceFile)) {
			const key = diagnosticKey(diagnostic);
			baseline.set(key, (baseline.get(key) || 0) + 1);
		}
		const file = /** @type {ts.SourceFile} */ (
			rewrittenProgram.getSourceFile(sourceFile.fileName)
		);
		/** @type {Map<number, DeclarationCast>} */
		const byStart = new Map(casts.map((cast) => [cast.newStart, cast]));
		/** @type {Set<DeclarationCast>} */
		const kept = new Set(
			// A rewrite that no longer parses keeps the file as it is
			rewrittenProgram.getSyntacticDiagnostics(file).length > 0 ? casts : []
		);
		// Only a union narrows, so only its move can retype what another file reads
		const unions = casts.filter((cast) => cast.union);
		if (
			unions.length > 0 &&
			reachableTypes(
				rewrittenChecker,
				file,
				unions.map((cast) => cast.newStart)
			) !==
				reachableTypes(
					checker,
					sourceFile,
					unions.map((cast) => cast.statement.getStart(sourceFile))
				)
		) {
			for (const cast of casts) if (cast.union) kept.add(cast);
		}
		for (const diagnostic of rewrittenProgram.getSemanticDiagnostics(file)) {
			const key = diagnosticKey(diagnostic);
			const count = baseline.get(key) || 0;
			if (count > 0) {
				baseline.set(key, count - 1);
				continue;
			}
			const blamed = blame(
				rewrittenChecker,
				file,
				/** @type {number} */ (diagnostic.start),
				byStart
			);
			// An error no moved variable explains keeps the file as it is
			for (const cast of blamed.size > 0 ? blamed : casts) kept.add(cast);
		}
		if (kept.size === 0) continue;
		changed = true;
		const remaining = casts.filter((cast) => !kept.has(cast));
		for (const cast of kept) remaining.push(...cast.nested);
		remaining.sort((a, b) => a.node.pos - b.node.pos);
		if (remaining.length > 0) byFile.set(sourceFile, remaining);
		else byFile.delete(sourceFile);
	}
	if (!changed) break;
}

let count = 0;
for (const [sourceFile, casts] of byFile) {
	count += casts.length;
	if (write) {
		fs.writeFileSync(
			sourceFile.fileName,
			/** @type {string} */ (
				rewrittenTexts.get(path.resolve(sourceFile.fileName))
			)
		);
		continue;
	}
	const file = path.relative(root, sourceFile.fileName);
	for (const { node, type } of casts) {
		const { line, character } = sourceFile.getLineAndCharacterOfPosition(
			node.getStart()
		);
		console.error(
			`${file}:${line + 1}:${character + 1}: move \`@type {${type}}\` from the initializer to the declaration`
		);
	}
}

if (count > 0) {
	if (write) {
		console.log(
			`Moved ${count} initializer type casts to their declarations, run \`yarn fmt\``
		);
	} else {
		console.error(
			`\n${count} variables typed by a cast of their initializer: write \`/** @type {T} */ let x = init;\`. Move them with \`node tooling/check-declaration-type-casts.js --write\`.`
		);
		process.exitCode = 1;
	}
}
