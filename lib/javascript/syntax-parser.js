/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore yuku binop prec Prec stanceof iget iset sget sset

const { Field, Flag, NodeType, Part } = require("./data");
const {
	A,
	EMPTY_TREE,
	LEGACY_ASSERT_ATTRIBUTES,
	S,
	STATEMENT_TYPES_WITHOUT_BINDINGS,
	ScopeLog,
	SyntaxParser,
	SyntaxTree,
	WebpackParser,
	childrenOf,
	editedWalk,
	entersEarly,
	fireVisitors,
	fromEstreeObject,
	getHaltVisitors,
	lazyObjectOf,
	parseErrorCode,
	parseProgram,
	parsedTree,
	printEarlyIn,
	printNodeTree,
	readParsedTree,
	releaseParsedTree,
	releaseParserCaches,
	takeParsedTree
} = require("./syntax-core");
const {
	ParserSourceLocation,
	Position,
	TokContext,
	Token,
	TokenType,
	codePointToString,
	defaultOptions,
	getLineInfo,
	getOptions,
	isIdentifierChar,
	isIdentifierStart,
	isNewLine,
	keywordTypes,
	lineBreak,
	nextLineBreak,
	nonASCIIwhitespace,
	tokContexts,
	tokTypes,
	wordsRegexp
} = require("./syntax-tokenizer");

/** @import { ClassNode, DestructuringErrors, EstreeObject, FunctionNode, MethodDefinitionNode, ParserScope, PropertyDefinitionNode, PropertyNode, SyntaxPath } from "./syntax-core.js" */
/** @import { Tokenizer } from "./syntax-tokenizer.js" */
/** @typedef {{ label: string, keyword?: string, beforeExpr: boolean, startsExpr: boolean, isLoop: boolean, isAssign: boolean, prefix: boolean, postfix: boolean, binop: number | null, updateContext: ((prevType: TokenType) => void) | null }} TokenTypeShape */
/** @typedef {{ line: number, column: number }} PositionLike a position as any caller may state one */
/** @typedef {{ kind?: string | null, name?: string, statementStart?: number }} LabelLike a label in scope, as any caller may hold one */
/** @typedef {{ type: string, start: number, end: number, loc?: SourceLocation | null, sourceFile?: string, range?: [number, number] }} NodeLike a node as this parser builds one, whichever fields the options asked for */
/**
 * @internal
 * @typedef {{ start: number, end: number, loc?: SourceLocation | null, range?: [number, number], sourceFile?: string }} NodeOffsets what every node this parser builds carries besides its ESTree fields
 */
/**
 * @internal
 * @typedef {AssignmentProperty | CatchClause | Class | ClassBody | ExpressionNode | AnyFunction | Identifier | Literal | MethodDefinition | ModuleDeclarationNode | ModuleSpecifier | PatternNode | PrivateIdentifier | Program | Property | PropertyDefinition | SpreadElement | StatementNode | Super | SwitchCase | TemplateElement | VariableDeclarator} Node
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ImportAttribute", key: TreeChild<Identifier | Literal>, value: TreeChild<Literal> }} ImportAttribute
 */
/**
 * @internal
 * @typedef {FunctionDeclaration | VariableDeclaration | ClassDeclaration} DeclarationNode the Declaration nodes as objects
 */
/**
 * @internal
 * @typedef {DeclarationNode | TreeOf<DeclarationNode>} Declaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "FunctionDeclaration", id: TreeChild<Identifier> | null, body: TreeChild<BlockStatement>, params: TreeChild<Pattern>[], generator?: boolean, async?: boolean }} MaybeNamedFunctionDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ClassDeclaration", id: TreeChild<Identifier> | null, superClass?: TreeChild<Expression> | null, body: TreeChild<ClassBody> }} MaybeNamedClassDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "Property", value: TreeChild<Pattern>, kind: "init", method: boolean, key: TreeChild<Expression>, shorthand: boolean, computed: boolean }} AssignmentProperty
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ExpressionStatement", expression: TreeChild<Literal>, directive: string }} Directive
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "Literal", value?: RegExp | null, regex: { pattern: string, flags: string }, raw?: string }} RegExpLiteral
 */
/**
 * @internal
 * @typedef {"-" | "+" | "!" | "~" | "typeof" | "void" | "delete"} UnaryOperator
 */
/**
 * @internal
 * @typedef {"++" | "--"} UpdateOperator
 */
/**
 * @internal
 * @typedef {"||" | "&&" | "??"} LogicalOperator
 */
/**
 * @internal
 * @typedef {"==" | "!=" | "===" | "!==" | "<" | "<=" | ">" | ">=" | "<<" | ">>" | ">>>" | "+" | "-" | "*" | "/" | "%" | "**" | "|" | "^" | "&" | "in" | "instanceof"} BinaryOperator
 */
/**
 * @internal
 * @typedef {"=" | "+=" | "-=" | "*=" | "/=" | "%=" | "**=" | "<<=" | ">>=" | ">>>=" | "|=" | "^=" | "&=" | "||=" | "&&=" | "??="} AssignmentOperator
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "CatchClause", param: TreeChild<Pattern> | null, body: TreeChild<BlockStatement> }} CatchClause
 */
/**
 * @internal
 * @typedef {ClassDeclaration | ClassExpression} Class
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ClassBody", body: TreeChild<MethodDefinition | PropertyDefinition | StaticBlock>[] }} ClassBody
 */
/**
 * @internal
 * @typedef {ArrayExpression | ArrowFunctionExpression | AssignmentExpression | AwaitExpression | BinaryExpression | CallExpression | ChainExpression | ClassExpression | ConditionalExpression | FunctionExpression | Identifier | ImportExpression | Literal | LogicalExpression | MemberExpression | MetaProperty | NewExpression | ObjectExpression | SequenceExpression | TaggedTemplateExpression | TemplateLiteral | ThisExpression | UnaryExpression | UpdateExpression | YieldExpression} ExpressionNode the Expression nodes as objects
 */
/**
 * @internal
 * @typedef {ExpressionNode | TreeOf<ExpressionNode>} Expression
 */
/**
 * @internal
 * @typedef {FunctionDeclaration | FunctionExpression | ArrowFunctionExpression} AnyFunction ESTree's `Function`, which a JSDoc type cannot be named
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "Identifier", name: string }} Identifier
 */
/**
 * @internal
 * @typedef {SimpleLiteral | RegExpLiteral | BigIntLiteral} Literal
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "MethodDefinition", key: TreeChild<Expression | PrivateIdentifier>, value: TreeChild<FunctionExpression>, kind: "constructor" | "method" | "get" | "set", computed: boolean, static: boolean }} MethodDefinition
 */
/**
 * @internal
 * @typedef {ImportDeclaration | ExportNamedDeclaration | ExportDefaultDeclaration | ExportAllDeclaration} ModuleDeclarationNode the ModuleDeclaration nodes as objects
 */
/**
 * @internal
 * @typedef {ModuleDeclarationNode | TreeOf<ModuleDeclarationNode>} ModuleDeclaration
 */
/**
 * @internal
 * @typedef {ImportSpecifier | ImportDefaultSpecifier | ImportNamespaceSpecifier | ExportSpecifier} ModuleSpecifier
 */
/**
 * @internal
 * @typedef {Identifier | ObjectPattern | ArrayPattern | RestElement | AssignmentPattern | MemberExpression} PatternNode the Pattern nodes as objects
 */
/**
 * @internal
 * @typedef {PatternNode | TreeOf<PatternNode>} Pattern
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "PrivateIdentifier", name: string }} PrivateIdentifier
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "Program", sourceType: "script" | "module", body: TreeChild<Directive | Statement | ModuleDeclaration>[], comments?: Comment[] }} Program
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "Property", key: TreeChild<Expression>, value: TreeChild<Expression | Pattern>, kind: "init" | "get" | "set", method: boolean, shorthand: boolean, computed: boolean }} Property
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "PropertyDefinition", key: TreeChild<Expression | PrivateIdentifier>, value?: TreeChild<Expression> | null, computed: boolean, static: boolean }} PropertyDefinition
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "SpreadElement", argument: TreeChild<Expression> }} SpreadElement
 */
/**
 * @internal
 * @typedef {ExpressionStatement | BlockStatement | StaticBlock | EmptyStatement | DebuggerStatement | WithStatement | ReturnStatement | LabeledStatement | BreakStatement | ContinueStatement | IfStatement | SwitchStatement | ThrowStatement | TryStatement | WhileStatement | DoWhileStatement | ForStatement | ForInStatement | ForOfStatement | DeclarationNode} StatementNode the Statement nodes as objects
 */
