/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { Field, Flag, NodeType } = require("./data");
const {
	SyntaxTree,
	WebpackParser,
	isIdentifierStart,
	tokContexts,
	tokTypes
} = require("./syntax-parser");

/** @import { Expression, Pattern, LiteralValue, TreeValue, TreeNode, AnyNode, UnfinishedNode, TokenType, TreeTypeCode } from "./syntax-parser.js" */

/**
 * @typedef {object} MemberModifiers what stands before or after a class member's name
 * @property {string | undefined} accessibility `public`, `private` or `protected`
 * @property {number} flags the `Flag` bits of the others
 */

/** @typedef {{ [field: string]: number | number[] }} HeldFields what a record's node gets once it is written, by field */
/** @typedef {AnyNode | UnfinishedNode} NodeRecord a record the parser fills before it writes the node */

// cspell:ignore binop, Prec

// `parseFunction`'s bit for a function in statement position.
const FUNC_STATEMENT = 1;

/** @type {Readonly<Record<string, number>>} the types a single word names */
const KEYWORD_TYPES = Object.freeze(
	Object.assign(Object.create(null), {
		any: NodeType.TSAnyKeyword,
		bigint: NodeType.TSBigIntKeyword,
		boolean: NodeType.TSBooleanKeyword,
		never: NodeType.TSNeverKeyword,
		null: NodeType.TSNullKeyword,
		number: NodeType.TSNumberKeyword,
		object: NodeType.TSObjectKeyword,
		string: NodeType.TSStringKeyword,
		symbol: NodeType.TSSymbolKeyword,
		undefined: NodeType.TSUndefinedKeyword,
		unknown: NodeType.TSUnknownKeyword,
		void: NodeType.TSVoidKeyword
	})
);

/** @type {Readonly<Record<string, number>>} each member modifier's `Flag` bit, `0` for an accessibility */
const MODIFIER_FLAGS = Object.freeze(
	Object.assign(Object.create(null), {
		public: 0,
		private: 0,
		protected: 0,
		readonly: Flag.readonly,
		override: Flag.override,
		declare: Flag.declare,
		abstract: Flag.abstract
	})
);

/** @type {Readonly<Record<string, number>>} the type a function without a body is written as */
const BODILESS_TYPES = Object.freeze({
	[NodeType.FunctionDeclaration]: NodeType.TSDeclareFunction,
	[NodeType.FunctionExpression]: NodeType.TSEmptyBodyFunctionExpression
});

/**
 * A tree whose nodes hold TypeScript's fields beside ESTree's, in slots a
 * JavaScript writer leaves out and this one therefore clears.
 */
class TypeScriptTree extends SyntaxTree {
	constructor() {
		super(true);
	}

	/**
	 * @template {string} [T=string]
	 * @param {TreeTypeCode<T> | number} type the node's `NodeType`
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @param {number} flags its `Flag` bits
	 * @param {(number | null)=} slot0 its record's first slot
	 * @param {(number | null)=} slot1 the second
	 * @param {(number | null)=} slot2 the third
	 * @param {(number | null)=} slot3 the fourth, every later one cleared
	 * @returns {TreeNode<T>} the new node
	 */
	addNode(type, start, end, flags, slot0, slot1, slot2, slot3) {
		const node = super.addNode(
			type,
			start,
			end,
			flags,
			slot0,
			slot1,
			slot2,
			slot3
		);
		const count = this._slotCounts[type];
		if (count > 4) {
			const base = this._bases[node];
			this._slots.fill(0, base + 4, base + count);
		}
		return node;
	}

	/**
	 * @template {string} [T=string]
	 * @param {TreeTypeCode<T> | number} type the node's `NodeType`
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @param {number} flags its flags
	 * @param {number} slot0 its first slot
	 * @param {number} slot1 its second slot
	 * @returns {TreeNode<T>} the new node
	 */
	addNode2(type, start, end, flags, slot0, slot1) {
		return this.addNode(type, start, end, flags, slot0, slot1);
	}

	/**
	 * @template {string} [T=string]
	 * @param {TreeTypeCode<T> | number} type the node's `NodeType`
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @param {TreeValue} value its value
	 * @returns {TreeNode<T>} the new node
	 */
	addValueNode(type, start, end, value) {
		return this.addNode(type, start, end, 0, this.addValue(value));
	}

	/**
	 * Retypes a node, whose record moves where the new type holds more fields,
	 * as an array read as a pattern after all may be annotated.
	 * @param {number} node the node
	 * @param {number} type its new `NodeType`
	 * @returns {void}
	 */
	setType(node, type) {
		const count = this._slotCounts[this._types[node]];
		if (this._slotCounts[type] <= count) {
			super.setType(node, type);
			return;
		}
		const flags = this._flags[node];
		const from = this._bases[node];
		this.setTypeEmpty(node, type);
		this._flags[node] = flags;
		this._slots.copyWithin(this._bases[node], from, from + count);
	}
}

/**
 * webpack's parser writing TypeScript's syntax into the tree, as
 * typescript-eslint's trees hold it, where `WebpackParser` skips it.
 */
class TypeScriptParser extends WebpackParser {
	/**
	 * @param {ConstructorParameters<typeof WebpackParser>[0]} options options
	 * @param {string} input source code
	 * @param {number=} startPos start position
	 */
	constructor(options, input, startPos) {
		super(options, input, startPos);
		/** @type {Map<NodeRecord, HeldFields>} what each record's node gets, by record */
		this._held = new Map();
		/** @type {Set<NodeRecord>} the function records read without a body */
		this._bodiless = new Set();
		// type arguments read before the call, `new` or class they belong to
		this._pendingTypeArguments = 0;
		// where the superclass being read starts, whose type arguments the class holds
		this._heritageStart = -1;
		// where the `abstract` of the next class starts
		this._abstractStart = -1;
		// whether the next binding is a function's parameter
		this._parameterNext = false;
		// whether a declaration around is `declare`d
		this._ambient = false;
		// the context `function` pushed, which a function without a body leaves
		// behind, and -1 where the function being read is no statement
		this._functionContext = -1;
		// whether a namespace or an ambient module is around
		this._inNamespace = false;
		/** @type {MemberModifiers} the class member's being read */
		this._modifiers = { accessibility: undefined, flags: 0 };
		/** @type {MemberModifiers} those of the member around the one being written */
		this._outerModifiers = this._modifiers;
	}

	// ----- tokens and nodes -----

	/**
	 * Reads the next token inside a type, where a `/` never opens a regexp.
	 * @returns {void}
	 */
	_typeNext() {
		this.exprAllowed = false;
		this.next();
	}

	/**
	 * @param {TokenType} type the token to consume
	 * @returns {boolean} whether it was consumed
	 */
	_typeEat(type) {
		if (this.type !== type) return false;
		this._typeNext();
		return true;
	}

	/**
	 * @param {TokenType} type the token that must come
	 * @returns {void}
	 */
	_typeExpect(type) {
		if (!this._typeEat(type)) this.unexpected();
	}

	/**
	 * Opens a type: its brackets are read over a context of their own, so what
	 * they push and pop never reaches the expression's or statement's around.
	 * @returns {number} what `_leaveType` closes it with
	 */
	_enterType() {
		return this.context.push(tokContexts.pExpr) - 1;
	}

	/**
	 * Closes a type, the token after it read again as following another token.
	 * @param {number} depth what `_enterType` returned
	 * @param {TokenType} prevType the token the current one is to follow
	 * @returns {void}
	 */
	_leaveType(depth, prevType) {
		const type = this.type;
		const value = this.value;
		this.context.length = depth;
		this.type = prevType;
		this.finishToken(type, value);
	}

	/**
	 * Writes a node ending at the last token.
	 * @param {number} type its `NodeType`
	 * @param {number} start where it starts
	 * @param {number} flags its `Flag` bits
	 * @param {number=} slot0 its record's first field
	 * @param {number=} slot1 the second
	 * @param {number=} slot2 the third
	 * @param {number=} slot3 the fourth
	 * @returns {number} the node
	 */
	_write(type, start, flags, slot0, slot1, slot2, slot3) {
		return this._tree.addNode(
			type,
			start,
			this.lastTokEnd,
			flags,
			slot0,
			slot1,
			slot2,
			slot3
		);
	}

	/**
	 * @param {number[]} nodes the list's nodes
	 * @returns {number} the list
	 */
	_list(nodes) {
		return this._tree.addList(nodes, nodes.length);
	}

	/**
	 * @returns {number} the current word, a keyword included, as an identifier
	 */
	_name() {
		this.exprAllowed = false;
		return /** @type {number} */ (this.parseIdent(true));
	}

	/**
	 * @returns {number} the current string or number as a literal
	 */
	_literal() {
		return /** @type {number} */ (
			this.parseLiteral(/** @type {LiteralValue} */ (this.value))
		);
	}

	/**
	 * Moves where a node starts, as a keyword before it is read apart.
	 * @param {number} node the node
	 * @param {number} start where it starts
	 * @returns {void}
	 */
	_startAt(node, start) {
		this._tree._starts[node] = start;
	}

	/**
	 * Splits the current token where its first character, an angle bracket, is
	 * one of its own: `>>` closes two lists.
	 * @param {"<" | ">"} angle the bracket
	 * @returns {void}
	 */
	_splitAngle(angle) {
		if (this.input[this.start] !== angle) this.unexpected();
		this.type = tokTypes.relational;
		this.value = angle;
		this.end = this.pos = this.start + 1;
	}

	/** @returns {boolean} whether the current token starts with a `>` */
	_closesAngle() {
		return this.input.charCodeAt(this.start) === 62;
	}

