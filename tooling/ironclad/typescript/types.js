/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Prints the types of a TypeScript tree as the JSDoc that says the same: on one
 * line, from the tree alone, each name as the JSDoc of the file finds it.
 */

const syntax = require("../../../lib/javascript/syntax");

const { Field, Flag, NodeType, Part } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */

/**
 * What a type's own name stands for in the JSDoc, by the names of the file.
 * @typedef {object} TypeNames
 * @property {(names: string[]) => string} print gives the name written `A.B.C`
 * @property {string} self the class around it, for `this`, `""` for none
 */

// The types that have no name but their own.
/** @type {Map<number, string>} */
const KEYWORDS = new Map([
	[NodeType.TSAnyKeyword, "any"],
	[NodeType.TSBigIntKeyword, "bigint"],
	[NodeType.TSBooleanKeyword, "boolean"],
	[NodeType.TSIntrinsicKeyword, "intrinsic"],
	[NodeType.TSNeverKeyword, "never"],
	[NodeType.TSNullKeyword, "null"],
	[NodeType.TSNumberKeyword, "number"],
	[NodeType.TSObjectKeyword, "object"],
	[NodeType.TSStringKeyword, "string"],
	[NodeType.TSSymbolKeyword, "symbol"],
	[NodeType.TSUndefinedKeyword, "undefined"],
	[NodeType.TSUnknownKeyword, "unknown"],
	[NodeType.TSVoidKeyword, "void"]
]);

// What no value of the strict mode has a type of, and how TypeScript calls it.
/** @type {Map<number, string>} */
const INEXPRESSIBLE = new Map([
	[NodeType.TSAnyKeyword, "`any`"],
	[NodeType.TSConditionalType, "a conditional type"],
	[NodeType.TSConstructorType, "a constructor type"],
	[NodeType.TSInferType, "`infer`"],
	[NodeType.TSIntrinsicKeyword, "`intrinsic`"],
	[NodeType.TSMappedType, "a mapped type"],
	[NodeType.TSObjectKeyword, "`object`"],
	[NodeType.TSSymbolKeyword, "`symbol`"],
	[NodeType.TSTemplateLiteralType, "a template literal type"],
	[NodeType.TSUnknownKeyword, "`unknown`"]
]);

// How tight each type binds: one looser than its place wants is parenthesized.
const LOOSE = 0;
const UNION = 1;
const INTERSECTION = 2;
const OPERATOR = 3;
const POSTFIX = 4;

/** @type {Map<number, number>} */
const TIGHTNESS = new Map([
	[NodeType.TSConditionalType, LOOSE],
	[NodeType.TSConstructorType, LOOSE],
	[NodeType.TSFunctionType, LOOSE],
	[NodeType.TSInferType, OPERATOR],
	[NodeType.TSIntersectionType, INTERSECTION],
	[NodeType.TSTypeOperator, OPERATOR],
	[NodeType.TSUnionType, UNION]
]);

/**
 * Prints types.
 */
class TypePrinter {
	/**
	 * @param {SyntaxTree} site the tree
	 * @param {string} source its source
	 * @param {TypeNames} names what names stand for
	 */
	constructor(site, source, names) {
		/** @type {SyntaxTree} */
		this.site = site;
		/** @type {string} */
		this.source = source;
		/** @type {TypeNames} */
		this.names = names;
	}

	/**
	 * @param {number} field a field that is a list
	 * @param {number} node its node
	 * @returns {number[]} what it holds
	 */
	list(field, node) {
		const { site } = this;
		return Array.from({ length: site.fieldCount(field, node) }, (_, i) =>
			site.field(i, field, node)
		);
	}

	/**
	 * @param {number} node a type, or the annotation around one
	 * @param {number=} tightness how tight its place binds
	 * @returns {string} it
	 */
	print(node, tightness = LOOSE) {
		const { site } = this;
		if (site.type(node) === NodeType.TSTypeAnnotation) {
			return this.print(site.field(0, Field.typeAnnotation, node), tightness);
		}
		const own = TIGHTNESS.get(site.type(node));
		const text = this.write(node);
		return own !== undefined && own < tightness ? `(${text})` : text;
	}

	/**
	 * @param {number} node a name, `A` or `A.B`
	 * @returns {string[]} its parts
	 */
	parts(node) {
		const { site } = this;
		if (site.type(node) === NodeType.TSQualifiedName) {
			return [
				...this.parts(site.field(0, Field.left, node)),
				...this.parts(site.field(0, Field.right, node))
			];
		}
		// `extends a.B` holds an expression.
		if (site.type(node) === NodeType.MemberExpression) {
			return [
				...this.parts(site.field(0, Field.object, node)),
				...this.parts(site.field(0, Field.property, node))
			];
		}
		return [this.text(node)];
	}

	/**
	 * @param {number} node a node
	 * @returns {string} its source, on one line
	 */
	text(node) {
		const { site, source } = this;
		return site.type(node) === NodeType.Identifier
			? site.name(node)
			: source.slice(site.start(node), site.end(node)).replace(/\s+/g, " ");
	}