/**
 * @internal
 * @typedef {StatementNode | TreeOf<StatementNode>} Statement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "Super" }} Super
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "SwitchCase", test?: TreeChild<Expression> | null, consequent: TreeChild<Statement>[] }} SwitchCase
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "TemplateElement", tail: boolean, value: { cooked?: string | null, raw: string } }} TemplateElement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "VariableDeclarator", id: TreeChild<Pattern>, init?: TreeChild<Expression> | null }} VariableDeclarator
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "FunctionDeclaration", id: TreeChild<Identifier>, body: TreeChild<BlockStatement>, params: TreeChild<Pattern>[], generator?: boolean, async?: boolean }} FunctionDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "VariableDeclaration", declarations: TreeChild<VariableDeclarator>[], kind: "var" | "let" | "const" | "using" | "await using" }} VariableDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ClassDeclaration", id: TreeChild<Identifier>, superClass?: TreeChild<Expression> | null, body: TreeChild<ClassBody> }} ClassDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "BlockStatement", body: TreeChild<Statement>[], innerComments?: Comment[] }} BlockStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ExpressionStatement", expression: TreeChild<Expression> }} ExpressionStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ClassExpression", id?: TreeChild<Identifier> | null, superClass?: TreeChild<Expression> | null, body: TreeChild<ClassBody> }} ClassExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "StaticBlock", body: TreeChild<Statement>[], innerComments?: Comment[] }} StaticBlock
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ArrayExpression", elements: (TreeChild<Expression | SpreadElement> | null)[] }} ArrayExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ArrowFunctionExpression", expression: boolean, body: TreeChild<BlockStatement | Expression>, params: TreeChild<Pattern>[], generator?: boolean, async?: boolean }} ArrowFunctionExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "AssignmentExpression", operator: AssignmentOperator, left: TreeChild<Pattern | MemberExpression>, right: TreeChild<Expression> }} AssignmentExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "AwaitExpression", argument: TreeChild<Expression> }} AwaitExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "BinaryExpression", operator: BinaryOperator, left: TreeChild<Expression | PrivateIdentifier>, right: TreeChild<Expression> }} BinaryExpression
 */
/**
 * @internal
 * @typedef {SimpleCallExpression | NewExpression} CallExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ChainExpression", expression: TreeChild<ChainElement> }} ChainExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ConditionalExpression", test: TreeChild<Expression>, alternate: TreeChild<Expression>, consequent: TreeChild<Expression> }} ConditionalExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "FunctionExpression", id?: TreeChild<Identifier> | null, body: TreeChild<BlockStatement>, params: TreeChild<Pattern>[], generator?: boolean, async?: boolean }} FunctionExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ImportExpression", phase?: ImportPhase, source: TreeChild<Expression>, options?: TreeChild<Expression> | null }} ImportExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "LogicalExpression", operator: LogicalOperator, left: TreeChild<Expression>, right: TreeChild<Expression> }} LogicalExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "MemberExpression", object: TreeChild<Expression | Super>, property: TreeChild<Expression | PrivateIdentifier>, computed: boolean, optional: boolean }} MemberExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "MetaProperty", meta: TreeChild<Identifier>, property: TreeChild<Identifier> }} MetaProperty
 */
/**
 * @internal
 * @typedef {(Expression | SpreadElement)[]} CallArguments what a call or `new` passes
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "NewExpression", callee: TreeChild<Expression | Super>, arguments: CallArguments }} NewExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ObjectExpression", properties: TreeChild<Property | SpreadElement>[] }} ObjectExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "SequenceExpression", expressions: TreeChild<Expression>[] }} SequenceExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "TaggedTemplateExpression", tag: TreeChild<Expression>, quasi: TreeChild<TemplateLiteral> }} TaggedTemplateExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "TemplateLiteral", quasis: TreeChild<TemplateElement>[], expressions: TreeChild<Expression>[] }} TemplateLiteral
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ThisExpression" }} ThisExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "UnaryExpression", operator: UnaryOperator, prefix: true, argument: TreeChild<Expression> }} UnaryExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "UpdateExpression", operator: UpdateOperator, argument: TreeChild<Expression>, prefix: boolean }} UpdateExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "YieldExpression", argument?: TreeChild<Expression> | null, delegate: boolean }} YieldExpression
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "Literal", value: string | boolean | number | null, raw?: string }} SimpleLiteral
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "Literal", value?: bigint | null, bigint: string, raw?: string }} BigIntLiteral
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ImportDeclaration", phase?: ImportPhase, specifiers: TreeChild<ImportSpecifier | ImportDefaultSpecifier | ImportNamespaceSpecifier>[], attributes: TreeChild<ImportAttribute>[], source: TreeChild<Literal> }} ImportDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ExportNamedDeclaration", declaration?: TreeChild<Declaration> | null, specifiers: TreeChild<ExportSpecifier>[], attributes: TreeChild<ImportAttribute>[], source?: TreeChild<Literal> | null }} ExportNamedDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ExportDefaultDeclaration", declaration: TreeChild<MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration | Expression> }} ExportDefaultDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ExportAllDeclaration", exported: TreeChild<Identifier | Literal> | null, attributes: TreeChild<ImportAttribute>[], source: TreeChild<Literal> }} ExportAllDeclaration
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ImportSpecifier", imported: TreeChild<Identifier | Literal>, local: TreeChild<Identifier> }} ImportSpecifier
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ImportDefaultSpecifier", local: TreeChild<Identifier> }} ImportDefaultSpecifier
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ImportNamespaceSpecifier", local: TreeChild<Identifier> }} ImportNamespaceSpecifier
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ExportSpecifier", local: TreeChild<Identifier | Literal>, exported: TreeChild<Identifier | Literal> }} ExportSpecifier
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ObjectPattern", properties: TreeChild<AssignmentProperty | RestElement>[] }} ObjectPattern
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ArrayPattern", elements: (TreeChild<Pattern> | null)[] }} ArrayPattern
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "RestElement", argument: TreeChild<Pattern> }} RestElement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "AssignmentPattern", left: TreeChild<Pattern>, right: TreeChild<Expression> }} AssignmentPattern
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "EmptyStatement" }} EmptyStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "DebuggerStatement" }} DebuggerStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "WithStatement", object: TreeChild<Expression>, body: TreeChild<Statement> }} WithStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ReturnStatement", argument?: TreeChild<Expression> | null }} ReturnStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "LabeledStatement", label: TreeChild<Identifier>, body: TreeChild<Statement> }} LabeledStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "BreakStatement", label?: TreeChild<Identifier> | null }} BreakStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ContinueStatement", label?: TreeChild<Identifier> | null }} ContinueStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "IfStatement", test: TreeChild<Expression>, consequent: TreeChild<Statement>, alternate?: TreeChild<Statement> | null }} IfStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "SwitchStatement", discriminant: TreeChild<Expression>, cases: TreeChild<SwitchCase>[] }} SwitchStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ThrowStatement", argument: TreeChild<Expression> }} ThrowStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "TryStatement", block: TreeChild<BlockStatement>, handler?: TreeChild<CatchClause> | null, finalizer?: TreeChild<BlockStatement> | null }} TryStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "WhileStatement", test: TreeChild<Expression>, body: TreeChild<Statement> }} WhileStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "DoWhileStatement", body: TreeChild<Statement>, test: TreeChild<Expression> }} DoWhileStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ForStatement", init?: TreeChild<VariableDeclaration | Expression> | null, test?: TreeChild<Expression> | null, update?: TreeChild<Expression> | null, body: TreeChild<Statement> }} ForStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ForInStatement", left: TreeChild<VariableDeclaration | Pattern>, right: TreeChild<Expression>, body: TreeChild<Statement> }} ForInStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ForOfStatement", await: boolean, left: TreeChild<VariableDeclaration | Pattern>, right: TreeChild<Expression>, body: TreeChild<Statement> }} ForOfStatement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "CallExpression", optional: boolean, callee: TreeChild<Expression | Super>, arguments: CallArguments }} SimpleCallExpression
 */
/**
 * @internal
 * @typedef {SimpleCallExpression | MemberExpression} ChainElement
 */
/**
 * @internal
 * @typedef {NodeOffsets & { type: "ParenthesizedExpression", expression: TreeChild<Expression> }} ParenthesizedExpression the node `preserveParens` keeps for each parenthesized expression, which webpack never asks for
 */
/**
 * @internal
 * @typedef {Node | ImportAttribute | ParenthesizedExpression} AnyNode any node this parser builds
 */
/**
 * @internal
 * @typedef {AnyNode["type"]} AnyNodeType the `type` of a node this parser builds
 */
/**
 * @template {AnyNodeType} T
 * @internal
 * @typedef {Extract<AnyNode, { type: T }>} NodeOf the node whose `type` is `T`
 */
/**
 * @template {string} T
 * @typedef {number & { readonly treeType?: T }} TreeTypeCode a `NodeType`, typed as the ESTree type it writes
 */
/**
 * @template {string} T
 * @typedef {number & { readonly treeNode?: T }} TreeNode a node the parse wrote into the tree, by its id, typed as the ESTree node it stands for
 */