	/**
	 * Reads a list between angle brackets from its `<` to its `>`.
	 * @param {() => number} read reads an item
	 * @param {boolean} trailingComma whether a comma may end it
	 * @param {boolean=} expressionFollows whether an expression follows it
	 * @returns {number} the list
	 */
	_angleList(read, trailingComma, expressionFollows) {
		this._splitAngle("<");
		this._typeNext();
		/** @type {number[]} */
		const items = [];
		do {
			if (trailingComma && items.length !== 0 && this._closesAngle()) break;
			items.push(read.call(this));
		} while (this._typeEat(tokTypes.comma));
		this._splitAngle(">");
		this.exprAllowed = expressionFollows === true;
		this.next();
		return this._list(items);
	}

	// ----- types -----

	/** @returns {number} a type */
	_type() {
		return this._conditionalType(false);
	}

	/**
	 * @param {boolean} noConditional whether `extends` ends the type rather than opening a conditional one
	 * @returns {number} the type
	 */
	_conditionalType(noConditional) {
		const start = this.start;
		if (this._functionTypeAhead()) return this._functionType();
		const checkType = this._unionType(noConditional);
		if (
			noConditional ||
			this.type !== tokTypes._extends ||
			this._gapHasNewline()
		) {
			return checkType;
		}
		this._typeNext();
		const extendsType = this._conditionalType(true);
		this._typeExpect(tokTypes.question);
		const trueType = this._type();
		this._typeExpect(tokTypes.colon);
		const falseType = this._type();
		return this._write(
			NodeType.TSConditionalType,
			start,
			0,
			checkType,
			extendsType,
			trueType,
			falseType
		);
	}

	/** @returns {boolean} whether a function or constructor type starts here */
	_functionTypeAhead() {
		if (this._tsIsLessThan() || this.type === tokTypes._new) return true;
		if (this.type !== tokTypes.parenL && !this._tsIsWord("abstract")) {
			return false;
		}
		return this._tsScan(this._readFunctionTypeStart) === 1;
	}

	/** @returns {number} 1 where a function or constructor type starts, 0 otherwise */
	_readFunctionTypeStart() {
		return this._tsFunctionTypeStarts() ? 1 : 0;
	}

	/** @returns {number} a function type, or a constructor type from its `abstract` or `new` */
	_functionType() {
		const start = this.start;
		let flags = 0;
		/** @type {number} */
		let type = NodeType.TSFunctionType;
		if (this._tsIsWord("abstract")) {
			flags = Flag.abstract;
			this._typeNext();
		}
		if (this.type === tokTypes._new) {
			type = NodeType.TSConstructorType;
			this._typeNext();
		}
		const typeParameters = this._tsTypeParameters();
		const params = this._parameters();
		if (this.type !== tokTypes.arrow) this.unexpected();
		return this._write(
			type,
			start,
			flags,
			typeParameters,
			params,
			this._typeAnnotation(true)
		);
	}

	/** @returns {number} the list of a type's parameters, between its parentheses */
	_parameters() {
		this._typeExpect(tokTypes.parenL);
		return this._treeListOf(
			this.parseBindingList(tokTypes.parenR, false, true)
		);
	}

	/**
	 * A type annotation from its `:` or `=>`.
	 * @param {boolean} returns whether it is a return type, which may be a predicate
	 * @returns {number} the annotation
	 */
	_typeAnnotation(returns) {
		const start = this.start;
		const depth = this._enterType();
		this._typeNext();
		const annotation = this._write(
			NodeType.TSTypeAnnotation,
			start,
			0,
			returns ? this._returnType() : this._type()
		);
		this._leaveType(depth, returns ? tokTypes.parenR : tokTypes.name);
		return annotation;
	}

	/** @returns {number} a return type, which may be a type predicate */
	_returnType() {
		const start = this.start;
		if (
			this._tsIsWord("asserts") &&
			this._tsPeekWord() &&
			!this._tsPeekWord("extends") &&
			// `asserts is T` is about a parameter named `asserts`
			!this._tsPeekWord("is")
		) {
			this._typeNext();
			return this._typePredicate(start, Flag.asserts);
		}
		if (
			(this.type === tokTypes.name || this.type === tokTypes._this) &&
			this._tsPeekWord("is")
		) {
			return this._typePredicate(start, 0);
		}
		return this._type();
	}

	/**
	 * A type predicate from the name it is about.
	 * @param {number} start where the predicate starts
	 * @param {number} flags its `Flag` bits
	 * @returns {number} the predicate
	 */
	_typePredicate(start, flags) {
		const nameStart = this.start;
		let parameterName;
		if (this._typeEat(tokTypes._this)) {
			parameterName = this._write(NodeType.TSThisType, nameStart, 0);
		} else {
			parameterName = this._name();
		}
		let typeAnnotation = 0;
		if (this._tsIsWord("is")) {
			this._typeNext();
			const type = this._type();
			// a parenthesized type's annotation leaves the parentheses out
			typeAnnotation = this._tree.addNode(
				NodeType.TSTypeAnnotation,
				this._tree.start(type),
				this._tree.end(type),
				0,
				type
			);
		}
		return this._write(
			NodeType.TSTypePredicate,
			start,
			flags,
			parameterName,
			typeAnnotation
		);
	}

	/**
	 * Types an operator joins, a leading operator included.
	 * @param {TokenType} operator the operator's token
	 * @param {number} type the `NodeType` of the types joined
	 * @param {(noConditional: boolean) => number} read reads one of them
	 * @param {boolean} noConditional whether `extends` ends the type
	 * @returns {number} them, or the only one where no operator stands
	 */
	_joinedTypes(operator, type, read, noConditional) {
		const start = this.start;
		const leading = this._typeEat(operator);
		const first = read.call(this, noConditional);
		if (!leading && this.type !== operator) return first;
		const types = [first];
		while (this._typeEat(operator)) types.push(read.call(this, noConditional));
		return this._write(type, start, 0, this._list(types));
	}

	/**
	 * @param {boolean} noConditional whether `extends` ends the type
	 * @returns {number} the type
	 */
	_unionType(noConditional) {
		return this._joinedTypes(
			tokTypes.bitwiseOR,
			NodeType.TSUnionType,
			this._intersectionType,
			noConditional
		);
	}

	/**
	 * @param {boolean} noConditional whether `extends` ends the type
	 * @returns {number} the type
	 */
	_intersectionType(noConditional) {
		return this._joinedTypes(
			tokTypes.bitwiseAND,
			NodeType.TSIntersectionType,
			this._operatorType,
			noConditional
		);
	}

	/**
	 * @param {boolean} noConditional whether `extends` ends the type
	 * @returns {number} a type a word operator may open
	 */
	_operatorType(noConditional) {
		const start = this.start;
		if (this.type === tokTypes.name) {
			const word = /** @type {string} */ (this.value);
			if (word === "infer") return this._inferType(noConditional);
			if (word === "keyof" || word === "unique" || word === "readonly") {
				this._typeNext();
				const operand = this._operatorType(noConditional);
				return this._write(
					NodeType.TSTypeOperator,
					start,
					0,
					this._tree.addValue(word),
					operand
				);
			}
		}
		let type = this._primaryType();
		while (this.type === tokTypes.bracketL && !this._gapHasNewline()) {
			this._typeNext();
			if (this._typeEat(tokTypes.bracketR)) {
				type = this._write(NodeType.TSArrayType, start, 0, type);
			} else {
				const indexType = this._type();
				this._typeExpect(tokTypes.bracketR);
				type = this._write(
					NodeType.TSIndexedAccessType,
					start,
					0,
					type,
					indexType
				);
			}
		}
		return type;
	}

	/**
	 * @param {boolean} noConditional whether `extends` ends the type around
	 * @returns {number} an `infer` type
	 */
	_inferType(noConditional) {
		const start = this.start;
		this._typeNext();
		const parameterStart = this.start;
		const name = this._name();
		let constraint = 0;
		if (
			this.type === tokTypes._extends &&
			this._tsScan(this._readInferConstraint, noConditional) === 1
		) {
			this._typeNext();
			constraint = this._conditionalType(true);
		}
		const parameter = this._write(
			NodeType.TSTypeParameter,
			parameterStart,
			0,
			name,
			constraint
		);
		return this._write(NodeType.TSInferType, start, 0, parameter);
	}

	/**
	 * @param {number} pos where the `extends` is
	 * @param {boolean} noConditional whether `extends` ends the type around
	 * @returns {number} 1 where the `extends` constrains the inferred type, 0 where it opens a conditional type
	 */
	_readInferConstraint(pos, noConditional) {
		this.next();
		this._tsReadType(true);
		return noConditional || this.type !== tokTypes.question ? 1 : 0;
	}

	/** @returns {number} a type no operator joins or follows */
	_primaryType() {
		const start = this.start;
		const type = this.type;
		switch (type) {
			case tokTypes.string:
			case tokTypes.num:
				return this._write(NodeType.TSLiteralType, start, 0, this._literal());
			case tokTypes._true:
			case tokTypes._false:
				return this._write(
					NodeType.TSLiteralType,
					start,
					0,
					/** @type {number} */ (this._treeKeywordLiteral(type))
				);
			case tokTypes.plusMin: {
				if (this.value !== "-") this.unexpected();
				this._typeNext();
				if (this.type !== tokTypes.num) this.unexpected();
				const argument = this._literal();
				const negated = this._write(
					NodeType.UnaryExpression,
					start,
					Flag.prefix,
					this._tree.addValue("-"),
					argument
				);
				return this._write(NodeType.TSLiteralType, start, 0, negated);
			}
			case tokTypes.backQuote:
				return this._templateType();
			case tokTypes.parenL: {
				this._typeNext();
				const inner = this._type();
				this._typeExpect(tokTypes.parenR);
				return inner;
			}
			case tokTypes.bracketL:
				return this._tupleType();
			case tokTypes.braceL:
				return this._objectType();
			case tokTypes._typeof: {
				this._typeNext();
				if (this.type === tokTypes._import) {
					// the import type takes the type arguments
					const type = this._importType();
					return this._write(NodeType.TSTypeQuery, start, 0, type, 0);
				}
				const exprName = this._entityName(true);
				return this._withTypeArguments(NodeType.TSTypeQuery, start, exprName);
			}
			case tokTypes._import:
				return this._importType();
			case tokTypes._this:
				if (this._tsPeekWord("is")) return this._typePredicate(start, 0);
				this._typeNext();
				return this._write(NodeType.TSThisType, start, 0);
		}
		if (!this._tsIsAnyWord()) this.unexpected();
		const keyword = KEYWORD_TYPES[type.keyword || String(this.value)];
		// `any.b` names a type of a namespace
		if (
			keyword !== undefined &&
			this.input.charCodeAt(this._scanGap(this.end)) !== 46
		) {
			this._typeNext();
			return this._write(keyword, start, 0);
		}
		return this._withTypeArguments(
			NodeType.TSTypeReference,
			start,
			this._entityName(false)
		);
	}