	/**
	 * @param {number} node what holds type arguments
	 * @param {number=} field where
	 * @returns {string} them, `<A, B>`, `""` for none
	 */
	args(node, field = Field.typeArguments) {
		const args = this.site.field(0, field, node);
		return args === 0
			? ""
			: `<${this.list(Field.params, args)
					.map((item) => this.print(item))
					.join(", ")}>`;
	}

	/**
	 * @param {number} node a function type, or a member that is called
	 * @returns {string} what it takes, `(a: A, b?: B)`
	 */
	parameters(node) {
		const { site } = this;
		return `(${this.list(Field.params, node)
			.map((parameter, i) => {
				const isRest = site.type(parameter) === NodeType.RestElement;
				const type = site.field(0, Field.typeAnnotation, parameter);
				const named = isRest
					? site.field(0, Field.argument, parameter)
					: parameter;
				const name =
					site.type(named) === NodeType.Identifier
						? site.name(named)
						: `argument${i}`;
				return `${isRest ? "..." : ""}${name}${
					site.flag(Flag.optional, parameter) ? "?" : ""
				}: ${type === 0 ? "any" : this.print(type)}`;
			})
			.join(", ")})`;
	}

	/**
	 * @param {number} node a function type, or a member that is called
	 * @returns {string} it as a function type
	 */
	functionType(node) {
		const returns = this.site.field(0, Field.returnType, node);
		return `${this.parameters(node)} => ${
			returns === 0 ? "any" : this.print(returns)
		}`;
	}

	/**
	 * @param {number} member a member of an object type
	 * @returns {{ key: string, isPlain: boolean, optional: boolean, isReadonly: boolean, type: string } | null} it, `null` for one with no name
	 */
	member(member) {
		const { site } = this;
		const type = site.type(member);
		if (
			type !== NodeType.TSPropertySignature &&
			type !== NodeType.TSMethodSignature
		) {
			return null;
		}
		const key = site.field(0, Field.key, member);
		if (site.flag(Flag.computed, member)) return null;
		const optional = site.flag(Flag.optional, member);
		const isReadonly = site.flag(Flag.readonly, member);
		const written = {
			key: this.text(key),
			isPlain: site.type(key) === NodeType.Identifier,
			optional,
			isReadonly
		};
		if (type === NodeType.TSPropertySignature) {
			const own = site.field(0, Field.typeAnnotation, member);
			return { ...written, type: own === 0 ? "any" : this.print(own) };
		}
		// An accessor is a property to whoever reads or writes it.
		const kind = site.textOf(Part.kind, member);
		if (kind === "get") {
			const returns = site.field(0, Field.returnType, member);
			return { ...written, type: returns === 0 ? "any" : this.print(returns) };
		}
		if (kind === "set") return null;
		return { ...written, type: this.functionType(member) };
	}

	/**
	 * @param {number[]} members an object type's members
	 * @returns {string} the type
	 */
	objectType(members) {
		const { site } = this;
		if (members.length === 1) {
			const [only] = members;
			if (site.type(only) === NodeType.TSCallSignatureDeclaration) {
				return this.functionType(only);
			}
			if (site.type(only) === NodeType.TSIndexSignature) {
				const key = site.field(0, Field.parameters, only);
				const keyType = site.field(0, Field.typeAnnotation, key);
				const value = site.field(0, Field.typeAnnotation, only);
				return `Record<${this.print(keyType)}, ${
					value === 0 ? "any" : this.print(value)
				}>`;
			}
		}
		const written = members.map((member) => {
			const read = this.member(member);
			if (read !== null) {
				return `${read.isReadonly ? "readonly " : ""}${read.key}${
					read.optional ? "?" : ""
				}: ${read.type}`;
			}
			return this.text(member).replace(/[,;]$/, "");
		});
		return written.length === 0 ? "{}" : `{ ${written.join(", ")} }`;
	}