/**
 * @template {string} T
 * @internal
 * @typedef {number & { readonly treeNode?: T, readonly parsed?: true }} ParsedNode a node the parser wrote into the tree, by its id, as the parser's own node model types it
 */
/**
 * @template N
 * @internal
 * @typedef {N extends { type: infer T extends string } ? ParsedNode<T> : never} TreeOf the tree node of each node in `N`
 */
/**
 * @template N
 * @internal
 * @typedef {N | TreeOf<N>} TreeChild a child of a node the parser built: the node itself, or its id in the tree
 */
/* eslint-disable jsdoc/require-template -- `K` below is a mapped type's key, not a type parameter */
/** @typedef {{ readonly [K in AnyNodeType]: TreeTypeCode<K> }} TreeTypeCodes */
/* eslint-enable jsdoc/require-template */
/**
 * @template N
 * @template K
 * @internal
 * @typedef {N extends AnyNode ? (K extends keyof N ? N[K] : never) : never} FieldOf what field `K` holds in whichever node of `N` has it
 */
/**
 * @internal
 * @typedef {AnyNode extends infer N ? (N extends AnyNode ? keyof N : never) : never} AnyField a field any node may have
 */
/**
 * @internal
 * @typedef {NodeLike & { [Field in Exclude<AnyField, keyof NodeLike>]?: FieldOf<AnyNode, Field> }} UnfinishedNode a node between `startNode` and `finishNode`: any field of any node, each with its own type
 */
/**
 * @template {AnyNodeType} T
 * @internal
 * @typedef {NodeLike & Partial<Omit<NodeOf<T>, "type" | "start" | "end">>} NodeInProgress a node `finishNode` will finish as `T`, for code that reads back the fields it set
 */
/** @typedef {NodeLike & { token: string }} TokenLike */
/** @typedef {{ token: string, isExpr: boolean, preserveSpace?: boolean, override?: (parser: Tokenizer) => void, generator?: boolean }} TokContextLike a tokenizer context, as the owned tokenizer reads one */
/** @typedef {3 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 2015 | 2016 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 | "latest"} EcmaVersion the ECMAScript versions the parser accepts */
/** @typedef {(isBlock: boolean, text: string, start: number, end: number, startLoc?: Position | null, endLoc?: Position | null) => void} OnComment what the tokenizer calls for each comment */
/**
 * @typedef {object} Options what a caller may ask the parser for
 * @property {EcmaVersion} ecmaVersion which edition to parse
 * @property {("script" | "module" | "commonjs")=} sourceType the goal symbol
 * @property {boolean=} strict whether the code is strict whatever it says
 * @property {((lastTokEnd: number, lastTokEndLoc?: Position | null) => void)=} onInsertedSemicolon called where a semicolon was inserted
 * @property {((lastTokEnd: number, lastTokEndLoc?: Position | null) => void)=} onTrailingComma called at a trailing comma
 * @property {(boolean | "never")=} allowReserved whether reserved words may name things
 * @property {boolean=} allowReturnOutsideFunction whether `return` may sit at the top level
 * @property {boolean=} allowImportExportEverywhere whether module syntax may sit anywhere
 * @property {boolean=} allowAwaitOutsideFunction whether `await` may sit outside a function
 * @property {boolean=} allowSuperOutsideMethod whether `super` may sit outside a method
 * @property {boolean=} allowHashBang whether a leading `#!` line is skipped
 * @property {boolean=} checkPrivateFields whether private names must be declared
 * @property {boolean=} locations whether tokens carry `loc`
 * @property {(((token: Token) => void) | Token[])=} onToken where tokens are reported
 * @property {((parser: Tokenizer) => void)=} onTokenRead the parser itself at each token, for a reader that copies what it needs rather than taking a token of its own
 * @property {(OnComment | CollectedComment[])=} onComment where comments are reported
 * @property {boolean=} ranges whether tokens carry `range`
 * @property {string=} sourceFile the name errors and locations carry
 * @property {boolean=} preserveParens whether parentheses become nodes
 */
/**
 * @typedef {object} ResolvedOptions the options once every default is filled in and every alternative spelling is normalized
 * @property {number} ecmaVersion the edition, as the number the parser compares against
 * @property {"script" | "module" | "commonjs"} sourceType the goal symbol
 * @property {boolean} strict whether the code is strict whatever it says
 * @property {((lastTokEnd: number, lastTokEndLoc?: Position | null) => void) | null} onInsertedSemicolon called where a semicolon was inserted
 * @property {((lastTokEnd: number, lastTokEndLoc?: Position | null) => void) | null} onTrailingComma called at a trailing comma
 * @property {boolean | "never"} allowReserved whether reserved words may name things
 * @property {boolean} allowReturnOutsideFunction whether `return` may sit at the top level
 * @property {boolean} allowImportExportEverywhere whether module syntax may sit anywhere
 * @property {boolean} allowAwaitOutsideFunction whether `await` may sit outside a function
 * @property {boolean} allowSuperOutsideMethod whether `super` may sit outside a method
 * @property {boolean} allowHashBang whether a leading `#!` line is skipped
 * @property {boolean} checkPrivateFields whether private names must be declared
 * @property {boolean} locations whether nodes carry `loc`
 * @property {((token: Token) => void) | null} onToken where tokens are reported
 * @property {((parser: Tokenizer) => void) | null} onTokenRead the parser itself at each token
 * @property {OnComment | null} onComment where comments are reported
 * @property {boolean} ranges whether nodes carry `range`
 * @property {string | null} sourceFile the name errors and locations carry
 * @property {boolean} preserveParens whether parentheses become nodes
 */
/** @typedef {Omit<ResolvedOptions, "ecmaVersion" | "allowReserved" | "allowAwaitOutsideFunction" | "allowSuperOutsideMethod" | "onToken" | "onComment"> & { ecmaVersion: EcmaVersion | number | null, allowReserved: boolean | "never" | null, allowAwaitOutsideFunction: boolean | null, allowSuperOutsideMethod: boolean | null, onToken: ((token: Token) => void) | Token[] | null, onComment: OnComment | CollectedComment[] | null }} DraftOptions the options while `getOptions` fills in defaults and normalizes them */
/**
 * @internal
 * @typedef {NodeOf<"VariableDeclaration">["kind"]} VariableKind which keyword opened a declaration
 */
/**
 * @template {boolean} P
 * @internal
 * @typedef {P extends true ? NodeOf<"ObjectPattern"> : NodeOf<"ObjectExpression">} ObjectNodeFor the object pattern when `P` says it binds, else the object literal
 */
/**
 * @internal
 * @typedef {Identifier | (NodeOf<"Literal"> & { value: string })} ModuleExportName a name an import or export states
 */
/**
 * @internal
 * @typedef {DestructuringErrors | null} RefDestructuringErrors what the expression parser recorded, when it records
 */
/**
 * @internal
 * @typedef {Record<string, boolean>} ExportedNames the names a module exported so far
 */
/**
 * @internal
 * @typedef {Set<string> | false | null} ClashCheck where repeated names are tracked, or `false`/`null` for nowhere
 */
/**
 * @internal
 * @typedef {Record<string, string>} PrivateNameMap the private names one class body declares
 */
/**
 * @internal
 * @typedef {FieldOf<AnyNode, "expression"> | undefined} ExpressionField what an `expression` field holds, in whichever node has one
 */
/**
 * @internal
 * @typedef {EstreeStatementNode | EstreeModuleDeclaration} EstreeStatement a statement as `JavascriptParser` holds it
 */
/**
 * @internal
 * @typedef {string} LabelName the name a labelled statement states
 */
/**
 * @internal
 * @typedef {string | TreeChild<Identifier> | TreeChild<NodeOf<"Literal">>} ExportedName the name an export states, as text or as the node naming it
 */
/**
 * @internal
 * @typedef {NodeOf<"Property" | "SpreadElement"> & { computed?: boolean, method?: boolean, shorthand?: boolean }} ObjectMember a member of an object literal or pattern
 */
/**
 * @internal
 * @typedef {(this: SyntaxParser, left: Expression, startPos: number, startLoc: Position | undefined) => Expression} AfterLeftParse a hook `parseMaybeAssign` runs on the parsed left side
 */
/**
 * @internal
 * @typedef {string | number | bigint | RegExp | null} LiteralValue what a literal node holds
 */
/**
 * @internal
 * @typedef {boolean} BindsPattern whether an object or array binds names rather than builds a value
 */
/**
 * @internal
 * @typedef {SyntaxParser} ParserInstance the parser, where a public signature leaves its type unstated
 */
/**
 * @internal
 * @typedef {{ proto?: boolean, [name: string]: Record<string, boolean> | boolean | undefined }} PropHash the property names an object literal stated so far, by kind
 */
/** @typedef {{ token: string, isExpr: boolean, preserveSpace?: boolean, generator?: boolean, override?: (parser: Tokenizer) => void }} TokContextShim the TokContext fields the owned tokenizer reads */
/**
 * @internal
 * @typedef {UnfinishedNode & { key: NodeOf<"Property">["key"] }} KeyedNode a property or class element whose key `parsePropertyName` has read
 */