	/**
	 * A node of what was read and the type arguments that may follow it.
	 * @param {number} type the node's `NodeType`
	 * @param {number} start where it starts
	 * @param {number} first what the type arguments apply to
	 * @returns {number} the node
	 */
	_withTypeArguments(type, start, first) {
		const typeArguments =
			// a `typeof` leaves `<<` to the expression around it
			(type === NodeType.TSTypeQuery
				? this._tsIsLessThan()
				: this._tsIsTypeArgumentsStart()) &&
			// a heritage clause's name is an expression, which a line break may follow
			(type === NodeType.TSInterfaceHeritage ||
				type === NodeType.TSClassImplements ||
				!this._gapHasNewline())
				? this._tsTypeArguments(tokTypes.name)
				: 0;
		return this._write(type, start, 0, first, typeArguments);
	}

	/**
	 * A name, perhaps qualified: `A.B.C`.
	 * @param {boolean} query whether it is a `typeof`'s, which may start at `this`
	 * @returns {number} the name
	 */
	_entityName(query) {
		const start = this.start;
		let left;
		if (query && this._typeEat(tokTypes._this)) {
			left = this._write(NodeType.ThisExpression, start, 0);
		} else {
			left = this._name();
		}
		while (this._typeEat(tokTypes.dot)) {
			const right = this._name();
			left = this._write(NodeType.TSQualifiedName, start, 0, left, right);
		}
		return left;
	}

	/** @returns {number} an `import("a").B<C>` type */
	_importType() {
		const start = this.start;
		this._typeNext();
		this._typeExpect(tokTypes.parenL);
		if (this.type !== tokTypes.string) this.unexpected();
		const source = this._literal();
		let options = 0;
		if (this.eat(tokTypes.comma) && this.type !== tokTypes.parenR) {
			options = this._treeId(this.parseMaybeAssign());
			this._typeEat(tokTypes.comma);
		}
		this._typeExpect(tokTypes.parenR);
		const qualifier = this._typeEat(tokTypes.dot) ? this._entityName(false) : 0;
		const typeArguments =
			this._tsIsTypeArgumentsStart() && !this._gapHasNewline()
				? this._tsTypeArguments(tokTypes.name)
				: 0;
		return this._write(
			NodeType.TSImportType,
			start,
			0,
			source,
			options,
			qualifier,
			typeArguments
		);
	}

	/** @returns {number} a template literal type, a literal type where nothing is substituted */
	_templateType() {
		const start = this.start;
		const options = { isTagged: false };
		this.next();
		const quasis = [/** @type {number} */ (this.parseTemplateElement(options))];
		/** @type {number[]} */
		const types = [];
		while (this.type !== tokTypes.backQuote) {
			this._typeExpect(tokTypes.dollarBraceL);
			types.push(this._type());
			if (this.type !== tokTypes.braceR) this.unexpected();
			this.next();
			quasis.push(/** @type {number} */ (this.parseTemplateElement(options)));
		}
		this._typeNext();
		const quasiList = this._list(quasis);
		if (types.length !== 0) {
			return this._write(
				NodeType.TSTemplateLiteralType,
				start,
				0,
				quasiList,
				this._list(types)
			);
		}
		const literal = this._write(
			NodeType.TemplateLiteral,
			start,
			0,
			this._list(types),
			quasiList
		);
		return this._write(NodeType.TSLiteralType, start, 0, literal);
	}

	/** @returns {number} a tuple type */
	_tupleType() {
		const start = this.start;
		this._typeNext();
		/** @type {number[]} */
		const elements = [];
		while (this.type !== tokTypes.bracketR) {
			elements.push(this._tupleElement());
			if (!this._typeEat(tokTypes.comma)) break;
		}
		this._typeExpect(tokTypes.bracketR);
		return this._write(NodeType.TSTupleType, start, 0, this._list(elements));
	}

	/** @returns {number} a tuple's element, perhaps named, optional or a rest */
	_tupleElement() {
		const start = this.start;
		if (this._typeEat(tokTypes.ellipsis)) {
			return this._write(NodeType.TSRestType, start, 0, this._tupleElement());
		}
		if (this._tsIsNamedTupleMember()) {
			const label = this._name();
			const flags = this._typeEat(tokTypes.question) ? Flag.optional : 0;
			this._typeExpect(tokTypes.colon);
			return this._write(
				NodeType.TSNamedTupleMember,
				start,
				flags,
				label,
				this._type()
			);
		}
		const type = this._type();
		return this._typeEat(tokTypes.question)
			? this._write(NodeType.TSOptionalType, start, 0, type)
			: type;
	}

	/** @returns {number} an object type, or a mapped type */
	_objectType() {
		const start = this.start;
		if (this._tsScan(this._readMappedTypeStart) === 1) {
			return this._mappedType();
		}
		return this._write(NodeType.TSTypeLiteral, start, 0, this._typeMembers());
	}

	/** @returns {number} 1 where the `{` opens a mapped type, `{ readonly [K in`, 0 otherwise */
	_readMappedTypeStart() {
		this.next();
		if (this.type === tokTypes.plusMin) return 1;
		if (this._tsIsWord("readonly")) this.next();
		if (this.type !== tokTypes.bracketL) return 0;
		this.next();
		if (this.type !== tokTypes.name) return 0;
		this.next();
		return this.type === tokTypes._in ? 1 : 0;
	}

	/**
	 * A mapped type's `readonly` or `?`, perhaps after a `+` or `-`.
	 * @param {() => boolean} eat consumes the modifier itself
	 * @returns {number} the value's slot: the sign, `true` without one, `0` for no modifier
	 */
	_mappedModifier(eat) {
		if (this.type === tokTypes.plusMin) {
			const sign = /** @type {string} */ (this.value);
			this._typeNext();
			if (!eat.call(this)) this.unexpected();
			return this._tree.addValue(sign);
		}
		return eat.call(this) ? this._tree.addValue(true) : 0;
	}

	/** @returns {boolean} whether a `readonly` was consumed */
	_eatReadonly() {
		if (!this._tsIsWord("readonly")) return false;
		this._typeNext();
		return true;
	}

	/** @returns {boolean} whether a `?` was consumed */
	_eatQuestion() {
		return this._typeEat(tokTypes.question);
	}

	/** @returns {number} a mapped type */
	_mappedType() {
		const start = this.start;
		this._typeNext();
		const readonly = this._mappedModifier(this._eatReadonly);
		this._typeExpect(tokTypes.bracketL);
		const key = this._name();
		this._typeExpect(tokTypes._in);
		const constraint = this._type();
		let nameType = 0;
		if (this._tsIsWord("as")) {
			this._typeNext();
			nameType = this._type();
		}
		this._typeExpect(tokTypes.bracketR);
		const optional = this._mappedModifier(this._eatQuestion);
		const typeAnnotation = this._typeEat(tokTypes.colon) ? this._type() : 0;
		if (!this._typeEat(tokTypes.semi)) this._typeEat(tokTypes.comma);
		this._typeExpect(tokTypes.braceR);
		const tree = this._tree;
		const node = this._write(
			NodeType.TSMappedType,
			start,
			0,
			readonly,
			key,
			constraint,
			nameType
		);
		// past the four slots a node is written with
		tree._slots[tree._bases[node] + 4] = optional;
		if (typeAnnotation !== 0) tree.set(node, "typeAnnotation", typeAnnotation);
		return node;
	}

	/** @returns {number} the list of an object type's or an interface's members, its braces consumed */
	_typeMembers() {
		this._typeExpect(tokTypes.braceL);
		/** @type {number[]} */
		const members = [];
		while (this.type !== tokTypes.braceR) members.push(this._typeMember());
		this._typeNext();
		return this._list(members);
	}

	/**
	 * What ends a type's member: a `;`, a `,`, a line break or the `}`.
	 * @returns {void}
	 */
	_endTypeMember() {
		if (
			!this._typeEat(tokTypes.semi) &&
			!this._typeEat(tokTypes.comma) &&
			!this.canInsertSemicolon()
		) {
			this.unexpected();
		}
	}

	/** @returns {boolean} whether the character past the current token can start a member's name */
	_nameFollows() {
		const code = this.fullCharCodeAt(this._scanGap(this.end));
		return (
			isIdentifierStart(code, true) ||
			// `[`, `#`, `"`, `'`, `\` or a digit
			code === 91 ||
			code === 35 ||
			code === 34 ||
			code === 39 ||
			code === 92 ||
			(code >= 48 && code <= 57)
		);
	}

