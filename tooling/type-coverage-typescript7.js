/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// `tooling/type-coverage.js`'s identifier walk on TypeScript 7.1's API. Each
// checker call is a round trip to the TypeScript 7.1 process, so a file's
// queries go out in whole-file batches and the walk reads the answers back.
// TODO when every tooling script runs on TypeScript 7.1: fold this into `tooling/type-coverage.js`.

const { NodeFlags, SyntaxKind } = require("typescript7/ast");
const is = require("typescript7/ast/is");
const {
	API,
	ObjectFlags,
	TypeFlags,
	TypeFormatFlags
} = require("typescript7/sync");
const { root } = require("./argv");
const { openTypeScript7Projects } = require("./typescript-program");

/** @import { Node, Identifier, CallExpression, PropertyAccessExpression, NewExpression, Expression, SourceFile } from "typescript7/ast" */
/** @import { Checker, NodeHandle, Program, Signature, Symbol as CheckerSymbol, Type, TypeParameter, APIRequestGenerator } from "typescript7/sync" */

/**
 * @typedef {object} Location
 * @property {number} line the line, from 1
 * @property {number} column the column, from 0
 */

/**
 * @typedef {object} IdentifierSpot
 * @property {Location} start where the identifier starts
 * @property {Location} end where it ends, at its last character
 * @property {number} typed the length of its printed type when typed, else 0
 */

/**
 * @typedef {object} UntypedSpot
 * @property {number} line the line, from 1
 * @property {string} name the identifier or call written there
 */

/**
 * @typedef {object} WalkedFile
 * @property {IdentifierSpot[]} identifiers every identifier and `this`, in source order
 * @property {UntypedSpot[]} untyped where TypeScript infers `any` because no type is written
 */

// One `api.batch` call carries at most this many requests.
const BATCH_SIZE = 5000;

// Declaration files: `.d.ts`, `.d.mts`, `.d.cts` and `.d.<extension>.ts`.
const DECLARATION_FILE_REGEXP = /\.d\.([^./\\]+\.)?[cm]?ts$/;
const NODE_TYPES_REGEXP = /[\\/]node_modules[\\/]@types[\\/]node[\\/]/;

/**
 * Runs one request per item, in as few round trips as `BATCH_SIZE` allows.
 * @template T, R
 * @param {API} api the TypeScript 7.1 API client
 * @param {readonly T[]} items the items
 * @param {(item: T) => APIRequestGenerator<R>} request the request for one item
 * @returns {R[]} the answers, in the items' order
 */
const batchEach = (api, items, request) => {
	/** @type {R[]} */
	const results = [];
	for (let i = 0; i < items.length; i += BATCH_SIZE) {
		for (const result of api.batch(
			...items.slice(i, i + BATCH_SIZE).map(request)
		)) {
			results.push(result);
		}
	}
	return results;
};

/**
 * Opens the projects and returns the identifier walk over their files.
 * @param {string[]} configNames the configs, relative to the root
 * @param {(typeText: string) => boolean} mentionsAny whether a printed type uses `any` as a type
 * @returns {{ fileNames: string[], walkedFileNames: string[], walkFile: (fileName: string, counted: boolean) => WalkedFile, close: () => void }} every file the programs hold, the ones to walk in order, the walk and a way to stop the TypeScript 7.1 process
 */
const openTypeCoverage = (configNames, mentionsAny) => {
	const api = new API({ cwd: root });
	const projects = openTypeScript7Projects(api, configNames);

	/** @type {string[]} */
	const fileNames = [];
	/** @type {Map<string, number>} */
	const projectOfFile = new Map();
	for (const [index, { program }] of projects.entries()) {
		for (const fileName of program.getSourceFileNames()) {
			fileNames.push(fileName);
			if (
				!DECLARATION_FILE_REGEXP.test(fileName) &&
				!projectOfFile.has(fileName)
			) {
				projectOfFile.set(fileName, index);
			}
		}
	}

	/** @type {((fileName: string, counted: boolean) => WalkedFile)[]} */
	const walkers = projects.map(({ program, checker }) =>
		createWalker(api, program, checker, mentionsAny)
	);

	return {
		fileNames,
		walkedFileNames: [...projectOfFile.keys()],
		walkFile: (fileName, counted) =>
			walkers[/** @type {number} */ (projectOfFile.get(fileName))](
				fileName,
				counted
			),
		close: () => api.close()
	};
};

/**
 * Creates the identifier walk over one project's files.
 * @param {API} api the TypeScript 7.1 API client
 * @param {Program} program the project's program
 * @param {Checker} checker the project's checker
 * @param {(typeText: string) => boolean} mentionsAny whether a printed type uses `any` as a type
 * @returns {(fileName: string, counted: boolean) => WalkedFile} the walk over one file
 */