/**
 * @internal
 * @typedef {{ pattern: string, flags: string, value: RegExp | null }} RegExpTokenValue what a regular expression token carries
 */
/**
 * @internal
 * @typedef {string | number | bigint | RegExpTokenValue | null | undefined} TokenValue what a token carries: its name, string, number or regexp, or nothing
 */
/**
 * @internal
 * @typedef {ImportSpecifier | ImportDefaultSpecifier | ImportNamespaceSpecifier} AnyImportSpecifier
 */
/** @typedef {TokenType & { beforeExpr: boolean, isAssign?: boolean, prefix?: boolean, postfix?: boolean, startsExpr?: boolean, isLoop?: boolean, binop: number | null, updateContext: ((prevType: TokenType) => void) | null }} TokenTypeInternal the internal TokenType fields the owned tokenizer reads */
/** @import { SourceLocation, Comment, ModuleDeclaration as EstreeModuleDeclaration, Node as EstreeNode, Program as EstreeProgram, Statement as EstreeStatementNode } from "estree" */
/** @typedef {[number, number]} Range */
/** @typedef {"defer" | "source"} ImportPhase */
/** @typedef {Comment & { start: number, end: number }} CollectedComment comment as JavascriptParser exposes it */
/** @typedef {CollectedComment[] | ((isBlock: boolean, text: string, start: number, end: number) => void)} CommentSink where comments are collected, as an array or a callback */
/** @typedef {Omit<Options, "onComment"> & { onComment?: CommentSink, lazyComments?: CollectedComment[], importPhases?: boolean, moduleFallback?: boolean, syntaxTree?: SyntaxTree, typescript?: boolean, typeRanges?: number[] }} ParserOptions the parser's options, carrying webpack's own comment type plus its tree and import-phase switches */
/**
 * @template {{ reset: (start: number) => void }} R
 * @typedef {object} RecordPool records a production fills before it writes
 * its node, one per depth of nesting, kept across parses
 * @property {R[]} records the records, by depth
 * @property {number} depth how many are in use
 */
/**
 * @typedef {object} SavedRecordPools the records of a parse a callback's parse interrupted
 * @property {PropertyNode[]} properties its property records
 * @property {number} propertyDepth how many are in use
 * @property {FunctionNode[]} functions its function records
 * @property {number} functionDepth how many are in use
 * @property {ClassNode[]} classes its class records
 * @property {number} classDepth how many are in use
 * @property {MethodDefinitionNode[]} methods its method records
 * @property {number} methodDepth how many are in use
 * @property {PropertyDefinitionNode[]} fields its field records
 * @property {number} fieldDepth how many are in use
 */
/**
 * Acorn's per-class private-name record: `declared` maps each private name to
 * "true" or an accessor tag (`iget`/`iset`/`sget`/`sset`); `used` collects the
 * `PrivateIdentifier` nodes `parsePrivateIdent` saw, resolved against
 * `declared` when the class body closes (`exitClassBody`).
 * @internal
 * @typedef {{ declared: Record<string, string>, used: (Node & { name: string })[] }} PrivateNameStackEntry
 */
/**
 * The base parser plus `WebpackParser`'s own fields, so the constructor can
 * write them before the instance is one.
 * @typedef {SyntaxParser & {
 * _gapHasNewline: WebpackParser["_gapHasNewline"],
 * _parseTrivialAtom: WebpackParser["_parseTrivialAtom"],
 * _deStack: DestructuringErrorsShim[],
 * _deDepth: number,
 * _ecmaVersion: number,
 * _validRegexpFlags: string,
 * _propHashStack: { proto: boolean }[],
 * _propHashDepth: number,
 * _acquireDestructuringErrors: WebpackParser["_acquireDestructuringErrors"],
 * _releaseDestructuringErrors: WebpackParser["_releaseDestructuringErrors"],
 * _arrStack: (Node | null)[][],
 * _arrDepth: number,
 * _acquireScratch: <T = Node>() => T[],
 * _releaseScratch: <T>(scratch: T[], count: number) => T[],
 * _readInt: WebpackParser["_readInt"],
 * _readCodePoint: WebpackParser["_readCodePoint"],
 * _readHexChar: WebpackParser["_readHexChar"],
 * _readEscapedChar: WebpackParser["_readEscapedChar"],
 * _readStringCold: WebpackParser["_readStringCold"],
 * _readTmplTokenCold: WebpackParser["_readTmplTokenCold"],
 * _readNumberCold: WebpackParser["_readNumberCold"],
 * _readRadixNumber: WebpackParser["_readRadixNumber"],
 * _readWord1Cold: WebpackParser["_readWord1Cold"],
 * _finishWordSlow: WebpackParser["_finishWordSlow"],
 * _readWordIntoCache: WebpackParser["_readWordIntoCache"],
 * _readWordUncacheable: WebpackParser["_readWordUncacheable"],
 * _readLongWord: WebpackParser["_readLongWord"],
 * _updateContext: WebpackParser["_updateContext"],
 * _skipSpaceCold: WebpackParser["_skipSpaceCold"],
 * _getUnknownOrPrivate: WebpackParser["_getUnknownOrPrivate"],
 * lineStart: number,
 * _scopePool: ParserScope[],
 * _setPool: Set<string>[],
 * _takeSet: WebpackParser["_takeSet"],
 * _labelsStack: { kind?: string | null, name?: string, statementStart?: number }[][],
 * _labelsDepth: number,
 * _wordLookups: WordLookups,
 * _wordLookupsId: number,
 * _parseImportSpecifiersBase: WebpackParser["_parseImportSpecifiersBase"],
 * _tree: SyntaxTree,
 * _treeTypeNames: AnyNodeType[],
 * _importPhase: ImportPhase | null,
 * _importPhasesEnabled: boolean,
 * _lazyComments: CollectedComment[] | undefined,
 * _newlineBefore: 0 | 1 | 2,
 * _wordKind: number,
 * _onTokenRead: ((parser: Tokenizer) => void) | null,
 * _fullTokenFastPath: boolean,
 * _lastArrowId: Expression | number,
 * _ts: boolean,
 * _tsMarkCount: number,
 * _tsFailAt: number,
 * _tsTypeEnd: number,
 * _tsAbstractClass: boolean,
 * _tsDerivedClass: boolean,
 * _tsNextClassAbstract: boolean,
 * _tsInConsequent: boolean,
 * _tsRanges: number[] | null,
 * _parseFunctionAt: WebpackParser["_parseFunctionAt"],
 * _scanGap: WebpackParser["_scanGap"],
 * _scanGapNewline: boolean,
 * _parseVarInto: WebpackParser["_parseVarInto"],
 * _parseVarStatementAt: WebpackParser["_parseVarStatementAt"],
 * _parseIfStatementAt: WebpackParser["_parseIfStatementAt"],
 * _parseReturnStatementAt: WebpackParser["_parseReturnStatementAt"],
 * _parseExpressionStatementAt: WebpackParser["_parseExpressionStatementAt"],
 * _parseForStatementAt: WebpackParser["_parseForStatementAt"],
 * _parseForAt: WebpackParser["_parseForAt"],
 * _parseForInAt: WebpackParser["_parseForInAt"],
 * _parseForAfterInitAt: WebpackParser["_parseForAfterInitAt"],
 * _parseWhileStatementAt: WebpackParser["_parseWhileStatementAt"],
 * _parseSwitchStatementAt: WebpackParser["_parseSwitchStatementAt"],
 * _parseThrowStatementAt: WebpackParser["_parseThrowStatementAt"],
 * _parseTryStatementAt: WebpackParser["_parseTryStatementAt"],
 * _parseBreakContinueStatementAt: WebpackParser["_parseBreakContinueStatementAt"],
 * _moduleFallback: boolean,
 * _moduleSyntaxSeen: boolean,
 * _htmlOpensAsOperators: number[] | null,
 * _tryModuleFallback: WebpackParser["_tryModuleFallback"],
 * }} ParserInternals
 */
/**
 * The parser's destructuring-errors record. Owned methods must create records
 * with the same hidden class the rest of the expression parser reads, or every
 * record field access there turns polymorphic.
 * @typedef {{ shorthandAssign: number, trailingComma: number, parenthesizedAssign: number, parenthesizedBind: number, doubleProto: number }} DestructuringErrorsShim
 */
/**
 * Reserved-word classification for `checkUnreserved`'s single lookup:
 * `1` keyword, `2` reserved in sloppy and strict mode, `3` reserved in strict
 * mode only.
 * @typedef {1 | 2 | 3} ReservedKind
 */
/**
 * @typedef {object} WordLookups
 * @property {Map<string, TokenType>} keywords keyword name -> token type
 * @property {Map<string, ReservedKind>} reservedKinds identifier name -> reserved kind
 * @property {number} reservedMaxLen longest key in `reservedKinds`
 * @property {Set<string>} reservedBindSet strict-mode binding-reserved names
 * @property {number} reservedBindMinLen shortest key in `reservedBindSet`
 * @property {number} reservedBindMaxLen longest key in `reservedBindSet`
 * @property {number} id owner tag for the shared `WORD_CACHE` classification memo
 */