	/** @returns {number} a member of an object type or an interface */
	_typeMember() {
		const start = this.start;
		if (this._tsIsLessThan() || this.type === tokTypes.parenL) {
			return this._signature(NodeType.TSCallSignatureDeclaration, start);
		}
		if (this.type === tokTypes._new) {
			const next = this.input.charCodeAt(this._scanGap(this.end));
			if (next === 40 || next === 60) {
				this._typeNext();
				return this._signature(NodeType.TSConstructSignatureDeclaration, start);
			}
		}
		let flags = 0;
		if (
			this._tsIsWord("readonly") &&
			this._nameFollows() &&
			!this._scanGapNewline
		) {
			flags = Flag.readonly;
			this._typeNext();
		}
		if (this._indexSignatureAhead()) {
			return this._indexSignature(start, undefined, flags);
		}
		let kind = "method";
		if (
			(this._tsIsWord("get") || this._tsIsWord("set")) &&
			this._nameFollows()
		) {
			kind = /** @type {string} */ (this.value);
			this._typeNext();
		}
		const key = this._memberKey();
		if (key.computed) flags |= Flag.computed;
		if (this._typeEat(tokTypes.question)) flags |= Flag.optional;
		if (
			kind !== "method" ||
			this._tsIsLessThan() ||
			this.type === tokTypes.parenL
		) {
			const typeParameters = this._tsTypeParameters();
			const params = this._parameters();
			const returnType = this._tsReturnType();
			this._endTypeMember();
			const method = this._write(
				NodeType.TSMethodSignature,
				start,
				flags,
				key.node,
				this._tree.addValue(kind),
				typeParameters,
				params
			);
			this._tsKeep(method, "returnType", returnType);
			return method;
		}
		const typeAnnotation =
			this.type === tokTypes.colon ? this._typeAnnotation(false) : 0;
		this._endTypeMember();
		return this._write(
			NodeType.TSPropertySignature,
			start,
			flags,
			key.node,
			typeAnnotation
		);
	}

	/** @returns {{ node: number, computed: boolean }} the name of an object type's or an enum's member */
	_memberKey() {
		const prop = this.startNode();
		this.parsePropertyName(prop);
		return {
			node: this._treeId(/** @type {number} */ (prop.key)),
			computed: prop.computed === true
		};
	}

	/**
	 * A call or construct signature from its type parameters or `(`.
	 * @param {number} type its `NodeType`
	 * @param {number} start where it starts
	 * @returns {number} the signature
	 */
	_signature(type, start) {
		const typeParameters = this._tsTypeParameters();
		const params = this._parameters();
		const returnType = this._tsReturnType();
		this._endTypeMember();
		return this._write(type, start, 0, typeParameters, params, returnType);
	}

	/** @returns {boolean} whether the current `[` opens an index signature */
	_indexSignatureAhead() {
		return (
			this.type === tokTypes.bracketL &&
			this._tsScan(this._readIndexSignatureStart) === 1
		);
	}

	/** @returns {number} 1 where `[key:` follows, 0 otherwise */
	_readIndexSignatureStart() {
		this.next();
		if (!this._tsIsAnyWord()) return 0;
		this.next();
		return this.type === tokTypes.colon ? 1 : 0;
	}

	/**
	 * An index signature from its `[`: `[key: string]: T`.
	 * @param {number} start where it starts, its modifiers read
	 * @param {string | undefined} accessibility `public`, `private` or `protected`
	 * @param {number} flags its `Flag` bits
	 * @returns {number} the signature
	 */
	_indexSignature(start, accessibility, flags) {
		const depth = this._enterType();
		this._typeNext();
		const parameter = this._name();
		this._tsAnnotation(parameter);
		this._typeExpect(tokTypes.bracketR);
		const typeAnnotation =
			this.type === tokTypes.colon ? this._typeAnnotation(false) : 0;
		this._endTypeMember();
		this._leaveType(depth, tokTypes.semi);
		return this._write(
			NodeType.TSIndexSignature,
			start,
			flags,
			accessibility === undefined ? 0 : this._tree.addValue(accessibility),
			this._list([parameter]),
			typeAnnotation
		);
	}

	/** @returns {number} a type parameter, its modifiers, constraint and default included */
	_typeParameter() {
		const start = this.start;
		let flags = 0;
		for (;;) {
			const flag =
				this.type === tokTypes._const
					? Flag.const
					: this.type === tokTypes._in
						? Flag.in
						: this._tsIsWord("out")
							? Flag.out
							: 0;
			// `out` is the parameter's own name unless a word follows it
			if (flag === 0 || (flag === Flag.out && !this._parameterNameFollows())) {
				break;
			}
			flags |= flag;
			this._typeNext();
		}
		const name = this._name();
		const constraint = this._typeEat(tokTypes._extends) ? this._type() : 0;
		const fallback = this._typeEat(tokTypes.eq) ? this._type() : 0;
		return this._write(
			NodeType.TSTypeParameter,
			start,
			flags,
			name,
			constraint,
			fallback
		);
	}

	/** @returns {boolean} whether a type parameter's name follows the current `out` */
	_parameterNameFollows() {
		return (
			!this._tsPeekWord("extends") &&
			isIdentifierStart(this.fullCharCodeAt(this._scanGap(this.end)), true)
		);
	}

	// ----- the types WebpackParser's hooks skip -----

	/**
	 * @param {TokenType} prevType the token the next one is read after
	 * @returns {number} the type arguments
	 */
	_tsTypeArguments(prevType) {
		const start = this.start;
		const depth = this._enterType();
		const node = this._write(
			NodeType.TSTypeParameterInstantiation,
			start,
			0,
			this._angleList(this._type, false)
		);
		this._leaveType(depth, prevType);
		return node;
	}

	/** @returns {number} the type arguments of a `new` or a superclass, read with its callee */
	_tsTakeTypeArguments() {
		const typeArguments = this._pendingTypeArguments;
		this._pendingTypeArguments = 0;
		return typeArguments;
	}

	/** @returns {number} the type parameters, `0` where none stand */
	_tsTypeParameters() {
		if (!this._tsIsLessThan()) return 0;
		const start = this.start;
		const depth = this._enterType();
		const node = this._write(
			NodeType.TSTypeParameterDeclaration,
			start,
			0,
			this._angleList(this._typeParameter, true)
		);
		this._leaveType(depth, tokTypes.name);
		return node;
	}

	/**
	 * @param {AnyNode | number | null} target what the annotation is on, which then ends with it
	 * @returns {void}
	 */
	_tsAnnotation(target) {
		if (this.type !== tokTypes.colon || target === null) return;
		const annotation = this._typeAnnotation(false);
		this._tsKeep(target, "typeAnnotation", annotation);
		if (typeof target === "number") {
			this._tree._ends[target] = this._tree.end(annotation);
		}
	}

	/** @returns {number} a function's return type, `0` where none stands */
	_tsReturnType() {
		return this.type === tokTypes.colon ? this._typeAnnotation(true) : 0;
	}

	/** @returns {number} an arrow function's return type */
	_tsArrowReturnType() {
		const returnType = this._typeAnnotation(true);
		if (this._gapHasNewline()) this.unexpected();
		return returnType;
	}

	/**
	 * @param {NodeRecord | number} node the node, or the record it is written from
	 * @param {string} field the field's name
	 * @param {number | number[]} value what it holds, `0` for nothing
	 * @returns {void}
	 */
	_tsKeep(node, field, value) {
		if (value === 0) return;
		if (typeof node === "number") {
			this._tree.set(node, field, value);
			return;
		}
		let held = this._held.get(node);
		if (held === undefined) this._held.set(node, (held = {}));
		held[field] = value;
	}

	/**
	 * Gives a node what was kept for its record, which is then free for another.
	 * @param {number} node the node
	 * @param {NodeRecord} record its record
	 * @returns {void}
	 */
	_applyHeld(node, record) {
		const held = this._held.get(record);
		if (held === undefined) return;
		this._held.delete(record);
		for (const field of Object.keys(held)) {
			this._tree.set(node, field, held[field]);
		}
	}

	/** @returns {number} the `Flag` bit of a variable's definite assignment assertion, `0` for none */
	_tsDefinite() {
		if (
			this.type !== tokTypes.prefix ||
			this.value !== "!" ||
			this._gapHasNewline()
		) {
			return 0;
		}
		this._typeNext();
		return Flag.definite;
	}

	// ----- parameters and patterns -----

	/** @returns {boolean} false, as no parameter is skipped */
	_tsParameterPrefix() {
		this._parameterNext = true;
		return false;
	}

	/** @returns {Pattern} a parameter with its modifiers, `?` and type, or an array pattern's item */
	_tsAssignableListItem() {
		const isParameter = this._parameterNext;
		this._parameterNext = false;
		const start = this.start;
		if (!isParameter) {
			return this.parseMaybeDefault(start, this.startLoc);
		}
		/** @type {MemberModifiers | undefined} */
		let modifiers;
		while (this.type === tokTypes.name) {
			const word = /** @type {string} */ (this.value);
			const flag = MODIFIER_FLAGS[word];
			if (
				flag === undefined ||
				flag === Flag.declare ||
				flag === Flag.abstract ||
				!this._bindingFollows()
			) {
				break;
			}
			if (modifiers === undefined) {
				modifiers = { accessibility: undefined, flags: 0 };
			}
			if (flag === 0) modifiers.accessibility = word;
			modifiers.flags |= flag;
			this.next();
		}
		const targetStart = this.start;
		const tree = this._tree;
		const target = /** @type {number} */ (
			this.type === tokTypes._this
				? this.parseIdent(true)
				: this.parseBindingAtom()
		);
		if (this._typeEat(tokTypes.question)) {
			tree._flags[target] |= Flag.optional;
			tree._ends[target] = this.lastTokEnd;
		}
		this._tsAnnotation(target);
		const parameter = this.parseMaybeDefault(
			targetStart,
			this.startLoc,
			/** @type {Pattern} */ (/** @type {TreeNode<"Identifier">} */ (target))
		);
		if (modifiers === undefined) return parameter;
		return this._asPattern(
			this._write(
				NodeType.TSParameterProperty,
				start,
				modifiers.flags,
				modifiers.accessibility === undefined
					? 0
					: tree.addValue(modifiers.accessibility),
				/** @type {number} */ (parameter)
			)
		);
	}