	/**
	 * @param {number} node a type
	 * @returns {string} it, as if nothing were around it
	 */
	write(node) {
		const { site } = this;
		const type = site.type(node);
		const keyword = KEYWORDS.get(type);
		if (keyword !== undefined) return keyword;
		const at = (/** @type {number} */ field) => site.field(0, field, node);
		switch (type) {
			case NodeType.Identifier:
			case NodeType.TSQualifiedName:
			case NodeType.MemberExpression:
				return this.names.print(this.parts(node));
			case NodeType.TSTypeReference:
				return `${this.names.print(this.parts(at(Field.typeName)))}${this.args(node)}`;
			case NodeType.TSClassImplements:
			case NodeType.TSInterfaceHeritage:
				return `${this.names.print(this.parts(at(Field.expression)))}${this.args(node)}`;
			case NodeType.TSThisType:
				return this.names.self === "" ? "this" : this.names.self;
			case NodeType.TSArrayType:
				return `${this.print(at(Field.elementType), POSTFIX)}[]`;
			case NodeType.TSUnionType:
			case NodeType.TSIntersectionType: {
				const isUnion = type === NodeType.TSUnionType;
				return this.list(Field.types, node)
					.map((item) => this.print(item, isUnion ? INTERSECTION : OPERATOR))
					.join(isUnion ? " | " : " & ");
			}
			case NodeType.TSFunctionType:
				return `${this.templates(node)}${this.functionType(node)}`;
			case NodeType.TSConstructorType:
				return `new ${this.functionType(node)}`;
			case NodeType.TSTypeLiteral:
				return this.objectType(this.list(Field.members, node));
			case NodeType.TSTupleType:
				return `[${this.list(Field.elementTypes, node)
					.map((item) => this.print(item))
					.join(", ")}]`;
			case NodeType.TSNamedTupleMember:
				return `${this.print(at(Field.elementType))}${
					site.flag(Flag.optional, node) ? "?" : ""
				}`;
			case NodeType.TSOptionalType:
				return `${this.print(at(Field.typeAnnotation), POSTFIX)}?`;
			case NodeType.TSRestType:
				return `...${this.print(at(Field.typeAnnotation), POSTFIX)}`;
			case NodeType.TSLiteralType: {
				const literal = at(Field.literal);
				const value =
					site.type(literal) === NodeType.Literal ? site.value(literal) : null;
				return typeof value === "string"
					? JSON.stringify(value)
					: this.text(literal);
			}
			case NodeType.TSTypeOperator: {
				const operator = site.textOf(Part.operator, node);
				const inner = this.print(at(Field.typeAnnotation), OPERATOR);
				// It forbids writes, which TypeScript has checked: the value is the same.
				return operator === "readonly" ? inner : `${operator} ${inner}`;
			}
			case NodeType.TSIndexedAccessType:
				return `${this.print(at(Field.objectType), POSTFIX)}[${this.print(at(Field.indexType))}]`;
			case NodeType.TSTypeQuery: {
				const name = at(Field.exprName);
				// The file of an import named here is read for its type.
				this.names.print([this.parts(name)[0]]);
				return `typeof ${
					site.type(name) === NodeType.TSImportType
						? this.write(name)
						: this.parts(name).join(".")
				}${this.args(node)}`;
			}
			case NodeType.TSTypePredicate: {
				// It returns nothing, and throws where the type is wrong.
				if (site.flag(Flag.asserts, node)) return "void";
				const name = at(Field.parameterName);
				return `${
					site.type(name) === NodeType.TSThisType ? "this" : this.text(name)
				} is ${this.print(at(Field.typeAnnotation))}`;
			}
			case NodeType.TSImportType: {
				const qualifier = at(Field.qualifier);
				return `import(${JSON.stringify(site.value(at(Field.source)))})${
					qualifier === 0 ? "" : `.${this.parts(qualifier).join(".")}`
				}${this.args(node)}`;
			}
			case NodeType.TSConditionalType:
				return `${this.print(at(Field.checkType), UNION)} extends ${this.print(
					at(Field.extendsType),
					UNION
				)} ? ${this.print(at(Field.trueType))} : ${this.print(at(Field.falseType))}`;
			default:
				return this.text(node);
		}
	}

	/**
	 * @param {number} node what declares type parameters
	 * @returns {string} them, `<T extends B>`, `""` for none
	 */
	templates(node) {
		const declared = this.site.field(0, Field.typeParameters, node);
		return declared === 0 ? "" : this.text(declared);
	}

	/**
	 * @param {number} node a type
	 * @returns {{ node: number, name: string } | null} the first part of it no value of the strict mode has, and what that is called
	 */
	inexpressible(node) {
		const { site } = this;
		const nodes = [node];
		for (let at = nodes.pop(); at !== undefined; at = nodes.pop()) {
			const name = INEXPRESSIBLE.get(site.type(at));
			if (name !== undefined) return { node: at, name };
			if (
				site.type(at) === NodeType.TSTypeOperator &&
				site.textOf(Part.operator, at) !== "readonly"
			) {
				return { node: at, name: `\`${site.textOf(Part.operator, at)}\`` };
			}
			// It says of a value that is there what it is, and gives none itself.
			if (site.type(at) === NodeType.TSTypePredicate) continue;
			// Compiled as its second argument, whatever the first one is.
			if (
				site.type(at) === NodeType.TSTypeReference &&
				this.text(site.field(0, Field.typeName, at)) === "CompiledAs"
			) {
				continue;
			}
			if (
				site.type(at) === NodeType.TSTypeLiteral &&
				site.fieldCount(Field.members, at) > 1
			) {
				const index = this.list(Field.members, at).find(
					(member) => site.type(member) === NodeType.TSIndexSignature
				);
				if (index !== undefined) {
					return {
						node: index,
						name: "an index signature beside other members"
					};
				}
			}
			site.pushChildren(at, nodes);
		}
		return null;
	}
}

module.exports = { TypePrinter };