/** @typedef {Pick<ParserInternals, "_deStack" | "_propHashStack" | "_arrStack" | "_scopePool" | "_setPool" | "_labelsStack">} ParserPools */
/**
 * Per-option-shape data for the fast construction path: everything acorn's
 * constructor derives from options alone.
 * @typedef {object} FastConstructionShape
 * @property {ResolvedOptions} options normalized options template - never handed to an instance, see `cloneNormalizedOptions`
 * @property {RegExp} keywords acorn's interned keywords regexp
 * @property {RegExp} reservedWords acorn's interned reserved-words regexp
 * @property {RegExp} reservedWordsStrict acorn's interned strict reserved-words regexp
 * @property {RegExp} reservedWordsStrictBind acorn's interned strict-bind reserved-words regexp
 * @property {WordLookups} wordLookups word lookups for this keyword set
 * @property {number} ecmaVersion normalized numeric ecmaVersion
 * @property {boolean} inModule whether sourceType is module
 * @property {boolean} baseStrict strictness before the directive probe (module or explicit strict)
 * @property {boolean} allowHashBang normalized allowHashBang
 * @property {string} validRegexpFlags regexp flag whitelist for the ecmaVersion
 */
/**
 * @typedef {object} TreeField
 * @property {string} name the property the ESTree object holds it under
 * @property {number} kind what the field holds
 * @property {number} slot its place in the node's record, or its `Flag` bit
 * @property {number} edition the edition from which its object holds it, `0` for every edition
 * @property {number} lastBefore the edition below which its object holds it after every other field, `0` for none
 */
/**
 * @typedef {object} TreeNodeType
 * @property {string} name the ESTree type
 * @property {TreeField[]} fields the fields, in the object's order
 * @property {Map<string, TreeField>} byName the fields by name
 * @property {number} slotCount how many slots a node's record takes
 * @property {Int8Array} fieldSlots by `Field`, twice the slot plus one for a list, `-1` where the type lacks it
 * @property {Int8Array} partSlots by `Part`, the slot, `-1` where the type lacks it
 * @property {number} nameSlot the slot of an identifier's name, `-1` for none
 * @property {number} valueSlot the slot of a literal's value, `-1` for none
 */
/** @typedef {string | number | boolean | bigint | RegExp | null | TemplateElement["value"]} TreeValue what a `SyntaxTree` value field holds: a name, an operator, a keyword, or a literal's or template element's value */
/** @typedef {{ type: string, start?: number, end?: number, range?: [number, number], [field: string]: EstreeSourceItem | EstreeSourceItem[] | TreeValue | undefined }} EstreeSource a node the parser made, as `SyntaxTree#addEstree` reads it, its offsets from `start` and `end` or else `range` */
/** @typedef {EstreeSource | EstreeNode} EstreeInput a node `SyntaxTree#addEstree` writes: one the parser made, or an ESTree node from a plugin or a custom `parse` */
/** @typedef {EstreeSource | number | null} EstreeSourceItem a child of an `EstreeSource`: a node, the id of one already written, or none */
/** @typedef {EstreeObject & { [field: string]: EstreeObject | (EstreeObject | null)[] | TreeValue | { pattern: string, flags: string } | undefined }} EstreeTarget an ESTree object while its fields are built */
/**
 * The node types as flat tables a `SyntaxTree` reads without a lookup:
 * a type's descriptor fields, `FIELD_STRIDE` or `PART_STRIDE` to a row.
 * @typedef {object} TreeTables
 * @property {Int8Array} slotCounts by `NodeType`, how many slots its record takes, `-1` for no type
 * @property {Int8Array} fieldSlots by type and `Field`, as `TreeNodeType#fieldSlots`
 * @property {Int8Array} partSlots by type and `Part`, as `TreeNodeType#partSlots`
 * @property {Int8Array} nameSlots by type, as `TreeNodeType#nameSlot`
 * @property {Int8Array} valueSlots by type, as `TreeNodeType#valueSlot`
 * @property {Int16Array} childFrom by type, where its child fields start in `childSlots`, the next type's where they end
 * @property {Int8Array} childSlots each type's node and list fields in order, encoded as in `fieldSlots`
 */
/** @typedef {(tree: SyntaxTree, root: EstreeSource, input: string, skipUnknown: boolean) => number} EstreeWriter */
/** @typedef {(program: EstreeProgram, sources: LazySource[]) => number} EstreeUnread a program's node where it is an object of `sources` that nothing read, assigned or redefined, else `0` */
/**
 * The columns a tree's lazy objects read, kept by them past the tree's release.
 * @typedef {object} LazySource
 * @property {Uint8Array} types node types
 * @property {Int32Array} starts start offsets
 * @property {Int32Array} ends end offsets
 * @property {Uint16Array} flags flag bits
 * @property {Int32Array} bases first slot of each node
 * @property {Int32Array} slots field slots
 * @property {Int32Array} listStarts first item of each list
 * @property {Int32Array} listLengths length of each list
 * @property {Int32Array} listItems list items
 * @property {(TreeValue | undefined)[]} values strings and literal values
 * @property {Set<number> | undefined} legacyAsserts the imports and exports whose attributes `assert` opens
 * @property {(EstreeObject | undefined)[]} objects each node's object, once made: empty until the first short one or second long one is
 * @property {number} firstNode for `toEstreeObject`'s objects, the long node made while `objects` was empty, `0` for none
 * @property {EstreeObject | undefined} first that node's object
 * @property {EstreeInput[] | undefined} originals the objects an outside parser or a plugin wrote, served for their nodes
 * @property {number} count how many nodes the tree holds, the length `objects` takes
 * @property {boolean} pinned whether a reader outside the lazy objects keeps reading the columns
 * @property {boolean} released whether a release let the columns go without copying them
 * @property {(() => SyntaxTree) | undefined} rebuild parses the same text into a new tree, for a reader after the release
 * @property {LazySource | undefined} rebuilt the source of that tree, once a reader asked for it
 * @property {number} variant for `toEstreeObject`'s objects, the `ESTREE_RANGES` and `ESTREE_LOCATIONS` they are built with
 * @property {number} edition for `toEstreeObject`'s objects, the edition whose fields they hold
 * @property {string | null} sourceFile for `toEstreeObject`'s objects, the `source` each `loc` holds
 * @property {number[] | undefined} lineStarts for `toEstreeObject`'s objects with `loc`, each line's first offset, once a `loc` needs it
 * @property {string | undefined} input for `toEstreeObject`'s objects with `loc`, the source text until `lineStarts` is built from it
 * @property {Int32Array | undefined} positionOffsets for `toEstreeObject`'s objects with `loc`, the offset of each position in `positions`
 * @property {(SourcePosition | undefined)[] | undefined} positions for `toEstreeObject`'s objects with `loc`, the last positions made, by their offset's low bits
 * @property {EstreeFactory | undefined} factory for `toEstreeObject`'s objects, the function making a node's object once
 * @property {((EstreeObject | null)[] | undefined)[] | undefined} lists for `toEstreeObject`'s objects, each list's array once read, by list
 * @property {boolean} edited for `toEstreeObject`'s objects, whether a child field of a long one was assigned
 */
/** @typedef {(source: LazySource, node: number) => EstreeNode | null} LazyObjectOf */
/** @typedef {(object: EstreeNode, source: LazySource) => number} LazyNodeOf */
/**
 * What the objects `toEstreeObject` builds hold beside ESTree's fields, as
 * acorn's options of the same names ask for them.
 * @typedef {object} EstreeObjectOptions
 * @property {EcmaVersion=} ecmaVersion the edition whose fields they hold, by default the one the tree was read at
 * @property {boolean=} ranges whether each holds an own `range`, its start and end offsets
 * @property {boolean=} locations whether each holds a `loc`, the line and column it starts and ends at
 * @property {string=} sourceFile the name each `loc` holds as its `source`
 */
/** @typedef {(source: LazySource, node: number) => EstreeNode | null} EstreeFactory */
/** @typedef {{ name: string, value: string | undefined, slot: string }} EstreeEntry a field an eager object stores: its name, the expression of its value, or `undefined` for one stored only when its slot is set */
/** @import { SourcePosition } from "../graph/Dependency.js" */
/**
 * Which production of JavaScript a source is: a module (ECMA-262 §16.2), a
 * script (§16.1), or a `FunctionBody` (§15.2), as a CommonJS module is in the
 * function Node wraps it in and an event handler attribute's value in the one
 * HTML compiles it into, which a `#!` line cannot open.
 * @typedef {"module" | "script" | "commonjs" | "event-handler"} JavascriptSourceType
 */