	/**
	 * @template {Pattern} T
	 * @param {T} param the parameter just read
	 * @returns {T} it
	 */
	parseBindingListItem(param) {
		// only an ambient rest parameter may have a comma after it
		if (
			this._ambient &&
			this.type === tokTypes.comma &&
			this._typeOf(param) === "RestElement" &&
			this.input.charCodeAt(this._scanGap(this.end)) === 41
		) {
			this.next();
		}
		return super.parseBindingListItem(param);
	}

	/**
	 * @param {number} node a node only TypeScript has
	 * @returns {Pattern} it, where the parser holds a pattern
	 */
	_asPattern(node) {
		return /** @type {Pattern} */ (
			/** @type {TreeNode<"Identifier">} */ (node)
		);
	}

	/** @returns {boolean} whether a binding follows the current modifier on its line */
	_bindingFollows() {
		const next = this._scanGap(this.end);
		if (this._scanGapNewline) return false;
		const code = this.fullCharCodeAt(next);
		return isIdentifierStart(code, true) || code === 123 || code === 91;
	}

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether it asserts a type about its expression
	 */
	_isAssertion(node) {
		const type = this._tree.type(node);
		return (
			type === NodeType.TSInstantiationExpression ||
			type === NodeType.TSNonNullExpression ||
			type === NodeType.TSAsExpression ||
			type === NodeType.TSSatisfiesExpression ||
			type === NodeType.TSTypeAssertion
		);
	}

	/**
	 * @param {Parameters<WebpackParser["isSimpleAssignTarget"]>[0]} expr the expression
	 * @returns {boolean} whether it may be assigned between parentheses, as `(a as T)` may
	 */
	isSimpleAssignTarget(expr) {
		return typeof expr === "number" && this._isAssertion(expr)
			? this.isSimpleAssignTarget(
					/** @type {TreeNode<"Identifier">} */ (
						this._tree.field(0, Field.expression, expr)
					)
				)
			: super.isSimpleAssignTarget(expr);
	}

	/**
	 * @param {number} node the node
	 * @param {boolean=} isBinding whether it binds rather than assigns
	 * @param {Parameters<WebpackParser["_toAssignableTree"]>[2]=} refDestructuringErrors where deferred errors were recorded
	 * @returns {void}
	 */
	_toAssignableTree(node, isBinding, refDestructuringErrors) {
		if (!isBinding) {
			while (this._isAssertion(node)) {
				node = this._tree.field(0, Field.expression, node);
			}
		}
		super._toAssignableTree(node, isBinding, refDestructuringErrors);
	}

	/**
	 * @param {Parameters<WebpackParser["checkLValSimple"]>[0]} expr the target
	 * @param {number=} bindingType what kind of binding it introduces
	 * @param {Parameters<WebpackParser["checkLValSimple"]>[2]=} checkClashes where duplicate parameter names are tracked
	 * @returns {void}
	 */
	checkLValSimple(expr, bindingType, checkClashes) {
		// a `declare`d name binds nothing, as `eval` in the standard library's types
		if (bindingType && this._ambient) return;
		if (!bindingType && typeof expr === "number" && this._isAssertion(expr)) {
			this._checkLValPatternTree(this._tree.field(0, Field.expression, expr));
			return;
		}
		super.checkLValSimple(expr, bindingType, checkClashes);
	}

	/**
	 * @param {number} start where the name starts
	 * @param {number} end where it ends
	 * @param {string} name the name
	 * @returns {void}
	 */
	_checkUnreservedAt(start, end, name) {
		// as with `checkLValSimple`, `declare function static(): void` binds nothing
		if (!this._ambient) super._checkUnreservedAt(start, end, name);
	}

	/**
	 * @param {number} node the target
	 * @param {number=} bindingType what kind of binding it introduces
	 * @param {Parameters<WebpackParser["checkLValSimple"]>[2]=} checkClashes where duplicate parameter names are tracked
	 * @returns {void}
	 */
	_checkLValInnerPatternTree(node, bindingType, checkClashes) {
		super._checkLValInnerPatternTree(
			this._tree.type(node) === NodeType.TSParameterProperty
				? this._tree.field(0, Field.parameter, node)
				: node,
			bindingType,
			checkClashes
		);
	}

	/**
	 * Declares nothing: an overload, a merged namespace or a type may share a
	 * name, which TypeScript's checker settles and its parser does not.
	 * @returns {void}
	 */
	declareName() {}

	/**
	 * Checks nothing, as a type may be what is exported.
	 * @returns {void}
	 */
	checkLocalExport() {}

	/**
	 * Checks nothing, as overloads and merged declarations share an exported name.
	 * @returns {void}
	 */
	checkExport() {}

	/**
	 * Checks nothing, as `checkExport` does.
	 * @returns {void}
	 */
	_checkTreeDeclarationExport() {}

	// ----- expressions -----

	/**
	 * @param {number} minPrec the precedence the operator climb stops below
	 * @param {number} left what is asserted
	 * @param {number} start where that starts
	 * @returns {number} the `as` or `satisfies` expression, `0` where none stands
	 */
	_tsAssertion(minPrec, left, start) {
		const isAs = this._tsIsWord("as");
		if (
			(!isAs && !this._tsIsWord("satisfies")) ||
			/** @type {TokenType & { binop: number }} */ (tokTypes.relational)
				.binop <= minPrec ||
			this._gapHasNewline()
		) {
			return 0;
		}
		const depth = this._enterType();
		this._typeNext();
		let type;
		if (isAs && this.type === tokTypes._const) {
			const constStart = this.start;
			type = this._write(NodeType.TSTypeReference, constStart, 0, this._name());
		} else {
			type = this._type();
		}
		const node = this._write(
			isAs ? NodeType.TSAsExpression : NodeType.TSSatisfiesExpression,
			start,
			0,
			left,
			type
		);
		this._leaveType(depth, tokTypes.name);
		return node;
	}

	/**
	 * @param {boolean} maybeAsyncArrow whether the expression is an `async` that may open an arrow
	 * @param {number} base the expression
	 * @param {number} start where the whole expression starts
	 * @param {boolean} noCalls whether it is the callee of a `new`
	 * @param {boolean} optionalChained whether the expression is an optional chain
	 * @returns {number} the expression so far, `0` where no TypeScript link stands
	 */
	_tsSubscript(maybeAsyncArrow, base, start, noCalls, optionalChained) {
		if (
			this.type === tokTypes.prefix &&
			this.value === "!" &&
			!this._gapHasNewline()
		) {
			const depth = this._enterType();
			this._typeNext();
			const node = this._write(NodeType.TSNonNullExpression, start, 0, base);
			this._leaveType(depth, tokTypes.name);
			return node;
		}
		if (!this._tsIsTypeArgumentsStart()) return 0;
		if (maybeAsyncArrow && this._tsScan(this._tsReadGenericArrow) >= 0) {
			// `async <T>(x) => x`: parameters, not arguments
			const typeParameters = this._tsTypeParameters();
			if (!this._tsArrowAhead(false)) this.unexpected();
			/** @type {number} */
			const arrow = this._tsArrow(start, this.startLoc, true, false);
			this._tsKeep(arrow, "typeParameters", typeParameters);
			return arrow;
		}
		if (this._tsScan(this._tsReadExpressionTypeArguments) < 0) return 0;
		const typeArguments = this._tsTypeArguments(tokTypes.name);
		const type = this.type;
		if (
			type === tokTypes.backQuote ||
			type === tokTypes.parenL ||
			((noCalls || start === this._heritageStart) &&
				type !== tokTypes.dot &&
				type !== tokTypes.questionDot)
		) {
			this._pendingTypeArguments = typeArguments;
			return base;
		}
		return this._write(
			NodeType.TSInstantiationExpression,
			start,
			0,
			!optionalChained
				? base
				: this._tree.addNode(
						NodeType.ChainExpression,
						start,
						this._tree.end(base),
						0,
						base
					),
			typeArguments
		);
	}

	/**
	 * @param {Parameters<WebpackParser["parseSubscript"]>} args what `WebpackParser` reads a link from
	 * @returns {ReturnType<WebpackParser["parseSubscript"]>} the expression, or the base when nothing applied
	 */
	parseSubscript(...args) {
		const typeArguments = this._tsTakeTypeArguments();
		const link = super.parseSubscript(...args);
		if (typeArguments !== 0) {
			// the callee of a `new` hands its base back
			if (link === args[0]) this._pendingTypeArguments = typeArguments;
			else this._tsKeep(link, "typeArguments", typeArguments);
		}
		return link;
	}

	/**
	 * @param {Parameters<WebpackParser["parseExprAtom"]>} args what `WebpackParser` reads an atom with
	 * @returns {ReturnType<WebpackParser["parseExprAtom"]>} the atom, a generic arrow function or a type assertion
	 */
	parseExprAtom(...args) {
		if (!this._tsIsTypeArgumentsStart()) return super.parseExprAtom(...args);
		const forInit = args[1];
		const start = this.start;
		if (this._tsScan(this._tsReadGenericArrow) >= 0) {
			const typeParameters = this._tsTypeParameters();
			if (!this._tsArrowAhead(false)) this.unexpected();
			const arrow = this._tsArrow(start, this.startLoc, false, forInit);
			this._tsKeep(arrow, "typeParameters", typeParameters);
			return arrow;
		}
		const depth = this._enterType();
		this._splitAngle("<");
		this._typeNext();
		const typeAnnotation = this._type();
		this._splitAngle(">");
		this.exprAllowed = true;
		this.next();
		this._leaveType(depth, tokTypes.eq);
		const expression = this._treeId(
			this.parseMaybeUnary(null, false, false, forInit)
		);
		return this._asExpression(
			this._write(
				NodeType.TSTypeAssertion,
				start,
				0,
				typeAnnotation,
				expression
			)
		);
	}