const createWalker = (api, program, checker, mentionsAny) => {
	// The platform's own declaration files: TypeScript's built-in lib and `@types/node`.
	const declarationFiles = program
		.getSourceFileNames()
		.filter((fileName) => DECLARATION_FILE_REGEXP.test(fileName));
	/** @type {Set<string>} */
	const defaultLibraryFiles = new Set();
	for (const [i, metadata] of batchEach(api, declarationFiles, (fileName) =>
		program.getSourceFileMetadata.gen(fileName)
	).entries()) {
		if (metadata && metadata.isDefaultLibrary) {
			defaultLibraryFiles.add(declarationFiles[i]);
		}
	}

	/**
	 * Tells whether a declaration file is the platform's own, as `isPlatformFile` does with TypeScript 6.
	 * @param {string} fileName the declaration's file
	 * @returns {boolean} true when the platform declares it
	 */
	const isPlatformFile = (fileName) =>
		defaultLibraryFiles.has(fileName) || NODE_TYPES_REGEXP.test(fileName);

	// Answers by node, type and declaration: the batches fill them, a miss asks alone.
	/** @type {Map<Node, Type>} */
	const typeByNode = new Map();
	/** @type {Map<Node, CheckerSymbol | undefined>} */
	const symbolByNode = new Map();
	/** @type {Map<Node, Type | undefined>} */
	const contextualTypeByNode = new Map();
	/** @type {Map<Node, Signature | undefined>} */
	const signatureByNode = new Map();
	/** @type {Map<Node, CheckerSymbol | undefined>} */
	const declaredPropertyByNode = new Map();
	/** @type {Map<Type, string>} */
	const printedTypes = new Map();
	/** @type {Map<string, Node | undefined>} */
	const resolvedDeclarations = new Map();
	/** @type {Map<Type, boolean[]>} */
	const ownAnyByDepth = new Map();

	/**
	 * @param {Node} node a node
	 * @returns {Type} its type
	 */
	const typeAt = (node) => {
		let type = typeByNode.get(node);
		if (type === undefined) {
			type = checker.getTypeAtLocation(node);
			typeByNode.set(node, type);
		}
		return type;
	};

	/**
	 * @param {Node} node a node
	 * @returns {CheckerSymbol | undefined} its symbol
	 */
	const symbolAt = (node) => {
		if (!symbolByNode.has(node)) {
			symbolByNode.set(node, checker.getSymbolAtLocation(node));
		}
		return symbolByNode.get(node);
	};

	/**
	 * @param {Expression} node an expression
	 * @returns {Type | undefined} the type its context declares
	 */
	const contextualTypeOf = (node) => {
		if (!contextualTypeByNode.has(node)) {
			contextualTypeByNode.set(node, checker.getContextualType(node));
		}
		return contextualTypeByNode.get(node);
	};

	/**
	 * @param {CallExpression | NewExpression} node a call
	 * @returns {Signature | undefined} the signature it resolves to
	 */
	const signatureOf = (node) => {
		if (!signatureByNode.has(node)) {
			signatureByNode.set(node, checker.getResolvedSignature(node));
		}
		return signatureByNode.get(node);
	};

	/**
	 * Prints a type in full, so a shortened union hides no member holding an `any`.
	 * @param {Type} type the type
	 * @returns {string} the printed type
	 */
	const printType = (type) => {
		let text = printedTypes.get(type);
		if (text === undefined) {
			text = checker.typeToString(
				type,
				undefined,
				TypeFormatFlags.NoTruncation
			);
			printedTypes.set(type, text);
		}
		return text;
	};

	/**
	 * Returns the node a declaration handle stands for, fetching each once.
	 * @param {NodeHandle | undefined} handle the handle
	 * @returns {Node | undefined} the node
	 */
	const resolve = (handle) => {
		if (!handle) return undefined;
		const key = `${handle.path}#${handle.index}`;
		if (!resolvedDeclarations.has(key)) {
			resolvedDeclarations.set(key, handle.resolve());
		}
		return resolvedDeclarations.get(key);
	};

	/**
	 * @param {readonly NodeHandle[]} declarations a symbol's declarations
	 * @returns {boolean} true when the platform declares every one
	 */
	const isPlatformDeclared = (declarations) =>
		declarations.length > 0 &&
		declarations.every((declaration) => isPlatformFile(declaration.path));

	/**
	 * @param {Node} node a node
	 * @returns {boolean} whether its result is discarded, by an expression statement or `void`
	 */
	const isDiscarded = (node) => {
		let { parent } = node;
		while (is.isParenthesizedExpression(parent)) parent = parent.parent;
		return is.isExpressionStatement(parent) || is.isVoidExpression(parent);
	};

	/**
	 * Returns the call a callee identifier makes, as `landsOnAnyOverload` reads it.
	 * @param {Node} node the identifier
	 * @returns {{ callee: Node, call: CallExpression | NewExpression } | undefined} the call whose result is used
	 */
	const usedCallOf = (node) => {
		if (!is.isIdentifier(node)) return undefined;
		const { parent } = node;
		const callee =
			is.isPropertyAccessExpression(parent) && parent.name === node
				? parent
				: node;
		const call = callee.parent;
		if (
			!(is.isCallExpression(call) || is.isNewExpression(call)) ||
			call.expression !== callee ||
			isDiscarded(call)
		) {
			return undefined;
		}
		return { callee, call };
	};

	/**
	 * Tells whether a call takes a path the checks look at: a generic signature's
	 * instantiation, or a declaration file's overload. Only then is its context asked for.
	 * @param {CallExpression | NewExpression} call the call
	 * @returns {boolean} true when it does
	 */
	const mayTakeAny = (call) => {
		const signature = signatureOf(call);
		const handle = signature && signature.declaration;
		return Boolean(
			signature &&
			(signature.target !== undefined ||
				(handle && DECLARATION_FILE_REGEXP.test(handle.path)))
		);
	};

	/**
	 * @param {CallExpression | NewExpression} call a call
	 * @returns {boolean} whether `fillsTypeArgumentWithAny` reads its type: a used result no declared type receives
	 */
	const isInferred = (call) =>
		!isDiscarded(call) && mayTakeAny(call) && !contextualTypeOf(call);

	/**
	 * Returns the property an object literal's declared type gives a name written in it.
	 * @param {Node} node the identifier
	 * @returns {CheckerSymbol | undefined} the declared property
	 */
	const declaredProperty = (node) => {
		const { parent } = node;
		if (
			!is.isIdentifier(node) ||
			!is.isPropertyAssignment(parent) ||
			parent.name !== node
		) {
			return undefined;
		}
		if (!declaredPropertyByNode.has(node)) {
			const declared = contextualTypeOf(
				/** @type {Expression} */ (parent.parent)
			);
			declaredPropertyByNode.set(
				node,
				declared && checker.getPropertyOfType(declared, node.text)
			);
		}
		return declaredPropertyByNode.get(node);
	};

	/**
	 * @param {Node | undefined} declaration a signature's declaration
	 * @returns {boolean} true when it declares type parameters
	 */
	const isGeneric = (declaration) =>
		declaration !== undefined &&
		is.isFunctionLike(declaration) &&
		"typeParameters" in declaration &&
		declaration.typeParameters !== undefined &&
		declaration.typeParameters.length > 0;

	/**
	 * Tells whether an identifier calls a built-in through an overload that
	 * returns `any` while a generic overload could type the result.
	 * @param {Node} node the identifier
	 * @returns {boolean} true when the call should take the generic overload
	 */
	const landsOnAnyOverload = (node) => {
		const used = usedCallOf(node);
		if (!used) return false;
		const { callee, call } = used;
		const signature = signatureOf(call);
		const handle = signature && signature.declaration;
		if (!handle || !isPlatformFile(handle.path) || contextualTypeOf(call)) {
			return false;
		}
		const declaration = resolve(handle);
		if (
			!declaration ||
			!is.isFunctionLike(declaration) ||
			isGeneric(declaration) ||
			!declaration.type
		) {
			return false;
		}
		/** @type {(node: Node) => boolean} */
		const writesAny = (node) =>
			node.kind === SyntaxKind.AnyKeyword ||
			Boolean(node.forEachChild(writesAny));
		if (!writesAny(declaration.type)) return false;
		const calleeType = typeAt(callee);
		const overloads = is.isNewExpression(call)
			? calleeType.getConstructSignatures()
			: calleeType.getCallSignatures();
		return overloads.some((overload) =>
			isGeneric(resolve(overload.declaration))
		);
	};

	/**
	 * Tells whether a node is `prototype` in `C.prototype` of a constructor `C`.
	 * @param {Node} node the identifier
	 * @returns {boolean} true when it is
	 */
	const isClassPrototype = (node) => {
		const { parent } = node;
		if (
			!is.isIdentifier(node) ||
			node.text !== "prototype" ||
			!is.isPropertyAccessExpression(parent) ||
			parent.name !== node
		) {
			return false;
		}
		// 7.1 moves a JSDoc type onto the declaration's own `type`.
		const symbol = symbolAt(node);
		if (
			symbol &&
			symbol.declarations.some((handle) => {
				const declaration = resolve(handle);
				return Boolean(
					declaration && "type" in declaration && declaration.type !== undefined
				);
			})
		) {
			return false;
		}
		const type = typeAt(parent.expression);
		return (type.isUnionType() ? type.getTypes() : [type]).every(
			(member) => member.getConstructSignatures().length > 0
		);
	};

	/**
	 * @param {Node} node the identifier
	 * @returns {boolean} whether it is `module` or `exports` in `module.exports`
	 */
	const isModuleExports = (node) => {
		const access = is.isPropertyAccessExpression(node.parent)
			? node.parent
			: undefined;
		return Boolean(
			access &&
			is.isIdentifier(access.expression) &&
			access.expression.text === "module" &&
			access.name.text === "exports"
		);
	};

	/**
	 * @param {Node} node the identifier
	 * @returns {boolean} true when the node is a `replace` call on a string
	 */
	const isReplaceMethod = (node) => {
		if (!is.isIdentifier(node) || node.text !== "replace") return false;
		const { parent } = node;
		if (!is.isPropertyAccessExpression(parent) || parent.name !== node) {
			return false;
		}
		const callExpr = parent.parent;
		if (!is.isCallExpression(callExpr)) return false;
		if (
			(typeAt(parent.expression).flags &
				(TypeFlags.String | TypeFlags.StringLiteral)) ===
			0
		) {
			return false;
		}
		const args = callExpr.arguments;
		if (args.length < 2) return false;
		const secondArg = args[1];
		if (
			is.isStringLiteral(secondArg) ||
			is.isNoSubstitutionTemplateLiteral(secondArg) ||
			is.isTemplateExpression(secondArg)
		) {
			return true;
		}
		return typeAt(secondArg)
			.getCallSignatures()
			.some((signature) => signature.getParameters().length === 1);
	};

	/**
	 * Tells whether a node declares or assigns a `let` written without a type or a value.
	 * @param {Node} node the identifier or `this`
	 * @returns {boolean} true at such a declaration or assignment
	 */
	const isEvolvingLetWrite = (node) => {
		if (!is.isIdentifier(node)) return false;
		const { parent } = node;
		const isWrite =
			(is.isVariableDeclaration(parent) && parent.name === node) ||
			(is.isBinaryExpression(parent) &&
				parent.left === node &&
				parent.operatorToken.kind === SyntaxKind.EqualsToken);
		if (!isWrite) return false;
		const symbol = symbolAt(node);
		const declaration = symbol && resolve(symbol.valueDeclaration);
		return Boolean(
			declaration &&
			is.isVariableDeclaration(declaration) &&
			!declaration.initializer &&
			!declaration.type
		);
	};

	/**
	 * Tells whether an identifier names a member of the platform's declarations
	 * whose own signature carries the `any`.
	 * @param {Node} node the identifier
	 * @returns {boolean} true when the `any` comes from the platform
	 */
	const isBuiltinAny = (node) => {
		const symbol = declaredProperty(node) || symbolAt(node);
		if (!symbol || !isPlatformDeclared(symbol.declarations)) return false;
		const { parent } = node;
		if (is.isPropertyAccessExpression(parent) && parent.name === node) {
			const receiver = typeAt(parent.expression);
			if (receiver.flags & TypeFlags.Any || mentionsAny(printType(receiver))) {
				return false;
			}
		}
		return true;
	};

	/**
	 * @param {Type} type a type
	 * @returns {boolean} whether a declaration file declares its symbol
	 */
	const isDeclaredInDeclarationFile = (type) => {
		const symbol = type.getSymbol();
		return Boolean(
			symbol &&
			symbol.declarations.some((declaration) =>
				DECLARATION_FILE_REGEXP.test(declaration.path)
			)
		);
	};

	/**
	 * @param {Type} type a type
	 * @returns {boolean} whether it is an object whose `any` sits only in index signatures
	 */
	const isOpenFallback = (type) => {
		const indexInfos = checker.getIndexInfosOfType(type);
		return (
			indexInfos.length > 0 &&
			indexInfos.every((info) => info.valueType.flags & TypeFlags.Any)
		);
	};

	/**
	 * Tells whether type arguments hold an `any` of this project's.
	 * @param {readonly Type[]} typeArguments the type arguments
	 * @param {readonly Type[] | undefined} typeParameters the parameters they fill
	 * @param {boolean} builtin whether the generic is a built-in one
	 * @param {number} depth how deep the walk is
	 * @returns {boolean} true when one does
	 */
	const argumentsHaveOwnAny = (typeArguments, typeParameters, builtin, depth) =>
		typeArguments.some((argument, i) => {
			if (builtin && argument.flags & TypeFlags.Any) {
				const parameter = typeParameters && typeParameters[i];
				const defaultType =
					parameter && /** @type {TypeParameter} */ (parameter).getDefault();
				if (defaultType && defaultType.flags & TypeFlags.Any) return false;
			}
			return hasOwnAny(argument, depth + 1);
		});

	/**
	 * Tells whether a type holds an `any` of this project's, as `hasOwnAny` does with TypeScript 6.
	 * @param {Type} type the type
	 * @param {number} depth how deep the walk is
	 * @returns {boolean} true when it does
	 */
	const hasOwnAny = (type, depth) => {
		if (type.flags & TypeFlags.Any) return true;
		let byDepth = ownAnyByDepth.get(type);
		if (byDepth === undefined) {
			byDepth = [];
			ownAnyByDepth.set(type, byDepth);
		}
		let result = byDepth[depth];
		if (result === undefined) {
			result = walkOwnAny(type, depth);
			byDepth[depth] = result;
		}
		return result;
	};

	/**
	 * `hasOwnAny`'s walk, once per type and depth.
	 * @param {Type} type the type
	 * @param {number} depth how deep the walk is
	 * @returns {boolean} true when it does
	 */
	const walkOwnAny = (type, depth) => {
		if (depth > 8) return mentionsAny(printType(type));
		const aliasSymbol = type.getAliasSymbol();
		if (aliasSymbol && isPlatformDeclared(aliasSymbol.declarations)) {
			const declaration = resolve(aliasSymbol.declarations[0]);
			const typeParameters =
				declaration &&
				is.isTypeAliasDeclaration(declaration) &&
				declaration.typeParameters
					? declaration.typeParameters.map((parameter) => typeAt(parameter))
					: undefined;
			return argumentsHaveOwnAny(
				type.getAliasTypeArguments() || [],
				typeParameters,
				true,
				depth
			);
		}
		if (type.isUnionType()) {
			return type.getTypes().some((member) => hasOwnAny(member, depth + 1));
		}
		if (type.isIntersectionType()) {
			const declaresFields = type.getProperties().length > 0;
			return type
				.getTypes()
				.some(
					(member) =>
						!(
							declaresFields &&
							isOpenFallback(member) &&
							member.getProperties().length === 0
						) && hasOwnAny(member, depth + 1)
				);
		}
		if (aliasSymbol) {
			return argumentsHaveOwnAny(
				type.getAliasTypeArguments() || [],
				undefined,
				false,
				depth
			);
		}
		if (type.isTypeReference()) {
			const target = type.getTarget();
			const targetSymbol = target.getSymbol();
			return argumentsHaveOwnAny(
				checker.getTypeArguments(type),
				target.getTypeParameters(),
				Boolean(targetSymbol && isPlatformDeclared(targetSymbol.declarations)),
				depth
			);
		}
		if (type.isObjectType() && type.objectFlags & ObjectFlags.Anonymous) {
			const properties = type.getProperties();
			return (
				(properties.length > 0 &&
					checker
						.getTypeOfSymbol(properties)
						.some((propertyType) => hasOwnAny(propertyType, depth + 1))) ||
				[...type.getCallSignatures(), ...type.getConstructSignatures()].some(
					(signature) => {
						const predicate = checker.getTypePredicateOfSignature(signature);
						const parameters = signature.getParameters();
						return (
							signature.getTypeParameters().some((parameter) => {
								const constraint = parameter.getConstraint();
								const defaultType = parameter.getDefault();
								return (
									(constraint !== undefined &&
										hasOwnAny(constraint, depth + 1)) ||
									(defaultType !== undefined &&
										hasOwnAny(defaultType, depth + 1))
								);
							}) ||
							(parameters.length > 0 &&
								checker
									.getTypeOfSymbol(parameters)
									.some((parameterType) =>
										hasOwnAny(parameterType, depth + 1)
									)) ||
							(predicate !== undefined &&
								predicate.type !== undefined &&
								hasOwnAny(predicate.type, depth + 1)) ||
							hasOwnAny(signature.getReturnType(), depth + 1)
						);
					}
				) ||
				((properties.length === 0 || !isOpenFallback(type)) &&
					checker
						.getIndexInfosOfType(type)
						.some((info) => hasOwnAny(info.valueType, depth + 1)))
			);
		}
		return mentionsAny(printType(type));
	};

	/**
	 * Tells whether a type names one of a signature's own type parameters,
	 * other than one this project's source defaults to `any` on purpose.
	 * @param {Set<Type>} parameters the signature's type parameters
	 * @param {Type} type the declared type
	 * @returns {boolean} true when it does
	 */
	const namesTypeParameter = (parameters, type) => {
		if (type.isTypeParameter()) {
			if (!parameters.has(type)) return false;
			const defaultType = type.getDefault();
			if (!defaultType || !(defaultType.flags & TypeFlags.Any)) return true;
			const symbol = type.getSymbol();
			return (
				!symbol ||
				symbol.declarations.every((declaration) =>
					DECLARATION_FILE_REGEXP.test(declaration.path)
				)
			);
		}
		return (
			(type.isUnionType() || type.isIntersectionType()) &&
			type.getTypes().some((member) => namesTypeParameter(parameters, member))
		);
	};

	/**
	 * Tells whether a call's type sets `any` where its declared type names a type parameter of the call.
	 * @param {Set<Type>} parameters the call's type parameters
	 * @param {Type} declared the declared return type
	 * @param {Type} actual the type the call has
	 * @param {number} depth how deep the walk is
	 * @returns {boolean} true when a type parameter became `any`
	 */
	const setsParameterToAny = (parameters, declared, actual, depth) => {
		if (depth > 4) return false;
		if (actual.flags & TypeFlags.Any) {
			return namesTypeParameter(parameters, declared);
		}
		/** @type {readonly Type[] | undefined} */
		let declaredArguments;
		/** @type {readonly Type[] | undefined} */
		let actualArguments;
		const declaredAlias = declared.getAliasSymbol();
		const actualAlias = actual.getAliasSymbol();
		if (declaredAlias && actualAlias && declaredAlias.id === actualAlias.id) {
			declaredArguments = declared.getAliasTypeArguments();
			actualArguments = actual.getAliasTypeArguments();
		} else if (
			declared.isTypeReference() &&
			actual.isTypeReference() &&
			declared.getTarget().id === actual.getTarget().id
		) {
			declaredArguments = checker.getTypeArguments(declared);
			actualArguments = checker.getTypeArguments(actual);
		} else if (
			(declared.isUnionType() || declared.isIntersectionType()) &&
			(actual.isUnionType() || actual.isIntersectionType())
		) {
			const actualMembers = actual.getTypes();
			return declared
				.getTypes()
				.some((member) =>
					actualMembers.some((actualMember) =>
						setsParameterToAny(parameters, member, actualMember, depth + 1)
					)
				);
		}
		if (!declaredArguments || !actualArguments) return false;
		const actualList = actualArguments;
		return declaredArguments.some(
			(argument, i) =>
				i < actualList.length &&
				setsParameterToAny(parameters, argument, actualList[i], depth + 1)
		);
	};

	/**
	 * Tells whether a `new` or call expression gets a type argument TypeScript fills with `any`.
	 * @param {CallExpression | NewExpression} node the expression
	 * @param {Type} type the call's type, without `null` and `undefined`
	 * @returns {boolean} true when it does
	 */
	const fillsTypeArgumentWithAny = (node, type) => {
		const signature = /** @type {Signature} */ (signatureOf(node));
		const handle = signature.declaration;
		const written = node.typeArguments ? node.typeArguments.length : 0;
		const generic = genericByCall.get(node);
		if (generic) {
			const typeParameters = generic.getTypeParameters();
			return (
				typeParameters.length > written &&
				setsParameterToAny(
					new Set(typeParameters.slice(written)),
					/** @type {Type} */ (returnTypeBySignature.get(generic)),
					type,
					0
				)
			);
		}
		if (
			written !== 0 ||
			!handle ||
			!DECLARATION_FILE_REGEXP.test(handle.path) ||
			!type.isTypeReference() ||
			checker
				.getTypeArguments(type)
				.every((argument) => !(argument.flags & TypeFlags.Any))
		) {
			return false;
		}
		if (is.isNewExpression(node)) return true;
		if (!defaultLibraryFiles.has(handle.path)) return false;
		const declaration = resolve(handle);
		const owner = declaration && declaration.parent;
		return Boolean(
			owner &&
			is.isInterfaceDeclaration(owner) &&
			owner.name.text === "ArrayConstructor"
		);
	};

	/**
	 * Tells whether a node names a variable an empty array literal starts with no declared type.
	 * @param {Node} node the identifier
	 * @returns {boolean} true at such a declaration
	 */
	const isUntypedEmptyArray = (node) => {
		const { parent } = node;
		if (!is.isVariableDeclaration(parent) || parent.name !== node) return false;
		let { initializer } = parent;
		// A JSDoc `@type` cast turns the parentheses' content into an `as` expression.
		while (initializer && is.isParenthesizedExpression(initializer)) {
			initializer = initializer.expression;
		}
		return Boolean(
			initializer &&
			is.isArrayLiteralExpression(initializer) &&
			initializer.elements.length === 0 &&
			!parent.type
		);
	};

	/**
	 * Answers whole-file batches of the queries the walk asks for every identifier and call.
	 * @param {Node[]} identifiers the identifiers and `this`
	 * @param {(CallExpression | NewExpression)[]} calls the calls the walk counts
	 * @returns {void}
	 */
	const prefetch = (identifiers, calls) => {
		/** @type {PropertyAccessExpression[]} */
		const assignedProperties = [];
		/** @type {Node[]} */
		const literalNames = [];
		/** @type {Node[]} */
		const plain = [];
		/** @type {Set<CallExpression | NewExpression>} */
		const usedCalls = new Set();
		for (const node of identifiers) {
			const { parent } = node;
			if (
				is.isPropertyAccessExpression(parent) &&
				parent.name === node &&
				is.isBinaryExpression(parent.parent) &&
				parent.parent.left === parent &&
				parent.parent.operatorToken.kind === SyntaxKind.EqualsToken
			) {
				assignedProperties.push(parent);
			} else if (is.isPropertyAssignment(parent) && parent.name === node) {
				literalNames.push(node);
			} else {
				plain.push(node);
			}
			const used = usedCallOf(node);
			if (used) usedCalls.add(used.call);
		}
		for (const call of calls) {
			if (!isDiscarded(call)) usedCalls.add(call);
		}

		// Signatures before contexts: 7.1 can type a callback's parameter
		// `any` for good when asked for the call's context first.
		const calledNodes = [...usedCalls].filter(
			(call) => !signatureByNode.has(call)
		);
		const signatures = batchEach(api, calledNodes, (call) =>
			checker.getResolvedSignature.gen(call)
		);
		for (const [i, call] of calledNodes.entries()) {
			signatureByNode.set(call, signatures[i]);
		}

		const contextualNodes = [
			...[...usedCalls].filter((call) => mayTakeAny(call)),
			...literalNames.map((node) => node.parent.parent)
		].filter((node) => !contextualTypeByNode.has(node));
		const contextualTypes = batchEach(api, contextualNodes, (node) =>
			checker.getContextualType.gen(/** @type {Expression} */ (node))
		);
		for (const [i, node] of contextualNodes.entries()) {
			contextualTypeByNode.set(node, contextualTypes[i]);
		}

		const declaredNames = literalNames.filter(
			(node) =>
				!declaredPropertyByNode.has(node) &&
				contextualTypeByNode.get(node.parent.parent)
		);
		const properties = batchEach(api, declaredNames, (node) =>
			checker.getPropertyOfType.gen(
				/** @type {Type} */ (contextualTypeByNode.get(node.parent.parent)),
				/** @type {Identifier} */ (node).text
			)
		);
		for (const node of literalNames) {
			declaredPropertyByNode.set(node, undefined);
		}
		for (const [i, node] of declaredNames.entries()) {
			declaredPropertyByNode.set(node, properties[i]);
		}

		const assignedSymbols =
			assignedProperties.length > 0
				? checker.getSymbolAtLocation(assignedProperties)
				: [];
		/** @type {Node[]} */
		const symbolTyped = [];
		/** @type {CheckerSymbol[]} */
		const symbols = [];
		for (const [i, access] of assignedProperties.entries()) {
			symbolByNode.set(access, assignedSymbols[i]);
			const symbol = assignedSymbols[i];
			const { name } = access;
			if (symbol) {
				symbolTyped.push(name);
				symbols.push(symbol);
			} else {
				plain.push(name);
			}
		}
		for (const node of literalNames) {
			const property = declaredPropertyByNode.get(node);
			if (property) {
				symbolTyped.push(node);
				symbols.push(property);
			} else {
				plain.push(node);
			}
		}
		const symbolTypes =
			symbols.length > 0 ? checker.getTypeOfSymbol(symbols) : [];
		for (const [i, node] of symbolTyped.entries()) {
			identifierTypes.set(node, symbolTypes[i]);
		}

		// A literal name without a declared property takes its value's type.
		const located = plain.map((node) =>
			is.isPropertyAssignment(node.parent) && node.parent.name === node
				? node.parent.initializer
				: node
		);
		for (const call of calls) {
			if (isInferred(call)) located.push(call);
		}
		const unknownNodes = located.filter((node) => !typeByNode.has(node));
		const types =
			unknownNodes.length > 0 ? checker.getTypeAtLocation(unknownNodes) : [];
		for (const [i, node] of unknownNodes.entries()) {
			typeByNode.set(node, types[i]);
		}
		for (const [i, node] of plain.entries()) {
			identifierTypes.set(node, typeAt(located[i]));
		}

		const unprinted = [...new Set(identifierTypes.values())].filter(
			(type) => !printedTypes.has(type)
		);
		const texts = batchEach(api, unprinted, (type) =>
			checker.typeToString.gen(type, undefined, TypeFormatFlags.NoTruncation)
		);
		for (const [i, type] of unprinted.entries()) {
			printedTypes.set(type, texts[i]);
		}
	};

	// Each identifier's type, as `getIdentifierType` reads it with TypeScript 6.
	/** @type {Map<Node, Type>} */
	const identifierTypes = new Map();
	// The generic signature an instantiated call's declaration has, and its return type.
	/** @type {Map<Node, Signature>} */
	const genericByCall = new Map();
	/** @type {Map<Node, Signature>} */
	const genericByDeclaration = new Map();
	/** @type {Map<Signature, Type>} */
	const returnTypeBySignature = new Map();

	/**
	 * Answers in batches what `fillsTypeArgumentWithAny` asks about instantiated calls: the generic
	 * signature, read off the declaration as an optional call's target has its type parameters filled.
	 * @param {(CallExpression | NewExpression)[]} calls calls whose resolved signature has a target
	 * @returns {void}
	 */
	const prefetchGenerics = (calls) => {
		const signatures = calls.map(
			(call) => /** @type {Signature} */ (signatureByNode.get(call))
		);
		const targets = batchEach(api, signatures, (signature) =>
			signature.getTarget.gen()
		);
		const handles = [
			...new Map(
				signatures
					.map((signature) => signature.declaration)
					.filter((handle) => handle !== undefined)
					.map((handle) => [`${handle.path}#${handle.index}`, handle])
			)
		].filter(([key]) => !resolvedDeclarations.has(key));
		for (const [i, node] of batchEach(api, handles, ([, handle]) =>
			handle.resolve.gen()
		).entries()) {
			resolvedDeclarations.set(handles[i][0], node);
		}
		const declarations = [
			...new Set(
				signatures
					.map((signature) => resolve(signature.declaration))
					.filter(
						(declaration) =>
							declaration !== undefined &&
							is.isFunctionLike(declaration) &&
							!genericByDeclaration.has(declaration)
					)
			)
		];
		for (const [i, generic] of batchEach(
			api,
			/** @type {Node[]} */ (declarations),
			(declaration) => checker.getSignatureFromDeclaration.gen(declaration)
		).entries()) {
			genericByDeclaration.set(/** @type {Node} */ (declarations[i]), generic);
		}
		for (const [i, call] of calls.entries()) {
			const declaration = resolve(signatures[i].declaration);
			genericByCall.set(
				call,
				(declaration && genericByDeclaration.get(declaration)) ||
					/** @type {Signature} */ (targets[i])
			);
		}
		const generics = [...new Set(genericByCall.values())].filter(
			(generic) => !returnTypeBySignature.has(generic)
		);
		for (const [i, returnType] of batchEach(api, generics, (generic) =>
			checker.getReturnTypeOfSignature.gen(generic)
		).entries()) {
			returnTypeBySignature.set(generics[i], returnType);
		}
	};

	return (fileName, counted) => {
		const sourceFile = /** @type {SourceFile} */ (
			program.getSourceFile(fileName)
		);
		/** @type {Node[]} */
		const identifiers = [];
		/** @type {(CallExpression | NewExpression)[]} */
		const calls = [];
		// Identifiers and counted calls, in the order TypeScript 6's walk meets them.
		/** @type {Node[]} */
		const order = [];
		/**
		 * @param {Node} node the node to be walked
		 * @returns {void}
		 */
		const walk = (node) => {
			// 7.1 parses JSDoc types into the tree; TypeScript 6's walk never visits them.
			if (node.flags & NodeFlags.Reparsed) return;
			if (is.isIdentifier(node) || node.kind === SyntaxKind.ThisKeyword) {
				identifiers.push(node);
				order.push(node);
			}
			if (counted && (is.isNewExpression(node) || is.isCallExpression(node))) {
				calls.push(node);
				order.push(node);
			}
			node.forEachChild(walk);
		};
		sourceFile.forEachChild(walk);
		// Node answers serve one file only; type and declaration answers stay.
		for (const answers of [
			typeByNode,
			symbolByNode,
			contextualTypeByNode,
			signatureByNode,
			declaredPropertyByNode,
			identifierTypes,
			genericByCall
		]) {
			answers.clear();
		}
		prefetch(identifiers, calls);

		const inferredCalls = calls.filter(isInferred);
		const nonNullableTypes = batchEach(api, inferredCalls, (call) =>
			checker.getNonNullableType.gen(typeAt(call))
		);
		/** @type {Map<Node, Type>} */
		const nonNullableTypeByCall = new Map();
		for (const [i, call] of inferredCalls.entries()) {
			nonNullableTypeByCall.set(call, nonNullableTypes[i]);
		}
		prefetchGenerics(
			inferredCalls.filter(
				(call) =>
					/** @type {Signature} */ (signatureByNode.get(call)).target !==
					undefined
			)
		);
		// Identifiers whose type may hold an `any`: the slow tests read their symbols.
		const suspicious = identifiers.filter((node) => {
			const type = /** @type {Type} */ (identifierTypes.get(node));
			return (
				(type.flags & TypeFlags.Any || mentionsAny(printType(type))) &&
				!symbolByNode.has(node)
			);
		});
		if (suspicious.length > 0) {
			for (const [i, symbol] of checker
				.getSymbolAtLocation(suspicious)
				.entries()) {
				symbolByNode.set(suspicious[i], symbol);
			}
		}

		/** @type {IdentifierSpot[]} */
		const spots = [];
		/** @type {UntypedSpot[]} */
		const untyped = [];
		for (const node of order) {
			if (is.isNewExpression(node) || is.isCallExpression(node)) {
				const type = nonNullableTypeByCall.get(node);
				if (type && fillsTypeArgumentWithAny(node, type)) {
					const { line } = sourceFile.getLineAndCharacterOfPosition(
						node.getStart(sourceFile)
					);
					const callee = node.expression.getText(sourceFile);
					untyped.push({
						line: line + 1,
						name: is.isNewExpression(node) ? `new ${callee}()` : `${callee}()`
					});
				}
				continue;
			}
			const type = /** @type {Type} */ (identifierTypes.get(node));
			const typeText = printType(type);
			const { parent } = node;
			const isTyped =
				// Cheap tests first: most identifiers hold no `any` at all.
				((!(type.flags & TypeFlags.Any) && !mentionsAny(typeText)) ||
					((is.isLabeledStatement(parent) ||
						is.isBreakStatement(parent) ||
						is.isContinueStatement(parent)) &&
						parent.label === node) ||
					isModuleExports(node) ||
					(is.isQualifiedName(parent) && parent.left === node) ||
					(is.isBindingElement(parent) && parent.propertyName === node) ||
					isClassPrototype(node) ||
					isReplaceMethod(node) ||
					(is.isPropertyAccessExpression(parent) &&
						isDeclaredInDeclarationFile(typeAt(parent.expression))) ||
					(/^(<.*>)?\(/.test(typeText) && isDeclaredInDeclarationFile(type)) ||
					isBuiltinAny(node) ||
					isEvolvingLetWrite(node) ||
					(!(type.flags & TypeFlags.Any) && !hasOwnAny(type, 0))) &&
				!landsOnAnyOverload(node);
			const start = sourceFile.getLineAndCharacterOfPosition(
				node.getStart(sourceFile)
			);
			const end = sourceFile.getLineAndCharacterOfPosition(node.end);
			spots.push({
				start: { line: start.line + 1, column: start.character },
				end: { line: end.line + 1, column: end.character - 1 },
				typed: isTyped ? typeText.length : 0
			});
			if (!isTyped && counted && isUntypedEmptyArray(node)) {
				untyped.push({
					line: start.line + 1,
					name: node.getText(sourceFile)
				});
			}
		}
		return { identifiers: spots, untyped };
	};
};

module.exports = openTypeCoverage;