/**
 * @typedef {object} JavascriptReadOptions what the JavaScript `SourceProcessor` reads its source as, and prints it with
 * @property {number=} printWidth preferred beautify line width (default 80)
 * @property {number=} tabWidth spaces per beautify indentation level (default 2)
 * @property {JavascriptSourceType=} sourceType what the source is: a module (the default), a script, or a function's body, a CommonJS module's or an event handler's
 * @property {GivenFormatOptions=} format the format options a print reads, as `minify` reads them under `format`
 * @property {GivenFormatOptions=} output terser's older name for `format`, never given beside it
 * @property {boolean=} tree parse once and hand back the whole tree, which `process` then walks or prints in place of a source; read as the print these options name reads it, and a minifying print consumes it. The caller releases it
 */
/**
 * The JavaScript `SourceProcessor`'s options: a print given any `minify`
 * option but `sourceType` is the one-pass minify, which compresses or mangles
 * only where `compress` or `mangle` is given.
 * @typedef {JavascriptReadOptions & Omit<MinifyOptions, "format" | "output" | "sourceMap" | "sourceType">} JavascriptProcessOptions
 */
/** @typedef {CompiledVisitorMap<JavascriptPath>} JavascriptVisitors */
/** @typedef {PrintContext<JavascriptPath, number, PrintOptions>} JavascriptPrintContext */
/**
 * The JavaScript path, the single argument every visitor receives. `A` is the
 * same object, for reads outside a walk with the node passed in.
 * @typedef {SyntaxPath} JavascriptPath
 */
/** @import { ParseErrorSeverity } from "../html/syntax-parser.js" */
/** @import syntaxSpecifiers from "./syntax-specifiers.js" */
/** @import { GivenFormatOptions, KeptRead, MinifyOptions } from "./syntax-printer.js" */
/** @import { CompiledVisitorMap, EditContext, KeptTree as GenericKeptTree, PrintContext, PrintOptions } from "../util/SourceProcessor.js" */
/**
 * @typedef {object} JavascriptParseOptions
 * @property {JavascriptProgramSourceType=} sourceType what the source is: a module (the default), a script, a function's body, a CommonJS module's or an event handler's, or `auto`
 * @property {EcmaVersion=} ecmaVersion the edition to read the source as, the latest by default
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError optional callback for each parse error, with the CSS and HTML parsers' signature and Babel's `reasonCode` kebab-cased as `code`; `severity` is `"error"` for one that stops the parse and `"warning"` for one it reads past; without it, the first error throws, as acorn's does
 * @property {boolean=} allowReturnOutsideFunction whether a script's top level may `return`, as webpack reads a script it may wrap in a function
 * @property {CollectedComment[]=} comments where to collect the source's comments, their text read on demand
 * @property {boolean=} importPhases whether `import defer` and `import source` parse, as they always do without the option
 * @property {boolean=} typescript whether TypeScript's erasable syntax is read and skipped, as Node.js's type stripping removes it; the tree holds the JavaScript alone
 * @property {number[]=} typeRanges with `typescript`, where to collect what was skipped, three numbers a range: its start, its end and the character its blanking writes at its start (0 for none), so blanking each range keeps the text the JavaScript the tree reads
 * @property {boolean | ScopeLog=} scopes whether to record the names and scopes a scope analysis reads, on the tree; a log given is emptied and refilled, so one can serve every parse
 * @property {boolean=} strict whether the code is strict whatever it says
 * @property {(boolean | "never")=} allowReserved whether reserved words may name things, `"never"` not even a property
 * @property {boolean=} allowImportExportEverywhere whether module syntax may sit anywhere
 * @property {boolean=} allowAwaitOutsideFunction whether `await` may sit outside a function, at a module's top level by default
 * @property {boolean=} allowSuperOutsideMethod whether `super` may sit outside a method
 * @property {boolean=} allowHashBang whether a leading `#!` line is skipped, by default except in an event handler
 * @property {boolean=} checkPrivateFields whether private names must be declared, as they must by default
 * @property {boolean=} preserveParens whether parentheses become `ParenthesizedExpression` nodes
 * @property {(((token: Token) => void) | Token[])=} onToken where tokens are reported
 * @property {((token: TokenRead) => void)=} onTokenRead the parser itself at each token, read for the token it has just read
 * @property {(OnComment | CollectedComment[])=} onComment where comments are reported, as acorn reports them
 * @property {((lastTokEnd: number) => void)=} onInsertedSemicolon called where a semicolon was inserted
 * @property {((lastTokEnd: number) => void)=} onTrailingComma called at a trailing comma
 */
/** @typedef {{ type: TokenType, value: TokenValue, start: number, end: number }} TokenRead the token the parser has just read, as `onTokenRead` reads it off the parser */
/** @typedef {JavascriptSourceType | "auto"} JavascriptProgramSourceType a source type, or `auto`: a module that turns into a script, with a top-level `return`, where it meets one */
/** @typedef {{ tree: SyntaxTree, program: number, text: string, input: string, read: KeptRead | null, optionsKey: string, spent: boolean, active: boolean }} KeptTree what `tree: true` kept: the tree, its program, the text it was read from, the source given, a minify's read, the options it was read for, whether a print consumed it and whether a run is reading it */

/**
 * Mirror of acorn's `Position` (line/column pair with its `offset` helper),
 * served by the owned `raise`/`curPosition`.
 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/locutil.js
 */
class ParserPosition {
	/**
	 * @param {number} line 1-based line
	 * @param {number} col 0-based column
	 */
	constructor(line, col) {
		this.line = line;
		this.column = col;
	}

	/**
	 * @param {number} n column offset to add
	 * @returns {ParserPosition} shifted position
	 */
	offset(n) {
		return new ParserPosition(this.line, this.column + n);
	}
}

/**
 * Whether a raw string literal contains a legacy octal (`\47`, `\0` followed by
 * a digit) or non-octal decimal (`\8`, `\9`) escape - all SyntaxErrors in
 * strict mode. Escaped backslashes (`\\`) and `\x` / `\u` escapes are skipped.
 * @param {string} raw raw string literal text, including quotes
 * @returns {boolean} true when a strict-forbidden escape is present
 */
const hasOctalEscape = (raw) => {
	for (let i = 0; i < raw.length; i++) {
		if (raw.charCodeAt(i) !== 92) continue;
		const next = raw.charCodeAt(i + 1);
		if (next === 92) {
			i++;
			continue;
		}
		// `\0` is a valid NUL escape unless a digit follows it.
		if (next === 48) {
			const after = raw.charCodeAt(i + 2);
			if (after >= 48 && after <= 57) return true;
			i++;
			continue;
		}
		if (next >= 49 && next <= 57) return true;
	}
	return false;
};

/** @type {typeof syntaxSpecifiers | undefined} */
let specifierScans;

/**
 * The specifier scans, loaded on first use: a parse never needs them.
 * @returns {typeof syntaxSpecifiers} the scans
 */
const getSpecifierScans = () =>
	specifierScans || (specifierScans = require("./syntax-specifiers"));

/**
 * Collects the specifiers of static `require("...")` calls. A scan rather than a
 * parse: it only has to skip what could hide or fake a call - comments, strings,
 * templates and regexps - so it costs one pass and builds no ast. Template
 * substitutions are scanned as the code they are, which is why the brace depth
 * of each open `${` is tracked.
 * @param {string} source source code
 * @param {{ typescript?: boolean }=} options how to read the source: `typescript` reads it as TypeScript, its erasable syntax stepped over as Node.js's type stripping erases it
 * @returns {Set<string>} required specifiers
 */
const collectCjsRequireSpecifiers = (source, options) =>
	getSpecifierScans().collectCjsRequireSpecifiers(source, options);

/**
 * Collects the specifiers of an ES module's imports, re-exports and literal
 * `import()` calls. A scan rather than a parse, as `collectCjsRequireSpecifiers` is: it steps over comments, strings, templates and regexps and reads only what follows `import` and `export`.
 * @param {string} source source code
 * @param {{ typescript?: boolean }=} options how to read the source: `typescript` reads it as TypeScript, its erasable syntax stepped over as Node.js's type stripping erases it
 * @returns {Map<string, boolean>} each specifier, mapped to whether only `import()` names it
 * @experimental exposed as `webpack.javascript.syntax.parser.collectEsmImportSpecifiers`; unstable API
 */
const collectEsmImportSpecifiers = (source, options) =>
	getSpecifierScans().collectEsmImportSpecifiers(source, options);

/**
 * The ESTree object of a node of the last parse, the same object each time it
 * is asked for with the same options. A long node's child is made when its
 * field is first read, from the tree: the next parse copies what they read.
 * @param {number} node the node, or `0` for none
 * @param {EstreeObjectOptions=} options what the objects hold beside ESTree's fields
 * @returns {EstreeNode | null} the node's object, or null for none
 */
const toEstreeObject = (node, options) =>
	/** @type {SyntaxTree} */ (S._walkTree).estreeObject(node, options, S._input);