	/**
	 * @param {number} node a node only TypeScript has
	 * @returns {Expression} it, where the parser holds an expression
	 */
	_asExpression(node) {
		return /** @type {Expression} */ (
			/** @type {TreeNode<"Identifier">} */ (node)
		);
	}

	// ----- functions -----

	/**
	 * @param {number} start where the function starts
	 * @param {number} statement how it was reached
	 * @param {boolean} allowExpressionBody whether a concise body is allowed
	 * @param {boolean} isAsync whether it is async
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {ReturnType<WebpackParser["_parseFunctionAt"]>} the function, or its declaration without a body
	 */
	_parseFunctionAt(start, statement, allowExpressionBody, isAsync, forInit) {
		const outer = this._functionContext;
		const context = this.context;
		let at = -1;
		if ((statement & FUNC_STATEMENT) !== 0) {
			at = context.length - 1;
			while (at > 0 && context[at].token !== "function") at--;
		}
		this._functionContext = at;
		const node = super._parseFunctionAt(
			start,
			statement,
			allowExpressionBody,
			isAsync,
			forInit
		);
		this._functionContext = outer;
		return node;
	}

	/**
	 * @param {Parameters<WebpackParser["parseMethod"]>} args what `WebpackParser` reads a method with
	 * @returns {ReturnType<WebpackParser["parseMethod"]>} the method's function expression
	 */
	parseMethod(...args) {
		const outer = this._functionContext;
		this._functionContext = 0;
		const method = super.parseMethod(...args);
		this._functionContext = outer;
		return method;
	}

	/**
	 * @param {UnfinishedNode} node the function node
	 * @param {boolean=} isArrowFunction whether it is an arrow
	 * @param {boolean=} isMethod whether it is a method
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {void}
	 */
	parseFunctionBody(node, isArrowFunction, isMethod, forInit) {
		const at = this._functionContext;
		if (isArrowFunction || at < 0 || this.type === tokTypes.braceL) {
			super.parseFunctionBody(node, isArrowFunction, isMethod, forInit);
			return;
		}
		this._bodiless.add(node);
		node.body = undefined;
		node.expression = false;
		// a method's name pushed no context
		if (!isMethod) this._leaveType(at, tokTypes.parenR);
		this.semicolon();
		this.exitScope();
	}

	/**
	 * @template {"FunctionDeclaration" | "FunctionExpression" | "ArrowFunctionExpression"} T
	 * @param {UnfinishedNode} node the function, its params and body read
	 * @param {TreeTypeCode<T>} type what it is
	 * @param {number} end where it ends
	 * @returns {TreeNode<T>} it, by its id
	 */
	_treeFunction(node, type, end) {
		const id = super._treeFunction(node, type, end);
		const tree = this._tree;
		if (this._bodiless.delete(node)) tree.setType(id, BODILESS_TYPES[type]);
		this._applyHeld(id, node);
		const typeParameters = tree.field(0, Field.typeParameters, id);
		// a method's function starts at its type parameters
		if (typeParameters !== 0 && tree.start(typeParameters) < tree.start(id)) {
			this._startAt(id, tree.start(typeParameters));
		}
		return id;
	}

	/**
	 * @param {Parameters<WebpackParser["parsePropertyValue"]>} args what `WebpackParser` reads a property's value with
	 * @returns {void}
	 */
	parsePropertyValue(...args) {
		super.parsePropertyValue(...args);
		// only a class's method may lack its body
		const value = /** @type {NodeRecord} */ (
			/** @type {UnfinishedNode} */ (args[0]).value
		);
		if (this._bodiless.has(value)) this.unexpected(this.lastTokStart);
	}

	// ----- classes -----

	/**
	 * @param {UnfinishedNode} node the class node
	 * @param {(boolean | string)=} isStatement whether it is a declaration
	 * @returns {ReturnType<WebpackParser["parseClass"]>} the finished class
	 */
	parseClass(node, isStatement) {
		const abstractStart = this._abstractStart;
		this._abstractStart = -1;
		const id = super.parseClass(node, isStatement);
		if (abstractStart >= 0) {
			this._startAt(/** @type {number} */ (id), abstractStart);
			this._tree._flags[/** @type {number} */ (id)] |= Flag.abstract;
		}
		return id;
	}

	/**
	 * @param {UnfinishedNode} node the class node
	 * @returns {void}
	 */
	parseClassSuper(node) {
		const outer = this._heritageStart;
		if (this.type === tokTypes._extends) {
			this._heritageStart = this._scanGap(this.end);
		}
		super.parseClassSuper(node);
		this._heritageStart = outer;
	}

	/**
	 * @param {UnfinishedNode} node the class
	 * @returns {void}
	 */
	_tsImplements(node) {
		const depth = this._enterType();
		this._typeNext();
		this._tsKeep(
			node,
			"implements",
			this._heritageTypes(NodeType.TSClassImplements)
		);
		this._leaveType(depth, tokTypes.name);
	}

	/**
	 * What a class implements or an interface extends.
	 * @param {number} type the `NodeType` each is written as
	 * @returns {number[]} them
	 */
	_heritageTypes(type) {
		/** @type {number[]} */
		const types = [];
		do {
			const start = this.start;
			let expression = this._name();
			while (this._typeEat(tokTypes.dot)) {
				const property = this._name();
				expression = this._write(
					NodeType.MemberExpression,
					start,
					0,
					expression,
					property
				);
			}
			types.push(this._withTypeArguments(type, start, expression));
		} while (this._typeEat(tokTypes.comma));
		return types;
	}

	/**
	 * @param {number} id the class
	 * @param {UnfinishedNode} node its record
	 * @returns {void}
	 */
	_tsFinishClass(id, node) {
		this._applyHeld(id, node);
	}

	/** @returns {void} */
	_tsAbstractModifier() {
		this._abstractStart = this.start;
		this._tsNextClassAbstract = true;
		this.next();
	}

	/** @returns {boolean} false, as a member only types make up is read as any other */
	_tsMayBeTypeOnlyMember() {
		return false;
	}

	/** @returns {void} */
	_tsClassModifiers() {
		const modifiers = this._modifiers;
		while (this.type === tokTypes.name) {
			const word = /** @type {string} */ (this.value);
			const flag = MODIFIER_FLAGS[word];
			if (
				flag === undefined ||
				!(
					this._nameFollows() ||
					// a generator's `*`
					this.input.charCodeAt(this._scanGap(this.end)) === 42
				) ||
				this._scanGapNewline
			) {
				return;
			}
			if (flag === 0) modifiers.accessibility = word;
			modifiers.flags |= flag;
			this.next();
		}
	}

	/** @returns {void} */
	_tsMemberSuffix() {
		this._modifiers.flags |=
			this.type === tokTypes.question ? Flag.optional : Flag.definite;
		this._typeNext();
	}

	/** @returns {number} 1 where the class member is an index signature, 0 otherwise */
	_readMemberIndexSignatureStart() {
		while (
			this.type === tokTypes.name &&
			(this.value === "static" ||
				MODIFIER_FLAGS[/** @type {string} */ (this.value)] !== undefined)
		) {
			const isStatic = this.value === "static";
			this.next();
			// `readonly` and a line break are a field, before another member
			if (!isStatic && this._gapHasNewline()) return 0;
		}
		return this.type === tokTypes.bracketL
			? this._readIndexSignatureStart()
			: 0;
	}

	/**
	 * @param {boolean} constructorAllowsSuper whether the class has a superclass
	 * @returns {ReturnType<WebpackParser["parseClassElement"]>} the element, or `null` for a stray semicolon
	 */
	parseClassElement(constructorAllowsSuper) {
		if (this.type === tokTypes.semi) {
			return super.parseClassElement(constructorAllowsSuper);
		}
		const start = this.start;
		const outer = this._modifiers;
		/** @type {MemberModifiers} */
		const modifiers = { accessibility: undefined, flags: 0 };
		this._modifiers = modifiers;
		if (
			(this.type === tokTypes.bracketL ||
				(this.type === tokTypes.name &&
					(this.value === "static" ||
						MODIFIER_FLAGS[/** @type {string} */ (this.value)] !==
							undefined))) &&
			this._tsScan(this._readMemberIndexSignatureStart) === 1
		) {
			this._tsClassModifiers();
			if (this.eatContextual("static")) {
				modifiers.flags |= Flag.static;
				this._tsClassModifiers();
			}
			this._modifiers = outer;
			return this._asElement(
				this._indexSignature(start, modifiers.accessibility, modifiers.flags)
			);
		}
		const element = super.parseClassElement(constructorAllowsSuper);
		// `parseClass` writes the element next
		if (element === null || typeof element === "number") {
			this._modifiers = outer;
			return element;
		}
		/** @type {UnfinishedNode} */ (element).start = start;
		const { type, value } =
			/** @type {{ type: string, value: NodeRecord | number | null }} */ (
				/** @type {UnfinishedNode} */ (element)
			);
		const bodiless =
			type === "MethodDefinition" &&
			this._bodiless.has(/** @type {NodeRecord} */ (value));
		const isAbstract = (modifiers.flags & Flag.abstract) !== 0;
		// overloads share a constructor's or a private method's name
		if (!bodiless && !isAbstract) {
			this._outerModifiers = outer;
			return element;
		}
		if (type === "PropertyDefinition" && value !== null) {
			this.raise(start, "Abstract property cannot have an initializer");
		}
		// the name a signature gives a private method declares nothing to use
		const { used } = this.privateNameStack[this.privateNameStack.length - 1];
		const at = used.indexOf(
			/** @type {number} */ (/** @type {UnfinishedNode} */ (element).key)
		);
		if (at >= 0) used.splice(at, 1);
		const node = super._treeClassElement(element);
		this._applyHeld(node, element);
		this._applyModifiers(node, modifiers);
		if (isAbstract) {
			this._tree.setType(
				node,
				type === "MethodDefinition"
					? NodeType.TSAbstractMethodDefinition
					: NodeType.TSAbstractPropertyDefinition
			);
		}
		this._modifiers = outer;
		return this._asElement(node);
	}