/**
 * Writes an ESTree program another parser built, or a loader passed, into a
 * syntax tree of its own, skipping node types the tree has no layout for.
 * @param {EstreeNode} program the program or node, each node with `start` and `end` or `range`
 * @param {string} input the source text its offsets point into
 * @returns {{ tree: SyntaxTree, program: number }} the tree, whose caller releases it, and the program's node
 */
const syntaxTreeOfEstree = (program, input) => {
	const tree = new SyntaxTree();
	let node;
	try {
		node = tree._addOriginalEstree(program, input);
	} catch (error) {
		tree.release();
		throw error;
	}
	if (input.includes("<!--")) findHtmlOpensAsOperators(tree, input);
	return { tree, program: node };
};

/**
 * Records where a module's text reads `<!--` as `<`, `!` and `--` in a tree
 * written from another parser's ESTree, as a parse of its own records them.
 * @param {SyntaxTree} tree the tree
 * @param {string} input the source text its offsets point into
 * @returns {void}
 */
const findHtmlOpensAsOperators = (tree, input) => {
	/** @type {number[]} */
	const positions = [];
	for (let node = 1; node <= tree._nodeCount; node++) {
		if (tree.type(node) !== NodeType.UnaryExpression) continue;
		const start = tree.start(node);
		// `!` directly after a `<`, with the `--` of its argument directly after it
		if (input.charCodeAt(start - 1) === 60 && input.startsWith("!--", start)) {
			positions.push(start - 1);
		}
	}
	if (positions.length > 0) {
		tree._htmlOpensAsOperators = positions.sort((a, b) => a - b);
	}
};

/**
 * The lazy ESTree object of a node of a source `pinSource` or `evaluationSource`
 * returned, which stays readable after its tree is released and reused.
 * @param {LazySource} source the pinned or evaluation source
 * @param {number} node the node, or `0` for none
 * @returns {EstreeNode | null} the node's object, or null for none
 */
const lazyObjectOfSource = (source, node) => {
	if (!source.released) return lazyObjectOf(source, node);
	let rebuilt = source.rebuilt;
	if (rebuilt === undefined) {
		// the same text parses into the same ids; the new tree is never released
		rebuilt = /** @type {() => SyntaxTree} */ (
			source.rebuild
		)()._prepareLazySource();
		source.rebuilt = rebuilt;
	}
	return lazyObjectOf(rebuilt, node);
};

/**
 * Whether a process's parse allows a top-level `return`, as `bare_returns` and
 * a CommonJS or event-handler body do.
 * @param {JavascriptProcessOptions} options the process options
 * @returns {boolean} whether it does
 */
const allowsReturnOutsideFunction = (options) => {
	if (
		options.sourceType === "commonjs" ||
		options.sourceType === "event-handler"
	) {
		return true;
	}
	const parse = options.parse;
	return Boolean(
		parse && (parse.bareReturns === true || parse.bare_returns === true)
	);
};

/**
 * Walks a node and everything under it, its visitors' `enter` before its
 * children and `exit` after, and where the run prints, its printer last.
 * The first edit a visitor makes unwinds it, to go on in `EditContext`.
 * @param {SyntaxTree} tree the tree
 * @param {number} node the node
 * @param {number} index its index among its siblings
 * @param {boolean} visits whether its visitors fire, which a skip turns off below it
 * @returns {void}
 */
const walkNodeTree = (tree, node, index, visits) => {
	const early = S._writer !== undefined && entersEarly(tree, node);
	const bucket = visits ? S._walkVisitors[tree.type(node)] : undefined;
	S._walkSkipped = false;
	if (bucket !== undefined) fireVisitors(bucket.enter, node, index);
	// A print goes on past a stop or a skip, its visitors no longer firing.
	if (S._walkBreaks) {
		if (S._walkEdited) {
			throw /** @type {EditContext} */ (S._editContext).unwind(
				node,
				false,
				!S._walkSkipped
			);
		}
		return;
	}
	const descends = !S._walkSkipped;
	if (descends || S._writer !== undefined) {
		const children = childrenOf(tree, node);
		S._walkParents.push(node);
		for (let i = 0; i < children.length; i++) {
			walkNodeTree(tree, children[i], i, visits && descends);
			if (S._walkStopped && S._writer === undefined) break;
		}
		S._walkParents.pop();
	}
	if (bucket !== undefined && !S._walkStopped) {
		S._walkExiting = true;
		fireVisitors(bucket.exit, node, index);
		S._walkExiting = false;
		if (S._walkEdited) {
			throw /** @type {EditContext} */ (S._editContext).unwind(
				node,
				true,
				descends
			);
		}
	}
	if (early) {
		S._walkInEarly--;
	} else if (S._writer !== undefined && S._walkInEarly === 0) {
		S._walkNode = node;
		S._walkIndex = index;
		S._writer.printNode(node, S._walkPath);
	}
};

/**
 * The JavaScript `SourceProcessor` grammar: parse the input into a
 * `SyntaxTree`, then walk it from the program, firing `enter` and `exit` in
 * source order, and where `writer` is given, each node's printer after them.
 * @param {string | GenericKeptTree} input the source, or a tree `tree: true` kept
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath=} path the processor's own path, handed to the visitors
 * @returns {{ release: () => void } | undefined} the kept tree's handle, where `tree: true` asked for one
 */
const grammar = (input, visitors, writer, options, path) => {
	if (S._walking) {
		throw new Error(
			"javascript syntax: process() is already running; a visitor cannot start another JavaScript walk"
		);
	}
	releaseParsedTree();
	if (typeof input !== "string") {
		return walkKept(
			/** @type {{ release: () => void }} */ (input),
			visitors,
			writer,
			options,
			path
		);
	}

	const minifies =
		(writer !== undefined || options.tree === true) &&
		require("./syntax-printer").readsMinifyOptions(options);

	if (options.tree === true) {
		// Read as the print these options name reads it, which `walkKept` takes up.
		/** @type {KeptTree} */
		const kept = {
			tree: EMPTY_TREE,
			program: 0,
			text: input,
			input,
			read: null,
			optionsKey: "",
			spent: false,
			active: false
		};
		if (minifies) {
			const printerModule = require("./syntax-printer");

			kept.optionsKey = printerModule.minifyOptionsKey(options);
			const read = printerModule.prepareMinify(input, options, true);

			kept.tree = read.parsed.tree;
			kept.program = read.parsed.program;
			kept.text = read.text;
			kept.read = read;
		} else {
			kept.program = parseProgram(input, 0, {
				sourceType: options.sourceType
			});
			kept.tree = /** @type {SyntaxTree} */ (takeParsedTree());
			kept.optionsKey = String(options.sourceType);
		}
		// A handle of its own, so one released stays refused once its pooled
		// tree is kept again.
		const handle = { release: releaseKept };
		keptReads.set(handle, kept);
		return handle;
	}
	S._walkSourceType = options.sourceType;
	S._walkAllowReturnOutsideFunction = allowsReturnOutsideFunction(options);
	if (writer !== undefined && minifies) {
		// Read, and its names mangled, as `minify` reads a source, then
		// compressed by the node printer as it prints.
		const prepared = require("./syntax-printer").prepareMinify(input, options);

		writer.options = { ...writer.options, ...prepared.options };
		try {
			walkSyntaxTree(
				prepared.tree,
				prepared.program,
				prepared.text,
				visitors,
				writer,
				prepared.inlined,
				path
			);
		} finally {
			S._walkSourceType = undefined;
			S._walkAllowReturnOutsideFunction = false;
			prepared.tree.release();
		}
		if (prepared.finish !== undefined) prepared.finish();
		return;
	}
	const program = parseProgram(input, 0, { sourceType: options.sourceType });
	const tree = /** @type {SyntaxTree} */ (takeParsedTree());
	try {
		walkSyntaxTree(tree, program, input, visitors, writer, undefined, path);
	} finally {
		S._walkSourceType = undefined;
		S._walkAllowReturnOutsideFunction = false;
		tree.release();
	}
};

/** @type {WeakMap<{ release: () => void }, KeptTree>} */
const keptReads = new WeakMap();

/**
 * Releases the tree a `tree: true` handle holds; a second call does nothing.
 * @this {{ release: () => void }} the handle
 * @returns {void}
 */
function releaseKept() {
	const kept = keptReads.get(this);
	if (kept === undefined) return;
	if (kept.active) {
		throw new Error(
			"javascript syntax: release() was called on a tree a run is still reading"
		);
	}
	keptReads.delete(this);
	kept.tree.release();
}

/**
 * Walk, and where `writer` is given print, a tree `tree: true` kept, as
 * `grammar` does a source. A minify's passes rewrite the tree, which a print
 * then consumes.
 * @param {{ release: () => void }} handle the handle `tree: true` returned
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath=} path the processor's own path, handed to the visitors
 * @returns {undefined} nothing
 */
const walkKept = (handle, visitors, writer, options, path) => {
	const kept = keptReads.get(handle);
	if (kept === undefined) {
		throw new Error(
			"javascript syntax: process was given a tree it did not keep"
		);
	}
	if (kept.spent) {
		throw new Error(
			"javascript syntax: process was given a tree a print consumed"
		);
	}
	const minifies =
		writer !== undefined &&
		require("./syntax-printer").readsMinifyOptions(options);
	if (
		writer !== undefined &&
		(minifies
			? require("./syntax-printer").minifyOptionsKey(options)
			: String(options.sourceType)) !== kept.optionsKey
	) {
		throw new Error(
			"javascript syntax: a kept tree prints only as the print it was kept for"
		);
	}
	const { tree } = kept;
	S._walkSourceType = options.sourceType;
	S._walkAllowReturnOutsideFunction = allowsReturnOutsideFunction(options);
	// A walk's edits would outlive it; a print's edits consume the tree.
	S._keptRun = true;
	S._keptWalkOnly = writer === undefined;
	kept.active = true;
	try {
		if (!minifies) {
			walkSyntaxTree(
				tree,
				kept.program,
				kept.text,
				visitors,
				writer,
				undefined,
				path
			);
			return undefined;
		}
		kept.spent = true;

		const prepared = require("./syntax-printer").prepareMinify(
			kept.input,
			options,
			/** @type {KeptRead} */ (kept.read)
		);

		const w = writer;
		w.options = { ...w.options, ...prepared.options };
		walkSyntaxTree(
			tree,
			prepared.program,
			prepared.text,
			visitors,
			w,
			prepared.inlined,
			path
		);
		if (prepared.finish !== undefined) prepared.finish();
	} finally {
		S._walkSourceType = undefined;
		S._walkAllowReturnOutsideFunction = false;
		kept.active = false;
		if (S._keptEdited) kept.spent = true;
		S._keptRun = false;
		S._keptWalkOnly = false;
		S._keptEdited = false;
	}
	return undefined;
};

/**
 * Whether a walk is running, which `walkSyntaxTree` refuses to start another
 * of until it ends.
 * @returns {boolean} true while a JavaScript `SourceProcessor` run or `walkSyntaxTree` walks a tree
 */
const isWalkingSyntaxTree = () => S._walking;

/**
 * Walks a tree a parse already wrote as `grammar` walks its own, and where
 * `writer` is given, prints it: the tree is left as it was, for its owner.
 * @param {SyntaxTree} tree the tree
 * @param {number} program its program
 * @param {string} input the source it was parsed from
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {Uint8Array=} inlined by `NodeType`, 1 for nodes the printer prints inside their parent's text, which a print no visitor reads skips
 * @param {JavascriptPath=} path the path the visitors are handed, `A` when no processor gives its own
 * @returns {void}
 */
const walkSyntaxTree = (
	tree,
	program,
	input,
	visitors,
	writer,
	inlined,
	path = A
) => {
	// WHY: the walk's state is the one `S` so the path the visitors are handed
	// stays one object, which means one walk at a time: a visitor starting
	// another JavaScript run would take this one's state over.
	if (S._walking) {
		throw new Error(
			"javascript syntax: process() is already running; a visitor cannot start another JavaScript walk"
		);
	}
	releaseParsedTree();
	S._walkTree = tree;
	A._tree = tree;
	S._input = input;
	S._walking = true;
	S._walkVisitors = visitors;
	S._writer = writer;
	S._walkPath = path;
	S._walkInlined = inlined;
	S._walkStopped = false;
	S._walkBreaks = false;
	S._walkHalted = null;
	S._locConverter = null;
	S._walkProgram = program;
	/** @type {string | undefined} */
	let editedPrint;
	/** @type {JavascriptProgramSourceType} */
	let editedSourceType = "module";
	let editedAllowReturn = false;
	try {
		// The program is the last node a parse adds, so every node is below it.
		if (writer !== undefined) writer.reserve(program + 1);
		if (writer !== undefined && visitors.length === 0) {
			printNodeTree(tree, program);
		} else {
			try {
				walkNodeTree(tree, program, 0, true);
			} catch (error) {
				if (S._editContext === undefined || !S._editContext.isUnwind(error)) {
					throw error;
				}
				S._editContext.resume();
			}
		}
		if (writer !== undefined) {
			if (S._walkEdited) {
				editedPrint = writer.get(program);
				editedSourceType = editedWalk.sourceType;
				editedAllowReturn = S._walkAllowReturnOutsideFunction;
			}
			writer.take(program, 0, 0, 0);
		}
	} finally {
		if (S._walkHalted !== null) getHaltVisitors().resumeVisitors(S._walkHalted);
		S._walking = false;
		S._walkTree = null;
		A._tree = EMPTY_TREE;
		S._input = "";
		S._walkNode = 0;
		S._walkParents.length = 0;
		S._walkVisitors = [];
		S._writer = undefined;
		S._walkPath = A;
		S._walkInlined = undefined;
		S._walkEarly = undefined;
		S._walkPrintedEarly = undefined;
		S._walkInEarly = 0;
		S._walkHalted = null;
		S._locConverter = null;
		S._walkProgram = 0;
		if (S._editContext !== undefined) S._editContext.reset();
		S._walkEdited = false;
		S._walkPlacedAt = null;
		S._walkBreaks = false;
		S._walkExiting = false;
	}
	if (editedPrint !== undefined) {
		checkEditedPrint(editedPrint, editedSourceType, editedAllowReturn);
	}
};

/**
 * Parses what an edited tree printed, as each edit read alone parses but a
 * scope's rules, a name declared twice among them, read the whole.
 * @param {string} code the printed program
 * @param {JavascriptProgramSourceType} sourceType what the walk read the source as
 * @param {boolean} allowReturnOutsideFunction whether that read allowed a top-level `return`
 * @returns {void}
 */
const checkEditedPrint = (code, sourceType, allowReturnOutsideFunction) => {
	try {
		// What `minify` may read a source with, which no whole-scope rule turns on,
		// except a top-level `return` only where the original read allowed it.
		parseProgram(code, 0, {
			sourceType,
			allowReturnOutsideFunction,
			allowSuperOutsideMethod: true,
			allowHashBang: true,
			allowImportExportEverywhere: sourceType === "script"
		});
	} catch (error) {
		if (!(error instanceof SyntaxError)) throw error;
		throw new Error(
			`javascript syntax: the tree the visitors edited prints as code that does not parse: ${error.message}`,
			{ cause: error }
		);
	} finally {
		releaseParsedTree();
	}
};

module.exports.A = A;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.LEGACY_ASSERT_ATTRIBUTES = LEGACY_ASSERT_ATTRIBUTES;
module.exports.NodeType = NodeType;
module.exports.Parser = SyntaxParser;
module.exports.ParserPosition = ParserPosition;
module.exports.ParserSourceLocation = ParserSourceLocation;
module.exports.Part = Part;
module.exports.Position = Position;
module.exports.STATEMENT_TYPES_WITHOUT_BINDINGS =
	STATEMENT_TYPES_WITHOUT_BINDINGS;
module.exports.ScopeLog = ScopeLog;
module.exports.SyntaxTree = SyntaxTree;
module.exports.TokContext = TokContext;
module.exports.Token = Token;
module.exports.TokenType = TokenType;
module.exports.WebpackParser = WebpackParser;
module.exports.codePointToString = codePointToString;
module.exports.collectCjsRequireSpecifiers = collectCjsRequireSpecifiers;
module.exports.collectEsmImportSpecifiers = collectEsmImportSpecifiers;
module.exports.defaultOptions = defaultOptions;
module.exports.fromEstreeObject = fromEstreeObject;
module.exports.getLineInfo = getLineInfo;
module.exports.getOptions = getOptions;
module.exports.grammar = grammar;
module.exports.hasOctalEscape = hasOctalEscape;
module.exports.isIdentifierChar = isIdentifierChar;
module.exports.isIdentifierStart = isIdentifierStart;
module.exports.isNewLine = isNewLine;
module.exports.isWalkingSyntaxTree = isWalkingSyntaxTree;
module.exports.keywordTypes = keywordTypes;
module.exports.lazyObjectOfSource = lazyObjectOfSource;
module.exports.lineBreak = lineBreak;
module.exports.nextLineBreak = nextLineBreak;
module.exports.nonASCIIwhitespace = nonASCIIwhitespace;
module.exports.parseErrorCode = parseErrorCode;
module.exports.parseProgram = parseProgram;
module.exports.parsedTree = parsedTree;
module.exports.printEarlyIn = printEarlyIn;
module.exports.readParsedTree = readParsedTree;
module.exports.releaseParserCaches = releaseParserCaches;
module.exports.syntaxTreeOfEstree = syntaxTreeOfEstree;
module.exports.takeParsedTree = takeParsedTree;
module.exports.toEstreeObject = toEstreeObject;
module.exports.tokContexts = tokContexts;
module.exports.tokTypes = tokTypes;
module.exports.walkSyntaxTree = walkSyntaxTree;
module.exports.wordsRegexp = wordsRegexp;