	/**
	 * @param {Parameters<WebpackParser["_treeClassElement"]>[0]} element the element's record
	 * @returns {number} the element
	 */
	_treeClassElement(element) {
		const node = super._treeClassElement(element);
		this._applyHeld(node, element);
		this._applyModifiers(node, this._modifiers);
		this._modifiers = this._outerModifiers;
		return node;
	}

	/**
	 * @param {number} node a class member
	 * @param {MemberModifiers} modifiers its modifiers
	 * @returns {void}
	 */
	_applyModifiers(node, modifiers) {
		const { accessibility, flags } = modifiers;
		// `abstract` is told by the node's type
		this._tree._flags[node] |= flags & ~Flag.abstract;
		if (accessibility !== undefined) {
			this._tree.set(node, "accessibility", accessibility);
		}
	}

	/**
	 * @param {number} node a node only TypeScript has
	 * @returns {TreeNode<"PropertyDefinition">} it, where the parser holds a class element
	 */
	_asElement(node) {
		return /** @type {TreeNode<"PropertyDefinition">} */ (node);
	}

	// ----- statements -----

	/** @returns {boolean} false, as a statement only types make up is read as any other */
	_tsTypeOnlyStatement() {
		return false;
	}

	/** @returns {boolean} false, as a type's specifier is read as any other */
	_tsTypeSpecifier() {
		return false;
	}

	/**
	 * Closes a type a statement ends in, where a `/` next opens a regexp.
	 * @param {number} depth what `_enterType` returned
	 * @returns {void}
	 */
	_endDeclaration(depth) {
		this._leaveType(depth, tokTypes.semi);
		if (this.input.charCodeAt(this.start) !== 47) return;
		this.pos = this.start;
		this.exprAllowed = true;
		this.nextToken();
	}

	/**
	 * @param {Parameters<WebpackParser["parseStatement"]>} args what `WebpackParser` reads a statement with
	 * @returns {ReturnType<WebpackParser["parseStatement"]>} the statement
	 */
	parseStatement(...args) {
		const type = this.type;
		if (type === tokTypes.name) {
			const node = this._declaration(args[2]);
			if (node !== 0) return this._asStatement(node);
		} else if (type === tokTypes._const) {
			if (this._tsConstEnumAhead()) {
				const start = this.start;
				this.next();
				return this._asStatement(this._enumDeclaration(start, Flag.const));
			}
		} else if (
			this._inNamespace &&
			(type === tokTypes._export || type === tokTypes._import)
		) {
			const { inModule } = this;
			this.inModule = true;
			const node = super.parseStatement(args[0], true, undefined);
			this.inModule = inModule;
			return node;
		}
		return super.parseStatement(...args);
	}

	/**
	 * @param {number} node a node only TypeScript has
	 * @returns {TreeNode<"EmptyStatement">} it, where the parser holds a statement
	 */
	_asStatement(node) {
		return /** @type {TreeNode<"EmptyStatement">} */ (node);
	}

	/** @returns {boolean} whether the current word opens a declaration, as `type` in `type A = B` */
	_declarationAhead() {
		if (this.type !== tokTypes.name) return false;
		const word = this.value;
		switch (word) {
			case "abstract":
				return this._tsPeekWord("class");
			case "enum":
				// reserved, so nothing else a line break could part
				return this._tsWordEnd(this.end) > this._scanGap(this.end);
			case "type":
			case "interface":
			case "namespace":
			case "declare":
				return (
					this._tsPeekWord() &&
					!this._tsPeekWord("in") &&
					!this._tsPeekWord("instanceof") &&
					// `type as T`
					!(word === "type" && this._assertionAhead())
				);
			case "module": {
				const next = this.input.charCodeAt(this._scanGap(this.end));
				if (next === 34 || next === 39) return !this._scanGapNewline;
				return (
					this._tsPeekWord() &&
					!this._tsPeekWord("in") &&
					!this._tsPeekWord("instanceof")
				);
			}
			case "global":
				return (
					this._ambient &&
					this.input.charCodeAt(this._scanGap(this.end)) === 123
				);
		}
		return false;
	}

	/** @returns {boolean} whether `as` or `satisfies` follows the current `type` as an operator rather than a name */
	_assertionAhead() {
		return (
			(this._tsPeekWord("as") || this._tsPeekWord("satisfies")) &&
			this._tsScan(this._readAliasStart) !== 1
		);
	}

	/** @returns {number} 1 where a name and then a `=` or `<` follow, 0 otherwise */
	_readAliasStart() {
		this.next();
		this.next();
		return this.type === tokTypes.eq || this._tsIsLessThan() ? 1 : 0;
	}

	/**
	 * A declaration only TypeScript has, or a `declare`d one.
	 * @param {Parameters<WebpackParser["parseStatement"]>[2]} exports the names exported so far
	 * @returns {number} the declaration, `0` where the statement is JavaScript's
	 */
	_declaration(exports) {
		if (!this._declarationAhead()) return 0;
		const start = this.start;
		switch (this.value) {
			case "abstract":
				// the class is read as any other
				this._tsAbstractModifier();
				return 0;
			case "type":
				return this._typeAlias(start);
			case "interface":
				return this._interfaceDeclaration(start);
			case "enum":
				return this._enumDeclaration(start, 0);
			case "declare": {
				const outer = this._ambient;
				this._ambient = true;
				this.next();
				const node = this._treeId(this.parseStatement(null, true, exports));
				this._ambient = outer;
				this._startAt(node, start);
				this._tree._flags[node] |= Flag.declare;
				return node;
			}
		}
		return this._moduleDeclaration(start);
	}

	/**
	 * @param {number} start where the alias starts
	 * @returns {number} a type alias, `type A<T> = B`
	 */
	_typeAlias(start) {
		const depth = this._enterType();
		this._typeNext();
		const id = this._name();
		const typeParameters = this._tsTypeParameters();
		this._typeExpect(tokTypes.eq);
		const typeStart = this.start;
		let type;
		if (this._tsIsWord("intrinsic") && !this._tsPeekQualified()) {
			this._typeNext();
			type = this._write(NodeType.TSIntrinsicKeyword, typeStart, 0);
		} else {
			type = this._type();
		}
		this._endDeclaration(depth);
		this.semicolon();
		return this._write(
			NodeType.TSTypeAliasDeclaration,
			start,
			0,
			id,
			typeParameters,
			type
		);
	}

	/** @returns {boolean} whether a `.` or `<` follows the current name */
	_tsPeekQualified() {
		const next = this.input.charCodeAt(this._scanGap(this.end));
		return next === 46 || next === 60;
	}

	/**
	 * @param {number} start where the interface starts
	 * @returns {number} an interface
	 */
	_interfaceDeclaration(start) {
		const depth = this._enterType();
		this._typeNext();
		const id = this._name();
		const typeParameters = this._tsTypeParameters();
		const heritage = this._typeEat(tokTypes._extends)
			? this._heritageTypes(NodeType.TSInterfaceHeritage)
			: [];
		const bodyStart = this.start;
		const members = this._typeMembers();
		const body = this._write(NodeType.TSInterfaceBody, bodyStart, 0, members);
		const node = this._write(
			NodeType.TSInterfaceDeclaration,
			start,
			0,
			id,
			typeParameters,
			this._list(heritage),
			body
		);
		this._endDeclaration(depth);
		return node;
	}

	/**
	 * @param {number} start where the enum starts, its `const` read
	 * @param {number} flags its `Flag` bits
	 * @returns {number} an enum
	 */
	_enumDeclaration(start, flags) {
		this.next();
		const id = this._name();
		const bodyStart = this.start;
		this.expect(tokTypes.braceL);
		/** @type {number[]} */
		const members = [];
		while (this.type !== tokTypes.braceR) {
			const memberStart = this.start;
			const key = this._memberKey();
			const initializer = this.eat(tokTypes.eq)
				? this._treeId(this.parseMaybeAssign())
				: 0;
			members.push(
				this._write(
					NodeType.TSEnumMember,
					memberStart,
					key.computed ? Flag.computed : 0,
					key.node,
					initializer
				)
			);
			if (!this.eat(tokTypes.comma)) break;
		}
		this.expect(tokTypes.braceR);
		const body = this._write(
			NodeType.TSEnumBody,
			bodyStart,
			0,
			this._list(members)
		);
		return this._write(NodeType.TSEnumDeclaration, start, flags, id, body);
	}

	/**
	 * @param {number} start where the declaration starts
	 * @returns {number} a namespace, a `declare module "name"` or a `declare global`
	 */
	_moduleDeclaration(start) {
		const kind = /** @type {string} */ (this.value);
		let flags = 0;
		let id;
		if (kind === "global") {
			flags = Flag.global;
			id = this._name();
		} else {
			this.next();
			id =
				this.type === tokTypes.string
					? this._literal()
					: this._entityName(false);
		}
		let body = 0;
		if (this.type === tokTypes.braceL) {
			body = this._moduleBlock();
		} else {
			if (this._tree.type(id) !== NodeType.Literal) this.unexpected();
			this.semicolon();
		}
		return this._write(
			NodeType.TSModuleDeclaration,
			start,
			flags,
			this._tree.addValue(kind),
			id,
			body
		);
	}

	/** @returns {number} a namespace's body */
	_moduleBlock() {
		const start = this.start;
		const outer = this._inNamespace;
		const moduleSyntaxSeen = this._moduleSyntaxSeen;
		this._inNamespace = true;
		this.next();
		this.enterScope(0);
		/** @type {number[]} */
		const statements = [];
		while (this.type !== tokTypes.braceR) {
			statements.push(this._treeId(this.parseStatement(null)));
		}
		this.next();
		this.exitScope();
		this._inNamespace = outer;
		// what a namespace exports makes no module of the file
		this._moduleSyntaxSeen = moduleSyntaxSeen;
		return this._write(
			NodeType.TSModuleBlock,
			start,
			0,
			this._list(statements)
		);
	}

	/**
	 * @param {Parameters<WebpackParser["_parseVarStatementAt"]>} args what `WebpackParser` reads a declaration with
	 * @returns {ReturnType<WebpackParser["_parseVarStatementAt"]>} the declaration
	 */
	_parseVarStatementAt(...args) {
		const [start, kind] = args;
		const node = super._parseVarStatementAt(start, kind, true);
		if (this._ambient) return node;
		// a declaration file's annotated names have no initializer either
		const tree = this._tree;
		/** @type {number} */
		const id = node;
		const count = tree.fieldCount(Field.declarations, id);
		for (let i = 0; i < count; i++) {
			const declarator = tree.field(i, Field.declarations, id);
			const target = tree.field(0, Field.id, declarator);
			if (
				tree.field(0, Field.init, declarator) !== 0 ||
				tree.field(0, Field.typeAnnotation, target) !== 0
			) {
				continue;
			}
			if (tree.type(target) !== NodeType.Identifier) {
				this.raise(
					tree.end(target),
					"Complex binding patterns require an initialization value"
				);
			}
			if (kind !== "var" && kind !== "let") {
				this.raise(
					tree.end(target),
					`Missing initializer in ${kind} declaration`
				);
			}
		}
		return node;
	}

	// ----- imports and exports -----

	/** @returns {number} what the current `import` opens: 1 where `type` applies to the whole of it, 2 where it is an `import x =`, 3 for both and 0 for neither */
	_readImportHead() {
		this.next();
		if (this._tsIsWord("type")) {
			this.next();
			if (this.type === tokTypes.star || this.type === tokTypes.braceL) {
				return 1;
			}
			if (this.type === tokTypes.name) {
				const isFrom = this.value === "from";
				this.next();
				if (this.type === tokTypes.eq) return 3;
				return !isFrom || this._tsIsWord("from") ? 1 : 0;
			}
		} else if (this.type === tokTypes.name) {
			this.next();
		}
		return this.type === tokTypes.eq ? 2 : 0;
	}

	/**
	 * @param {Parameters<WebpackParser["_parseImport"]>[0]} node the import's record
	 * @returns {ReturnType<WebpackParser["_parseImport"]>} the import, or an `import x = y`
	 */
	_parseImport(node) {
		const head = this._tsScan(this._readImportHead);
		const kind = (head & 1) !== 0 ? "type" : "value";
		if ((head & 1) !== 0) this.next();
		if (head > 1) {
			return /** @type {ReturnType<WebpackParser["_parseImport"]>} */ (
				this._importEquals(node.start, kind)
			);
		}
		const id = this._treeId(/** @type {number} */ (super._parseImport(node)));
		this._tree.set(id, "importKind", kind);
		return /** @type {ReturnType<WebpackParser["_parseImport"]>} */ (id);
	}

	/**
	 * @param {number} start where the import starts
	 * @param {string} kind `type` or `value`
	 * @returns {number} an `import a = b.c` or `import a = require("b")`
	 */
	_importEquals(start, kind) {
		this.next();
		const id = this._name();
		this.expect(tokTypes.eq);
		const referenceStart = this.start;
		let reference;
		if (
			this._tsIsWord("require") &&
			this.input.charCodeAt(this._scanGap(this.end)) === 40
		) {
			this._moduleSyntaxSeen = true;
			this.next();
			this.expect(tokTypes.parenL);
			if (this.type !== tokTypes.string) this.unexpected();
			const expression = this._literal();
			this.expect(tokTypes.parenR);
			reference = this._write(
				NodeType.TSExternalModuleReference,
				referenceStart,
				0,
				expression
			);
		} else {
			reference = this._entityName(false);
		}
		this.semicolon();
		return this._write(
			NodeType.TSImportEqualsDeclaration,
			start,
			0,
			this._tree.addValue(kind),
			id,
			reference
		);
	}

	/**
	 * Reads a specifier, its `type` first where one stands.
	 * @param {string} field the field the kind goes in
	 * @param {() => TreeNode<string> | AnyNode | number} read reads the specifier itself
	 * @returns {number} the specifier
	 */
	_specifier(field, read) {
		const start = this.start;
		const typeOnly =
			this.isContextual("type") && this._tsScan(this._tsReadTypeSpecifier) >= 0;
		if (typeOnly) this.next();
		const id = this._treeId(read());
		this._startAt(id, start);
		this._tree.set(id, field, typeOnly ? "type" : "value");
		return id;
	}

	/** @returns {ReturnType<WebpackParser["parseImportSpecifier"]>} an import's specifier */
	parseImportSpecifier() {
		return /** @type {TreeNode<"ImportSpecifier">} */ (
			this._specifier("importKind", () => super.parseImportSpecifier())
		);
	}

	/**
	 * @param {Parameters<WebpackParser["parseExportSpecifier"]>[0]} exports the names exported so far
	 * @returns {ReturnType<WebpackParser["parseExportSpecifier"]>} an export's specifier
	 */
	parseExportSpecifier(exports) {
		return /** @type {TreeNode<"ExportSpecifier">} */ (
			this._specifier("exportKind", () => super.parseExportSpecifier(exports))
		);
	}

	/** @returns {boolean} whether a declaration follows the `export` */
	shouldParseExportStatement() {
		return (
			this._declarationAhead() ||
			this.type === tokTypes._import ||
			super.shouldParseExportStatement()
		);
	}

	/**
	 * @param {Parameters<WebpackParser["parseExportDeclaration"]>[0]} node the export's record
	 * @returns {ReturnType<WebpackParser["parseExportDeclaration"]>} the declaration exported
	 */
	parseExportDeclaration(node) {
		return this.type === tokTypes._import
			? /** @type {ReturnType<WebpackParser["parseExportDeclaration"]>} */ (
					/** @type {TreeNode<string>} */ (this._exportedImport())
				)
			: super.parseExportDeclaration(node);
	}

	/** @returns {number} the `import a = b` an `export` holds */
	_exportedImport() {
		const start = this.start;
		const head = this._tsScan(this._readImportHead);
		if (head < 2) this.unexpected();
		if (head === 3) this.next();
		return this._importEquals(start, head === 3 ? "type" : "value");
	}

	/**
	 * @param {Parameters<WebpackParser["_parseExport"]>} args what `WebpackParser` reads an export with
	 * @returns {ReturnType<WebpackParser["_parseExport"]>} the export, or an `export =` or `export as namespace`
	 */
	_parseExport(...args) {
		/** @typedef {ReturnType<WebpackParser["_parseExport"]>} Exported */
		const { start } = args[0];
		const next = this._scanGap(this.end);
		if (this.input.charCodeAt(next) === 61) {
			this._moduleSyntaxSeen = true;
			this.next();
			this.expect(tokTypes.eq);
			const expression = this._treeId(this.parseExpression());
			this.semicolon();
			return /** @type {Exported} */ (
				this._write(NodeType.TSExportAssignment, start, 0, expression)
			);
		}
		if (this._tsPeekWord("as")) {
			this._moduleSyntaxSeen = true;
			this.next();
			this.next();
			this.expectContextual("namespace");
			const id = this._name();
			this.semicolon();
			return /** @type {Exported} */ (
				this._write(NodeType.TSNamespaceExportDeclaration, start, 0, id)
			);
		}
		const typeOnly = this._tsScan(this._readTypeExport) === 1;
		if (typeOnly) this.next();
		const node = this._treeId(super._parseExport(...args));
		const tree = this._tree;
		let kind = typeOnly ? "type" : "value";
		if (tree.type(node) === NodeType.ExportNamedDeclaration) {
			const declaration = tree.field(0, Field.declaration, node);
			if (declaration !== 0 && this._isTypeDeclaration(declaration)) {
				kind = "type";
			}
		}
		tree.set(node, "exportKind", kind);
		return /** @type {Exported} */ (node);
	}

	/** @returns {number} 1 where the current `export` is an `export type { a }` or `export type *`, 0 otherwise */
	_readTypeExport() {
		this.next();
		if (!this._tsIsWord("type")) return 0;
		this.next();
		return this.type === tokTypes.braceL || this.type === tokTypes.star ? 1 : 0;
	}

	/**
	 * @param {number} node an exported declaration
	 * @returns {boolean} whether it exports no value
	 */
	_isTypeDeclaration(node) {
		const type = this._tree.type(node);
		return (
			type === NodeType.TSTypeAliasDeclaration ||
			type === NodeType.TSInterfaceDeclaration ||
			(this._tree._flags[node] & Flag.declare) !== 0
		);
	}

	/** @returns {ReturnType<WebpackParser["_parseExportDefaultDeclaration"]>} what is exported, perhaps an interface */
	_parseExportDefaultDeclaration() {
		if (this._tsIsWord("interface") && this._tsPeekWord()) {
			return /** @type {TreeNode<"Identifier">} */ (
				this._interfaceDeclaration(this.start)
			);
		}
		return super._parseExportDefaultDeclaration();
	}
}

module.exports.TypeScriptParser = TypeScriptParser;
module.exports.TypeScriptTree = TypeScriptTree;
