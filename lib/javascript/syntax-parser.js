/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const memoize = require("../util/memoize");
const { Field, Flag, NodeType, Part } = require("./data");
const {
	A,
	EMPTY_TREE,
	ESTREE_SOURCE,
	LEGACY_ASSERT_ATTRIBUTES,
	LazyLocNode,
	S,
	SyntaxTree,
	childrenOf,
	editedWalk,
	endEdits,
	estreeUnreadNode,
	fireVisitors,
	getEditContext,
	getHaltVisitors,
	kRange,
	lazyObjectOf,
	parsedTree,
	printNodeTree,
	readParsedTree,
	releaseParsedTree,
	takeParsedTree,
	takeSpareTree
} = require("./syntax-core");
const {
	INVALID_TEMPLATE_ESCAPE_ERROR,
	ParserSourceLocation,
	Position,
	TokContext,
	Token,
	TokenType,
	Tokenizer,
	codePointToString,
	defaultOptions,
	getLineInfo,
	getOptions,
	isIdentifierChar,
	isIdentifierStart,
	isNewLine,
	keywordLists,
	keywordOperatorAt,
	keywordTypes,
	lineBreak,
	nextLineBreak,
	nonASCIIwhitespace,
	radixToNumber,
	reservedWords,
	stringToBigInt,
	stringToNumber,
	tokContexts,
	tokTypes,
	wordsRegexp
} = require("./syntax-tokenizer");

// Only what prints minified shares its tables with the next print.
const getScratchTables = memoize(() => require("../util/scratchTables"));

/** @import { EstreeObject, SyntaxPath } from "./syntax-core.js" */
/** @import { TypeScriptEstreeProgramInput, TypeScriptEstreeProgram, TypeScriptProgramHandle } from "../../declarations/TypeScriptEstree.js" */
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
 * @typedef {"||" | "&&" | "??"} LogicalOperator
 */
/**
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
/** @typedef {{ readonly [K in AnyNodeType]: TreeTypeCode<K> }} TreeTypeCodes */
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
 * @typedef {DestructuringErrors | null} RefDestructuringErrors what the expression parser recorded, when it records
 */
/**
 * @internal
 * @typedef {Record<string, boolean>} ExportedNames the names a module exported so far
 */
/**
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
 * @typedef {TreeOf<ImportSpecifier | ImportDefaultSpecifier | ImportNamespaceSpecifier>} AnyImportSpecifier
 */
/** @typedef {TokenType & { beforeExpr: boolean, isAssign?: boolean, prefix?: boolean, postfix?: boolean, startsExpr?: boolean, isLoop?: boolean, binop: number | null, updateContext: ((prevType: TokenType) => void) | null }} TokenTypeInternal the internal TokenType fields the owned tokenizer reads */
/** @import { SourceLocation, Comment, ModuleDeclaration as EstreeModuleDeclaration, Node as EstreeNode, Program as EstreeProgram, Statement as EstreeStatementNode } from "estree" */
/** @typedef {[number, number]} Range */
/** @typedef {"defer" | "source"} ImportPhase */
/** @typedef {Comment & { start: number, end: number }} CollectedComment comment as JavascriptParser exposes it */
/** @typedef {CollectedComment[] | ((isBlock: boolean, text: string, start: number, end: number) => void)} CommentSink where comments are collected, as an array or a callback */
/** @typedef {Omit<Options, "onComment"> & { onComment?: CommentSink, lazyComments?: CollectedComment[], importPhases?: boolean, moduleFallback?: boolean, syntaxTree?: SyntaxTree, typescript?: boolean | "strip", jsx?: boolean, typeRanges?: number[] }} ParserOptions the parser's options, carrying webpack's own comment type plus its tree and import-phase switches */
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
 * @typedef {{ declared: Record<string, string>, used: number[] }} PrivateNameStackEntry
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
 * _jsx: boolean,
 * _jsxFailures: Set<number> | undefined,
 * _jsxInTag: boolean,
 * _tsMarkCount: number,
 * _tsFailAt: number,
 * _tsSkippedTo: number,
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
/** @typedef {EstreeSource | EstreeNode | TypeScriptEstreeProgramInput} EstreeInput a node `SyntaxTree#addEstree` writes: one the parser made, or an ESTree node from a plugin or a custom `parse` */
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
/** @typedef {(program: EstreeProgram | TypeScriptEstreeProgramInput, sources: LazySource[]) => number} EstreeUnread a program's node where it is an object of `sources` that nothing read, assigned or redefined, else `0` */
/**
 * The columns a tree's lazy objects read, kept by them past the tree's release.
 * @typedef {object} LazySource
 * @property {Uint8Array} types node types
 * @property {Int32Array} starts start offsets
 * @property {Int32Array} ends end offsets
 * @property {Uint16Array | Int32Array} flags flag bits, the wider for a full TypeScript tree's
 * @property {boolean} typescript whether the nodes are a full TypeScript tree's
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
 * @property {number=} initialIndent spaces before generated beautify lines when embedded (default 0)
 * @property {JavascriptSourceType=} sourceType what the source is: a module (the default), a script, or a function's body, a CommonJS module's or an event handler's
 * @property {(boolean | "strip")=} typescript whether to read TypeScript, as `parseProgram` does: `true` walks and prints its types, enums and namespaces too, `"strip"` leaves the JavaScript alone; no `minify` option or plugin goes with either
 * @property {boolean=} jsx whether to read JSX, as `parseProgram` does, and print it back as JSX, or as calls with `jsxPlugin` applied; no `minify` option or other plugin goes with it
 * @property {GivenFormatOptions=} format the format options a print reads, as `minify` reads them under `format`
 * @property {GivenFormatOptions=} output terser's older name for `format`, never given beside it
 * @property {boolean=} tree parse once and hand back the whole tree, which `process` then walks or prints in place of a source; read as the print these options name reads it, and a minifying print consumes it. The caller releases it
 */
/**
 * The JavaScript `SourceProcessor`'s options: a print given any `minify`
 * option but `sourceType` is the one-pass minify, which compresses or mangles
 * only with `compressionPlugin` or `manglePlugin` applied, by `compress` or `mangle`.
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
/** @import { GivenFormatOptions, MinifyOptions } from "./syntax-printer.js" */
/** @import { CompiledVisitorMap, EditContext, KeptTree as GenericKeptTree, NodeVisits, PrintContext, PrintOptions } from "../util/SourceProcessor.js" */
/**
 * @typedef {object} JavascriptParseOptions
 * @property {JavascriptProgramSourceType=} sourceType what the source is: a module (the default), a script, a function's body, a CommonJS module's or an event handler's, or `auto`
 * @property {EcmaVersion=} ecmaVersion the edition to read the source as, the latest by default
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError optional callback for each parse error, with the CSS and HTML parsers' signature and Babel's `reasonCode` kebab-cased as `code`; `severity` is `"error"` for one that stops the parse and `"warning"` for one it reads past; without it, the first error throws, as acorn's does
 * @property {boolean=} allowReturnOutsideFunction whether a script's top level may `return`, as webpack reads a script it may wrap in a function
 * @property {CollectedComment[]=} comments where to collect the source's comments, their text read on demand
 * @property {boolean=} importPhases whether `import defer` and `import source` parse, as they always do without the option
 * @property {(boolean | "strip")=} typescript whether to read TypeScript: `true` writes its types, enums, namespaces and every other node into the tree, under typescript-eslint's names; `"strip"` skips its erasable syntax, as Node.js's type stripping removes it, so the tree holds the JavaScript alone
 * @property {boolean=} jsx whether to read JSX into the tree, as `JSXElement` and the other nodes ESTree's JSX extension names; with `typescript`, as a `.tsx` file is read, where `<T>x` is an element and `<T,>(x: T) => x` a generic arrow
 * @property {number[]=} typeRanges with `typescript: "strip"`, where to collect what was skipped, three numbers a range: its start, its end and the character its blanking writes at its start (0 for none), so blanking each range keeps the text the JavaScript the tree reads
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
/** @typedef {{ tree: SyntaxTree | null, program: number, input: string, sourceType: JavascriptSourceType | undefined, typescript: JavascriptParseOptions["typescript"], jsx: boolean | undefined, spent: boolean, active: boolean }} KeptTree what `tree: true` kept: the tree, null while only its source is kept, its program, the source it is parsed from, the `sourceType` it is parsed as, whether it is read as TypeScript and as JSX, whether a print consumed it and whether a run is reading it */

// `NodeType` itself, typed so a node the tree writes by its number reads as
// its ESTree type: a call looks the type up once, not by name per node.
/** @type {TreeTypeCodes} */
const TreeType = NodeType;

// WHY: the parse's scope state lives here, not on the parser: a closure
// variable reads for a fraction of a property load's cost, which every name
// pays even with `scopes` off.
/** @type {ScopeLog | null} what the running parse records, null without `scopes` */
let scopeLog = null;
/** @type {number} how many defaults hold the pattern target being checked */
let patternDefaults = 0;
/** @type {boolean} whether the block parsed last declares something its scope would hold */
let blockDeclares = false;
/** @type {number} where the events of the declarator parsed last start */
let lastDeclaredFrom = 0;
/** @type {number} where they end */
let lastDeclaredEnd = 0;

// Where `positionAt` last stopped: the input, the line and its start there,
// and how far it has scanned that line for a break.
/** @type {string | undefined} */
let lineCursorInput;
let lineCursorLine = 1;
let lineCursorStart = 0;
let lineCursorScanned = 0;

/**
 * The line and column an offset falls on, counted on from where the last call
 * stopped, as tokens and comments are asked about in order.
 * @param {string} input the source text
 * @param {number} offset the offset to locate
 * @returns {Position} where it falls
 */
const positionAt = (input, offset) => {
	if (input !== lineCursorInput || offset < lineCursorScanned) {
		lineCursorInput = input;
		lineCursorLine = 1;
		lineCursorStart = 0;
		lineCursorScanned = 0;
	}
	for (;;) {
		const nextBreak = nextLineBreak(input, lineCursorScanned, offset);
		if (nextBreak < 0) {
			lineCursorScanned = offset;
			return new Position(lineCursorLine, offset - lineCursorStart);
		}
		++lineCursorLine;
		lineCursorStart = lineCursorScanned = nextBreak;
	}
};

// Each scope gets a bitset that may contain these flags.
const SCOPE_TOP = 1;
const SCOPE_FUNCTION = 2;
const SCOPE_ASYNC = 4;
const SCOPE_GENERATOR = 8;
const SCOPE_ARROW = 16;
const SCOPE_SIMPLE_CATCH = 32;
const SCOPE_SUPER = 64;
const SCOPE_DIRECT_SUPER = 128;
const SCOPE_CLASS_STATIC_BLOCK = 256;
const SCOPE_CLASS_FIELD_INIT = 512;
const SCOPE_SWITCH = 1024;
const SCOPE_VAR = SCOPE_TOP | SCOPE_FUNCTION | SCOPE_CLASS_STATIC_BLOCK;

// What kind of binding a name introduces, for `checkLVal*` and `declareName`.
const BIND_NONE = 0;
const BIND_VAR = 1;
const BIND_LEXICAL = 2;
const BIND_SIMPLE_CATCH = 4;
const BIND_OUTSIDE = 5;

/**
 * One lexical scope, holding the names declared directly in it. Each set is
 * built only once a name goes into it, which most scopes never do.
 */
class ParserScope {
	/**
	 * @param {number} flags what kind of scope it is
	 */
	constructor(flags) {
		this.flags = flags;
		/** @type {Set<string> | undefined} */
		this.var = undefined;
		/** @type {Set<string> | undefined} */
		this.lexical = undefined;
		/** @type {Set<string> | undefined} */
		this.functions = undefined;
		// The scope's first lexical name: a simple catch scope's parameter, and
		// the only element of `lexical` that anything reads by position.
		/** @type {string | undefined} */
		this.firstLexical = undefined;
		// WHY: the declarations that hoist to this scope, in source order, kept
		// for the consumer that would otherwise re-walk every statement to find
		// them again. Only a var scope fills it; `exitScope` hands it to the
		// node that owns the scope and clears the slot before pooling.
		/** @type {(NodeLike | number)[] | undefined} */
		this.hoisted = undefined;
	}
}

/**
 * Where a shorthand assignment, trailing comma or parenthesized pattern was
 * seen, so the expression parser can raise once it knows whether it is
 * parsing an expression or a binding pattern.
 */
class DestructuringErrors {
	constructor() {
		this.shorthandAssign = -1;
		this.trailingComma = -1;
		this.parenthesizedAssign = -1;
		this.parenthesizedBind = -1;
		this.doubleProto = -1;
	}
}

/**
 * The ECMAScript parser webpack owns, ported from acorn 8.18.0 so the bundler
 * ships no parser dependency. `WebpackParser` below subclasses it and
 * overrides the hot paths.
 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/state.js
 */
class SyntaxParser extends Tokenizer {
	/**
	 * @param {Partial<Options> | null | undefined} options parser options
	 * @param {string} input the source text
	 * @param {number=} startPos offset to start at
	 */
	constructor(options, input, startPos) {
		super(options, input, startPos);

		this.potentialArrowAt = -1;
		this.statementStart = -1;

		// Where a `yield`/`await` was seen, to check once it is known whether the
		// surrounding parameters were defaults.
		this.awaitIdentPos = 0;
		this.awaitPos = 0;
		this.yieldPos = 0;
		/** @type {LabelLike[]} */
		this.labels = [];
		/** @type {Record<string, NodeLike>} */
		this.undefinedExports = Object.create(null);

		/** @type {ParserScope[]} */
		this.scopeStack = [];
		this.enterScope(
			this.options.sourceType === "commonjs" ? SCOPE_FUNCTION : SCOPE_TOP
		);

		/** @type {PrivateNameStackEntry[]} */
		this.privateNameStack = [];
	}

	/**
	 * @param {string} input the source text
	 * @param {Partial<Options>=} options parser options
	 * @returns {SyntaxParser} a parser positioned before the first token
	 */
	static tokenizer(input, options) {
		return new this(options, input);
	}

	/**
	 * @param {number} flags what kind of scope it is
	 * @returns {void}
	 */
	enterScope(flags) {
		this.scopeStack.push(new ParserScope(flags));
	}
}

// cspell:ignore yuku binop prec Prec stanceof iget iset sget sset

/** @type {typeof SyntaxParser} */
const BaseParser = SyntaxParser;

// What a skipped range's blanking writes at its start, in `typeRanges`: a
// `;` always (a statement or a class member), or only before a line break
// and a token that would otherwise go on with the line (an annotation).
const TS_WRITE_SEMICOLON = 1;
const TS_WRITE_HAZARD = 2;

/** @type {Readonly<Record<number, TokenType>>} the tokens of one character a JSX tag holds, by it */
const JSX_TAG_TOKENS = Object.freeze({
	46: tokTypes.dot,
	47: tokTypes.slash,
	58: tokTypes.colon,
	60: tokTypes.relational,
	61: tokTypes.eq,
	62: tokTypes.relational,
	123: tokTypes.braceL
});

/**
 * An `Error` keeps each function on its stack, and so its closure, alive: a
 * module-level one made while a build loads this file would keep that build.
 * @param {string} message the error's message
 * @returns {Error} an error that captured no stack
 */
const errorWithoutStack = (message) => {
	const limit = Error.stackTraceLimit;
	Error.stackTraceLimit = 0;
	try {
		return new Error(message);
	} finally {
		Error.stackTraceLimit = limit;
	}
};

// Thrown where the tokens read are not the type or declaration expected; one
// object, so a failed look-ahead builds no stack trace.
const NOT_A_TYPE = errorWithoutStack("not a type");

/**
 * TypeScript syntax the reader refuses: syntax Node.js's type stripping does
 * not strip, as its `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX` says, since it has a
 * runtime meaning, or a member whose modifiers TypeScript rejects.
 */
class TypeScriptSyntaxError extends Error {
	/**
	 * @param {number} pos where the syntax starts
	 * @param {string} what what it is, as the parse error names it
	 * @param {boolean=} unsupported whether it is valid TypeScript that is not stripped
	 */
	constructor(pos, what, unsupported = true) {
		super(what);
		/** @type {number} */
		this.pos = pos;
		/** @type {boolean} */
		this.unsupported = unsupported;
	}
}

// The operators an operator after a skipped assertion may bind tighter than, as
// the token whose precedence each has; no `binop` passes that of `*`.
/** @type {Map<string, TokenTypeInternal>} */
const ASSERTED_OPERATORS = new Map([
	["+", tokTypes.plusMin],
	["-", tokTypes.plusMin],
	["<<", tokTypes.bitShift],
	[">>", tokTypes.bitShift],
	[">>>", tokTypes.bitShift],
	["<", tokTypes.relational],
	[">", tokTypes.relational],
	["<=", tokTypes.relational],
	[">=", tokTypes.relational],
	["in", tokTypes.relational],
	["instanceof", tokTypes.relational]
]);

// Modifiers TypeScript wants before `static`.
const ACCESSIBILITY = new Set(["private", "protected", "public"]);

// Words that modify a member of an object type or a class before its name.
const MEMBER_MODIFIER_LIST = [
	"abstract",
	"accessor",
	"async",
	"declare",
	"get",
	"override",
	"private",
	"protected",
	"public",
	"readonly",
	"set",
	"static"
];
const MEMBER_MODIFIERS = new Set(MEMBER_MODIFIER_LIST);
// the names JavaScript reads as a modifier of a member on the next line
const FIELD_MODIFIERS = new Set(["get", "set", "static"]);

// The numbers a tokenizer state takes on the mark stack (`_tsMark`).
const TS_MARK_SIZE = 10;

// The mark stack, shared by every parser: a scan runs to its end before any
// other parse can, and keeps what it grew to for the next one.
/** @type {number[]} */
const tsMarkNumbers = [];
/** @type {TokenType[]} */
const tsMarkTypes = [];
/** @type {TokenValue[]} */
const tsMarkValues = [];
/** @type {TokContextLike[]} */
const tsMarkContexts = [];
// the context stack while a scan runs, saved by `_tsScan`
/** @type {TokContextLike[]} */
const tsScanContext = [];

// the token contexts used by the inlined finishToken context updates
/** @type {TokContextShim} */
const CTX_B_STAT = tokContexts.bStat;
/** @type {TokContextShim} */
const CTX_B_EXPR = tokContexts.bExpr;
/** @type {TokContextShim} */
const CTX_P_STAT = tokContexts.pStat;
/** @type {TokContextShim} */
const CTX_P_EXPR = tokContexts.pExpr;
/** @type {TokContextShim} */
const CTX_F_STAT = tokContexts.fStat;
/** @type {TokContextShim} */
const CTX_F_EXPR = tokContexts.fExpr;

// Symbol-keyed so they stay out of for-in, Object.keys and JSON.stringify over
// AST nodes.
const kSource = Symbol("source");
const kText = Symbol("text");
const kTextStart = Symbol("text start");
/**
 * A lazy comment with its symbol-keyed slots, which TypeScript 7 doesn't infer from `this[symbol] = value`.
 * @typedef {LazyComment & { [kSource]: string, [kTextStart]: number, [kText]?: string, [kRange]?: Range }} LazyCommentWithSlots
 */

// acorn's parseFunction statement bit flags
const FUNC_STATEMENT = 1;
const FUNC_HANGING_STATEMENT = 2;
const FUNC_NULLABLE_ID = 4;

// ASCII identifier-continuation chars ($ 0-9 A-Z _ a-z); css/html-style
// Uint8Array table so the tokenizer fast path is one load per char
const IDENT_CHAR = new Uint8Array(128);
IDENT_CHAR[36] = 1;
IDENT_CHAR[95] = 1;
for (let i = 48; i <= 57; i++) IDENT_CHAR[i] = 1;
for (let i = 65; i <= 90; i++) IDENT_CHAR[i] = 1;
for (let i = 97; i <= 122; i++) IDENT_CHAR[i] = 1;

// ASCII identifier-start chars (IDENT_CHAR minus 0-9), for token dispatch in
// the owned `nextToken` loop.
const IDENT_START = new Uint8Array(128);
IDENT_START[36] = 1;
IDENT_START[95] = 1;
for (let i = 65; i <= 90; i++) IDENT_START[i] = 1;
for (let i = 97; i <= 122; i++) IDENT_START[i] = 1;

// Single-char punctuators acorn reads as just `++pos; finishToken(type)`, with
// no value and no operator state machine. Dispatching them from `nextToken`'s
// char table skips a call and a switch for the commonest tokens in JS.
/** @type {(TokenType | undefined)[]} */
const SIMPLE_PUNCT = Array.from({ length: 128 });
SIMPLE_PUNCT[40] = tokTypes.parenL;
SIMPLE_PUNCT[41] = tokTypes.parenR;
SIMPLE_PUNCT[59] = tokTypes.semi;
SIMPLE_PUNCT[44] = tokTypes.comma;
SIMPLE_PUNCT[91] = tokTypes.bracketL;
SIMPLE_PUNCT[93] = tokTypes.bracketR;
SIMPLE_PUNCT[123] = tokTypes.braceL;
SIMPLE_PUNCT[125] = tokTypes.braceR;
SIMPLE_PUNCT[58] = tokTypes.colon;

/**
 * An operator, and the longer ones it opens.
 * @typedef {object} Operator
 * @property {TokenType} type its token's type
 * @property {string} value its text
 * @property {Operator | null} equal the operator a `=` after it makes
 * @property {Operator | null} doubled the operator its first character after it makes
 * @property {number} otherNext the character after it `_readOtherOperator` reads, -1 for none
 */

/**
 * @param {string} value the operator's text
 * @param {TokenType} type its token's type
 * @param {(Operator | null)=} equal the operator a `=` after it makes
 * @param {(Operator | null)=} doubled the operator its first character after it makes
 * @param {number=} otherNext the character after it `_readOtherOperator` reads
 * @returns {Operator} the operator
 */
const operatorOf = (
	value,
	type,
	equal = null,
	doubled = null,
	otherNext = -1
) => ({ type, value, equal, doubled, otherNext });

/**
 * @param {string} value the assignment operator's text
 * @returns {Operator} the operator
 */
const assignOf = (value) => operatorOf(value, tokTypes.assign);

const DIVISION = operatorOf("/", tokTypes.slash, assignOf("/="));

// By an ASCII character code, the operator it is alone; `/` may open a regexp.
/** @type {(Operator | undefined)[]} */
const OPERATORS = Array.from({ length: 128 });
for (const operator of [
	operatorOf("%", tokTypes.modulo, assignOf("%=")),
	operatorOf(
		"*",
		tokTypes.star,
		assignOf("*="),
		operatorOf("**", tokTypes.starstar, assignOf("**="))
	),
	operatorOf(
		"|",
		tokTypes.bitwiseOR,
		assignOf("|="),
		operatorOf("||", tokTypes.logicalOR, assignOf("||="))
	),
	operatorOf(
		"&",
		tokTypes.bitwiseAND,
		assignOf("&="),
		operatorOf("&&", tokTypes.logicalAND, assignOf("&&="))
	),
	operatorOf("^", tokTypes.bitwiseXOR, assignOf("^=")),
	operatorOf(
		"+",
		tokTypes.plusMin,
		assignOf("+="),
		operatorOf("++", tokTypes.incDec)
	),
	operatorOf(
		"-",
		tokTypes.plusMin,
		assignOf("-="),
		operatorOf("--", tokTypes.incDec),
		45
	),
	operatorOf(
		"<",
		tokTypes.relational,
		operatorOf("<=", tokTypes.relational),
		operatorOf("<<", tokTypes.bitShift, assignOf("<<=")),
		33
	),
	operatorOf(
		">",
		tokTypes.relational,
		operatorOf(">=", tokTypes.relational),
		operatorOf(
			">>",
			tokTypes.bitShift,
			assignOf(">>="),
			operatorOf(">>>", tokTypes.bitShift, assignOf(">>>="))
		)
	),
	operatorOf(
		"=",
		tokTypes.eq,
		operatorOf("==", tokTypes.equality, operatorOf("===", tokTypes.equality)),
		null,
		62
	),
	operatorOf(
		"!",
		tokTypes.prefix,
		operatorOf("!=", tokTypes.equality, operatorOf("!==", tokTypes.equality))
	),
	operatorOf(
		"?",
		tokTypes.question,
		null,
		operatorOf("??", tokTypes.coalesce, assignOf("??=")),
		46
	),
	operatorOf("~", tokTypes.prefix)
]) {
	OPERATORS[operator.value.charCodeAt(0)] = operator;
}

// Characters starting only a token that cannot continue an expression, so an
// atom directly followed by one is the whole expression. `}` is included: it
// only ever closes a block, an object or a template substitution.
const EXPRESSION_END_CHAR = new Uint8Array(128);
EXPRESSION_END_CHAR[41] = 1; // )
EXPRESSION_END_CHAR[44] = 1; // ,
EXPRESSION_END_CHAR[58] = 1; // :
EXPRESSION_END_CHAR[59] = 1; // ;
EXPRESSION_END_CHAR[93] = 1; // ]
EXPRESSION_END_CHAR[125] = 1; // }

// Char classification for the owned `nextToken` (yuku's ws_class): one table
// load steers the skip loop, the token dispatch and its word scan. Both
// loops leave on one compare, which is what the ordering below is for.

// an identifier continues with these two, so a word scans while `cls <= 1`
const CLS_DIGIT = 0;
const CLS_IDENT = 1;
const CLS_PUNCT = 2;
const CLS_DOT = 3;
const CLS_EQ = 4;
const CLS_OTHER = 5;
const CLS_UNICODE = 6;

// no token opens with these, so the skip loop stops while `cls < CLS_SPACE`
const CLS_SPACE = 7;
const CLS_NEWLINE = 8;
const CLS_SLASH = 9;
// Covers the whole `charCodeAt` range, so the scan loops need no `code > 127`
// branch: non-ASCII classifies as CLS_UNICODE, which sorts below CLS_SPACE and
// so exits on the same compare, then delegates to acorn's unicode paths.
const CHAR_CLASS = new Uint8Array(0x10000).fill(CLS_UNICODE, 128);
CHAR_CLASS.fill(CLS_OTHER, 0, 128);
for (let i = 0; i < 128; i++) {
	if (IDENT_START[i] === 1) CHAR_CLASS[i] = CLS_IDENT;
	// IDENT_CHAR minus IDENT_START is exactly 0-9
	else if (IDENT_CHAR[i] === 1) CHAR_CLASS[i] = CLS_DIGIT;
	else if (SIMPLE_PUNCT[i] !== undefined) CHAR_CLASS[i] = CLS_PUNCT;
}
CHAR_CLASS[46] = CLS_DOT;
CHAR_CLASS[61] = CLS_EQ;
// WHY: a `\` opens an identifier written with a `\u` escape, which only the
// cold readers handle - the same answer CLS_UNICODE already carries, so it
// shares that class rather than adding one the two scan loops must test for.
// `_skipSpaceCold` consumes nothing here and `readToken` sends 92 to `readWord`.
CHAR_CLASS[92] = CLS_UNICODE;
CHAR_CLASS[32] = CLS_SPACE;
CHAR_CLASS[9] = CLS_SPACE;
CHAR_CLASS[11] = CLS_SPACE;
CHAR_CLASS[12] = CLS_SPACE;
CHAR_CLASS[10] = CLS_NEWLINE;
CHAR_CLASS[13] = CLS_NEWLINE;
CHAR_CLASS[47] = CLS_SLASH;

/**
 * Pre-shaped `Property`: acorn fills property nodes through shared
 * subroutines (`parsePropertyName`/`parsePropertyValue`), so instead of
 * rebuilding that flow the fields are all declared up-front and acorn's
 * writes land in existing slots - one hidden class, no transitions (yuku's
 * decoder emits `Property` with this fixed shape). Every non-throwing acorn
 * branch assigns `computed`, `key`, `value` and `kind`; `finishNode` sets
 * `type` and `end`.
 */
class PropertyNode {
	/**
	 * @param {number} start start offset
	 */
	constructor(start) {
		this.type = "";
		this.start = start;
		this.end = 0;
		this.method = false;
		this.shorthand = false;
		this.computed = false;
		/** @type {Node | null} */
		this.key = null;
		/** @type {Node | null} */
		this.value = null;
		this.kind = "";
	}

	/**
	 * Clears the record for the next property read at its depth.
	 * @param {number} start start offset
	 * @returns {void}
	 */
	reset(start) {
		this.type = "";
		this.start = start;
		this.end = 0;
		this.method = false;
		this.shorthand = false;
		this.computed = false;
		this.key = null;
		this.value = null;
		this.kind = "";
	}
}

/**
 * Pre-shaped `FunctionDeclaration`/`FunctionExpression`/
 * `ArrowFunctionExpression`: acorn fills function nodes through shared
 * subroutines (`parseFunctionParams`/`parseFunctionBody`), so like
 * `PropertyNode` the fields are all declared up-front - in acorn's exact write
 * order (`initFunction` assigns `expression` before `generator`) so JSON key
 * order is unchanged - and acorn's writes land in existing slots: one hidden
 * class for all three function node types, no transitions.
 */
class FunctionNode {
	/**
	 * @param {number} start start offset
	 */
	constructor(start) {
		this.type = "";
		this.start = start;
		this.end = 0;
		/** @type {Identifier | null} */
		this.id = null;
		this.expression = false;
		this.generator = false;
		this.async = false;
		/** @type {Node[] | null} */
		this.params = null;
		/** @type {Node | null} */
		this.body = null;
	}

	/**
	 * Clears the record for the next function read at its depth.
	 * @param {number} start start offset
	 * @returns {void}
	 */
	reset(start) {
		this.type = "";
		this.start = start;
		this.end = 0;
		this.id = null;
		this.expression = false;
		this.generator = false;
		this.async = false;
		this.params = null;
		this.body = null;
	}
}

/**
 * Pre-shaped `ClassDeclaration`/`ClassExpression`: acorn fills class nodes
 * through shared subroutines (`parseClassId`/`parseClassSuper`), so like
 * `FunctionNode` the fields are declared up-front in acorn's write order -
 * one hidden class for both node types, no transitions.
 */
class ClassNode {
	/**
	 * @param {number} start start offset
	 */
	constructor(start) {
		this.type = "";
		this.start = start;
		this.end = 0;
		/** @type {Identifier | null} */
		this.id = null;
		/** @type {Expression | null} */
		this.superClass = null;
		/** @type {Node | null} */
		this.body = null;
	}

	/**
	 * Clears the record for the next class read at its depth.
	 * @param {number} start start offset
	 * @returns {void}
	 */
	reset(start) {
		this.type = "";
		this.start = start;
		this.end = 0;
		this.id = null;
		this.superClass = null;
		this.body = null;
	}
}

/**
 * Pre-shaped `MethodDefinition`, filled in acorn's write order (`static`,
 * `computed`, `key`, `kind`, `value`) and finished via `finishNode`. Also the
 * scratch an ambiguous class element parses its name into before the
 * method/field split (see `parseClassElement`) - it carries the superset of
 * both shapes' fields, so no write transitions it.
 */
class MethodDefinitionNode {
	/**
	 * @param {number} start start offset
	 */
	constructor(start) {
		this.type = "";
		this.start = start;
		this.end = 0;
		this.static = false;
		this.computed = false;
		/** @type {Node | null} */
		this.key = null;
		this.kind = "";
		/** @type {Node | null} */
		this.value = null;
	}

	/**
	 * Clears the record for the next class element read at its depth.
	 * @param {number} start start offset
	 * @returns {void}
	 */
	reset(start) {
		this.type = "";
		this.start = start;
		this.end = 0;
		this.static = false;
		this.computed = false;
		this.key = null;
		this.kind = "";
		this.value = null;
	}
}

/**
 * Pre-shaped `PropertyDefinition` - `kind`-less, matching acorn's key set, so
 * it cannot share `MethodDefinitionNode`'s shape: `value` lands in
 * `parseClassField`, `finishNode` sets `type` and `end`.
 */
class PropertyDefinitionNode {
	/**
	 * @param {number} start start offset
	 * @param {boolean} isStatic whether the field is static
	 * @param {boolean} computed whether the key is computed
	 * @param {NodeOf<"PropertyDefinition">["key"]} key field key
	 */
	constructor(start, isStatic, computed, key) {
		this.type = "";
		this.start = start;
		this.end = 0;
		this.static = isStatic;
		this.computed = computed;
		this.key = key;
		/** @type {Node | null} */
		this.value = null;
	}

	/**
	 * Clears the record for the next field read at its depth.
	 * @param {number} start start offset
	 * @param {boolean} isStatic whether the field is static
	 * @param {boolean} computed whether the key is computed
	 * @param {NodeOf<"PropertyDefinition">["key"]} key field key
	 * @returns {void}
	 */
	reset(start, isStatic, computed, key) {
		this.type = "";
		this.start = start;
		this.end = 0;
		this.static = isStatic;
		this.computed = computed;
		this.key = key;
		this.value = null;
	}
}

/**
 * The record for the next node of its kind at the pool's depth.
 * @template {{ reset: (start: number) => void }} R
 * @param {RecordPool<R>} pool the pool
 * @param {new (start: number) => R} Record what a new record is
 * @param {number} start where the node starts
 * @returns {R} the record, cleared
 */
const acquireRecord = (pool, Record, start) => {
	const depth = pool.depth++;
	const record = pool.records[depth];
	if (record === undefined) return (pool.records[depth] = new Record(start));
	record.reset(start);
	return record;
};

/** @type {RecordPool<PropertyNode>} */
const PROPERTY_RECORDS = { records: [], depth: 0 };
/** @type {RecordPool<FunctionNode>} */
const FUNCTION_RECORDS = { records: [], depth: 0 };
/** @type {RecordPool<ClassNode>} */
const CLASS_RECORDS = { records: [], depth: 0 };
/** @type {RecordPool<MethodDefinitionNode>} */
const METHOD_RECORDS = { records: [], depth: 0 };
/** @type {PropertyDefinitionNode[]} */
const FIELD_RECORDS = [];
// how many of FIELD_RECORDS are in use
let fieldDepth = 0;

// how many parses are running: one a callback starts runs inside another
let parsesRunning = 0;

/**
 * Starts every record pool over, as a parse a raise ended may leave them in use.
 * @returns {void}
 */
const resetRecordPools = () => {
	PROPERTY_RECORDS.depth = 0;
	FUNCTION_RECORDS.depth = 0;
	CLASS_RECORDS.depth = 0;
	METHOD_RECORDS.depth = 0;
	fieldDepth = 0;
};

/**
 * Sets the running parse's records aside, empty pools in their place, for a
 * parse one of its callbacks starts.
 * @returns {SavedRecordPools} what `restoreRecordPools` puts back
 */
const setRecordPoolsAside = () => {
	/** @type {SavedRecordPools} */
	const saved = {
		properties: PROPERTY_RECORDS.records,
		propertyDepth: PROPERTY_RECORDS.depth,
		functions: FUNCTION_RECORDS.records,
		functionDepth: FUNCTION_RECORDS.depth,
		classes: CLASS_RECORDS.records,
		classDepth: CLASS_RECORDS.depth,
		methods: METHOD_RECORDS.records,
		methodDepth: METHOD_RECORDS.depth,
		fields: FIELD_RECORDS.splice(0),
		fieldDepth
	};
	PROPERTY_RECORDS.records = [];
	FUNCTION_RECORDS.records = [];
	CLASS_RECORDS.records = [];
	METHOD_RECORDS.records = [];
	return saved;
};

/**
 * Puts back the records `setRecordPoolsAside` set aside.
 * @param {SavedRecordPools} saved what it set aside
 * @returns {void}
 */
const restoreRecordPools = (saved) => {
	PROPERTY_RECORDS.records = saved.properties;
	PROPERTY_RECORDS.depth = saved.propertyDepth;
	FUNCTION_RECORDS.records = saved.functions;
	FUNCTION_RECORDS.depth = saved.functionDepth;
	CLASS_RECORDS.records = saved.classes;
	CLASS_RECORDS.depth = saved.classDepth;
	METHOD_RECORDS.records = saved.methods;
	METHOD_RECORDS.depth = saved.methodDepth;
	FIELD_RECORDS.length = 0;
	for (const field of saved.fields) FIELD_RECORDS.push(field);
	fieldDepth = saved.fieldDepth;
};

// Mirrors of acorn's module-level `loopLabel`/`switchLabel`.
const LOOP_LABEL = { kind: "loop" };
const SWITCH_LABEL = { kind: "switch" };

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

// Shared zero-length arguments array for `new X` without parens, mirroring
// acorn's module-level `empty`.
/** @type {Expression[]} */
const EMPTY_NEW_ARGS = [];

// Shared zero-length specifiers array for `import "x"`, mirroring acorn's
// module-level `empty$1`.
/** @type {AnyImportSpecifier[]} */
const EMPTY_IMPORT_SPECIFIERS = [];

// Mirror of acorn's module-level `loneSurrogate` (not exported), for the owned
// `parseModuleExportName`'s string-name check.
const LONE_SURROGATE_REGEXP =
	/(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;

/**
 * Character-level mirror of acorn's `keywordRelationalOperator` (`in` /
 * `instanceof`) over a source span, so lookahead probes need no identifier
 * slice.
 * @param {string} input source text
 * @param {number} start span start offset
 * @param {number} end span end offset
 * @returns {boolean} whether the span spells `in` or `instanceof`
 */
const isRelationalKeyword = (input, start, end) => {
	const len = end - start;
	if (len === 2) {
		return (
			input.charCodeAt(start) === 105 && input.charCodeAt(start + 1) === 110
		);
	}
	return len === 10 && input.startsWith("instanceof", start);
};

/**
 * Mirror of acorn's module-level `isPrivateNameConflicted`.
 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
 * @param {Record<string, string>} privateNameMap declared private names of the enclosing class body
 * @param {string} name the element's private name
 * @param {Node & { kind?: string, static?: boolean }} element class element with a `PrivateIdentifier` key
 * @returns {boolean} whether the name conflicts with an earlier declaration
 */
const isPrivateNameConflicted = (privateNameMap, name, element) => {
	const curr = privateNameMap[name];
	let next = "true";
	if (
		element.type === "MethodDefinition" &&
		(element.kind === "get" || element.kind === "set")
	) {
		next = (element.static ? "s" : "i") + element.kind;
	}
	// `class { get #a(){}; static set #a(_){} }` is also a conflict
	if (
		(curr === "iget" && next === "iset") ||
		(curr === "iset" && next === "iget") ||
		(curr === "sget" && next === "sset") ||
		(curr === "sset" && next === "sget")
	) {
		privateNameMap[name] = "true";
		return false;
	} else if (!curr) {
		privateNameMap[name] = next;
		return false;
	}
	return true;
};

/**
 * Comment collected without slicing its text out of the source: only magic
 * comments and pure annotations ever get their text read, and only binary
 * searches around magic-comment sites read `range`, so the text slice and the
 * range array are both deferred to first access and memoized like `loc`.
 */
class LazyComment {
	/**
	 * @param {boolean} block whether this is a block comment
	 * @param {number} textStart offset right after the comment opener
	 * @param {number} start start offset
	 * @param {number} end end offset
	 * @param {string} source full source text for the lazy `value` slice
	 */
	constructor(block, textStart, start, end, source) {
		/** @type {"Block" | "Line"} */
		this.type = block ? "Block" : "Line";
		this.start = start;
		this.end = end;
		const slots = /** @type {LazyCommentWithSlots} */ (
			/** @type {LazyComment} */ (this)
		);
		slots[kSource] = source;
		slots[kTextStart] = textStart;
	}

	/**
	 * Memoized like `LazyLocNode#range`; offsets are final at construction so
	 * the slot is cached unconditionally.
	 * @returns {Range} source range
	 */
	get range() {
		const slots = /** @type {LazyCommentWithSlots} */ (
			/** @type {LazyComment} */ (this)
		);
		const cached = slots[kRange];
		if (cached !== undefined) return cached;
		/** @type {Range} */
		const range = [this.start, this.end];
		return (slots[kRange] = range);
	}

	/**
	 * @param {Range} value source range
	 */
	set range(value) {
		const slots = /** @type {LazyCommentWithSlots} */ (
			/** @type {LazyComment} */ (this)
		);
		slots[kRange] = value;
	}

	/**
	 * @returns {string} comment text without the delimiters
	 */
	get value() {
		const slots = /** @type {LazyCommentWithSlots} */ (
			/** @type {LazyComment} */ (this)
		);
		const cached = slots[kText];
		if (cached !== undefined) return cached;
		return (slots[kText] = slots[kSource].slice(
			slots[kTextStart],
			this.type === "Block" ? this.end - 2 : this.end
		));
	}

	/**
	 * @param {string} value comment text
	 */
	set value(value) {
		const slots = /** @type {LazyCommentWithSlots} */ (
			/** @type {LazyComment} */ (this)
		);
		slots[kText] = value;
	}
}

// internal methods are absent from acorn's types, so super calls do not
// type-check; call through a typed view of the base prototype instead
const base = BaseParser.prototype;

/**
 * @returns {DestructuringErrorsShim} fresh destructuring-errors record
 */
const createDestructuringErrors = () => new DestructuringErrors();

// One entry per distinct keyword/reserved-word set; webpack parses with a
// single option set, making this effectively a one-time build shared across
// every parse.
/** @type {Map<string, WordLookups>} */
const wordLookupsCache = new Map();

// Sentinel for the released cache state; `ensureParserCaches` runs in the
// parser constructor, so the hot paths never observe the nulls behind it.
const NO_CACHE = /** @type {never} */ (null);

// Direct-mapped identifier cache for the word scans: one slot per hash of the
// word's keys, overwritten on collision. Shared across parses, since a hit is
// key-checked. Only lengths V8 stores flat, never source-retaining slices.
const WORD_CACHE_MAX_LEN = 12;
// a prime count of slots, so a hash taken modulo it spreads names that differ
// in their last chars alone, as generated ones do
const WORD_CACHE_SLOTS = 4093;
// the ASCII identifier characters, matched from `lastIndex` to a word's end
const WORD_TAIL = /[\w$]*/y;

// WHY: a slot is its word in WORD_CACHE and four ints in WORD_KEYS: the word's
// keys (see `wordSlot`) and its record (see `wordRecord`), so the cache takes no
// more memory than one array of four pointers a slot. An empty slot's first
// key is -1, which no word has, so a probe needs no null check.
/** @type {string[]} */
let WORD_CACHE = NO_CACHE;
/** @type {Int32Array} */
let WORD_KEYS = NO_CACHE;
// the token types a record names by index, a name's first
/** @type {TokenType[]} */
const WORD_TYPES = [tokTypes.name];
let nextWordLookupsId = 1;

// WHY: a direct-mapped cache for short non-word slices - WORD_CACHE's regime
// applied to literal text. Number raws repeat heavily, a typical large input
// holding some ten times more number literals than distinct raws, and short
// string values and raws repeat too, so serving them from one shared string cuts
// both allocation churn and retained AST strings. Same rules as WORD_CACHE:
// content-checked hits, and only the lengths V8 stores flat, never a slice
// retaining the source.
const SLICE_CACHE_MASK = 0xfff;
/** @type {string[]} */
let SLICE_CACHE = NO_CACHE;
const SLICE_CACHE_MAX_LEN = 12;

/**
 * Allocates the shared tokenizer caches; runs in the parser constructor so
 * they exist exactly while something is parsing.
 * @returns {void}
 */
const ensureParserCaches = () => {
	if (WORD_CACHE !== null) return;
	// sized exactly and with no callback an entry, which costs a call each unoptimized
	// eslint-disable-next-line unicorn/no-new-array
	WORD_CACHE = /** @type {string[]} */ (new Array(WORD_CACHE_SLOTS)).fill("");
	const keys = new Int32Array(WORD_CACHE_SLOTS * 4);
	for (let i = 0; i < keys.length; i += 4) keys[i] = -1;
	WORD_KEYS = keys;
	// eslint-disable-next-line unicorn/no-new-array
	SLICE_CACHE = /** @type {string[]} */ (new Array(SLICE_CACHE_MASK + 1)).fill(
		""
	);
};

/** @type {ParserPools | null} the pools the last finished tree parse left */
let sparePools = null;

/**
 * Drops every shared parser cache - the string/type caches above plus the
 * word-lookup, operator, regexp-flag and construction-shape memos and the
 * spare parser pools - so an idle process retains no parser state. The next
 * parse rebuilds them.
 * @returns {void}
 */
const releaseParserCaches = () => {
	sparePools = null;
	WORD_CACHE = NO_CACHE;
	WORD_KEYS = NO_CACHE;
	SLICE_CACHE = NO_CACHE;
	wordLookupsCache.clear();
	OP_CACHE.clear();
	VALID_REGEXP_FLAGS.clear();
	fastConstructionShapes.clear();
};

/**
 * Cached `input.slice(start, end)` for spans of 2-12 chars (callers gate the
 * length; 1-char slices come from V8's single-character table already).
 * @param {string} input source text
 * @param {number} start span start offset
 * @param {number} end span end offset
 * @returns {string} the span's text, shared across equal occurrences
 */
const getShortSlice = (input, start, end) => {
	let hash = 0;
	for (let i = start; i < end; i++) {
		// the slot reads 12 low bits; keeping 24 keeps every value a small int
		hash = ((hash << 5) + hash + input.charCodeAt(i)) & 0xffffff;
	}
	const slot = hash & SLICE_CACHE_MASK;
	const cached = SLICE_CACHE[slot];
	if (cached.length === end - start && input.startsWith(cached, start)) {
		return cached;
	}
	return (SLICE_CACHE[slot] = input.slice(start, end));
};

/**
 * The WORD_CACHE slot of a word by its keys, each 4 of its chars at 7 bits a
 * char. No identifier char is 0, so for the 2-12 chars WORD_CACHE holds the
 * keys are the word itself, its length included.
 * @param {number} key0 its first 4 chars
 * @param {number} key1 the next 4, 0 for none
 * @param {number} key2 the 4 after those, 0 for none
 * @returns {number} the slot, its index in WORD_CACHE
 */
const wordSlot = (key0, key1, key2) => {
	// a polynomial in the keys, reduced at each step so every value is a small int
	let hash = key0 % WORD_CACHE_SLOTS;
	if (key1 !== 0) {
		hash = (hash * 31 + (key1 % WORD_CACHE_SLOTS)) % WORD_CACHE_SLOTS;
		if (key2 !== 0) {
			hash = (hash * 31 + (key2 % WORD_CACHE_SLOTS)) % WORD_CACHE_SLOTS;
		}
	}
	return hash;
};

/**
 * A word's record in WORD_KEYS: the id of the keyword set that classified it,
 * its token type's index in WORD_TYPES and its reserved kind, 0 to 4.
 * @param {number} id the keyword set's id, 0 for a word not classified
 * @param {TokenType} type its token type
 * @param {number} kind its reserved kind
 * @returns {number} `id << 11 | typeIndex << 3 | kind`
 */
const wordRecord = (id, type, kind) => {
	let index = WORD_TYPES.indexOf(type);
	if (index === -1) index = WORD_TYPES.push(type) - 1;
	return (id << 11) | (index << 3) | kind;
};

// the first keys (see `wordSlot`) of `of` and `yield`, the two names that can
// re-allow an expression
const KEY0_OF = (0x6f << 7) | 0x66;
const KEY0_YIELD = (((((0x79 << 7) | 0x69) << 7) | 0x65) << 7) | 0x6c;

/**
 * The reserved kind `checkUnreserved` acts on for a word, 0 when it has nothing
 * to check: pure in (word, lookups), so it is memoized beside the token type.
 * @param {string} word word
 * @param {WordLookups} lookups the parser's keyword sets
 * @returns {number} the reserved kind, 4 for the names with their own checks
 */
const wordKind = (word, lookups) => {
	const kind = lookups.reservedKinds.get(word);
	if (kind !== undefined) return kind;
	return word === "arguments" || word === "await" || word === "yield" ? 4 : 0;
};

/**
 * Keyword-or-name classification: pure in (word, keywords), so it can be
 * memoized per `WORD_CACHE` slot.
 * @param {string} word word
 * @param {Map<string, TokenType>} keywords keyword name -> token type
 * @returns {TokenType} token type for `word`
 */
const classifyWord = (word, keywords) => {
	const len = word.length;
	// every acorn keyword is 2-10 lowercase ASCII chars (`do`...`instanceof`)
	if (len >= 2 && len <= 10) {
		const first = word.charCodeAt(0);
		if (first >= 97 && first <= 122) return keywords.get(word) || tokTypes.name;
	}
	return tokTypes.name;
};

// Multi-char operator strings for `finishOp` (`=>`, `===`, `&&=`, ...), keyed by
// their char codes packed 7 bits apart - collision-free for ASCII operators up
// to acorn's maximum of 4 chars (`>>>=`), so the set stays ~40 entries.
/** @type {Map<number, string>} */
const OP_CACHE = new Map();

// The regexp flag whitelist depends only on the ecmaVersion, so build one
// string per version instead of a fresh one in every parser constructor.
/** @type {Map<number, string>} */
const VALID_REGEXP_FLAGS = new Map();

/**
 * @param {number} ecmaVersion normalized acorn ecmaVersion
 * @returns {string} the regexp flags allowed at `ecmaVersion`
 */
const getValidRegexpFlags = (ecmaVersion) => {
	let flags = VALID_REGEXP_FLAGS.get(ecmaVersion);
	if (flags === undefined) {
		flags = `gim${ecmaVersion >= 6 ? "uy" : ""}${ecmaVersion >= 9 ? "s" : ""}${
			ecmaVersion >= 13 ? "d" : ""
		}${ecmaVersion >= 15 ? "v" : ""}`;
		VALID_REGEXP_FLAGS.set(ecmaVersion, flags);
	}
	return flags;
};

// Sticky mirrors of acorn's `skipWhiteSpace` / string-literal / `lineBreak`
// regexes for the owned `strictDirective` (they scan at an offset, no slice).
const STRICT_SKIP_WS = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;
const STRICT_LITERAL = /(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/y;
const STRICT_LINE_BREAK = /\r\n?|\n|\u2028|\u2029/;

/**
 * @param {RegExp} re acorn `wordsRegexp` output (`^(?:a|b|c)$`)
 * @returns {Set<string>} the alternation's words
 */
const wordsRegexpToSet = (re) => {
	const body = /** @type {RegExpExecArray} */ (
		/^\^\(\?:(.*)\)\$$/.exec(re.source)
	)[1];
	return new Set(body ? body.split("|") : []);
};

// One-entry identity memo in front of the string-keyed cache. `wordsRegexp`
// interns its regexps, so identity captures the whole word set, and a build
// constructs thousands of parsers from one option set.
/** @type {RegExp | undefined} */
let lastKeywordsRe;
/** @type {RegExp | undefined} */
let lastReservedRe;
/** @type {RegExp | undefined} */
let lastReservedStrictRe;
/** @type {WordLookups | undefined} */
let lastWordLookups;

/**
 * Mirrors acorn's `keywords` / `reservedWords` / `reservedWordsStrict` regexps
 * as Map/Set lookups. Membership is the hot per-word test in `nextToken` and
 * `checkUnreserved`, and a hash lookup beats an anchored alternation regexp.
 * @param {ParserInternals} parser parser instance
 * @returns {WordLookups} lookups for this parser's keyword set
 */
const getWordLookups = (parser) => {
	if (
		parser.keywords === lastKeywordsRe &&
		parser.reservedWords === lastReservedRe &&
		parser.reservedWordsStrict === lastReservedStrictRe
	) {
		return /** @type {WordLookups} */ (lastWordLookups);
	}
	// module vs script share a keyword set but differ in reserved words, so the
	// key must cover all three regexps
	const key = `${parser.keywords.source}\n${parser.reservedWords.source}\n${parser.reservedWordsStrict.source}`;
	lastKeywordsRe = parser.keywords;
	lastReservedRe = parser.reservedWords;
	lastReservedStrictRe = parser.reservedWordsStrict;
	const cached = wordLookupsCache.get(key);
	if (cached !== undefined) {
		lastWordLookups = cached;
		return cached;
	}
	/** @type {Map<string, TokenType>} */
	const keywords = new Map();
	// acorn's keyword regexp is a subset of keywordTypes for the ecmaVersion
	for (const name of Object.keys(keywordTypes)) {
		if (parser.keywords.test(name)) keywords.set(name, keywordTypes[name]);
	}
	const reserved = wordsRegexpToSet(parser.reservedWords);
	/** @type {Map<string, ReservedKind>} */
	const reservedKinds = new Map();
	for (const name of reserved) reservedKinds.set(name, 2);
	for (const name of wordsRegexpToSet(parser.reservedWordsStrict)) {
		if (!reserved.has(name)) reservedKinds.set(name, 3);
	}
	// keyword classification wins, matching acorn's keyword-first check
	for (const name of keywords.keys()) reservedKinds.set(name, 1);
	const reservedBind = wordsRegexpToSet(parser.reservedWordsStrictBind);
	// length bounds so the owned checkLValSimple can skip the Set probe for
	// most identifiers
	let reservedBindMinLen = 0x7fffffff;
	let reservedBindMaxLen = 0;
	for (const name of reservedBind) {
		if (name.length < reservedBindMinLen) reservedBindMinLen = name.length;
		if (name.length > reservedBindMaxLen) reservedBindMaxLen = name.length;
	}
	let reservedMaxLen = 0;
	for (const name of reservedKinds.keys()) {
		if (name.length > reservedMaxLen) reservedMaxLen = name.length;
	}
	/** @type {WordLookups} */
	const lookups = {
		keywords,
		reservedKinds,
		reservedMaxLen,
		reservedBindSet: reservedBind,
		reservedBindMinLen,
		reservedBindMaxLen,
		id: nextWordLookupsId++
	};
	wordLookupsCache.set(key, lookups);
	lastWordLookups = lookups;
	return lookups;
};

// One record per option shape passing the fast-construction gate, by edition
// and then by its other options as bits; webpack parses with one or two
// shapes, so this is effectively a one-time build.
/** @type {Map<string | number, (FastConstructionShape | undefined)[]>} */
const fastConstructionShapes = new Map();

/**
 * Fresh per-instance copy of a shape's normalized options:
 * `_tryModuleFallback` writes `sourceType`/`allowReturnOutsideFunction` into
 * `this.options` mid-parse, so a shared template would leak one parse's
 * downgrade into every later parse. A spread copies the template whole, hidden
 * class included, which is the one `getOptions` builds, keeping `this.options`
 * reads monomorphic across fast- and slow-constructed parsers.
 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/options.js
 * @param {ResolvedOptions} template normalized options template of the shape
 * @returns {ResolvedOptions} per-instance options object
 */
const cloneNormalizedOptions = (template) => ({ ...template });

/**
 * Builds a shape via one sacrificial base construction: acorn's `getOptions`
 * and `wordsRegexp` run once here, and the captured regexps are the interned
 * instances acorn's module-level cache would serve every equal construction -
 * so `getWordLookups`' identity memo keeps matching for slow-path parsers too.
 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/state.js
 * @param {Options} options raw options that passed the fast-construction gate
 * @returns {FastConstructionShape} shape record
 */
const buildFastConstructionShape = (options) => {
	// canonicalized copy of the gate-variable options; acorn reads `strict` only
	// as `=== true` and the allow* flags only by truthiness, so booleans match
	/** @type {Options} */
	const raw = {
		ecmaVersion: options.ecmaVersion,
		sourceType: options.sourceType,
		strict: options.strict === true,
		allowReturnOutsideFunction: Boolean(options.allowReturnOutsideFunction),
		allowImportExportEverywhere: Boolean(options.allowImportExportEverywhere),
		allowAwaitOutsideFunction: Boolean(options.allowAwaitOutsideFunction),
		allowSuperOutsideMethod: Boolean(options.allowSuperOutsideMethod)
	};
	// null/undefined must stay absent so getOptions applies its own default
	if (options.allowHashBang !== null && options.allowHashBang !== undefined) {
		raw.allowHashBang = Boolean(options.allowHashBang);
	}
	/** @type {new (options: Options, input: string) => SyntaxParser} */
	const ProbeParser = BaseParser;
	const probe = /** @type {ParserInternals} */ (new ProbeParser(raw, ""));
	const normalized = probe.options;
	const ecmaVersion = normalized.ecmaVersion;
	return {
		options: normalized,
		keywords: probe.keywords,
		reservedWords: probe.reservedWords,
		reservedWordsStrict: probe.reservedWordsStrict,
		reservedWordsStrictBind: probe.reservedWordsStrictBind,
		wordLookups: getWordLookups(probe),
		ecmaVersion,
		inModule: normalized.sourceType === "module",
		baseStrict: normalized.sourceType === "module" || normalized.strict,
		allowHashBang: normalized.allowHashBang,
		validRegexpFlags: getValidRegexpFlags(ecmaVersion)
	};
};

/**
 * Gate for the fast construction path: the exact webpack hot-path option
 * shape, with every option whose normalization is not replicated absent or
 * default. Returns the cached per-shape record, or null for the slow path.
 * @param {Options} options raw options
 * @param {string} input source code
 * @param {number | undefined} startPos start position
 * @returns {FastConstructionShape | null} shape record, or null for the slow path
 */
const getFastConstructionShape = (options, input, startPos) => {
	if (
		startPos !== undefined ||
		typeof input !== "string" ||
		options.ecmaVersion === null ||
		options.ecmaVersion === undefined ||
		(options.sourceType !== "module" && options.sourceType !== "script") ||
		(options.allowReserved !== null && options.allowReserved !== undefined) ||
		options.onInsertedSemicolon ||
		options.onTrailingComma ||
		options.onToken ||
		options.onTokenRead ||
		options.onComment ||
		options.preserveParens ||
		// getOptions copies an explicitly-present key even when undefined, so
		// presence with any value but true must take the slow path
		(options.checkPrivateFields !== true && "checkPrivateFields" in options)
	) {
		return null;
	}
	const edition = options.ecmaVersion;
	// a number or a string keys itself, sparing each parse a key to build
	const key =
		typeof edition === "number" || typeof edition === "string"
			? edition
			: `${edition}`;
	const variant =
		(options.sourceType === "module" ? 1 : 0) |
		(options.strict === true ? 2 : 0) |
		(options.allowReturnOutsideFunction ? 4 : 0) |
		(options.allowImportExportEverywhere ? 8 : 0) |
		(options.allowAwaitOutsideFunction ? 16 : 0) |
		(options.allowSuperOutsideMethod ? 32 : 0) |
		(options.allowHashBang === null || options.allowHashBang === undefined
			? 0
			: options.allowHashBang
				? 64
				: 128);
	let shapes = fastConstructionShapes.get(key);
	if (shapes === undefined) {
		shapes = [];
		fastConstructionShapes.set(key, shapes);
	}
	let shape = shapes[variant];
	if (shape === undefined) {
		shape = buildFastConstructionShape(options);
		shapes[variant] = shape;
	}
	return shape;
};

/** @typedef {Options & { lazyComments?: CollectedComment[], importPhases?: boolean, moduleFallback?: boolean, syntaxTree?: SyntaxTree, typescript?: boolean | "strip", jsx?: boolean, typeRanges?: number[] }} FastParserOptions */
/** @typedef {new (shape: FastConstructionShape, options: FastParserOptions, input: string) => ParserInternals} FastParserConstructor */
/** @typedef {(this: ParserInternals, shape: FastConstructionShape, options: FastParserOptions, input: string) => void} FastParserInitializer the constructor as the plain function it is written as */

/**
 * Makes the function a fast-built parser of one class is allocated by, the
 * class's prototype set on it by the caller. It writes acorn's constructor
 * fields first, in the order Tokenizer's and then SyntaxParser's
 * constructors write them, then WebpackParser's in slow-constructor
 * order, folding in the constants the fast-construction gate guarantees.
 * @returns {FastParserConstructor | FastParserInitializer} the allocating function, to call with `new`
 */
const makeFastParserConstructor = () =>
	/** @type {FastParserInitializer} */ (
		/**
		 * @this {ParserInternals}
		 * @param {FastConstructionShape} shape the cached shape for these options
		 * @param {FastParserOptions} options options
		 * @param {string} input source code
		 */
		function FastParser(shape, options, input) {
			this.options = cloneNormalizedOptions(shape.options);
			this.sourceFile = null;
			this.keywords = shape.keywords;
			this.reservedWords = shape.reservedWords;
			this.reservedWordsStrict = shape.reservedWordsStrict;
			this.reservedWordsStrictBind = shape.reservedWordsStrictBind;
			this.input = input;
			this.containsEsc = false;
			this.pos = 0;
			this.curLine = 1;
			this.lineStart = 0;
			this.type = tokTypes.eof;
			this.value = null;
			this.end = 0;
			this.start = 0;
			// locations are off, so no position is tracked
			this.endLoc = undefined;
			this.startLoc = undefined;
			this.lastTokEnd = 0;
			this.lastTokStart = 0;
			this.context = this.initialContext();
			this.exprAllowed = true;
			this.inModule = shape.inModule;
			// acorn's short-circuit order: the directive probe runs only for
			// sloppy scripts, and before the hashbang skip below moves `pos`
			this.strict = shape.baseStrict || this.strictDirective(this.pos);
			this.parsing = false;
			this.regexpState = null;
			this.inTemplateElement = false;
			this.potentialArrowAt = -1;
			this.statementStart = -1;
			this.awaitIdentPos = 0;
			this.awaitPos = 0;
			this.yieldPos = 0;
			this.labels = [];
			this.undefinedExports = Object.create(null);
			// the hashbang skip waits for `_lazyComments` (it only moves `pos`), so
			// the owned skipLineComment records the comment itself, not via acorn
			const hashbang = shape.allowHashBang && input.startsWith("#!");
			this.scopeStack = [];
			// sourceType is gated to module/script, never commonjs's SCOPE_FUNCTION
			this.enterScope(SCOPE_TOP);
			this.privateNameStack = [];
			// WebpackParser fields, mirroring the slow constructor below with the
			// gate-guaranteed constants (lazy, no locations/onComment) folded in
			this._wordLookups = shape.wordLookups;
			this._wordLookupsId = shape.wordLookups.id;
			this._ecmaVersion = shape.ecmaVersion;
			this._tree = options.syntaxTree || EMPTY_TREE;
			this._treeTypeNames = getTreeTypeNames();
			this._lazyComments =
				/** @type {Options & { lazyComments?: CollectedComment[] }} */ (
					options
				).lazyComments;
			if (hashbang) this.skipLineComment(2);
			this._importPhase = null;
			this._importPhasesEnabled =
				/** @type {Options & { importPhases?: boolean }} */ (options)
					.importPhases === true;
			this._moduleFallback =
				/** @type {Options & { moduleFallback?: boolean }} */ (options)
					.moduleFallback === true;
			this._moduleSyntaxSeen = false;
			this._htmlOpensAsOperators = null;
			this._fullTokenFastPath = shape.ecmaVersion >= 12;
			this._newlineBefore = 2;
			this._wordKind = -1;
			// the gate above keeps every token reader off this path
			this._onTokenRead = null;
			// The pools a finished parse handed on, so a build's thousands of small
			// modules refill them once instead of once each.
			const spare = sparePools;
			sparePools = null;
			this._deStack = spare !== null ? spare._deStack : [];
			this._deDepth = 0;
			this._propHashStack = spare !== null ? spare._propHashStack : [];
			this._propHashDepth = 0;
			this._arrStack = spare !== null ? spare._arrStack : [];
			this._arrDepth = 0;
			this._scopePool = spare !== null ? spare._scopePool : [];
			this._setPool = spare !== null ? spare._setPool : [];
			this._labelsStack = spare !== null ? spare._labelsStack : [];
			this._labelsDepth = 0;
			this._scanGapNewline = false;
			this._validRegexpFlags = shape.validRegexpFlags;
			this._lastArrowId = 0;
			this._ts = Boolean(options.typescript);
			this._jsx = Boolean(options.jsx);
			this._jsxFailures = undefined;
			this._jsxInTag = false;
			this._tsMarkCount = 0;
			this._tsFailAt = -1;
			this._tsSkippedTo = -1;
			this._tsTypeEnd = -1;
			this._tsAbstractClass = false;
			this._tsDerivedClass = false;
			this._tsNextClassAbstract = false;
			this._tsInConsequent = false;
			this._tsRanges =
				options.typescript === "strip" && options.typeRanges !== undefined
					? options.typeRanges
					: null;
		}
	);

/** @type {WeakMap<typeof WebpackParser, FastParserConstructor>} the allocating function per parser class */
const fastParserConstructors = new WeakMap();

/**
 * webpack's parser: acorn plus lazy `range` (no `loc` at all), Set-based scopes,
 * tokenizer fast paths, import attributes and import phases (with acorn's
 * `!forNew` guard, unlike the former `acorn-import-phases` package).
 */
class WebpackParser extends BaseParser {
	/**
	 * @param {Options & { lazyComments?: CollectedComment[], importPhases?: boolean, moduleFallback?: boolean, syntaxTree?: SyntaxTree, typescript?: boolean | "strip", jsx?: boolean, typeRanges?: number[] }} options options
	 * @param {string} input source code
	 * @param {number=} startPos start position
	 */
	constructor(options, input, startPos) {
		ensureParserCaches();
		// fast construction for the gated hot-path shape, skipping acorn's per-parse
		// getOptions/wordsRegexp work. A derived constructor may return an object
		// without super(), and a plugin's body then runs on it just the same.
		const shape = getFastConstructionShape(options, input, startPos);
		if (shape !== null) {
			// WHY: allocated by `new` on a function whose body writes every field,
			// a parser gets all its fields in the object itself. Built with
			// `Object.create` and filled field by field, its field store was
			// reallocated again and again: 9 KB of garbage for every module parsed.
			let Fast = fastParserConstructors.get(new.target);
			if (Fast === undefined) {
				Fast = /** @type {FastParserConstructor} */ (
					makeFastParserConstructor()
				);
				Fast.prototype = new.target.prototype;
				fastParserConstructors.set(new.target, Fast);
			}
			// eslint-disable-next-line no-constructor-return -- the explicit object return is the mechanism that skips acorn's constructor
			return /** @type {WebpackParser} */ (new Fast(shape, options, input));
		}
		super(options, input, startPos);
		// acorn sets this.keywords/reservedWords in its constructor; parsing
		// (and thus reading words) only starts later in parse(), so this is ready
		/** @type {WordLookups} */
		this._wordLookups = getWordLookups(/** @type {ParserInternals} */ (this));
		// the word scan's check of a cached word's keyword set, one load fewer
		/** @type {number} */
		this._wordLookupsId = this._wordLookups.id;
		// per-token option probes cached once: acorn normalizes options in
		// `getOptions` before the constructor body runs and never mutates them
		const normalizedOptions = /** @type {ParserInternals} */ (this).options;
		// the owned token loop reports each token to `onTokenRead` alone, so it
		// hands `onToken` its tokens through it, in acorn's order
		if (normalizedOptions.onToken) {
			const onToken = normalizedOptions.onToken;
			const onTokenRead = normalizedOptions.onTokenRead;
			const locations = normalizedOptions.locations;
			normalizedOptions.onTokenRead = (parser) => {
				// the owned tokenizer counts no lines
				if (locations) {
					parser.startLoc = positionAt(parser.input, parser.start);
					parser.endLoc = positionAt(parser.input, parser.end);
				}
				onToken(new Token(parser));
				if (onTokenRead) onTokenRead(parser);
			};
		}
		/** @type {number} */
		this._ecmaVersion = normalizedOptions.ecmaVersion;
		// where each finished node is written; a parser that only reads tokens
		// writes none into the empty tree
		/** @type {SyntaxTree} */
		this._tree = options.syntaxTree || EMPTY_TREE;
		/** @type {AnyNodeType[]} */
		this._treeTypeNames = getTreeTypeNames();
		// the comments a parse collects, and reports to `onComment` too
		/** @type {CollectedComment[] | undefined} */
		this._lazyComments = options.lazyComments;
		// acorn skips a hashbang inside its constructor, before `_lazyComments`
		// above exists - reconstruct the comment the override missed
		if (
			this._lazyComments !== undefined &&
			!startPos &&
			this.options.allowHashBang &&
			input.startsWith("#!")
		) {
			this._lazyComments.push(
				new LazyComment(
					false,
					2,
					0,
					/** @type {ParserInternals} */ (this).pos,
					input
				)
			);
		}
		/** @type {ImportPhase | null} */
		this._importPhase = null;
		/** @type {boolean} */
		this._importPhasesEnabled = options.importPhases === true;
		// auto source type: parse as module first, downgrade to script in place
		// (instead of a second full parse) when script-only syntax is hit
		/** @type {boolean} */
		this._moduleFallback = options.moduleFallback === true;
		// set once a module-only construct is parsed; blocks the downgrade
		/** @type {boolean} */
		this._moduleSyntaxSeen = false;
		// where `<!--` read as operators, for the tree once the parse ends
		/** @type {number[] | null} */
		this._htmlOpensAsOperators = null;
		// the owned getTokenFromCode bakes in every ES2021 operator (?., ??=,
		// &&=, ...), so an earlier edition reads them through acorn's
		/** @type {boolean} */
		this._fullTokenFastPath = this._ecmaVersion >= 12;
		// whether the gap before the current token holds a line terminator:
		// 0 no, 1 yes, 2 unknown (canInsertSemicolon then scans the gap)
		/** @type {0 | 1 | 2} */
		this._newlineBefore = 2;
		this._wordKind = -1;
		// read off the parser, one load a token fewer than off `options`
		/** @type {((parser: SyntaxParser) => void) | null} */
		this._onTokenRead = normalizedOptions.onTokenRead || null;
		// LIFO pool for call-scoped destructuring-errors records; depth resets
		// implicitly since a raise aborts the whole parse
		/** @type {DestructuringErrorsShim[]} */
		this._deStack = [];
		/** @type {number} */
		this._deDepth = 0;
		// LIFO pool of `parseObj` prop-clash records: ES9+ `checkPropClash` only
		// touches `.proto`, so one per depth
		/** @type {{ proto: boolean }[]} */
		this._propHashStack = [];
		/** @type {number} */
		this._propHashDepth = 0;
		// LIFO pool of scratch arrays for list productions: elements are written
		// by index, then copied out exactly sized - a push-grown array retains
		// ~17 slots of capacity slack per list otherwise
		/** @type {(Node | null)[][]} */
		this._arrStack = [];
		/** @type {number} */
		this._arrDepth = 0;
		// LIFO pool of exited ParserScope records reused by enterScope; a raise leaves
		// stale entries behind, which the next parse's resets make harmless
		/** @type {ParserScope[]} */
		this._scopePool = [];
		// pool of emptied name Sets harvested by exitScope for declareName
		/** @type {Set<string>[]} */
		this._setPool = [];
		// per-depth pool of function-body label arrays (see parseFunctionBody)
		/** @type {{ kind?: string | null, name?: string, statementStart?: number }[][]} */
		this._labelsStack = [];
		/** @type {number} */
		this._labelsDepth = 0;
		// whether the last _scanGap saw a line terminator
		/** @type {boolean} */
		this._scanGapNewline = false;
		// `readRegexp`'s flag whitelist depends only on the ecmaVersion
		/** @type {string} */
		this._validRegexpFlags = getValidRegexpFlags(this._ecmaVersion);
		// the id of the last arrow parseArrowExpression wrote, 0 for none, so
		// `_isLastArrow(expr)` replaces the megamorphic type probes on the expression
		// spine: arrows are created in one place and never backtracked
		/** @type {Expression | number} */
		this._lastArrowId = 0;
		// whether the parse reads TypeScript, skipping its types in this class
		/** @type {boolean} */
		this._ts = Boolean(options.typescript);
		// whether a `<` where an expression starts opens a JSX element
		/** @type {boolean} */
		this._jsx = Boolean(options.jsx);
		// where a scan read a `<` that opened no element, as `~start` in a generator
		/** @type {Set<number> | undefined} */
		this._jsxFailures = undefined;
		// whether the type arguments being read stand in a JSX tag
		/** @type {boolean} */
		this._jsxInTag = false;
		// how many tokenizer states the scan holds on the mark stack
		/** @type {number} */
		this._tsMarkCount = 0;
		// where a failed type read stopped, for the error
		/** @type {number} */
		this._tsFailAt = -1;
		// where the syntax skipped last ends
		/** @type {number} */
		this._tsSkippedTo = -1;
		// where `_tsReadArrowAfterParen` found a return type's end
		/** @type {number} */
		this._tsTypeEnd = -1;
		// the class body being read: declared `abstract`, and with a superclass
		/** @type {boolean} */
		this._tsAbstractClass = false;
		/** @type {boolean} */
		this._tsDerivedClass = false;
		// whether the next class was declared `abstract`, which was skipped
		/** @type {boolean} */
		this._tsNextClassAbstract = false;
		// whether a conditional's consequent is being read, where an arrow's
		// return type must not take the conditional's `:`
		/** @type {boolean} */
		this._tsInConsequent = false;
		// where the skipped ranges are recorded, null where nobody asked
		/** @type {number[] | null} */
		this._tsRanges =
			options.typescript === "strip" && options.typeRanges !== undefined
				? options.typeRanges
				: null;
	}

	/**
	 * Fetches a destructuring-errors record from the pool: acorn allocates one
	 * per expression parse and drops it at the end of the call, so strictly
	 * call-scoped users can reuse records instead. Pair every acquire with a
	 * `_releaseDestructuringErrors` on each non-throwing exit.
	 * @returns {DestructuringErrorsShim} reset record
	 */
	_acquireDestructuringErrors() {
		const stack = this._deStack;
		const depth = this._deDepth++;
		const cached = stack[depth];
		if (cached !== undefined) {
			cached.shorthandAssign =
				cached.trailingComma =
				cached.parenthesizedAssign =
				cached.parenthesizedBind =
				cached.doubleProto =
					-1;
			return cached;
		}
		return (stack[depth] = createDestructuringErrors());
	}

	/**
	 * @returns {void}
	 */
	_releaseDestructuringErrors() {
		this._deDepth--;
	}

	/**
	 * Fetches a scratch array for a list production: write elements by index,
	 * then materialize with `_releaseScratch`. Entries past the caller's write
	 * index are stale and meaningless.
	 * @template [T=Node]
	 * @returns {T[]} scratch array
	 */
	_acquireScratch() {
		const stack = this._arrStack;
		const depth = this._arrDepth++;
		const cached = stack[depth];
		if (cached !== undefined) return /** @type {T[]} */ (cached);
		// WHY: a non-number stored first gives every scratch array the one map
		// that takes ids, nodes and `null` alike. A list site that stored into a
		// number-only array too, in place and growing, went megamorphic.
		/** @type {(Node | null)[]} */
		const scratch = [];
		scratch[0] = null;
		stack[depth] = scratch;
		return /** @type {T[]} */ (scratch);
	}

	/**
	 * @template T
	 * @param {T[]} scratch scratch array from `_acquireScratch`
	 * @param {number} count number of elements written
	 * @returns {T[]} exactly-sized copy of the first `count` entries
	 */
	_releaseScratch(scratch, count) {
		this._arrDepth--;
		return scratch.slice(0, count);
	}

	/**
	 * `_releaseScratch` into the tree: each entry written, as the list it makes.
	 * @param {(AnyNode | number | null)[]} scratch scratch array from `_acquireScratch`
	 * @param {number} count number of elements written
	 * @returns {number} the list
	 */
	_releaseScratchList(scratch, count) {
		this._arrDepth--;
		return this._treeListFrom(scratch, count);
	}

	/**
	 * @param {AnyNode | number | null | undefined} node a finished node, or one written already
	 * @returns {number} it in the tree, `0` for none
	 */
	_treeId(node) {
		if (node === null || node === undefined) return 0;
		if (typeof node !== "number" && node.type === "FunctionExpression") {
			return this._treeFunction(node, TreeType.FunctionExpression, node.end);
		}
		return typeof node === "number"
			? node
			: this._tree.addEstree(/** @type {EstreeSource} */ (node));
	}

	/**
	 * Marks a declaration whose attributes came after the legacy `assert` keyword.
	 * @param {number} id the declaration in the tree
	 * @param {TreeOf<ImportAttribute>[] & { [LEGACY_ASSERT_ATTRIBUTES]?: boolean }} attributes its attributes
	 * @returns {number} the declaration
	 */
	_markLegacyAssert(id, attributes) {
		if (attributes[LEGACY_ASSERT_ATTRIBUTES]) this._tree.markLegacyAssert(id);
		return id;
	}

	/**
	 * Writes a node ending at the last token into the tree, each field in its
	 * record's order: a node, one written already, a list or a value's slot.
	 * @template {AnyNodeType} T
	 * @param {TreeTypeCode<T>} type the node's `NodeType`, from `TreeType`
	 * @param {number} start where it starts
	 * @param {number} flags its `Flag` bits
	 * @param {AnyNode | number | null=} slot0 its record's first field
	 * @param {AnyNode | number | null=} slot1 the second
	 * @param {AnyNode | number | null=} slot2 the third
	 * @param {AnyNode | number | null=} slot3 the fourth, only a for statement's body
	 * @returns {TreeNode<T>} it, by its id
	 */
	_treeNode(type, start, flags, slot0, slot1, slot2, slot3) {
		// WHY: a child is mostly written already or absent, and a call costs
		// more than the test, so `_treeId` is called only for an object; a for
		// body is one when it is an import or export allowed everywhere.
		return this._tree.addNode(
			type,
			start,
			this.lastTokEnd,
			flags,
			typeof slot0 !== "object" || slot0 === null ? slot0 : this._treeId(slot0),
			typeof slot1 !== "object" || slot1 === null ? slot1 : this._treeId(slot1),
			typeof slot2 !== "object" || slot2 === null ? slot2 : this._treeId(slot2),
			typeof slot3 !== "object" || slot3 === null ? slot3 : this._treeId(slot3)
		);
	}

	/**
	 * A node the parse wrote into the tree, as the node it stands for.
	 * @template {AnyNodeType} T
	 * @param {TreeTypeCode<T>} type the node's `NodeType`, from `TreeType`
	 * @param {number} id its id
	 * @returns {TreeNode<T>} it, by its id
	 */
	_treeRef(type, id) {
		return /** @type {TreeNode<T>} */ (id);
	}

	/**
	 * `_treeNode` for a function or a sequence, ending elsewhere than the last
	 * token: its name and its list are written already, a body may be an object.
	 * @template {AnyNodeType} T
	 * @param {TreeTypeCode<T>} type the node's `NodeType`, from `TreeType`
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @param {number} flags its `Flag` bits
	 * @param {number | null} slot0 its record's first field
	 * @param {number=} slot1 the second
	 * @param {AnyNode | number=} slot2 the third
	 * @returns {TreeNode<T>} it, by its id
	 */
	_treeNodeAt(type, start, end, flags, slot0, slot1, slot2) {
		return this._tree.addNode(
			type,
			start,
			end,
			flags,
			slot0,
			slot1,
			typeof slot2 !== "object" ? slot2 : this._treeId(slot2)
		);
	}

	/**
	 * `adaptDirectivePrologue` over a body written into the tree.
	 * @param {number} node the program or function body
	 * @returns {void}
	 */
	_adaptTreeDirectives(node) {
		// directive prologues arrived with ES5
		if (this._ecmaVersion < 5) return;
		const tree = this._tree;
		const count = tree.fieldCount(Field.body, node);
		for (let i = 0; i < count; i++) {
			const statement = tree.field(i, Field.body, node);
			if (tree.type(statement) !== NodeType.ExpressionStatement) return;
			const expression = tree.field(0, Field.expression, statement);
			const quote = this.input.charCodeAt(tree.start(statement));
			if (
				tree.type(expression) !== NodeType.Literal ||
				typeof tree.value(expression) !== "string" ||
				// reject parenthesized strings
				(quote !== 34 && quote !== 39)
			) {
				return;
			}
			tree.setPart(
				Part.directive,
				statement,
				/** @type {string} */ (tree.textOf(Part.raw, expression)).slice(1, -1)
			);
		}
	}

	/**
	 * @param {AnyNode | number} node a node, or one written into the tree
	 * @returns {AnyNodeType} its ESTree type
	 */
	_typeOf(node) {
		return typeof node === "number"
			? this._treeTypeNames[this._tree._types[node]]
			: node.type;
	}

	/**
	 * @param {AnyNode | number} node a node, or one written into the tree
	 * @returns {number} where it starts
	 */
	_startOf(node) {
		return typeof node === "number" ? this._tree._starts[node] : node.start;
	}

	/**
	 * @param {AnyNode | number} node a node, or one written into the tree
	 * @returns {number} where it ends
	 */
	_endOf(node) {
		return this._tree._ends[/** @type {number} */ (node)];
	}

	/**
	 * @param {AnyNode | number} node an identifier, or one written into the tree
	 * @returns {string} its name
	 */
	_nameOf(node) {
		return this._tree.name(/** @type {number} */ (node));
	}

	/**
	 * @param {AnyNode | number} node a node, or one written into the tree
	 * @param {number} field the `Field` the child is held under, one every node of its type fills
	 * @returns {AnyNode | number} the child
	 */
	_childOf(node, field) {
		return this._tree.field(0, field, /** @type {number} */ (node));
	}

	/**
	 * `toAssignable` over a node written into the tree: an expression read
	 * as a pattern after all is retyped in place.
	 * @param {number} node the node
	 * @param {boolean=} isBinding whether it binds rather than assigns
	 * @param {RefDestructuringErrors=} refDestructuringErrors where deferred errors were recorded
	 * @returns {void}
	 */
	_toAssignableTree(node, isBinding, refDestructuringErrors) {
		const tree = this._tree;
		switch (tree.type(node)) {
			case NodeType.Identifier:
				if (this.inAsync && tree.name(node) === "await") {
					this.raise(
						tree.start(node),
						"Cannot use 'await' as identifier inside an async function"
					);
				}
				break;
			case NodeType.ObjectPattern:
			case NodeType.ArrayPattern:
			case NodeType.AssignmentPattern:
			case NodeType.RestElement:
				break;
			case NodeType.ObjectExpression: {
				tree.setType(node, NodeType.ObjectPattern);
				if (refDestructuringErrors) {
					this.checkPatternErrors(refDestructuringErrors, true);
				}
				const count = tree.fieldCount(Field.properties, node);
				for (let i = 0; i < count; i++) {
					const prop = tree.field(i, Field.properties, node);
					this._toAssignableTree(prop, isBinding);
					if (tree.type(prop) !== NodeType.RestElement) continue;
					// a rest property's target must not be a nested pattern
					const argument = tree.field(0, Field.argument, prop);
					const argumentType = tree.type(argument);
					if (
						argumentType === NodeType.ArrayPattern ||
						argumentType === NodeType.ObjectPattern
					) {
						this.raise(tree.start(argument), "Unexpected token");
					}
				}
				break;
			}
			case NodeType.Property:
				if (tree.textOf(Part.kind, node) !== "init") {
					this.raise(
						tree.start(tree.field(0, Field.key, node)),
						"Object pattern can't contain getter or setter"
					);
				}
				this._toAssignableTree(tree.field(0, Field.value, node), isBinding);
				break;
			case NodeType.ArrayExpression: {
				tree.setType(node, NodeType.ArrayPattern);
				if (refDestructuringErrors) {
					this.checkPatternErrors(refDestructuringErrors, true);
				}
				const count = tree.fieldCount(Field.elements, node);
				for (let i = 0; i < count; i++) {
					const element = tree.field(i, Field.elements, node);
					if (element !== 0) this._toAssignableTree(element, isBinding);
				}
				// ES2015 binds a rest element to a name only, as `toAssignableList`
				if (this._ecmaVersion === 6 && isBinding && count > 0) {
					const last = tree.field(count - 1, Field.elements, node);
					if (last !== 0 && tree.type(last) === NodeType.RestElement) {
						const argument = tree.field(0, Field.argument, last);
						if (tree.type(argument) !== NodeType.Identifier) {
							this.unexpected(tree.start(argument));
						}
					}
				}
				break;
			}
			case NodeType.SpreadElement: {
				tree.setType(node, NodeType.RestElement);
				const argument = tree.field(0, Field.argument, node);
				this._toAssignableTree(argument, isBinding);
				if (tree.type(argument) === NodeType.AssignmentPattern) {
					this.raise(
						tree.start(argument),
						"Rest elements cannot have a default value"
					);
				}
				break;
			}
			case NodeType.AssignmentExpression: {
				const left = tree.field(0, Field.left, node);
				if (tree.textOf(Part.operator, node) !== "=") {
					this.raise(
						tree.end(left),
						"Only '=' operator can be used for specifying default value."
					);
				}
				tree.setType(node, NodeType.AssignmentPattern);
				this._toAssignableTree(left, isBinding);
				break;
			}
			case NodeType.ParenthesizedExpression:
				this._toAssignableTree(
					tree.field(0, Field.expression, node),
					isBinding,
					refDestructuringErrors
				);
				break;
			case NodeType.ChainExpression:
				this.raiseRecoverable(
					tree.start(node),
					"Optional chaining cannot appear in left-hand side"
				);
				break;
			case NodeType.MemberExpression:
				if (!isBinding) break;
			// falls through
			default:
				this.raise(tree.start(node), "Assigning to rvalue");
		}
	}

	/**
	 * `checkLValPattern` over a node written into the tree.
	 * @param {number} node the target
	 * @param {number=} bindingType what kind of binding it introduces
	 * @param {ClashCheck=} checkClashes where duplicate parameter names are tracked
	 * @returns {void}
	 */
	_checkLValPatternTree(node, bindingType, checkClashes) {
		const tree = this._tree;
		const type = tree.type(node);
		const field =
			type === NodeType.ObjectPattern
				? Field.properties
				: type === NodeType.ArrayPattern
					? Field.elements
					: 0;
		if (field === 0) {
			// checkLValSimple reads a node written into the tree off it as well
			this.checkLValSimple(node, bindingType, checkClashes);
			return;
		}
		const count = tree.fieldCount(field, node);
		for (let i = 0; i < count; i++) {
			const item = tree.field(i, field, node);
			if (item !== 0) {
				this._checkLValInnerPatternTree(item, bindingType, checkClashes);
			}
		}
	}

	/**
	 * `checkLValInnerPattern` over a node written into the tree.
	 * @param {number} node the target
	 * @param {number=} bindingType what kind of binding it introduces
	 * @param {ClashCheck=} checkClashes where duplicate parameter names are tracked
	 * @returns {void}
	 */
	_checkLValInnerPatternTree(node, bindingType, checkClashes) {
		const tree = this._tree;
		switch (tree.type(node)) {
			case NodeType.Property:
				this._checkLValInnerPatternTree(
					tree.field(0, Field.value, node),
					bindingType,
					checkClashes
				);
				break;
			case NodeType.AssignmentPattern:
				patternDefaults++;
				this._checkLValPatternTree(
					tree.field(0, Field.left, node),
					bindingType,
					checkClashes
				);
				patternDefaults--;
				break;
			case NodeType.RestElement:
				this._checkLValPatternTree(
					tree.field(0, Field.argument, node),
					bindingType,
					checkClashes
				);
				break;
			default:
				this._checkLValPatternTree(node, bindingType, checkClashes);
		}
	}

	/**
	 * Writes a property the parser read into an object, its key and value too.
	 * @param {NodeOf<"Property">} prop the property, finished
	 * @returns {number} it, in the tree
	 */
	_treeProperty(prop) {
		const tree = this._tree;
		const value = prop.value;
		const id = tree.addNode(
			NodeType.Property,
			prop.start,
			prop.end,
			(prop.method ? Flag.method : 0) |
				(prop.shorthand ? Flag.shorthand : 0) |
				(prop.computed ? Flag.computed : 0),
			this._treeId(/** @type {AnyNode} */ (prop.key)),
			this._treeId(/** @type {AnyNode} */ (value)),
			tree.addValue(prop.kind)
		);
		// a method's function record was taken after the property's
		if (value instanceof FunctionNode) FUNCTION_RECORDS.depth--;
		PROPERTY_RECORDS.depth--;
		return id;
	}

	/**
	 * Writes a class element the parser read into a record, and frees the record.
	 * @param {AnyNode} element a method or a field, finished
	 * @returns {number} it, in the tree
	 */
	_treeClassElement(element) {
		const tree = this._tree;
		const target =
			/** @type {NodeLike & { type: string, static: boolean, computed: boolean, key: AnyNode | number, value: AnyNode | number | null, kind: string }} */ (
				element
			);
		const flags =
			(target.static ? Flag.static : 0) | (target.computed ? Flag.computed : 0);
		if (target.type === "MethodDefinition") {
			const id = tree.addNode(
				NodeType.MethodDefinition,
				target.start,
				target.end,
				flags,
				this._treeId(target.key),
				tree.addValue(target.kind),
				this._treeId(target.value)
			);
			// the method's function record was taken after the element's
			FUNCTION_RECORDS.depth--;
			METHOD_RECORDS.depth--;
			return id;
		}
		const id = tree.addNode(
			NodeType.PropertyDefinition,
			target.start,
			target.end,
			flags,
			this._treeId(target.key),
			this._treeId(target.value)
		);
		fieldDepth--;
		return id;
	}

	/**
	 * `isLocalVariableAccess` over a node that may stand as its id.
	 * @param {AnyNode | number} node the operand of `delete`
	 * @returns {boolean} whether it names a variable rather than a property
	 */
	_isLocalVariableAccess(node) {
		const type = this._typeOf(node);
		return (
			type === "Identifier" ||
			(type === "ParenthesizedExpression" &&
				this._isLocalVariableAccess(this._childOf(node, Field.expression)))
		);
	}

	/**
	 * `isPrivateFieldAccess` over a node that may stand as its id.
	 * @param {AnyNode | number} node the operand of `delete`
	 * @returns {boolean} whether it reads a private field
	 */
	_isPrivateFieldAccess(node) {
		const type = this._typeOf(node);
		if (type === "MemberExpression") {
			return (
				this._typeOf(this._childOf(node, Field.property)) ===
				"PrivateIdentifier"
			);
		}
		return (
			(type === "ChainExpression" || type === "ParenthesizedExpression") &&
			this._isPrivateFieldAccess(this._childOf(node, Field.expression))
		);
	}

	/**
	 * Writes a function the parser read into an object, its fields off it.
	 * @template {"FunctionDeclaration" | "FunctionExpression" | "ArrowFunctionExpression"} T
	 * @param {UnfinishedNode} node the function, its params and body read
	 * @param {TreeTypeCode<T>} type what it is, from `TreeType`
	 * @param {number} end where it ends
	 * @returns {TreeNode<T>} it, by its id
	 */
	_treeFunction(node, type, end) {
		const target =
			/** @type {NodeLike & { id: Identifier | null, params: (AnyNode | number | null)[], body: AnyNode | number, expression: boolean, generator: boolean, async: boolean }} */ (
				node
			);
		return this._treeNodeAt(
			type,
			target.start,
			end,
			(target.expression ? Flag.expression : 0) |
				(target.generator ? Flag.generator : 0) |
				(target.async ? Flag.async : 0),
			// a name `parseIdent` read is written already
			/** @type {number | null} */ (target.id),
			this._treeListOf(target.params),
			target.body
		);
	}

	/**
	 * @param {AnyNode | number} node a literal, or one written into the tree
	 * @returns {TreeValue | undefined} its value
	 */
	_valueOf(node) {
		return this._tree.value(/** @type {number} */ (node));
	}

	/**
	 * A key's name, as acorn reads one to compare it.
	 * @param {AnyNode | number} key an identifier or a literal, or one written into the tree
	 * @returns {string} an identifier's name or a literal's value as text
	 */
	_keyText(key) {
		return this._typeOf(key) === "Identifier"
			? this._nameOf(key)
			: String(this._valueOf(key));
	}

	/**
	 * Mirror of acorn's module-level `checkKeyName`, for a key in the tree too.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {Node & { computed?: boolean, key?: AnyNode | number | null }} node a class element
	 * @param {string} name the name checked
	 * @returns {boolean} whether the element's non-computed key spells `name`
	 */
	_keyNamed(node, name) {
		if (node.computed) return false;
		const key = /** @type {AnyNode | number} */ (node.key);
		const type = this._typeOf(key);
		return (
			(type === "Identifier" && this._nameOf(key) === name) ||
			(type === "Literal" && this._valueOf(key) === name)
		);
	}

	/**
	 * An identifier standing for another's name, as a shorthand property's
	 * value copies its key and a specifier without `as` its name.
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @param {string} name its name
	 * @returns {TreeOf<Identifier>} the identifier, written into the tree when there is one
	 */
	_identifierAt(start, end, name) {
		return this._treeRef(
			TreeType.Identifier,
			this._tree.addValueNode(NodeType.Identifier, start, end, name)
		);
	}

	/**
	 * A second node for a module export name, as one read once stands as both
	 * a specifier's local and its exported or imported name.
	 * @param {ModuleExportName | number} name the name, written into the tree
	 * @returns {TreeOf<ModuleExportName>} its copy, written into the tree
	 */
	_copyExportName(name) {
		const tree = this._tree;
		const id = /** @type {number} */ (name);
		if (tree._types[id] === NodeType.Identifier) {
			return this._treeRef(
				TreeType.Identifier,
				tree.addValueNode(
					NodeType.Identifier,
					tree._starts[id],
					tree._ends[id],
					tree.name(id)
				)
			);
		}
		return /** @type {TreeOf<NodeOf<"Literal"> & { value: string }>} */ (
			this._treeRef(
				TreeType.Literal,
				tree.addLiteralNode(
					tree._starts[id],
					tree._ends[id],
					/** @type {string} */ (tree.value(id)),
					/** @type {string} */ (tree.textOf(Part.raw, id))
				)
			)
		);
	}

	/**
	 * Takes back a key read before a modifier turned out to precede it, an
	 * identifier and the last node written: the tree reads as if it never was.
	 * @param {AnyNode | number | null} key the key
	 * @returns {void}
	 */
	_dropKey(key) {
		this._tree._dropLast(/** @type {number} */ (key));
	}

	/**
	 * @param {TokenType} type `null`, `true` or `false`, the current token
	 * @returns {Expression} the literal, written into the tree
	 */
	_treeKeywordLiteral(type) {
		const start = this.start;
		this.next();
		const tree = this._tree;
		return /** @type {Expression} */ (
			this._treeNode(
				TreeType.Literal,
				start,
				0,
				tree.addValue(type === tokTypes._null ? null : type === tokTypes._true),
				tree.addValue(type.keyword)
			)
		);
	}

	/**
	 * @param {(AnyNode | number | null)[]} items a list's items
	 * @returns {number} the list
	 */
	_treeListOf(items) {
		return this._treeListFrom(items, items.length);
	}

	/**
	 * Writes a list into the tree, each item an id or a node `_treeId` writes.
	 * @param {(AnyNode | number | null)[]} items the items
	 * @param {number} count how many of them the list holds
	 * @returns {number} the list
	 */
	_treeListFrom(items, count) {
		const tree = this._tree;
		const list = tree._openList(count);
		const start = tree._listStarts[list];
		for (let i = 0; i < count; i++) {
			const item = items[i];
			// Read before the column is: `_treeId` may write lists of its own,
			// replacing it with a longer copy.
			const id = typeof item === "number" ? item : this._treeId(item);
			tree._listItems[start + i] = id;
		}
		return list;
	}

	// ----- owned acorn utility layer: exact copies, so a parse runs no acorn
	// code; what remains is the class relationship, tables and cold delegations -----

	/**
	 * @param {TokenType} type the token type to consume
	 * @returns {boolean} whether it was consumed
	 */
	eat(type) {
		if (this.type !== type) return false;
		// next() inlined: one interpreted call a consumed token fewer
		if (this.containsEsc && type.keyword) {
			this.raiseRecoverable(
				this.start,
				`Escape sequence in keyword ${type.keyword}`
			);
		}
		const onTokenRead = this._onTokenRead;
		if (onTokenRead !== null) onTokenRead(this);
		this.lastTokEnd = this.end;
		this.lastTokStart = this.start;
		this.nextToken();
		return true;
	}

	/**
	 * @param {TokenType} type the token type that must follow
	 * @returns {void}
	 */
	expect(type) {
		if (this.type !== type) this.unexpected();
		// next() inlined, as in `eat`
		if (this.containsEsc && type.keyword) {
			this.raiseRecoverable(
				this.start,
				`Escape sequence in keyword ${type.keyword}`
			);
		}
		const onTokenRead = this._onTokenRead;
		if (onTokenRead !== null) onTokenRead(this);
		this.lastTokEnd = this.end;
		this.lastTokStart = this.start;
		this.nextToken();
	}

	/** @returns {void} */
	semicolon() {
		if (!this.eat(tokTypes.semi) && !this.insertSemicolon()) this.unexpected();
	}

	/** @returns {boolean | undefined} whether one was inserted */
	insertSemicolon() {
		if (this.canInsertSemicolon()) {
			const onInsertedSemicolon =
				/** @type {Options & { onInsertedSemicolon?: (pos: number, loc?: Position | null) => void }} */ (
					this.options
				).onInsertedSemicolon;
			// webpack's tokenizer tracks no positions, so none is reported
			if (onInsertedSemicolon) onInsertedSemicolon(this.lastTokEnd);
			return true;
		}
	}

	/**
	 * @param {string} name the contextual keyword
	 * @returns {boolean} whether the current token is that keyword
	 */
	isContextual(name) {
		return (
			this.type === tokTypes.name && this.value === name && !this.containsEsc
		);
	}

	/**
	 * @param {string} name the contextual keyword
	 * @returns {boolean} whether it was consumed
	 */
	eatContextual(name) {
		if (!this.isContextual(name)) return false;
		this.next();
		return true;
	}

	/**
	 * @param {string} name the contextual keyword that must follow
	 * @returns {void}
	 */
	expectContextual(name) {
		if (!this.eatContextual(name)) this.unexpected();
	}

	/**
	 * @param {DestructuringErrors} refDestructuringErrors what the expression parser recorded
	 * @param {boolean=} isAssign whether the target is an assignment
	 * @returns {void}
	 */
	checkPatternErrors(refDestructuringErrors, isAssign) {
		if (refDestructuringErrors.trailingComma > -1) {
			this.raiseRecoverable(
				refDestructuringErrors.trailingComma,
				"Comma is not permitted after the rest element"
			);
		}
		const parens = isAssign
			? refDestructuringErrors.parenthesizedAssign
			: refDestructuringErrors.parenthesizedBind;
		if (parens > -1) {
			this.raiseRecoverable(
				parens,
				isAssign ? "Assigning to rvalue" : "Parenthesized pattern"
			);
		}
	}

	/** @returns {void} */
	checkYieldAwaitInDefaultParams() {
		if (this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos)) {
			this.raise(this.yieldPos, "Yield expression cannot be a default value");
		}
		if (this.awaitPos) {
			this.raise(this.awaitPos, "Await expression cannot be a default value");
		}
	}

	/**
	 * @param {Expression | ParenthesizedExpression} expr the expression to test
	 * @returns {boolean} whether it may be assigned to without destructuring
	 */
	isSimpleAssignTarget(expr) {
		const type = this._typeOf(expr);
		if (type === "ParenthesizedExpression") {
			return this.isSimpleAssignTarget(
				/** @type {Expression} */ (this._childOf(expr, Field.expression))
			);
		}
		return type === "Identifier" || type === "MemberExpression";
	}

	/** @returns {Expression} the parenthesized expression */
	// ----- TypeScript: skipped as Node.js's type stripping removes it -----

	/**
	 * Run one of the type reader's entry points from the current token, put
	 * the tokenizer back after it and raise syntax Node.js refuses to strip.
	 * @param {(this: WebpackParser, pos: number, arg: boolean) => number} read the entry point
	 * @param {boolean=} arg its second argument
	 * @returns {number} what it returned, -1 where the tokens do not read
	 */
	_tsScan(read, arg) {
		// what it reads reports no token or comment, nor its errors to a callback;
		// the state is saved in locals, as a parse scans thousands of times
		const pos = this.pos;
		const start = this.start;
		const end = this.end;
		const type = this.type;
		const value = this.value;
		const lastTokEnd = this.lastTokEnd;
		const lastTokStart = this.lastTokStart;
		const exprAllowed = this.exprAllowed;
		const newlineBefore = this._newlineBefore;
		const wordKind = this._wordKind;
		const containsEsc = this.containsEsc;
		const context = this.context;
		const contextLength = context.length;
		for (let i = 0; i < contextLength; i++) tsScanContext[i] = context[i];
		const lazyComments = this._lazyComments;
		const options = /** @type {ParserInternals} */ (this).options;
		const onComment = options.onComment;
		const onTokenRead = this._onTokenRead;
		const parsing = programParsing;
		this._lazyComments = undefined;
		options.onComment = null;
		this._onTokenRead = null;
		programParsing = false;
		this._tsMarkCount = 0;
		let result = -1;
		/** @type {ThrownValue} */
		let failure;
		try {
			result = read.call(this, start, arg === true);
		} catch (error) {
			if (error === NOT_A_TYPE || error instanceof SyntaxError) {
				this._tsFailAt = Math.max(this.start, start);
			} else {
				failure = error;
			}
		}
		this.pos = pos;
		this.start = start;
		this.end = end;
		this.type = type;
		this.value = value;
		this.lastTokEnd = lastTokEnd;
		this.lastTokStart = lastTokStart;
		this.exprAllowed = exprAllowed;
		this._newlineBefore = newlineBefore;
		this._wordKind = wordKind;
		this.containsEsc = containsEsc;
		context.length = contextLength;
		for (let i = 0; i < contextLength; i++) context[i] = tsScanContext[i];
		this._lazyComments = lazyComments;
		options.onComment = onComment;
		this._onTokenRead = onTokenRead;
		programParsing = parsing;
		if (failure === undefined) return result;
		if (failure instanceof TypeScriptSyntaxError) {
			this.raise(
				failure.pos,
				failure.unsupported
					? `TypeScript ${failure.message} is not supported in strip-only mode`
					: failure.message
			);
		}
		throw failure;
	}

	/**
	 * Run a reader inside another, turning a mismatch into -1, as `_tsScan`
	 * does; the tokenizer is left where the reader stopped.
	 * @param {(this: WebpackParser) => number} read the reader
	 * @returns {number} what it returned, -1 where the tokens do not read
	 */
	_tsRun(read) {
		const start = this.start;
		try {
			return read.call(this);
		} catch (error) {
			if (error === NOT_A_TYPE || error instanceof SyntaxError) {
				this._tsFailAt = Math.max(this.start, start);
				return -1;
			}
			throw error;
		}
	}

	/**
	 * Save the tokenizer's state on the mark stack, without allocating: a
	 * parse looks ahead thousands of times. A mark stays valid until `_tsReset`
	 * goes back past it or the scan ends.
	 * @returns {number} the mark
	 */
	_tsMark() {
		const numbers = tsMarkNumbers;
		const contexts = tsMarkContexts;
		const context = this.context;
		const mark = this._tsMarkCount;
		const at = mark * TS_MARK_SIZE;
		const contextStart = mark === 0 ? 0 : numbers[at - 2] + numbers[at - 1];
		const contextLength = context.length;
		numbers[at] = this.pos;
		numbers[at + 1] = this.start;
		numbers[at + 2] = this.end;
		numbers[at + 3] = this.lastTokEnd;
		numbers[at + 4] = this.lastTokStart;
		numbers[at + 5] = this._newlineBefore;
		numbers[at + 6] = /** @type {number} */ (this._wordKind);
		numbers[at + 7] = (this.exprAllowed ? 1 : 0) | (this.containsEsc ? 2 : 0);
		numbers[at + 8] = contextStart;
		numbers[at + 9] = contextLength;
		tsMarkTypes[mark] = this.type;
		tsMarkValues[mark] = this.value;
		for (let i = 0; i < contextLength; i++) {
			contexts[contextStart + i] = context[i];
		}
		this._tsMarkCount = mark + 1;
		return mark;
	}

	/**
	 * Put the tokenizer back to a mark; marks taken after it are dropped.
	 * @param {number} mark what `_tsMark` returned
	 * @returns {void}
	 */
	_tsReset(mark) {
		const numbers = tsMarkNumbers;
		const contexts = tsMarkContexts;
		const at = mark * TS_MARK_SIZE;
		this.pos = numbers[at];
		this.start = numbers[at + 1];
		this.end = numbers[at + 2];
		this.lastTokEnd = numbers[at + 3];
		this.lastTokStart = numbers[at + 4];
		this._newlineBefore = /** @type {0 | 1 | 2} */ (numbers[at + 5]);
		this._wordKind = numbers[at + 6];
		const flags = numbers[at + 7];
		this.exprAllowed = (flags & 1) !== 0;
		this.containsEsc = (flags & 2) !== 0;
		this.type = tsMarkTypes[mark];
		this.value = tsMarkValues[mark];
		// in place: the parser holds the array
		const context = this.context;
		const contextStart = numbers[at + 8];
		const contextLength = numbers[at + 9];
		context.length = contextLength;
		for (let i = 0; i < contextLength; i++) {
			context[i] = contexts[contextStart + i];
		}
		this._tsMarkCount = mark + 1;
	}

	/**
	 * @param {TokenType} type the token that must come
	 * @returns {void}
	 */
	_tsExpect(type) {
		if (this.type !== type) throw NOT_A_TYPE;
		this.next();
	}

	/**
	 * @param {string} name a contextual keyword
	 * @returns {boolean} whether the current token is it
	 */
	_tsIsWord(name) {
		return this.type === tokTypes.name && this.value === name;
	}

	/** @returns {boolean} whether the current token is a name or a keyword */
	_tsIsAnyWord() {
		const type = this.type;
		return type === tokTypes.name || type.keyword !== undefined;
	}

	/** @returns {boolean} whether a line terminator precedes the current token */
	_tsNewlineBefore() {
		const input = this.input;
		for (let i = this.lastTokEnd, end = this.start; i < end; i++) {
			const ch = input.charCodeAt(i);
			if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Read a `>` closing type arguments or parameters, splitting `>>`, `>=`
	 * and the like, which the tokenizer reads as one token.
	 * @returns {void}
	 */
	_tsReadCloseAngle() {
		// a `/` after a JSX tag's type arguments closes the tag
		if (this._jsxInTag) this.exprAllowed = false;
		if (this.type === tokTypes.relational && this.value === ">") {
			this.next();
			return;
		}
		const start = this.start;
		if (
			this.input.charCodeAt(start) !== 62 ||
			(this.type !== tokTypes.relational &&
				this.type !== tokTypes.bitShift &&
				this.type !== tokTypes.assign)
		) {
			throw NOT_A_TYPE;
		}
		this.lastTokStart = start;
		this.lastTokEnd = start + 1;
		this.pos = start + 1;
		this.type = tokTypes.relational;
		this.nextToken();
	}

	/**
	 * Read a bracketed run of tokens, from its opening token to the matching
	 * closing one.
	 * @param {boolean=} stay whether to stop at the closing token, not past it
	 * @returns {void}
	 */
	_tsReadBalanced(stay) {
		let depth = 0;
		// whether an operand may start at the current token
		let operand = false;
		do {
			const type = this.type;
			if (operand && this._jsx && this._tsIsLessThan() && this._jsxSkip()) {
				operand = false;
				continue;
			}
			if (
				type === tokTypes.parenL ||
				type === tokTypes.bracketL ||
				type === tokTypes.braceL ||
				type === tokTypes.dollarBraceL
			) {
				depth++;
			} else if (
				type === tokTypes.parenR ||
				type === tokTypes.bracketR ||
				type === tokTypes.braceR
			) {
				depth--;
			} else if (type === tokTypes.eof) {
				throw NOT_A_TYPE;
			}
			if (stay && depth === 0) return;
			operand = this._jsxOperandFollows(operand);
			this.next();
		} while (depth > 0);
	}

	/**
	 * Read an expression as tokens, up to a token at its own depth that
	 * cannot continue it, for an initializer a declaration only states.
	 * @param {boolean=} enclosed whether a bracket around it ends it, so no line break does
	 * @returns {void}
	 */
	_tsReadExpressionTokens(enclosed) {
		// whether an operand has to follow, on a later line too
		let open = true;
		for (;;) {
			const type = this.type;
			if (
				type === tokTypes.comma ||
				type === tokTypes.semi ||
				type === tokTypes.parenR ||
				type === tokTypes.bracketR ||
				type === tokTypes.braceR ||
				type === tokTypes.eof ||
				(!open && !enclosed && this._tsNewlineBefore())
			) {
				return;
			}
			const operand = open;
			open = false;
			if (operand && this._jsx && this._tsIsLessThan() && this._jsxSkip()) {
				continue;
			}
			if (
				type === tokTypes.parenL ||
				type === tokTypes.bracketL ||
				type === tokTypes.braceL ||
				type === tokTypes.dollarBraceL
			) {
				this._tsReadBalanced();
			} else {
				open = this._jsxOperandFollows(operand);
				this.next();
			}
		}
	}

	/** @returns {void} */
	_tsReadSemicolon() {
		if (this.type === tokTypes.semi) this.next();
	}

	// ----- TypeScript types -----

	/**
	 * Read a type, TypeScript's `parseType`.
	 * @param {boolean} noConditional whether `extends` ends it rather than opening a conditional type
	 * @returns {void}
	 */
	_tsReadType(noConditional) {
		if (this._tsFunctionTypeStarts()) {
			this._tsReadFunctionType();
			return;
		}
		this._tsReadUnion(noConditional);
		if (
			!noConditional &&
			this.type === tokTypes._extends &&
			!this._tsNewlineBefore()
		) {
			this.next();
			this._tsReadType(true);
			this._tsExpect(tokTypes.question);
			this._tsReadType(false);
			this._tsExpect(tokTypes.colon);
			this._tsReadType(false);
		}
	}

	/** @returns {boolean} whether a function or constructor type starts here */
	_tsFunctionTypeStarts() {
		if (this._tsIsLessThan() || this.type === tokTypes._new) return true;
		if (this._tsIsWord("abstract")) {
			const mark = this._tsMark();
			this.next();
			const isNew = this.type === tokTypes._new;
			this._tsReset(mark);
			return isNew;
		}
		if (this.type !== tokTypes.parenL) return false;
		// TypeScript's `isUnambiguouslyStartOfFunctionType`: what opens the
		// parentheses tells parameters from a parenthesized type
		const mark = this._tsMark();
		try {
			this.next();
			if (this.type === tokTypes.parenR || this.type === tokTypes.ellipsis) {
				return true;
			}
			if (this.type === tokTypes._this) this.next();
			else this._tsReadBindingTarget();
			if (
				this.type === tokTypes.colon ||
				this.type === tokTypes.comma ||
				this.type === tokTypes.question ||
				this.type === tokTypes.eq
			) {
				return true;
			}
			if (this.type !== tokTypes.parenR) return false;
			this.next();
			return this.type === tokTypes.arrow;
		} catch (error) {
			if (error === NOT_A_TYPE || error instanceof SyntaxError) return false;
			throw error;
		} finally {
			this._tsReset(mark);
		}
	}

	/**
	 * A name or a pattern of names, as a parameter is: `({ a: true })` and
	 * `(void)` are types in parentheses instead.
	 * @returns {void}
	 */
	_tsReadBindingTarget() {
		if (this.type === tokTypes.name) {
			this.next();
			return;
		}
		const isArray = this.type === tokTypes.bracketL;
		if (!isArray && this.type !== tokTypes.braceL) throw NOT_A_TYPE;
		const close = isArray ? tokTypes.bracketR : tokTypes.braceR;
		this.next();
		while (this.type !== close) {
			if (isArray && this.type === tokTypes.comma) {
				this.next();
				continue;
			}
			if (this.type === tokTypes.ellipsis) {
				this.next();
				this._tsReadBindingTarget();
			} else if (isArray) {
				this._tsReadBindingTarget();
			} else {
				const isName = this.type === tokTypes.name;
				if (this.type === tokTypes.bracketL) {
					this._tsReadBalanced();
				} else if (
					this._tsIsAnyWord() ||
					this.type === tokTypes.string ||
					this.type === tokTypes.num
				) {
					this.next();
				} else {
					throw NOT_A_TYPE;
				}
				if (this.type === tokTypes.colon) {
					this.next();
					this._tsReadBindingTarget();
				} else if (!isName) {
					throw NOT_A_TYPE;
				}
			}
			if (this.type === tokTypes.eq) {
				this.next();
				this._tsReadExpressionTokens(true);
			}
			if (this.type === tokTypes.comma) this.next();
			else if (this.type !== close) throw NOT_A_TYPE;
		}
		this.next();
	}

	/** @returns {void} */
	_tsReadFunctionType() {
		if (this._tsIsWord("abstract")) this.next();
		if (this.type === tokTypes._new) this.next();
		if (this._tsIsLessThan()) this._tsReadTypeParameters();
		if (this.type !== tokTypes.parenL) throw NOT_A_TYPE;
		this._tsReadBalanced();
		this._tsExpect(tokTypes.arrow);
		this._tsReadReturnType();
	}

	/**
	 * A return type, which may be a type predicate (`x is T`, `asserts x`).
	 * @returns {void}
	 */
	_tsReadReturnType() {
		if (this._tsIsWord("asserts")) {
			const mark = this._tsMark();
			this.next();
			if (
				(this.type === tokTypes.name || this.type === tokTypes._this) &&
				// `asserts is T` is about a parameter named `asserts`
				!this._tsIsWord("is") &&
				!this._tsNewlineBefore()
			) {
				this.next();
				if (this._tsIsWord("is")) {
					this.next();
					this._tsReadType(false);
				}
				return;
			}
			this._tsReset(mark);
		}
		if (this.type === tokTypes.name || this.type === tokTypes._this) {
			const mark = this._tsMark();
			this.next();
			if (this._tsIsWord("is") && !this._tsNewlineBefore()) {
				this.next();
				this._tsReadType(false);
				return;
			}
			this._tsReset(mark);
		}
		this._tsReadType(false);
	}

	/**
	 * @param {boolean} noConditional whether `extends` ends the type
	 * @returns {void}
	 */
	_tsReadUnion(noConditional) {
		if (this.type === tokTypes.bitwiseOR) this.next();
		this._tsReadIntersection(noConditional);
		while (this.type === tokTypes.bitwiseOR) {
			this.next();
			this._tsReadIntersection(noConditional);
		}
	}

	/**
	 * @param {boolean} noConditional whether `extends` ends the type
	 * @returns {void}
	 */
	_tsReadIntersection(noConditional) {
		if (this.type === tokTypes.bitwiseAND) this.next();
		this._tsReadTypeOperator(noConditional);
		while (this.type === tokTypes.bitwiseAND) {
			this.next();
			this._tsReadTypeOperator(noConditional);
		}
	}

	/**
	 * @param {boolean} noConditional whether `extends` ends the type
	 * @returns {void}
	 */
	_tsReadTypeOperator(noConditional) {
		if (this.type === tokTypes.name) {
			const word = this.value;
			if (word === "keyof" || word === "unique" || word === "readonly") {
				this.next();
				this._tsReadTypeOperator(noConditional);
				return;
			}
			if (word === "infer") {
				this.next();
				if (!this._tsIsAnyWord()) throw NOT_A_TYPE;
				this.next();
				if (this.type === tokTypes._extends) {
					// a constraint, unless the `extends` opens a conditional type
					const mark = this._tsMark();
					this.next();
					this._tsReadType(true);
					if (noConditional || this.type !== tokTypes.question) return;
					this._tsReset(mark);
				}
				return;
			}
		}
		this._tsReadPrimaryType();
		while (this.type === tokTypes.bracketL && !this._tsNewlineBefore()) {
			this.next();
			if (this.type === tokTypes.bracketR) {
				this.next();
			} else {
				this._tsReadType(false);
				this._tsExpect(tokTypes.bracketR);
			}
		}
	}

	/** @returns {void} */
	_tsReadPrimaryType() {
		const type = this.type;
		if (type === tokTypes.string || type === tokTypes.num) {
			this.next();
		} else if (type === tokTypes.plusMin && this.value === "-") {
			this.next();
			this._tsExpect(tokTypes.num);
		} else if (type === tokTypes.backQuote) {
			this._tsReadTemplateType();
		} else if (type === tokTypes.parenL) {
			this.next();
			this._tsReadType(false);
			this._tsExpect(tokTypes.parenR);
		} else if (type === tokTypes.bracketL) {
			this._tsReadTupleType();
		} else if (type === tokTypes.braceL) {
			this._tsReadObjectType();
		} else if (type === tokTypes._typeof) {
			this.next();
			if (this.type === tokTypes._import) {
				this._tsReadImportType();
			} else {
				this._tsReadEntityName();
				if (this._tsIsLessThan() && !this._tsNewlineBefore()) {
					this._tsReadTypeArguments();
				}
			}
		} else if (type === tokTypes._import) {
			this._tsReadImportType();
		} else if (type === tokTypes._this) {
			this.next();
			if (this._tsIsWord("is") && !this._tsNewlineBefore()) {
				this.next();
				this._tsReadType(false);
			}
		} else if (type === tokTypes.name || type.keyword !== undefined) {
			const word = this.value;
			const end = this.end;
			this._tsReadEntityName();
			if (
				this._tsIsTypeArgumentsStart() &&
				!this._tsNewlineBefore() &&
				(this.lastTokEnd !== end ||
					(word !== "any" &&
						word !== "bigint" &&
						word !== "boolean" &&
						word !== "false" &&
						word !== "never" &&
						word !== "null" &&
						word !== "number" &&
						word !== "object" &&
						word !== "string" &&
						word !== "symbol" &&
						word !== "true" &&
						word !== "undefined" &&
						word !== "unknown" &&
						word !== "void"))
			) {
				this._tsReadTypeArguments();
			}
		} else {
			throw NOT_A_TYPE;
		}
	}

	/**
	 * A name, perhaps qualified (`A.B.C`).
	 * @returns {void}
	 */
	_tsReadEntityName() {
		if (!this._tsIsAnyWord()) throw NOT_A_TYPE;
		this.next();
		while (this.type === tokTypes.dot) {
			this.next();
			if (!this._tsIsAnyWord() && this.type !== tokTypes.privateId) {
				throw NOT_A_TYPE;
			}
			this.next();
		}
	}

	/** @returns {void} */
	_tsReadImportType() {
		this.next();
		this._tsExpect(tokTypes.parenL);
		this._tsExpect(tokTypes.string);
		if (this.type === tokTypes.comma) {
			this.next();
			if (this.type === tokTypes.braceL) this._tsReadBalanced();
			if (this.type === tokTypes.comma) this.next();
		}
		this._tsExpect(tokTypes.parenR);
		while (this.type === tokTypes.dot) {
			this.next();
			if (!this._tsIsAnyWord()) throw NOT_A_TYPE;
			this.next();
		}
		if (this._tsIsTypeArgumentsStart() && !this._tsNewlineBefore()) {
			this._tsReadTypeArguments();
		}
	}

	/** @returns {void} */
	_tsReadTemplateType() {
		this.next();
		for (;;) {
			const type = this.type;
			if (type === tokTypes.template || type === tokTypes.invalidTemplate) {
				this.next();
			} else if (type === tokTypes.dollarBraceL) {
				this.next();
				this._tsReadType(false);
				if (this.type !== tokTypes.braceR) throw NOT_A_TYPE;
				this.next();
			} else if (type === tokTypes.backQuote) {
				this.next();
				return;
			} else {
				throw NOT_A_TYPE;
			}
		}
	}

	/** @returns {boolean} whether the current word names a tuple member, `name:` or `name?:` */
	_tsIsNamedTupleMember() {
		if (!this._tsIsAnyWord()) return false;
		const input = this.input;
		let pos = this._scanGap(this.end);
		if (input.charCodeAt(pos) === 63) pos = this._scanGap(pos + 1);
		return input.charCodeAt(pos) === 58;
	}

	/** @returns {void} */
	_tsReadTupleType() {
		this.next();
		while (this.type !== tokTypes.bracketR) {
			if (this.type === tokTypes.ellipsis) this.next();
			if (this._tsIsNamedTupleMember()) {
				this.next();
				if (this.type === tokTypes.question) this.next();
				this._tsExpect(tokTypes.colon);
			}
			this._tsReadType(false);
			if (this.type === tokTypes.question) this.next();
			if (this.type !== tokTypes.comma) break;
			this.next();
		}
		this._tsExpect(tokTypes.bracketR);
	}

	/** @returns {void} */
	_tsReadObjectType() {
		this.next();
		if (this._tsReadMappedType()) return;
		while (this.type !== tokTypes.braceR) {
			this._tsReadTypeMember();
			if (this.type === tokTypes.comma || this.type === tokTypes.semi) {
				this.next();
			}
		}
		this.next();
	}

	/**
	 * A mapped type's body after its `{`: `[K in T as U]?: V }`.
	 * @returns {boolean} whether it was one, read to its `}`
	 */
	_tsReadMappedType() {
		const mark = this._tsMark();
		if (this.type === tokTypes.plusMin) this.next();
		if (this._tsIsWord("readonly")) this.next();
		if (this.type === tokTypes.bracketL) {
			this.next();
			if (this.type === tokTypes.name) {
				this.next();
				if (this.type === tokTypes._in) {
					this.next();
					this._tsReadType(false);
					if (this._tsIsWord("as")) {
						this.next();
						this._tsReadType(false);
					}
					this._tsExpect(tokTypes.bracketR);
					if (this.type === tokTypes.plusMin) this.next();
					if (this.type === tokTypes.question) this.next();
					if (this.type === tokTypes.colon) {
						this.next();
						this._tsReadType(false);
					}
					if (this.type === tokTypes.semi || this.type === tokTypes.comma) {
						this.next();
					}
					this._tsExpect(tokTypes.braceR);
					return true;
				}
			}
		}
		this._tsReset(mark);
		return false;
	}

	/** @returns {boolean} whether a name or a string follows the current token */
	_tsFollowedByName() {
		const mark = this._tsMark();
		this.next();
		const type = this.type;
		this._tsReset(mark);
		return type === tokTypes.name || type === tokTypes.string;
	}

	/**
	 * @param {boolean=} isStatic whether the modifier is `static`, which a line break may follow
	 * @returns {boolean} whether the token after a modifier lets it modify
	 */
	_tsCanFollowModifier(isStatic) {
		const type = this.type;
		return (
			(isStatic || !this._tsNewlineBefore()) &&
			(type === tokTypes.name ||
				type.keyword !== undefined ||
				type === tokTypes.string ||
				type === tokTypes.num ||
				type === tokTypes.privateId ||
				type === tokTypes.bracketL ||
				type === tokTypes.star)
		);
	}

	/** @returns {void} */
	_tsReadTypeMember() {
		if (this._tsIsLessThan() || this.type === tokTypes.parenL) {
			this._tsReadSignature();
			return;
		}
		if (this.type === tokTypes._new) {
			const mark = this._tsMark();
			this.next();
			if (this._tsIsLessThan() || this.type === tokTypes.parenL) {
				this._tsReadSignature();
				return;
			}
			this._tsReset(mark);
		}
		while (
			this.type === tokTypes.name &&
			MEMBER_MODIFIERS.has(/** @type {string} */ (this.value))
		) {
			const mark = this._tsMark();
			this.next();
			if (!this._tsCanFollowModifier()) {
				this._tsReset(mark);
				break;
			}
		}
		if (this.type === tokTypes.bracketL) {
			if (this._tsReadIndexSignature()) return;
			this._tsReadBalanced();
		} else if (
			this._tsIsAnyWord() ||
			this.type === tokTypes.string ||
			this.type === tokTypes.num ||
			this.type === tokTypes.privateId
		) {
			this.next();
		} else {
			throw NOT_A_TYPE;
		}
		if (this.type === tokTypes.question) this.next();
		if (this._tsIsLessThan() || this.type === tokTypes.parenL) {
			this._tsReadSignature();
		} else if (this.type === tokTypes.colon) {
			this.next();
			this._tsReadType(false);
		}
	}

	/**
	 * An index signature from its `[`: `[key: string]: T`.
	 * @returns {boolean} whether it was one, read to its type's end
	 */
	_tsReadIndexSignature() {
		const mark = this._tsMark();
		this.next();
		if (this._tsIsAnyWord()) {
			this.next();
			if (this.type === tokTypes.colon) {
				this.next();
				this._tsReadType(false);
				this._tsExpect(tokTypes.bracketR);
				if (this.type === tokTypes.colon) {
					this.next();
					this._tsReadType(false);
				}
				return true;
			}
		}
		this._tsReset(mark);
		return false;
	}

	/**
	 * A call, construct or method signature from its type parameters or `(`.
	 * @returns {void}
	 */
	_tsReadSignature() {
		if (this._tsIsLessThan()) this._tsReadTypeParameters();
		if (this.type !== tokTypes.parenL) throw NOT_A_TYPE;
		this._tsReadBalanced();
		if (this.type === tokTypes.colon) {
			this.next();
			this._tsReadReturnType();
		}
	}

	/**
	 * @param {boolean=} standalone whether only a `>` of its own closes them, as after an expression, where `>=` or `>>` is an operator
	 * @returns {void}
	 */
	_tsReadTypeArguments(standalone) {
		if (this.type === tokTypes.bitShift && this.value === "<<") {
			this.lastTokStart = this.start;
			this.lastTokEnd = this.start + 1;
			this.pos = this.start + 1;
			this.type = tokTypes.relational;
			this.nextToken();
		} else {
			this.next();
		}
		if (this.input.charCodeAt(this.start) !== 62) {
			this._tsReadType(false);
			while (this.type === tokTypes.comma) {
				this.next();
				if (this.input.charCodeAt(this.start) === 62) break;
				this._tsReadType(false);
			}
		}
		if (
			standalone &&
			!(this.type === tokTypes.relational && this.value === ">")
		) {
			throw NOT_A_TYPE;
		}
		// `f<T> / x` divides
		if (standalone) this.exprAllowed = false;
		this._tsReadCloseAngle();
	}

	/** @returns {void} */
	_tsReadTypeParameters() {
		this.next();
		while (this.input.charCodeAt(this.start) !== 62) {
			while (
				this.type === tokTypes._in ||
				this.type === tokTypes._const ||
				this._tsIsWord("out")
			) {
				const mark = this._tsMark();
				this.next();
				if (
					this.type !== tokTypes.name &&
					this.type !== tokTypes._in &&
					this.type !== tokTypes._const
				) {
					this._tsReset(mark);
					break;
				}
			}
			if (!this._tsIsAnyWord()) throw NOT_A_TYPE;
			this.next();
			if (this.type === tokTypes._extends) {
				this.next();
				this._tsReadType(false);
			}
			if (this.type === tokTypes.eq) {
				this.next();
				this._tsReadType(false);
			}
			if (this.type !== tokTypes.comma) break;
			this.next();
			if (this.input.charCodeAt(this.start) === 62) break;
		}
		this._tsReadCloseAngle();
	}

	// ----- TypeScript entry points: types -----

	/**
	 * @returns {number} where it ends, or -1
	 */
	_tsReadAnnotation() {
		this._tsExpect(tokTypes.colon);
		this._tsReadType(false);
		return this.lastTokEnd;
	}

	/**
	 * @returns {number} where it ends, or -1
	 */
	_tsReadReturnAnnotation() {
		this._tsExpect(tokTypes.colon);
		this._tsReadReturnType();
		return this.lastTokEnd;
	}

	/**
	 * @returns {number} where it ends, or -1
	 */
	_tsReadAssertion() {
		this.next();
		if (this.type === tokTypes._const) this.next();
		else this._tsReadType(false);
		return this.lastTokEnd;
	}

	/**
	 * @returns {number} where it ends, or -1
	 */
	_tsReadTypeArgumentsAt() {
		this._tsReadTypeArguments();
		return this.lastTokEnd;
	}

	/**
	 * @returns {number} where it ends, or -1
	 */
	_tsReadTypeParametersAt() {
		this._tsReadTypeParameters();
		return this.lastTokEnd;
	}

	/**
	 * Type arguments after an expression, which TypeScript reads only where
	 * what follows cannot read them as a comparison: a call, a template, a
	 * line break, a binary operator or a token that cannot start an expression.
	 * @returns {number} where they end, or -1 for a comparison
	 */
	_tsReadExpressionTypeArguments() {
		this._tsReadTypeArguments(true);
		const end = this.lastTokEnd;
		const type = this.type;
		if (type === tokTypes.parenL || type === tokTypes.backQuote) return end;
		if (type === tokTypes.plusMin) return -1;
		if (
			type === tokTypes.relational ||
			type === tokTypes.bitShift ||
			type === tokTypes.assign
		) {
			// `<` and whatever starts with a `>` go on comparing
			const operator = /** @type {string} */ (this.value);
			if (operator === "<" || operator.charCodeAt(0) === 62) return -1;
		}
		if (
			this._tsNewlineBefore() ||
			/** @type {{ binop: number | null }} */ (type).binop !== null ||
			this._tsIsWord("as") ||
			this._tsIsWord("satisfies") ||
			!type.startsExpr
		) {
			return end;
		}
		return -1;
	}

	/**
	 * Whether a `(` opens an arrow function's parameters: `(...) =>` or
	 * `(...): Type =>`. A return type's end lands in `typeEnd`; in a
	 * conditional's consequent the arrow must be followed by
	 * the conditional's `:`, or the `:` is the conditional's.
	 * @param {number} pos where the `(` is
	 * @param {boolean} inConsequent whether this is the consequent of a conditional
	 * @returns {number} 1 for an arrow, 0 otherwise
	 */
	_tsReadArrowAfterParen(pos, inConsequent) {
		this._tsTypeEnd = -1;
		const mark = inConsequent ? this._tsMark() : -1;
		this._tsReadBalanced();
		if (this.type === tokTypes.arrow) return this._tsNewlineBefore() ? 0 : 1;
		if (this.type !== tokTypes.colon) return 0;
		if (inConsequent) {
			// `a ? ({ b() {} }) : c => d` holds an object, no parameter
			this._tsReset(mark);
			this._tsReadArrowParameters();
		}
		this.next();
		this._tsReadReturnType();
		if (this.type !== tokTypes.arrow) return 0;
		const typeEnd = this.lastTokEnd;
		if (inConsequent) {
			this.next();
			this._tsReadArrowBody();
			if (this.type !== tokTypes.colon) return 0;
		}
		this._tsTypeEnd = typeEnd;
		return 1;
	}

	/**
	 * An arrow's parameters, from their `(` to past their `)`.
	 * @returns {void}
	 */
	_tsReadArrowParameters() {
		this.next();
		while (this.type !== tokTypes.parenR) {
			if (this.type === tokTypes.ellipsis) this.next();
			this._tsReadBindingTarget();
			if (this.type === tokTypes.question) this.next();
			if (this.type === tokTypes.colon) {
				this.next();
				this._tsReadType(false);
			}
			if (this.type === tokTypes.eq) {
				this.next();
				this._tsReadExpressionTokens(true);
			}
			if (this.type === tokTypes.comma) this.next();
			else if (this.type !== tokTypes.parenR) throw NOT_A_TYPE;
		}
		this.next();
	}

	/**
	 * An arrow's body as tokens: a block, or an expression up to what ends it.
	 * @returns {void}
	 */
	_tsReadArrowBody() {
		if (this.type === tokTypes.braceL) {
			this._tsReadBalanced();
			return;
		}
		let conditionals = 0;
		// whether an operand may start at the current token
		let operand = true;
		for (;;) {
			const type = this.type;
			if (
				type === tokTypes.comma ||
				type === tokTypes.parenR ||
				type === tokTypes.bracketR ||
				type === tokTypes.braceR ||
				type === tokTypes.semi ||
				type === tokTypes.eof
			) {
				return;
			}
			const follows = this._jsxOperandFollows(operand);
			if (type === tokTypes.colon) {
				if (conditionals === 0) return;
				conditionals--;
			} else if (type === tokTypes.question) {
				conditionals++;
			}
			if (
				type === tokTypes.parenL ||
				type === tokTypes.bracketL ||
				type === tokTypes.braceL ||
				type === tokTypes.dollarBraceL
			) {
				this._tsReadBalanced();
			} else if (this._tsIsTypeArgumentsStart()) {
				this._tsReadLessThanInBody(operand);
			} else {
				this.next();
			}
			operand = follows;
		}
	}

	/**
	 * A `<` in an arrow's body, read whole so its `,` does not end the body: a
	 * generic arrow's type parameters where an operand starts, `f<A, B>(x)`'s
	 * type arguments, otherwise a comparison.
	 * @param {boolean} operandStarts whether an operand starts at the `<`
	 * @returns {void}
	 */
	_tsReadLessThanInBody(operandStarts) {
		const failAt = this._tsFailAt;
		const mark = this._tsMark();
		if (operandStarts) {
			if (this._jsx && this._tsIsLessThan() && this._jsxSkip()) return;
			if (this._tsRun(this._tsReadGenericArrow) !== -1) return;
			this._tsReset(mark);
		}
		if (this._tsRun(this._tsReadExpressionTypeArguments) === -1) {
			this._tsReset(mark);
			this.next();
		}
		this._tsFailAt = failAt;
	}

	/**
	 * Type parameters opening a generic arrow, `<T>(x: T) => x`.
	 * @param {number=} pos where they open
	 * @param {boolean=} inConsequent whether this is the consequent of a conditional
	 * @returns {number} where the type parameters end, or -1 where no arrow follows
	 */
	_tsReadGenericArrow(pos, inConsequent = false) {
		this._tsReadTypeParameters();
		const end = this.lastTokEnd;
		return this.type === tokTypes.parenL &&
			this._tsReadArrowAfterParen(this.start, inConsequent) === 1
			? end
			: -1;
	}

	/**
	 * @returns {number} where it ends, or -1
	 */
	_tsReadImplementsClause() {
		this.next();
		for (;;) {
			this._tsReadEntityName();
			if (this._tsIsLessThan()) this._tsReadTypeArguments();
			if (this.type !== tokTypes.comma) break;
			this.next();
		}
		return this.lastTokEnd;
	}

	// ----- TypeScript entry points: declarations -----

	/**
	 * A function's head, `[async] function [*] [name] <T>(...): R`.
	 * @returns {boolean} whether it ends without a body: an overload or a declaration
	 */
	_tsReadFunctionHead() {
		if (this._tsIsWord("async")) this.next();
		this._tsExpect(tokTypes._function);
		if (this.type === tokTypes.star) this.next();
		if (this.type === tokTypes.name) this.next();
		if (this._tsIsLessThan()) this._tsReadTypeParameters();
		if (this.type !== tokTypes.parenL) throw NOT_A_TYPE;
		this._tsReadBalanced();
		if (this.type === tokTypes.colon) {
			this.next();
			this._tsReadReturnType();
		}
		return this.type !== tokTypes.braceL;
	}

	/** @returns {void} */
	_tsReadInterfaceDeclaration() {
		this.next();
		if (!this._tsIsAnyWord()) throw NOT_A_TYPE;
		this.next();
		if (this._tsIsLessThan()) this._tsReadTypeParameters();
		if (this.type === tokTypes._extends) {
			this.next();
			for (;;) {
				this._tsReadEntityName();
				if (this._tsIsLessThan()) this._tsReadTypeArguments();
				if (this.type !== tokTypes.comma) break;
				this.next();
			}
		}
		if (this.type !== tokTypes.braceL) throw NOT_A_TYPE;
		this._tsReadObjectType();
	}

	/** @returns {void} */
	_tsReadTypeAliasDeclaration() {
		this.next();
		if (!this._tsIsAnyWord()) throw NOT_A_TYPE;
		this.next();
		if (this._tsIsLessThan()) this._tsReadTypeParameters();
		this._tsExpect(tokTypes.eq);
		this._tsReadType(false);
		this._tsReadSemicolon();
	}

	/**
	 * A namespace, which strips only when it holds nothing but types.
	 * @returns {void}
	 */
	_tsReadNamespaceDeclaration() {
		const start = this.start;
		this.next();
		this._tsReadEntityName();
		this._tsReadTypeOnlyBlock(start);
	}

	/**
	 * The body of a namespace or `declare global` inside one, refused where it
	 * holds a value.
	 * @param {number} start where the namespace starts
	 * @returns {void}
	 */
	_tsReadTypeOnlyBlock(start) {
		this._tsExpect(tokTypes.braceL);
		// an empty statement is one Node.js counts as a value
		while (this.type !== tokTypes.braceR) {
			const exported = this.type === tokTypes._export;
			if (exported) this.next();
			const ambient = this._tsIsWord("declare") && this._tsIsBeforeName();
			if (ambient) this.next();
			if (ambient && this._tsIsWord("global")) {
				this.next();
				this._tsReadTypeOnlyBlock(start);
			} else if (
				!exported &&
				!ambient &&
				!this._tsIsWord("namespace") &&
				!this._tsIsBeforeName()
			) {
				// `namespace` may stand apart from its name, as may a keyword that
				// follows `export` or `declare`
				throw new TypeScriptSyntaxError(start, "namespace declaration");
			} else if (this._tsIsWord("interface")) {
				this._tsReadInterfaceDeclaration();
			} else if (this._tsIsWord("type")) {
				this._tsReadTypeAliasDeclaration();
			} else if (this._tsIsWord("namespace")) {
				this._tsReadNamespaceDeclaration();
			} else {
				throw new TypeScriptSyntaxError(start, "namespace declaration");
			}
		}
		this.next();
	}

	/**
	 * Whether a name follows this word on its line, which makes a declaration
	 * keyword one. `enum` is reserved, so a line break may follow it.
	 * @returns {boolean} true where it does
	 */
	_tsIsBeforeName() {
		const word = this.value;
		const mark = this._tsMark();
		this.next();
		const followed =
			(word === "enum" || !this._tsNewlineBefore()) &&
			(this._tsIsAnyWord() || this.type === tokTypes.string);
		this._tsReset(mark);
		return followed;
	}

	/**
	 * What follows `declare`, read to its end.
	 * @returns {void}
	 */
	_tsReadAmbientDeclaration() {
		const type = this.type;
		if (
			type === tokTypes._var ||
			type === tokTypes._const ||
			this._tsIsWord("let") ||
			this._tsIsWord("using")
		) {
			this.next();
			if (this._tsIsWord("enum")) {
				this._tsReadBraceBody();
				return;
			}
			for (;;) {
				if (this.type === tokTypes.bracketL || this.type === tokTypes.braceL) {
					this._tsReadBalanced();
				} else if (this.type === tokTypes.name) {
					this.next();
				} else {
					throw NOT_A_TYPE;
				}
				if (this.type === tokTypes.prefix && this.value === "!") this.next();
				if (this.type === tokTypes.colon) {
					this.next();
					this._tsReadType(false);
				}
				if (this.type === tokTypes.eq) {
					this.next();
					this._tsReadExpressionTokens();
				}
				if (this.type !== tokTypes.comma) break;
				this.next();
			}
			this._tsReadSemicolon();
		} else if (type === tokTypes._function || this._tsIsWord("async")) {
			this._tsReadFunctionHead();
			if (this.type === tokTypes.braceL) this._tsReadBalanced();
			this._tsReadSemicolon();
		} else if (
			type === tokTypes._class ||
			this._tsIsWord("abstract") ||
			this._tsIsWord("enum")
		) {
			this._tsReadBraceBody();
		} else if (this._tsIsWord("interface")) {
			this._tsReadInterfaceDeclaration();
		} else if (this._tsIsWord("type")) {
			this._tsReadTypeAliasDeclaration();
		} else if (this._tsIsWord("namespace") || this._tsIsWord("module")) {
			this.next();
			if (this.type === tokTypes.string) this.next();
			else this._tsReadEntityName();
			if (this.type === tokTypes.braceL) this._tsReadBalanced();
			else this._tsReadSemicolon();
		} else if (this._tsIsWord("global")) {
			this.next();
			if (this.type !== tokTypes.braceL) throw NOT_A_TYPE;
			this._tsReadBalanced();
		} else {
			throw NOT_A_TYPE;
		}
	}

	/**
	 * A class or an enum: its name, a class's heritage and its body.
	 * @returns {void}
	 */
	_tsReadBraceBody() {
		if (this._tsIsWord("abstract")) this.next();
		this.next();
		if (!this._tsIsAnyWord()) throw NOT_A_TYPE;
		this.next();
		this._tsReadHeritageAndBody();
	}

	/**
	 * What follows a class's name. The heritage is read as tokens, an operator
	 * between operands, so a body left out is refused rather than looked for further on.
	 * @returns {void}
	 */
	_tsReadHeritageAndBody() {
		let operandEnded = true;
		while (!operandEnded || this.type !== tokTypes.braceL) {
			const { type } = this;
			if (this._tsIsLessThan()) {
				// a class's type parameters, or a heritage clause's type arguments
				const mark = this._tsMark();
				try {
					this._tsReadTypeParameters();
				} catch (error) {
					if (error !== NOT_A_TYPE && !(error instanceof SyntaxError)) {
						throw error;
					}
					this._tsReset(mark);
					this._tsReadTypeArguments();
				}
			} else if (
				type === tokTypes.parenL ||
				type === tokTypes.bracketL ||
				type === tokTypes.braceL
			) {
				// a heritage clause's own `{` opens no body
				this._tsReadBalanced();
				operandEnded = true;
			} else if (type === tokTypes.backQuote) {
				this.next();
				while (this.type !== tokTypes.backQuote) this._tsReadBalanced();
				this.next();
				operandEnded = true;
			} else if (type === tokTypes.dot || type === tokTypes.questionDot) {
				this.next();
				// any word names a member, `new` and `class` included, and one
				// ends `new.target`
				if (this._tsIsAnyWord() || this.type === tokTypes.privateId) {
					this.next();
					operandEnded = true;
				}
			} else if (!operandEnded && type === tokTypes._class) {
				this.next();
				if (this.type === tokTypes.name && !this._tsIsWord("implements")) {
					this.next();
				}
				this._tsReadHeritageAndBody();
				operandEnded = true;
			} else if (!operandEnded) {
				if (type === tokTypes.eof) throw NOT_A_TYPE;
				operandEnded = type !== tokTypes._new;
				this.next();
			} else if (this._tsIsWord("implements")) {
				this.next();
				// what it lists are types, so a `{` opens the body
				operandEnded = this.type === tokTypes.braceL;
			} else if (type === tokTypes._extends || type === tokTypes.comma) {
				this.next();
				operandEnded = false;
			} else if (type === tokTypes.prefix && this.value === "!") {
				this.next();
			} else {
				throw NOT_A_TYPE;
			}
		}
		this._tsReadBalanced();
	}

	/**
	 * A statement only types make up, read to its end with its semicolon:
	 * `interface`, `type`, `declare`, a namespace of types, an overload, an
	 * `import type` or an `export type`, perhaps exported.
	 * @returns {number} where it ends, or -1 where it is JavaScript
	 */
	_tsReadTypeOnlyStatement() {
		const start = this.start;
		if (this.type === tokTypes._import) {
			this.next();
			if (this._tsIsAnyWord() && !this._tsIsWord("type")) {
				this.next();
				if (this.type === tokTypes.eq) {
					throw new TypeScriptSyntaxError(start, "import equals declaration");
				}
				return -1;
			}
			if (!this._tsIsWord("type")) return -1;
			this.next();
			if (this.type === tokTypes.eq) {
				// an alias named `type`
				throw new TypeScriptSyntaxError(start, "import equals declaration");
			}
			this._tsReadImportTypeClause();
			return this.lastTokEnd;
		}
		let exported = false;
		if (this.type === tokTypes._export) {
			exported = true;
			this.next();
			if (this.type === tokTypes.eq) {
				throw new TypeScriptSyntaxError(start, "export assignment");
			}
			if (this.type === tokTypes._import) {
				this.next();
				if (this._tsIsWord("type")) {
					this.next();
					// `export import type A = B`, not `export import type = B`
					if (this.type === tokTypes.name) {
						this._tsReadImportTypeClause();
						return this.lastTokEnd;
					}
				}
				throw new TypeScriptSyntaxError(start, "import equals declaration");
			}
			if (this._tsIsWord("type")) {
				const mark = this._tsMark();
				this.next();
				if (this.type === tokTypes.braceL || this.type === tokTypes.star) {
					if (this.type === tokTypes.braceL) {
						this._tsReadBalanced();
					} else {
						this.next();
						if (this._tsIsWord("as")) {
							this.next();
							this.next();
						}
					}
					if (this._tsIsWord("from")) {
						this.next();
						this._tsReadModuleSource();
					}
					this._tsReadSemicolon();
					return this.lastTokEnd;
				}
				this._tsReset(mark);
			}
			if (this.type === tokTypes._default) {
				this.next();
				if (this._tsIsWord("interface")) {
					this._tsReadInterfaceDeclaration();
					return this.lastTokEnd;
				}
				if (this.type !== tokTypes._function && !this._tsIsWord("async")) {
					return -1;
				}
			}
		}
		if (this.type === tokTypes._function || this._tsIsWord("async")) {
			if (this._tsIsWord("async")) {
				const mark = this._tsMark();
				this.next();
				const isFunction =
					this.type === tokTypes._function && !this._tsNewlineBefore();
				this._tsReset(mark);
				if (!isFunction) return -1;
			}
			if (!this._tsReadFunctionHead()) return -1;
			this._tsReadSemicolon();
			return this.lastTokEnd;
		}
		if (this.type === tokTypes._const) {
			this.next();
			if (this._tsIsWord("enum")) {
				throw new TypeScriptSyntaxError(start, "enum");
			}
			return -1;
		}
		if (this.type !== tokTypes.name) return -1;
		const word = this.value;
		if (!this._tsIsBeforeName()) {
			if (exported) throw NOT_A_TYPE;
			return -1;
		}
		// `module instanceof x` and `enum in x` are expressions
		if ((word === "module" || word === "enum") && !this._tsFollowedByName()) {
			return -1;
		}
		switch (word) {
			case "interface":
				this._tsReadInterfaceDeclaration();
				break;
			case "type":
				this._tsReadTypeAliasDeclaration();
				break;
			case "declare":
				this.next();
				this._tsReadAmbientDeclaration();
				break;
			case "namespace":
				this._tsReadNamespaceDeclaration();
				break;
			case "module":
				throw new TypeScriptSyntaxError(start, "module declaration");
			case "enum":
				throw new TypeScriptSyntaxError(start, "enum");
			default:
				return -1;
		}
		return this.lastTokEnd;
	}

	/** @returns {void} */
	_tsReadModuleSource() {
		this._tsExpect(tokTypes.string);
		// TODO in the next major release: remove the legacy `assert` keyword, read `with` only
		if (
			this.type === tokTypes._with ||
			(this._tsIsWord("assert") && !this._tsNewlineBefore())
		) {
			this.next();
			if (this.type !== tokTypes.braceL) throw NOT_A_TYPE;
			this._tsReadBalanced();
		}
	}

	/**
	 * What follows `import type`, read to its end.
	 * @returns {void}
	 */
	_tsReadImportTypeClause() {
		if (this.type === tokTypes.braceL) {
			this._tsReadBalanced();
		} else if (this.type === tokTypes.star) {
			this.next();
			if (!this._tsIsWord("as")) throw NOT_A_TYPE;
			this.next();
			this.next();
		} else if (this.type === tokTypes.name) {
			this.next();
			if (this.type === tokTypes.eq) {
				this.next();
				if (this._tsIsWord("require")) {
					this.next();
					this._tsReadBalanced();
				} else {
					this._tsReadEntityName();
				}
				this._tsReadSemicolon();
				return;
			}
			if (this.type === tokTypes.comma) {
				this.next();
				if (this.type === tokTypes.braceL) {
					this._tsReadBalanced();
				} else {
					this._tsExpect(tokTypes.star);
					this.next();
					this.next();
				}
			}
		} else {
			throw NOT_A_TYPE;
		}
		if (!this._tsIsWord("from")) throw NOT_A_TYPE;
		this.next();
		this._tsReadModuleSource();
		this._tsReadSemicolon();
	}

	/**
	 * A class member only types make up: `declare` or `abstract` members,
	 * index signatures and methods without a body.
	 * @param {number} pos where the member starts
	 * @returns {number} where it ends with its semicolon, or -1 where it is JavaScript
	 */
	_tsReadTypeOnlyClassMember(pos) {
		let ambient = false;
		let abstract = false;
		let isStatic = false;
		while (
			this.type === tokTypes.name &&
			MEMBER_MODIFIERS.has(/** @type {string} */ (this.value))
		) {
			const mark = this._tsMark();
			const word = this.value;
			const wordStart = this.start;
			this.next();
			if (!this._tsCanFollowModifier(word === "static")) {
				this._tsReset(mark);
				break;
			}
			if (word === "declare") {
				ambient = true;
			} else if (word === "abstract") {
				ambient = abstract = true;
			} else if (word === "static") {
				isStatic = true;
			} else if (isStatic && ACCESSIBILITY.has(/** @type {string} */ (word))) {
				throw new TypeScriptSyntaxError(
					wordStart,
					`'${word}' modifier must precede 'static' modifier`,
					false
				);
			} else if (word === "override" && !this._tsDerivedClass) {
				throw new TypeScriptSyntaxError(
					wordStart,
					"This member cannot have an 'override' modifier because its containing class does not extend another class",
					false
				);
			}
		}
		if (abstract && !this._tsAbstractClass) {
			throw new TypeScriptSyntaxError(
				pos,
				"Abstract methods can only appear within an abstract class",
				false
			);
		}
		if (this.type === tokTypes.star) this.next();
		if (this.type === tokTypes.bracketL) {
			if (this._tsReadIndexSignature()) {
				this._tsReadSemicolon();
				return this.lastTokEnd;
			}
			this._tsReadBalanced();
		} else if (
			this._tsIsAnyWord() ||
			this.type === tokTypes.string ||
			this.type === tokTypes.num ||
			this.type === tokTypes.privateId
		) {
			this.next();
		} else {
			return -1;
		}
		if (
			this.type === tokTypes.question ||
			(this.type === tokTypes.prefix && this.value === "!")
		) {
			this.next();
		}
		if (this._tsIsLessThan() || this.type === tokTypes.parenL) {
			if (this._tsIsLessThan()) this._tsReadTypeParameters();
			if (this.type !== tokTypes.parenL) return -1;
			this._tsReadBalanced();
			if (this.type === tokTypes.colon) {
				this.next();
				this._tsReadReturnType();
			}
			if (this.type === tokTypes.braceL) {
				if (!ambient) return -1;
				this._tsReadBalanced();
			}
			this._tsReadSemicolon();
			return this.lastTokEnd;
		}
		if (!ambient) return -1;
		if (this.type === tokTypes.colon) {
			this.next();
			this._tsReadType(false);
		}
		if (this.type === tokTypes.eq && abstract) {
			throw new TypeScriptSyntaxError(
				pos,
				"Abstract property cannot have an initializer",
				false
			);
		}
		if (this.type === tokTypes.eq) {
			this.next();
			this._tsReadExpressionTokens();
		}
		this._tsReadSemicolon();
		return this.lastTokEnd;
	}

	/**
	 * An inline `type` import or export specifier, `type A as B`, with the
	 * comma after it.
	 * @returns {number} where it ends, or -1 where `type` is the name
	 */
	_tsReadTypeSpecifier() {
		this.next();
		if (!this._tsIsAnyWord() && this.type !== tokTypes.string) return -1;
		if (this._tsIsWord("as")) {
			// `type as x` imports `type` as `x`; `type as` and `type as as x`
			// import `as` as a type
			const mark = this._tsMark();
			this.next();
			const typeOnly =
				this._tsIsWord("as") ||
				this.type === tokTypes.comma ||
				this.type === tokTypes.braceR;
			this._tsReset(mark);
			if (!typeOnly) return -1;
		}
		this.next();
		if (this._tsIsWord("as")) {
			this.next();
			if (!this._tsIsAnyWord() && this.type !== tokTypes.string) {
				throw NOT_A_TYPE;
			}
			this.next();
		}
		if (this.type === tokTypes.comma) this.next();
		else if (this.type !== tokTypes.braceR) throw NOT_A_TYPE;
		return this.lastTokEnd;
	}

	/**
	 * Skip from the current token to `end` as if what lies between were
	 * whitespace after the token before it: the token at `end` is read as if
	 * it followed a `prevType` token, and the last token stays the one before.
	 * The range is recorded in `typeRanges` where the parse collects them,
	 * with what blanking it must write to stay the JavaScript this tree reads.
	 * @param {number} end where the skipped syntax ends, -1 where it did not read
	 * @param {TokenType} prevType the token the next one is read after
	 * @param {boolean} exprAllowed whether an expression may follow that token
	 * @param {number=} write `TS_WRITE_SEMICOLON` to write a `;` at its start, `TS_WRITE_HAZARD` to write one where a line break and a `(`, `[` or template follow it
	 * @returns {void}
	 */
	_tsSkipTo(end, prevType, exprAllowed, write) {
		if (end < 0) {
			this.raise(Math.max(this._tsFailAt, this.start), "Unexpected token");
		}
		const start = this.start;
		// a `function` the skip starts at pushed a context its body never pops
		if (this.type === tokTypes._function) this.context.pop();
		this.pos = end;
		this._tsSkippedTo = end;
		this.type = prevType;
		this.exprAllowed = exprAllowed;
		this.nextToken();
		const ranges = this._tsRanges;
		if (ranges === null) return;
		let code = 0;
		if (write === TS_WRITE_SEMICOLON) {
			code = 59;
		} else if (
			write === TS_WRITE_HAZARD &&
			(this.type === tokTypes.parenL ||
				this.type === tokTypes.bracketL ||
				this.type === tokTypes.backQuote)
		) {
			// blanked, the line would go on into a call, an index or a tag
			const input = this.input;
			for (let i = end; i < this.start; i++) {
				const ch = input.charCodeAt(i);
				if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
					code = 59;
					break;
				}
			}
		}
		ranges.push(start, end, code);
	}

	/**
	 * Whether a line break ends the line TypeScript reads the current token on:
	 * one inside skipped syntax does not, as in `a as {\n} as C`.
	 * @returns {boolean} whether one stands after the last token or skipped syntax
	 */
	_tsLineEnded() {
		if (!this._gapHasNewline()) return false;
		const skippedTo = this._tsSkippedTo;
		if (skippedTo <= this.lastTokEnd || skippedTo > this.start) return true;
		this._scanGap(skippedTo);
		return this._scanGapNewline;
	}

	/** @returns {boolean} whether the current token is `<` */
	_tsIsLessThan() {
		return this.type === tokTypes.relational && this.value === "<";
	}

	/** @returns {boolean} whether type arguments can start at the current token */
	_tsIsTypeArgumentsStart() {
		return (
			this._tsIsLessThan() ||
			(this.type === tokTypes.bitShift && this.value === "<<")
		);
	}

	/**
	 * Whether a word follows the current token on its line, for a contextual
	 * keyword that is one only before a name.
	 * @param {string=} word the word that must follow, any where omitted
	 * @returns {boolean} whether it follows
	 */
	_tsPeekWord(word) {
		const start = this._scanGap(this.end);
		if (this._scanGapNewline) return false;
		const end = this._tsNameEnd(start);
		return word === undefined ? end > start : this._tsTextIs(start, end, word);
	}

	/**
	 * Whether the source between two offsets is a word, compared in place.
	 * @param {number} start where the text starts
	 * @param {number} end where it ends
	 * @param {string} word the word
	 * @returns {boolean} whether it is the word
	 */
	_tsTextIs(start, end, word) {
		return end - start === word.length && this.input.startsWith(word, start);
	}

	/**
	 * Skip a `: Type` annotation, where one stands.
	 * @param {AnyNode | number | null} target what it annotates, a node or the record one is written from
	 * @returns {void}
	 */
	_tsAnnotation(target) {
		if (this.type === tokTypes.colon) {
			const end = this._tsSimpleTypeEnd(this.end);
			this._tsSkipTo(
				end >= 0 ? end : this._tsScan(this._tsReadAnnotation),
				tokTypes.name,
				false,
				TS_WRITE_HAZARD
			);
		}
	}

	/**
	 * Skip a function's `: ReturnType`, where one stands.
	 * @returns {number} its node, `0` where it is skipped or absent
	 */
	_tsReturnType() {
		if (this.type === tokTypes.colon) {
			const end = this._tsSimpleTypeEnd(this.end);
			this._tsSkipTo(
				end >= 0 ? end : this._tsScan(this._tsReadReturnAnnotation),
				tokTypes.parenR,
				false
			);
		}
		return 0;
	}

	/**
	 * Skip type parameters, `<T extends U = V>`, where they stand.
	 * @returns {number} their node, `0` where they are skipped or absent
	 */
	_tsTypeParameters() {
		if (this._tsIsLessThan()) {
			this._tsSkipTo(
				this._tsScan(this._tsReadTypeParametersAt),
				tokTypes.name,
				false
			);
		}
		return 0;
	}

	/**
	 * Keep what TypeScript adds to a node, which only the parser writing a full
	 * TypeScript tree does.
	 * @param {AnyNode | UnfinishedNode | FunctionNode | number} node the node, or the record it is written from
	 * @param {string} field the field's name
	 * @param {number} value the child it holds
	 * @returns {void}
	 */
	_tsKeep(node, field, value) {}

	/**
	 * Skip the type arguments of a class's superclass or an optional call.
	 * @param {TokenType} prevType the token the next one is read after
	 * @returns {number} their node, `0` where they are skipped
	 */
	_tsTypeArguments(prevType) {
		this._tsSkipTo(this._tsScan(this._tsReadTypeArgumentsAt), prevType, false);
		return 0;
	}

	/**
	 * The type arguments `_tsSubscript` read after the callee of a `new` or a
	 * superclass, which belong to the `new` or the class.
	 * @returns {number} their node, `0` for none or where they are skipped
	 */
	_tsTakeTypeArguments() {
		return 0;
	}

	/**
	 * Skip a class's `implements` clause.
	 * @param {UnfinishedNode} node the class
	 * @returns {void}
	 */
	_tsImplements(node) {
		this._tsSkipTo(
			this._tsScan(this._tsReadImplementsClause),
			tokTypes.name,
			false
		);
	}

	/**
	 * What a class written into the tree gets from its record.
	 * @param {number} id the class
	 * @param {UnfinishedNode} node its record
	 * @returns {void}
	 */
	_tsFinishClass(id, node) {}

	/**
	 * Skip the `abstract` of an exported class.
	 * @param {TokenType} prevType the token the next one is read after
	 * @param {boolean} exprAllowed whether an expression may follow that token
	 * @returns {void}
	 */
	_tsAbstractModifier(prevType, exprAllowed) {
		this._tsSkipTo(this.end, prevType, exprAllowed);
		this._tsNextClassAbstract = true;
	}

	/**
	 * Skip a variable's definite assignment assertion, `let x!: T`.
	 * @returns {number} its `Flag` bit, `0` where it is skipped or absent
	 */
	_tsDefinite() {
		if (
			this.type === tokTypes.prefix &&
			this.value === "!" &&
			!this._gapHasNewline()
		) {
			this._tsSkipTo(this.end, tokTypes.name, false);
		}
		return 0;
	}

	/**
	 * Skip the `?` of an optional member or the `!` of a field's definite
	 * assignment assertion, the current token.
	 * @returns {void}
	 */
	_tsMemberSuffix() {
		this._tsSkipTo(this.end, tokTypes.name, false);
	}

	/**
	 * Skip a parameter's `?` and `: Type`, where they stand.
	 * @returns {void}
	 */
	_tsParameterSuffix() {
		if (this.type === tokTypes.question) {
			this._tsSkipTo(this.end, tokTypes.name, false);
		}
		this._tsAnnotation(null);
	}

	/**
	 * Read what TypeScript adds to a function's parameter list at the current
	 * parameter: a `this` parameter is skipped, a parameter property refused.
	 * @returns {boolean} whether a `this` parameter was skipped, with its comma
	 */
	_tsParameterPrefix() {
		if (this.type === tokTypes._this) {
			this._tsSkipTo(this.end, tokTypes.parenL, true);
			this._tsAnnotation(null);
			if (this.type === tokTypes.comma) {
				this._tsSkipTo(this.end, tokTypes.parenL, true);
			}
			return true;
		}
		if (this.type === tokTypes.name) {
			const name = this.value;
			if (
				(name === "public" ||
					name === "private" ||
					name === "protected" ||
					name === "readonly" ||
					name === "override") &&
				this._tsPeekWord()
			) {
				this.raise(
					this.start,
					"TypeScript parameter property is not supported in strip-only mode"
				);
			}
		}
		return false;
	}

	/**
	 * Skip the TypeScript modifiers before a class member's name.
	 * @param {boolean} atStart whether they open the member, where blanking them writes a `;` so the member before cannot run on into it
	 * @returns {void}
	 */
	_tsClassModifiers(atStart) {
		while (this.type === tokTypes.name) {
			const name = this.value;
			if (
				name !== "public" &&
				name !== "private" &&
				name !== "protected" &&
				name !== "readonly" &&
				name !== "override"
			) {
				return;
			}
			const next = this._scanGap(this.end);
			if (this._scanGapNewline) return;
			const code = this.fullCharCodeAt(next);
			// a name, a computed or private key, a generator, a string or a number
			if (
				!isIdentifierStart(code, true) &&
				code !== 91 &&
				code !== 35 &&
				code !== 42 &&
				code !== 34 &&
				code !== 39 &&
				code !== 92 &&
				!(code >= 48 && code <= 57)
			) {
				return;
			}
			this._tsSkipTo(
				this.end,
				tokTypes.semi,
				true,
				atStart ? TS_WRITE_SEMICOLON : 0
			);
			atStart = false;
		}
	}

	/**
	 * A conditional's consequent, where TypeScript reads an arrow's return
	 * type only before the conditional's own `:`.
	 * @returns {Expression} the consequent
	 */
	_parseConsequent() {
		const inConsequent = this._tsInConsequent;
		this._tsInConsequent = true;
		const consequent = this.parseMaybeAssign();
		this._tsInConsequent = inConsequent;
		return consequent;
	}

	/**
	 * @returns {boolean} whether a non-null assertion or a `<` follows an atom, a link TypeScript reads
	 */
	_tsLinkFollows() {
		return (
			(this.type === tokTypes.prefix && this.value === "!") ||
			this._tsIsTypeArgumentsStart()
		);
	}

	/**
	 * @param {AnyNode | number} _param a parameter that is no name
	 * @returns {boolean} false, as strip-only mode refuses a parameter property
	 */
	_tsIsSimpleParameterProperty(_param) {
		return false;
	}

	/** @returns {boolean} whether `enum` follows the current `const`, on its line or a later one */
	_tsConstEnumAhead() {
		return this._tsTextIs(
			this._scanGap(this.end),
			this._tsWordEnd(this.end),
			"enum"
		);
	}

	/**
	 * Skip `as Type` or `satisfies Type`, which bind as a relational operator.
	 * @param {number} minPrec the precedence the operator climb stops below
	 * @param {number} left what it asserts
	 * @param {number} start where that starts
	 * @returns {number} the expression so far, `0` where no assertion stands
	 */
	_tsAssertion(minPrec, left, start) {
		if (
			this.type !== tokTypes.name ||
			(this.value !== "as" && this.value !== "satisfies") ||
			/** @type {number} */ (
				/** @type {TokenTypeInternal} */ (tokTypes.relational).binop
			) <= minPrec ||
			this._tsLineEnded()
		) {
			return 0;
		}
		const end = this._tsSimpleTypeEnd(this.end);
		this._tsSkipTo(
			end >= 0 ? end : this._tsScan(this._tsReadAssertion),
			tokTypes.name,
			false,
			TS_WRITE_HAZARD
		);
		if (this._tsRegroups(left, start)) {
			this.raise(
				start,
				"TypeScript assertion before an operator that binds tighter is not supported in strip-only mode"
			);
		}
		return left;
	}

	/**
	 * Whether the operator after a skipped assertion would take only the end of
	 * what was asserted: `a + b as T * c` is `(a + b) * c`, blanked `a + b * c`.
	 * @param {number} left what was asserted
	 * @param {number} start where that starts, a parenthesis included
	 * @returns {boolean} whether the JavaScript left would mean something else
	 */
	_tsRegroups(left, start) {
		const type = this._typeOf(left);
		const isBinary = type === "BinaryExpression";
		if (this._startOf(left) !== start) return false;
		if (this.type === tokTypes.starstar) {
			return (
				isBinary || type === "UnaryExpression" || type === "AwaitExpression"
			);
		}
		const { binop } = /** @type {TokenTypeInternal} */ (this.type);
		if (!isBinary || binop === null) return false;
		const asserted = ASSERTED_OPERATORS.get(
			/** @type {string} */ (this._tree.textOf(Part.operator, left))
		);
		return asserted !== undefined && binop > (asserted.binop || 0);
	}

	/**
	 * Where the simple type at `pos` ends, read as characters, as most types
	 * are: names, perhaps qualified, with type arguments and `[]`, joined by
	 * `|` or `&`, before a character no type goes on with. Others are -1.
	 * @param {number} pos where the type starts, past its `:`, `as` or `satisfies`
	 * @returns {number} where it ends, or -1 for the type reader to read it
	 */
	_tsSimpleTypeEnd(pos) {
		const input = this.input;
		const length = input.length;
		let at = this._scanGap(pos);
		for (;;) {
			if (!isIdentifierStart(input.charCodeAt(at))) return -1;
			let end = at + 1;
			for (;;) {
				while (end < length && isIdentifierChar(input.charCodeAt(end))) end++;
				if (input.charCodeAt(end) !== 46) break;
				if (!isIdentifierStart(input.charCodeAt(end + 1))) return -1;
				end += 2;
			}
			let next = this._scanGap(end);
			if (input.charCodeAt(next) === 60 && !this._scanGapNewline) {
				end = this._tsAngleEnd(next);
				if (end < 0) return -1;
				next = this._scanGap(end);
			}
			while (input.charCodeAt(next) === 91 && !this._scanGapNewline) {
				const close = this._scanGap(next + 1);
				if (input.charCodeAt(close) !== 93) return -1;
				end = close + 1;
				next = this._scanGap(end);
			}
			const ch = input.charCodeAt(next);
			const after = input.charCodeAt(next + 1);
			if ((ch === 124 || ch === 38) && after !== ch && after !== 61) {
				at = this._scanGap(next + 1);
				continue;
			}
			// what ends an annotation, a parameter or an arrow's head
			return next >= length ||
				ch === 44 ||
				ch === 41 ||
				ch === 59 ||
				ch === 61 ||
				(ch === 123 && !this._tsIsTypeOperator(at, end)) ||
				ch === 125 ||
				ch === 93
				? end
				: -1;
		}
	}

	/**
	 * @param {number} start where a word starts
	 * @param {number} end where it ends
	 * @returns {boolean} whether it is an operator on the type after it, as in `keyof { a: b }`
	 */
	_tsIsTypeOperator(start, end) {
		return (
			this._tsTextIs(start, end, "keyof") ||
			this._tsTextIs(start, end, "readonly") ||
			this._tsTextIs(start, end, "unique")
		);
	}

	/**
	 * A parameter, its `?` and `: Type` skipped.
	 * @returns {Pattern} the parameter
	 */
	_tsAssignableListItem() {
		const start = this.start;
		const target = this.parseBindingAtom();
		this._tsParameterSuffix();
		const item = this.parseMaybeDefault(start, this.startLoc, target);
		this.parseBindingListItem(item);
		return item;
	}

	/**
	 * Skip a non-null assertion or type arguments after an expression, or an
	 * async arrow's type parameters.
	 * @param {boolean} maybeAsyncArrow whether the expression is an `async` that may open an arrow
	 * @param {number} base the expression
	 * @param {number} start where the whole expression starts
	 * @param {boolean} noCalls whether it is the callee of a `new`
	 * @param {boolean} optionalChained whether the expression is an optional chain
	 * @returns {number} the expression so far, `0` where none stands
	 */
	_tsSubscript(maybeAsyncArrow, base, start, noCalls, optionalChained) {
		if (
			this.type === tokTypes.prefix &&
			this.value === "!" &&
			!this._tsLineEnded()
		) {
			this._tsSkipTo(this.end, tokTypes.name, false);
			return base;
		}
		if (this._tsIsTypeArgumentsStart()) {
			if (maybeAsyncArrow) {
				// `async <T extends U>(x) => x`: parameters, not arguments
				const params = this._tsScan(
					this._tsReadGenericArrow,
					this._tsInConsequent
				);
				if (params >= 0) {
					const angle = this.start;
					this._tsSkipTo(params, tokTypes.name, false);
					this._tsMoveArrowParen(angle);
					return base;
				}
			}
			const end = this._tsScan(this._tsReadExpressionTypeArguments);
			if (end >= 0) {
				this._tsSkipTo(end, tokTypes.name, false);
				return base;
			}
		}
		return 0;
	}

	/**
	 * Blanked, a line break in `async <T>(` or `return <T>(` would part the
	 * word from its `(`, so the `(` moves to where the `<` was.
	 * @param {number} angle where the skipped type parameters start
	 * @returns {number} where the `(` is once blanked
	 */
	_tsMoveArrowParen(angle) {
		const ranges = this._tsRanges;
		const paren = this.start;
		for (let i = angle; i < paren; i++) {
			const ch = this.input.charCodeAt(i);
			if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
				if (ranges !== null) {
					ranges.push(angle, angle + 1, 40, paren, paren + 1, 0);
				}
				return angle;
			}
		}
		return paren;
	}

	/**
	 * Read an arrow function whose parameters the type reader found at the
	 * current `(`: its parameters as a binding list, its return type skipped.
	 * @param {number} startPos where the arrow starts
	 * @param {PositionLike | null | undefined} startLoc its start position
	 * @param {boolean} isAsync whether it is async
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {TreeOf<NodeOf<"ArrowFunctionExpression">>} the arrow function
	 */
	_tsArrow(startPos, startLoc, isAsync, forInit) {
		const typeEnd = this._tsTypeEnd;
		const inConsequent = this._tsInConsequent;
		this._tsInConsequent = false;
		const oldYieldPos = this.yieldPos;
		const oldAwaitPos = this.awaitPos;
		const oldAwaitIdentPos = this.awaitIdentPos;
		this.yieldPos = 0;
		this.awaitPos = 0;
		if (isAsync) this.awaitIdentPos = 0;
		this.next();
		// no holes: the list is read with `allowEmpty` off
		const params = /** @type {Pattern[]} */ (
			this.parseBindingList(tokTypes.parenR, false, true)
		);
		this.checkYieldAwaitInDefaultParams();
		if (isAsync && this.awaitIdentPos > 0) {
			this.raise(
				this.awaitIdentPos,
				"Cannot use 'await' as identifier inside an async function"
			);
		}
		const returnType = typeEnd >= 0 ? this._tsArrowReturnType(typeEnd) : 0;
		// without a return type, what found the arrow saw no line break before it
		this.expect(tokTypes.arrow);
		// a concise body still stands in the conditional's consequent
		if (this.type !== tokTypes.braceL) this._tsInConsequent = inConsequent;
		this.yieldPos = oldYieldPos;
		this.awaitPos = oldAwaitPos;
		if (isAsync) this.awaitIdentPos = oldAwaitIdentPos;
		const arrow = isAsync
			? this.parseSubscriptAsyncArrow(startPos, startLoc, params, forInit)
			: this.parseParenArrowList(startPos, startLoc, params, forInit);
		this._tsInConsequent = inConsequent;
		if (returnType !== 0) this._tsKeep(arrow, "returnType", returnType);
		return arrow;
	}

	/**
	 * Skip an arrow function's `: ReturnType`, the current token.
	 * @param {number} typeEnd where the type reader found its end
	 * @returns {number} its node, `0` where it is skipped
	 */
	_tsArrowReturnType(typeEnd) {
		const paren = this.lastTokStart;
		this._tsSkipTo(typeEnd, tokTypes.parenR, false);
		const ranges = this._tsRanges;
		if (ranges !== null) {
			// a line break between `)` and `=>` would end the arrow's head once
			// blanked, so the `)` moves to the return type's last character
			for (let i = paren + 1; i < typeEnd; i++) {
				const ch = this.input.charCodeAt(i);
				if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
					ranges.push(paren, paren + 1, 0, typeEnd - 1, typeEnd, 41);
					break;
				}
			}
		}
		// a line break may stand before the return type, not after it
		for (let i = typeEnd; i < this.start; i++) {
			const ch = this.input.charCodeAt(i);
			if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
				this.unexpected();
			}
		}
		return 0;
	}

	/**
	 * Skip a statement only types make up, at the current token: `interface`,
	 * `type`, `declare`, a namespace of types, an overload, `import type` or
	 * `export type`, perhaps exported; and `abstract` before a class.
	 * @returns {boolean} whether a statement was skipped
	 */
	_tsTypeOnlyStatement() {
		const type = this.type;
		if (type === tokTypes.name) {
			const name = this.value;
			if (name === "abstract") {
				if (this._tsPeekWord("class")) {
					this._tsSkipTo(this.end, tokTypes.semi, true);
					this._tsNextClassAbstract = true;
				}
				return false;
			}
			if (
				name !== "interface" &&
				name !== "type" &&
				name !== "declare" &&
				name !== "namespace" &&
				name !== "module" &&
				name !== "enum" &&
				!(name === "async" && this.isAsyncFunction())
			) {
				return false;
			}
		} else if (
			type !== tokTypes._function &&
			type !== tokTypes._import &&
			type !== tokTypes._export &&
			!(type === tokTypes._const && this._tsConstEnumAhead())
		) {
			return false;
		}
		if (!this._tsMayBeTypeOnlyStatement()) return false;
		const end = this._tsScan(this._tsReadTypeOnlyStatement);
		if (end < 0) return false;
		this._tsSkipTo(end, tokTypes.semi, true, TS_WRITE_SEMICOLON);
		return true;
	}

	/**
	 * The offset past the string or comment at `i`, read as characters: a
	 * line comment ends before its line break.
	 * @param {number} i where a quote or a `/` is
	 * @returns {number} the offset past it, -1 for a template, a regexp, a division or an unterminated string
	 */
	_tsSkipQuoted(i) {
		const input = this.input;
		const quote = input.charCodeAt(i);
		if (quote === 34 || quote === 39) {
			for (let j = i + 1; j < input.length; j++) {
				const ch = input.charCodeAt(j);
				if (ch === quote) return j + 1;
				if (ch === 92) j++;
				else if (ch === 10 || ch === 13) return -1;
			}
			return -1;
		}
		if (quote !== 47) return -1;
		const next = input.charCodeAt(i + 1);
		if (next === 42) {
			const end = input.indexOf("*/", i + 2);
			return end < 0 ? -1 : end + 2;
		}
		if (next !== 47) return -1;
		let j = i + 2;
		while (j < input.length) {
			const ch = input.charCodeAt(j);
			if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) break;
			j++;
		}
		return j;
	}

	/**
	 * Where the parentheses opening at `pos` close, read as characters, so
	 * most heads need no tokens read ahead: -1 where a template or regexp
	 * inside would need tokens to read.
	 * @param {number} pos where the `(` is
	 * @returns {number} the offset past the matching `)`, or -1
	 */
	_tsParenEnd(pos) {
		const input = this.input;
		let depth = 0;
		for (let i = pos; i < input.length; i++) {
			const ch = input.charCodeAt(i);
			if (ch === 40) {
				depth++;
			} else if (ch === 41) {
				if (--depth === 0) return i + 1;
			} else if (ch === 34 || ch === 39 || ch === 47) {
				const end = this._tsSkipQuoted(i);
				if (end < 0) return -1;
				i = end - 1;
			} else if (ch === 96 || (ch === 60 && this._jsx)) {
				// JSX's text holds quotes and parentheses that are none
				return -1;
			}
		}
		return -1;
	}

	/**
	 * Where the type parameters opening at `pos` close, read as characters,
	 * every bracket counted and the `>` of `=>` closing nothing.
	 * @param {number} pos where the `<` is
	 * @returns {number} the offset past the matching `>`, or -1
	 */
	_tsAngleEnd(pos) {
		const input = this.input;
		let depth = 0;
		let last = 0;
		for (let i = pos; i < input.length; i++) {
			const ch = input.charCodeAt(i);
			if (ch === 40 || ch === 91 || ch === 123 || ch === 60) {
				depth++;
			} else if (ch === 41 || ch === 93 || ch === 125 || ch === 62) {
				if ((ch !== 62 || last !== 61) && --depth === 0) {
					return ch === 62 ? i + 1 : -1;
				}
			} else if (ch === 34 || ch === 39 || ch === 47) {
				const end = this._tsSkipQuoted(i);
				if (end < 0) return -1;
				i = end - 1;
				last = 0;
				continue;
			} else if (ch === 96 || ch === 59) {
				return -1;
			}
			last = ch;
		}
		return -1;
	}

	/**
	 * Whether the current `(` opens an arrow function's parameters, read as
	 * characters where they settle it and by the type reader otherwise.
	 * @param {boolean} inConsequent whether this is the consequent of a conditional
	 * @returns {boolean} whether it does, the return type's end in the reader's `typeEnd`
	 */
	_tsArrowAhead(inConsequent) {
		const close = this._tsParenEnd(this.start);
		if (close >= 0) {
			const next = this._scanGap(close);
			const input = this.input;
			// only a `:` after the `)` may open a return type
			if (input.charCodeAt(next) !== 58) {
				this._tsTypeEnd = -1;
				return (
					input.charCodeAt(next) === 61 &&
					input.charCodeAt(next + 1) === 62 &&
					!this._scanGapNewline
				);
			}
		}
		return this._tsScan(this._tsReadArrowAfterParen, inConsequent) === 1;
	}

	/**
	 * The word starting at the first character past the gap at `pos`.
	 * @param {number} pos where the gap starts
	 * @returns {number} where the word ends, the gap's end where none starts there
	 */
	_tsWordEnd(pos) {
		return this._tsNameEnd(this._scanGap(pos));
	}

	/**
	 * Where the name at an offset ends, one with an escape or with a character
	 * outside the basic plane included.
	 * @param {number} pos where the name starts
	 * @returns {number} where it ends, `pos` where none starts there
	 */
	_tsNameEnd(pos) {
		const input = this.input;
		let end = pos;
		for (;;) {
			// `NaN` past the end is no part of a name
			const code = input.charCodeAt(end);
			if (code === 92 && input.charCodeAt(end + 2) === 123) {
				const close = input.indexOf("}", end);
				if (close === -1) return end;
				end = close + 1;
			} else if (
				isIdentifierChar(code) ||
				code === 92 ||
				(code >= 0xd800 && code <= 0xdfff)
			) {
				end++;
			} else {
				return end;
			}
		}
	}

	/**
	 * Whether the function head at `pos`, after `function`, has a body for
	 * certain, read as characters: `name(...) {`.
	 * @param {number} pos where the head starts
	 * @returns {boolean} true where a body follows for certain
	 */
	_tsFunctionHasBody(pos) {
		const input = this.input;
		let at = this._scanGap(pos);
		if (input.charCodeAt(at) === 42) at = this._scanGap(at + 1);
		at = this._tsWordEnd(at);
		at = this._scanGap(at);
		if (input.charCodeAt(at) === 60) {
			const angle = this._tsAngleEnd(at);
			if (angle < 0) return false;
			at = this._scanGap(angle);
		}
		if (input.charCodeAt(at) !== 40) return false;
		const close = this._tsParenEnd(at);
		if (close < 0) return false;
		at = this._scanGap(close);
		const ch = input.charCodeAt(at);
		if (ch === 123) return true;
		return ch === 58 && this._tsBodyAfterType(at + 1);
	}

	/**
	 * Whether a `{` opening a body ends the return type starting at `pos`,
	 * read as characters: a `{` at the type's own depth after a token that
	 * can end a type. Any other spelling is left to the type reader.
	 * @param {number} pos where the return type starts, past its `:`
	 * @returns {boolean} true where a body follows for certain
	 */
	_tsBodyAfterType(pos) {
		const input = this.input;
		let depth = 0;
		// the last character that is no whitespace, 0 before any, and where it is
		let last = 0;
		let lastAt = pos;
		for (let i = pos; i < input.length; i++) {
			const ch = input.charCodeAt(i);
			if (ch === 32 || ch === 9) continue;
			// past a line break an overload may end without its `;`
			if (ch === 10 || ch === 13) {
				if (depth === 0) return false;
				continue;
			}
			if (ch === 34 || ch === 39 || ch === 47) {
				const end = this._tsSkipQuoted(i);
				if (end < 0) return false;
				i = end - 1;
				// a string ends a literal type; a comment ends nothing
				if (ch !== 47) last = ch;
				continue;
			}
			if (ch === 96 || (ch === 59 && depth === 0)) return false;
			if (
				ch === 123 &&
				depth === 0 &&
				!this._tsEndsWithTypeOperator(lastAt + 1)
			) {
				// after `:`, `|`, `&`, `?`, `,`, `(` or `=>` a brace opens an object type
				return (
					last !== 0 &&
					(isIdentifierChar(last) ||
						last === 93 ||
						last === 41 ||
						last === 125 ||
						last === 62 ||
						last === 34 ||
						last === 39)
				);
			}
			if (ch === 40 || ch === 91 || ch === 123 || ch === 60) {
				depth++;
			} else if (
				(ch === 41 || ch === 93 || ch === 125 || (ch === 62 && last !== 61)) &&
				--depth < 0
			) {
				return false;
			}
			// the `>` of `=>` keeps the `=`, so a brace after it opens a type
			if (ch !== 62 || last !== 61) {
				last = ch;
				lastAt = i;
			}
		}
		return false;
	}

	/**
	 * @param {number} end where a type read so far ends
	 * @returns {boolean} whether its last word is an operator, so a brace after it opens an object type
	 */
	_tsEndsWithTypeOperator(end) {
		let start = end;
		while (start > 0 && isIdentifierChar(this.input.charCodeAt(start - 1))) {
			start--;
		}
		return this._tsIsTypeOperator(start, end);
	}

	/**
	 * Whether the statement at the current token may be one only types make
	 * up, ruled out where its first words settle it: a function with a body,
	 * an `import` or `export` of JavaScript.
	 * @returns {boolean} false where it is JavaScript for certain
	 */
	_tsMayBeTypeOnlyStatement() {
		const type = this.type;
		const input = this.input;
		if (type === tokTypes._function) return !this._tsFunctionHasBody(this.end);
		if (type === tokTypes.name) {
			if (this.value !== "async") {
				return this.value === "enum" || this._tsPeekWord();
			}
			const end = this._tsWordEnd(this.end);
			return !this._tsFunctionHasBody(end);
		}
		if (type !== tokTypes._import && type !== tokTypes._export) return true;
		const wordStart = this._scanGap(this.end);
		if (type === tokTypes._export && input.charCodeAt(wordStart) === 61) {
			return true;
		}
		const wordEnd = this._tsWordEnd(this.end);
		if (type === tokTypes._import) {
			if (this._tsTextIs(wordStart, wordEnd, "type")) return true;
			// `import x = ...`, which Node.js does not strip
			const next = this._scanGap(wordEnd);
			return (
				wordEnd > wordStart &&
				input.charCodeAt(next) === 61 &&
				input.charCodeAt(next + 1) !== 61 &&
				input.charCodeAt(next + 1) !== 62
			);
		}
		if (this._tsTextIs(wordStart, wordEnd, "function")) {
			return !this._tsFunctionHasBody(wordEnd);
		}
		if (
			this._tsTextIs(wordStart, wordEnd, "default") ||
			this._tsTextIs(wordStart, wordEnd, "async")
		) {
			return this._tsMayBeTypeOnlyDefault(wordEnd);
		}
		if (this._tsTextIs(wordStart, wordEnd, "const")) {
			const second = this._scanGap(wordEnd);
			return this._tsTextIs(second, this._tsWordEnd(wordEnd), "enum");
		}
		return (
			this._tsTextIs(wordStart, wordEnd, "type") ||
			this._tsTextIs(wordStart, wordEnd, "interface") ||
			this._tsTextIs(wordStart, wordEnd, "declare") ||
			this._tsTextIs(wordStart, wordEnd, "namespace") ||
			this._tsTextIs(wordStart, wordEnd, "module") ||
			this._tsTextIs(wordStart, wordEnd, "enum") ||
			this._tsTextIs(wordStart, wordEnd, "import")
		);
	}

	/**
	 * Whether what follows `export default` or `export async` at `pos` may
	 * be only types: an interface, or a function without a body.
	 * @param {number} pos where the word after `export` ends
	 * @returns {boolean} false where it is JavaScript for certain
	 */
	_tsMayBeTypeOnlyDefault(pos) {
		let start = this._scanGap(pos);
		let end = this._tsWordEnd(pos);
		if (this._tsTextIs(start, end, "interface")) return true;
		if (this._tsTextIs(start, end, "async")) {
			start = this._scanGap(end);
			end = this._tsWordEnd(end);
		}
		return (
			this._tsTextIs(start, end, "function") && !this._tsFunctionHasBody(end)
		);
	}

	/**
	 * Whether the class member at the current token may be one only types
	 * make up, ruled out where its key settles it: a field, or a method with
	 * a body.
	 * @returns {boolean} false where it is JavaScript for certain
	 */
	_tsMayBeTypeOnlyMember() {
		const type = this.type;
		let keyEnd = this.end;
		if (type === tokTypes.name) {
			const word = /** @type {string} */ (this.value);
			// the reader checks `override` and the modifiers' order
			if (word === "abstract" || word === "declare" || word === "override") {
				return true;
			}
			if (MEMBER_MODIFIERS.has(word)) {
				keyEnd = this._tsMemberKeyEnd(this.end, word === "static");
				if (keyEnd < 0) return true;
			}
		} else if (
			type !== tokTypes.string &&
			type !== tokTypes.num &&
			type !== tokTypes.privateId &&
			type.keyword === undefined
		) {
			return true;
		}
		const input = this.input;
		const next = this._scanGap(keyEnd);
		const ch = input.charCodeAt(next);
		// `<` or `?` may open a signature; `=`, `;`, `:` and the rest a field
		if (ch === 60 || ch === 63) return true;
		if (ch !== 40) return false;
		const close = this._tsParenEnd(next);
		if (close < 0) return true;
		const after = this._scanGap(close);
		const body = input.charCodeAt(after);
		if (body === 123) return false;
		return body !== 58 || !this._tsBodyAfterType(after + 1);
	}

	/**
	 * Where a member's key ends past the modifier ending at `pos`, read as
	 * characters: a word but `static` modifies only what is on its line.
	 * @param {number} pos where the modifier at the current token ends
	 * @param {boolean} isStatic whether that modifier is `static`
	 * @returns {number} where the key ends, -1 where the characters do not settle it or the reader must check the modifiers
	 */
	_tsMemberKeyEnd(pos, isStatic) {
		const input = this.input;
		let end = pos;
		for (;;) {
			const start = this._scanGap(end);
			if (this._scanGapNewline && !(isStatic && end === pos)) return end;
			const ch = input.charCodeAt(start);
			if (ch === 34 || ch === 39) return this._tsSkipQuoted(start);
			const nameStart = ch === 35 ? start + 1 : start;
			const wordEnd = this._tsNameEnd(nameStart);
			if (wordEnd === nameStart || (ch >= 48 && ch <= 57)) {
				// `get(`, `static =`, `static {`: the word read last is the key
				return ch === 91 || ch === 42 || ch === 35 ? -1 : end;
			}
			if (ch === 35) return wordEnd;
			let modifier = false;
			for (let i = 0; i < MEMBER_MODIFIER_LIST.length; i++) {
				const word = MEMBER_MODIFIER_LIST[i];
				if (this._tsTextIs(start, wordEnd, word)) {
					if (
						word === "abstract" ||
						word === "declare" ||
						word === "override" ||
						(isStatic && ACCESSIBILITY.has(word))
					) {
						return -1;
					}
					if (word === "static") isStatic = true;
					modifier = true;
					break;
				}
			}
			if (!modifier) return wordEnd;
			end = wordEnd;
		}
	}

	/**
	 * Skip an inline `type` import or export specifier and its comma.
	 * @returns {boolean} whether one was skipped
	 */
	_tsTypeSpecifier() {
		if (!this.isContextual("type")) return false;
		const end = this._tsScan(this._tsReadTypeSpecifier);
		if (end < 0) return false;
		this._tsSkipTo(end, tokTypes.comma, true);
		return true;
	}

	parseParenExpression() {
		this.expect(tokTypes.parenL);
		const val = this.parseExpression();
		this.expect(tokTypes.parenR);
		return val;
	}

	/**
	 * @param {boolean=} isFor whether this is the head of a `for` statement
	 * @returns {boolean} whether `using` heads a declaration
	 */
	isUsing(isFor) {
		return this.isUsingKeyword(false, isFor);
	}

	/**
	 * @param {boolean=} isFor whether this is the head of a `for` statement
	 * @returns {boolean} whether `await using` heads a declaration
	 */
	isAwaitUsing(isFor) {
		return this.isUsingKeyword(true, isFor);
	}

	/** @returns {boolean} whether `export` is followed by a declaration */
	shouldParseExportStatement() {
		const keyword = this.type.keyword;
		return (
			keyword === "var" ||
			keyword === "const" ||
			keyword === "class" ||
			keyword === "function" ||
			this.isLet() ||
			this.isAsyncFunction()
		);
	}

	/**
	 * @param {UnfinishedNode} node the export node
	 * @returns {Declaration} the exported declaration
	 */
	parseExportDeclaration(node) {
		return /** @type {Declaration} */ (this.parseStatement(null));
	}

	/**
	 * @param {KeyedNode} prop the property whose `get`/`set` was just read
	 * @returns {void}
	 */
	parseGetterSetter(prop) {
		const target =
			/** @type {Node & { key: Node & { name: string }, value: Node & { params: Node[] }, kind: string }} */ (
				prop
			);
		const kind = this._nameOf(target.key);
		this._dropKey(target.key);
		this.parsePropertyName(prop);
		target.value = /** @type {Node & { params: Node[] }} */ (
			this.parseMethod(false)
		);
		target.kind = kind;
		const paramCount = target.kind === "get" ? 0 : 1;
		if (target.value.params.length !== paramCount) {
			const start = target.value.start;
			if (target.kind === "get") {
				this.raiseRecoverable(start, "getter should have no params");
			} else {
				this.raiseRecoverable(start, "setter should have exactly one param");
			}
		} else if (
			target.kind === "set" &&
			this._typeOf(target.value.params[0]) === "RestElement"
		) {
			this.raiseRecoverable(
				this._startOf(target.value.params[0]),
				"Setter cannot use rest params"
			);
		}
	}

	/**
	 * @param {UnfinishedNode} node the function node
	 * @returns {void}
	 */
	parseFunctionParams(node) {
		this.expect(tokTypes.parenL);
		// no holes: the list is read with `allowEmpty` off
		node.params = /** @type {Pattern[]} */ (
			this.parseBindingList(tokTypes.parenR, false, this._ecmaVersion >= 8)
		);
		this.checkYieldAwaitInDefaultParams();
	}

	/** @returns {boolean} whether an async arrow's body follows */
	shouldParseAsyncArrow() {
		return !this.canInsertSemicolon() && this.eat(tokTypes.arrow);
	}

	/**
	 * @param {number} startPos where the arrow starts
	 * @param {PositionLike | null | undefined} startLoc its start position
	 * @param {(Expression | Pattern | SpreadElement)[]} exprList its parameters
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {TreeOf<NodeOf<"ArrowFunctionExpression">>} the arrow function
	 */
	parseSubscriptAsyncArrow(startPos, startLoc, exprList, forInit) {
		// the `async` callee was a keyword, not a read
		const scopes = scopeLog;
		if (scopes !== null) scopes.add(SCOPE_UNREAD, startPos, 0, "", 0, 0);
		return this.parseArrowExpression(
			this.startNodeAt(startPos, startLoc),
			exprList,
			true,
			forInit
		);
	}

	/**
	 * @param {(Expression | Pattern)[]} exprList what the parentheses held
	 * @returns {boolean} whether an arrow body may follow
	 */
	shouldParseArrow(exprList) {
		return !this.canInsertSemicolon();
	}

	/**
	 * @param {number} startPos where the arrow starts
	 * @param {PositionLike | null | undefined} startLoc its start position
	 * @param {(Expression | Pattern)[]} exprList its parameters
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {TreeOf<NodeOf<"ArrowFunctionExpression">>} the arrow function
	 */
	parseParenArrowList(startPos, startLoc, exprList, forInit) {
		return this.parseArrowExpression(
			this.startNodeAt(startPos, startLoc),
			exprList,
			false,
			forInit
		);
	}

	/**
	 * @template {TreeChild<AnyNode>} T
	 * @param {T} item what the parentheses held
	 * @returns {T} the same item
	 */
	parseParenItem(item) {
		return item;
	}

	/**
	 * @param {boolean=} allowModifiers whether the item may carry modifiers
	 * @returns {Pattern} the item
	 */
	parseAssignableListItem(allowModifiers) {
		if (this._ts) return this._tsAssignableListItem();
		const element = this.parseMaybeDefault(this.start, this.startLoc);
		this.parseBindingListItem(element);
		return element;
	}

	/**
	 * @template {Pattern} T
	 * @param {T} param the bound target
	 * @returns {T} the same target
	 */
	parseBindingListItem(param) {
		return param;
	}

	/**
	 * @returns {Pattern} the catch clause's parameter
	 */
	parseCatchClauseParam() {
		const param = this.parseBindingAtom();
		if (this._ts) this._tsAnnotation(param);
		const simple = this._typeOf(param) === "Identifier";
		this.enterScope(simple ? SCOPE_SIMPLE_CATCH : 0);
		this.checkLValPattern(param, simple ? BIND_SIMPLE_CATCH : BIND_LEXICAL);
		this.expect(tokTypes.parenR);
		return param;
	}

	/** @returns {boolean} whether the current token can name a class element */
	isClassElementNameStart() {
		const type = this.type;
		return Boolean(
			type === tokTypes.name ||
			type === tokTypes.privateId ||
			type === tokTypes.num ||
			type === tokTypes.string ||
			type === tokTypes.bracketL ||
			type.keyword
		);
	}

	/**
	 * @param {number} pos where to read
	 * @returns {number} the code point there, joining a surrogate pair
	 */
	fullCharCodeAt(pos) {
		const code = this.input.charCodeAt(pos);
		if (code <= 0xd7ff || code >= 0xdc00) return code;
		const next = this.input.charCodeAt(pos + 1);
		return next <= 0xdbff || next >= 0xe000
			? code
			: (code << 10) + next - 0x35fdc00;
	}

	/** @returns {number} the code point at the tokenizer's position */
	fullCharCodeAtPos() {
		return this.fullCharCodeAt(this.pos);
	}

	/**
	 * @param {number} code the code point at the tokenizer's position
	 * @returns {void}
	 */
	readToken(code) {
		// identifiers may start with an escape, so '\' dispatches to readWord too
		if (isIdentifierStart(code, this._ecmaVersion >= 6) || code === 92) {
			return this.readWord();
		}
		return this.getTokenFromCode(code);
	}

	/** @returns {TokContextLike} the innermost context */
	curContext() {
		return this.context[this.context.length - 1];
	}

	/**
	 * @param {TokContextLike} tokenCtx the context the token really opened
	 * @returns {void}
	 */
	overrideContext(tokenCtx) {
		if (this.curContext() !== tokenCtx) {
			this.context[this.context.length - 1] = /** @type {TokContextShim} */ (
				tokenCtx
			);
		}
	}

	/**
	 * A module reads `<!--` as `<`, `!` and `--`, where a script, as webpack
	 * emits a module into, reads an HTML-style comment.
	 * @param {number} pos where the `<` is
	 * @returns {void}
	 */
	readHtmlOpenAsOperators(pos) {
		// a script would read this text otherwise, so no in-place fallback to one
		this._moduleSyntaxSeen = true;
		if (this._htmlOpensAsOperators === null) this._htmlOpensAsOperators = [];
		this._htmlOpensAsOperators.push(pos);
	}

	/**
	 * Whether the enclosing function is a generator. A parse reads its scope: a
	 * method's `*` pushes no `function` context, which only the tokenizer reads.
	 * The tokenizer alone enters no function scope, so it reads its contexts.
	 * @returns {boolean} true where `yield` is an operator
	 */
	inGeneratorContext() {
		if (this.parsing) return this.inGenerator;
		for (let i = this.context.length - 1; i >= 1; i--) {
			const context = this.context[i];
			if (context.token === "function") {
				return /** @type {boolean} */ (context.generator);
			}
		}
		return false;
	}

	/** @returns {TokContextLike[]} the context stack a fresh parser starts with */
	initialContext() {
		return [CTX_B_STAT];
	}

	/** @returns {ParserScope} the innermost scope */
	currentScope() {
		return this.scopeStack[this.scopeStack.length - 1];
	}

	/** @returns {ParserScope} the innermost scope `var` reaches */
	currentVarScope() {
		for (let i = this.scopeStack.length - 1; ; i--) {
			const scope = this.scopeStack[i];
			if (
				scope.flags &
				(SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK)
			) {
				return scope;
			}
		}
	}

	/** @returns {ParserScope} the innermost scope that binds `this` */
	currentThisScope() {
		for (let i = this.scopeStack.length - 1; ; i--) {
			const scope = this.scopeStack[i];
			if (
				scope.flags &
					(SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK) &&
				!(scope.flags & SCOPE_ARROW)
			) {
				return scope;
			}
		}
	}

	/**
	 * @param {{ flags: number }} scope the scope to ask about
	 * @returns {boolean | number} whether function names bind like `var` in it
	 */
	treatFunctionsAsVarInScope(scope) {
		return Boolean(
			scope.flags & SCOPE_FUNCTION ||
			(!this.inModule && scope.flags & SCOPE_TOP)
		);
	}

	/**
	 * @returns {boolean} whether the current position is inside a function body
	 */
	get inFunction() {
		return (this.currentVarScope().flags & SCOPE_FUNCTION) > 0;
	}

	/**
	 * @returns {boolean} whether the enclosing function is a generator
	 */
	get inGenerator() {
		return (this.currentVarScope().flags & SCOPE_GENERATOR) > 0;
	}

	/**
	 * @returns {boolean} whether the enclosing function is async
	 */
	get inAsync() {
		return (this.currentVarScope().flags & SCOPE_ASYNC) > 0;
	}

	/**
	 * @returns {boolean} whether `await` is usable at the current position
	 */
	get canAwait() {
		for (let i = this.scopeStack.length - 1; i >= 0; i--) {
			const flags = this.scopeStack[i].flags;
			if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT)) {
				return false;
			}
			if (flags & SCOPE_FUNCTION) return (flags & SCOPE_ASYNC) > 0;
		}
		return (
			(this.inModule && this._ecmaVersion >= 13) ||
			this.options.allowAwaitOutsideFunction === true
		);
	}

	/**
	 * @returns {boolean} whether a `return` statement is allowed here
	 */
	get allowReturn() {
		if (this.inFunction) return true;
		return Boolean(
			this.options.allowReturnOutsideFunction &&
			this.currentVarScope().flags & SCOPE_TOP
		);
	}

	/**
	 * @returns {boolean} whether `super.x` is allowed here
	 */
	get allowSuper() {
		return (
			(this.currentThisScope().flags & SCOPE_SUPER) > 0 ||
			this.options.allowSuperOutsideMethod === true
		);
	}

	/**
	 * @returns {boolean} whether `super()` is allowed here
	 */
	get allowDirectSuper() {
		return (this.currentThisScope().flags & SCOPE_DIRECT_SUPER) > 0;
	}

	/**
	 * @returns {boolean | number} whether function declarations bind like vars here
	 */
	get treatFunctionsAsVar() {
		return this.treatFunctionsAsVarInScope(this.currentScope());
	}

	/**
	 * @returns {boolean} whether `new.target` is allowed here
	 */
	get allowNewDotTarget() {
		for (let i = this.scopeStack.length - 1; i >= 0; i--) {
			const flags = this.scopeStack[i].flags;
			if (
				flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT) ||
				(flags & SCOPE_FUNCTION && !(flags & SCOPE_ARROW))
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * @returns {boolean} whether a `using` declaration is allowed here
	 */
	get allowUsing() {
		const flags = this.currentScope().flags;
		if (flags & SCOPE_SWITCH) return false;
		if (!this.inModule && flags & SCOPE_TOP) return false;
		return true;
	}

	/**
	 * @returns {boolean} whether the current position is in a static block
	 */
	get inClassStaticBlock() {
		return (this.currentVarScope().flags & SCOPE_CLASS_STATIC_BLOCK) > 0;
	}

	/**
	 * Report a parse error, naming where in the source it was found.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/location.js
	 * @param {number} pos where the error is
	 * @param {string} message what is wrong
	 * @returns {never} never returns
	 */
	raise(pos, message) {
		if (programParsing) reportParseError(this, pos, message, "error");
		const loc = getLineInfo(this.input, pos);
		message += ` (${loc.line}:${loc.column})`;
		const err =
			/** @type {SyntaxError & { pos: number, loc: ParserPosition, raisedAt: number }} */ (
				new SyntaxError(message)
			);
		err.pos = pos;
		err.loc = loc;
		err.raisedAt = this.pos;
		throw err;
	}

	/**
	 * An error the parse can go on past: `parseProgram` reports it and goes on.
	 * @param {number} pos where the error is
	 * @param {string} message what is wrong
	 * @returns {void}
	 */
	raiseRecoverable(pos, message) {
		if (programParsing) {
			reportParseError(this, pos, message, "warning");
			return;
		}
		const loc = getLineInfo(this.input, pos);
		message += ` (${loc.line}:${loc.column})`;
		const err =
			/** @type {SyntaxError & { pos: number, loc: ParserPosition, raisedAt: number }} */ (
				new SyntaxError(message)
			);
		err.pos = pos;
		err.loc = loc;
		err.raisedAt = this.pos;
		throw err;
	}

	/**
	 * Report a bad escape, unless it sits in a tagged template, where the raw
	 * text is still well-formed and only the cooked value is lost.
	 * @param {number} position where the escape is
	 * @param {string} message what is wrong
	 * @returns {void}
	 */
	invalidStringToken(position, message) {
		if (this.inTemplateElement && this._ecmaVersion >= 9) {
			throw INVALID_TEMPLATE_ESCAPE_ERROR;
		} else {
			this.raise(position, message);
		}
	}

	/** @returns {void} */
	tryReadTemplateToken() {
		this.inTemplateElement = true;
		try {
			this.readTmplToken();
		} catch (err) {
			if (err === INVALID_TEMPLATE_ESCAPE_ERROR) {
				this.readInvalidTemplateToken();
			} else {
				throw err;
			}
		}
		this.inTemplateElement = false;
	}

	/** @returns {void} */
	readInvalidTemplateToken() {
		const input = this.input;
		for (; this.pos < input.length; this.pos++) {
			switch (input[this.pos]) {
				case "\\":
					++this.pos;
					break;
				case "$":
					if (input[this.pos + 1] !== "{") break;
				// falls through
				case "`":
					return this.finishToken(
						tokTypes.invalidTemplate,
						input.slice(this.start, this.pos)
					);
				case "\r":
					if (input[this.pos + 1] === "\n") ++this.pos;
				// falls through
				case "\n":
				case "\u2028":
				case "\u2029":
					++this.curLine;
					this.lineStart = this.pos + 1;
					break;
			}
		}
		this.raise(this.start, "Unterminated template");
	}

	// ----- tokenizer fast paths -----

	/** @returns {void} */
	nextToken() {
		const context = this.context;
		// the stack keeps its bottom context, so there is always one
		/** @type {TokContextShim} */
		const curContext = context[context.length - 1];
		// WHY: only a template's context keeps whitespace, and it alone reads its
		// own tokens: acorn's nextToken minus its dead location bookkeeping (no
		// space skipping, EOF probe, then the context's reader).
		if (curContext.preserveSpace) {
			this._newlineBefore = 2;
			this.start = this.pos;
			if (this.pos >= this.input.length) {
				return this.finishToken(tokTypes.eof);
			}
			return /** @type {(parser: SyntaxParser) => void} */ (
				curContext.override
			)(this);
		}
		const input = this.input;
		const len = input.length;
		let pos = this.pos;
		// line terminators are flagged while skipping, so ASI needs no gap re-scan;
		// a delegated path (acorn html comments) may eat part of it, so 2 = unknown
		/** @type {0 | 1 | 2} */
		let newline = pos === this.lastTokEnd ? 0 : 2;
		// one CHAR_CLASS load classifies each char for both the skip loop and
		// the token dispatch below (yuku's ws_class/ident/punct tables in one)
		let code = 0;
		let cls = CLS_OTHER;
		while (pos < len) {
			code = input.charCodeAt(pos);
			cls = CHAR_CLASS[code];
			if (cls < CLS_SPACE) {
				if (cls === CLS_UNICODE) {
					// unicode whitespace / line terminators: the cold reader consumes them
					this.pos = pos;
					this._skipSpaceCold();
					pos = this.pos;
					if (newline === 0) newline = 2;
					code = pos < len ? input.charCodeAt(pos) : 0;
					cls = CHAR_CLASS[code];
				}
				break;
			}
			if (cls === CLS_SPACE) {
				// space, tab, VT, FF (no CRLF/line bookkeeping in lazy mode)
				pos++;
				// indentation repeats one character, which this loop only compares
				while (pos < len && input.charCodeAt(pos) === code) pos++;
			} else if (cls === CLS_NEWLINE) {
				newline = 1;
				pos++;
			} else {
				const next = input.charCodeAt(pos + 1);
				if (next === 42) {
					this.pos = pos;
					this.skipBlockComment();
					pos = this.pos;
					// the comment body may hold a line terminator
					if (newline === 0) newline = 2;
				} else if (next === 47) {
					this.pos = pos;
					this.skipLineComment(2);
					pos = this.pos;
				} else {
					// a division/regexp token, not a comment
					cls = CLS_OTHER;
					break;
				}
			}
		}
		this._newlineBefore = newline;
		this.pos = pos;
		this.start = pos;
		if (pos >= len) return this.finishToken(tokTypes.eof);
		switch (cls) {
			case CLS_IDENT: {
				// WHY: a word is read here, not in a callee: a name is a third of all
				// tokens, and the call costs more than the scan of a short one.
				const wordStart = pos;
				// WHY: each 4 chars go to their own key (see `wordSlot`), which is all a
				// hit compares; a word past the 12 chars the keys hold stops here and
				// `_readLongWord` finds its end.
				let key0 = 0;
				let key1 = 0;
				let key2 = 0;
				let wordPos = wordStart;
				let wordCls = CLS_OTHER;
				let limit = wordStart + 4;
				while (wordPos < limit) {
					const wordCh = input.charCodeAt(wordPos);
					wordCls = CHAR_CLASS[wordCh];
					// CLS_DIGIT and CLS_IDENT are the two identifier-continue classes; past
					// the end the char is NaN and its class undefined, which stops it too
					if (!(wordCls <= CLS_IDENT)) break;
					key0 = (key0 << 7) | wordCh;
					wordPos++;
				}
				if (wordPos === limit) {
					limit += 4;
					while (wordPos < limit) {
						const wordCh = input.charCodeAt(wordPos);
						wordCls = CHAR_CLASS[wordCh];
						if (!(wordCls <= CLS_IDENT)) break;
						key1 = (key1 << 7) | wordCh;
						wordPos++;
					}
					if (wordPos === limit) {
						limit += 4;
						while (wordPos < limit) {
							const wordCh = input.charCodeAt(wordPos);
							wordCls = CHAR_CLASS[wordCh];
							if (!(wordCls <= CLS_IDENT)) break;
							key2 = (key2 << 7) | wordCh;
							wordPos++;
						}
						if (wordPos === limit) {
							wordCls = CHAR_CLASS[input.charCodeAt(wordPos)];
							if (wordCls <= CLS_IDENT) {
								return this._readLongWord(wordStart, wordPos);
							}
						}
					}
				}
				if (wordCls === CLS_UNICODE) {
					// an escape or a non-ASCII char: restart cold, where those rules live
					return this._finishWordSlow(this._readWord1Cold());
				}
				this.containsEsc = false;
				this.pos = wordPos;
				const wordLen = wordPos - wordStart;
				if (wordLen < 2) return this._readWordUncacheable(wordStart, wordPos);
				// `wordSlot` inlined: a call costs more than its arithmetic unoptimized
				let hash = key0 % WORD_CACHE_SLOTS;
				if (key1 !== 0) {
					hash = (hash * 31 + (key1 % WORD_CACHE_SLOTS)) % WORD_CACHE_SLOTS;
					if (key2 !== 0) {
						hash = (hash * 31 + (key2 % WORD_CACHE_SLOTS)) % WORD_CACHE_SLOTS;
					}
				}
				// read through a local: each read of the module binding checks the array
				// again, where a local's reads share one check
				const keys = WORD_KEYS;
				const keyBase = hash * 4;
				const record = keys[keyBase + 3];
				if (
					keys[keyBase] !== key0 ||
					keys[keyBase + 1] !== key1 ||
					keys[keyBase + 2] !== key2 ||
					record >>> 11 !== this._wordLookupsId
				) {
					return this._readWordIntoCache(
						wordStart,
						wordPos,
						hash,
						key0,
						key1,
						key2
					);
				}
				const cached = WORD_CACHE[hash];
				this._wordKind = record & 7;
				// a type index of 0 is a name, so a name reads no type
				if ((record & 0x7f8) !== 0) {
					return this.finishToken(WORD_TYPES[(record >>> 3) & 0xff], cached);
				}
				// finishToken(name) inlined: offset/type/value stores plus
				// name.updateContext (as in the owned finishToken)
				this.end = wordPos;
				const prevType = this.type;
				this.type = tokTypes.name;
				this.value = cached;
				// only `of` and `yield` can re-allow an expression, which a helper checks;
				// their first keys rule out every other name without a string compare
				this.exprAllowed =
					(key0 === KEY0_OF || key0 === KEY0_YIELD) &&
					this._nameAllowsExpression(cached, prevType);
				return;
			}
			case CLS_PUNCT: {
				const type = /** @type {TokenType} */ (SIMPLE_PUNCT[code]);
				this.pos = pos + 1;

				// finishToken inlined for the simple punctuators (no value, and
				// their context updates are per-char static)
				this.end = pos + 1;
				const prevType = this.type;
				this.type = type;
				this.value = undefined;
				switch (code) {
					case 41:
					case 125: {
						// parenR/braceR.updateContext, inlined
						if (context.length === 1) {
							this.exprAllowed = true;
							break;
						}
						let out = /** @type {TokContextShim} */ (context.pop());
						if (
							out === CTX_B_STAT &&
							/** @type {TokContextShim} */ (context[context.length - 1])
								.token === "function"
						) {
							out = /** @type {TokContextShim} */ (context.pop());
						}
						this.exprAllowed = !out.isExpr;
						break;
					}
					case 123:
						// braceL.updateContext, inlined
						context.push(this.braceIsBlock(prevType) ? CTX_B_STAT : CTX_B_EXPR);
						this.exprAllowed = true;
						break;
					case 40: {
						// parenL.updateContext, inlined
						const statementParens =
							prevType === tokTypes._if ||
							prevType === tokTypes._for ||
							prevType === tokTypes._with ||
							prevType === tokTypes._while;
						context.push(statementParens ? CTX_P_STAT : CTX_P_EXPR);
						this.exprAllowed = true;
						break;
					}
					case 58:
						// colon.updateContext, inlined: only a key `function:` or `class:`
						// pushed no body; a `?:` in `extends` keeps the class context
						if (
							(prevType === tokTypes._function ||
								prevType === tokTypes._class) &&
							/** @type {TokContextShim} */ (context[context.length - 1])
								.token === "function"
						) {
							context.pop();
						}
						this.exprAllowed = true;
						break;
					case 93:
						// bracketR: no context hook, beforeExpr is false
						this.exprAllowed = false;
						break;
					default:
						// semi, comma, bracketL: no context hook, beforeExpr is true
						this.exprAllowed = true;
				}
				return;
			}
			case CLS_DOT: {
				// `.` not starting `.5` or `...`: skip readTokenDot's re-dispatch
				const next = input.charCodeAt(pos + 1);
				if ((next < 48 || next > 57) && next !== 46) {
					// finishToken inlined: `.` has no context hook and opens no regexp
					this.pos = this.end = pos + 1;
					this.type = tokTypes.dot;
					this.value = undefined;
					this.exprAllowed = false;
					return;
				}
				return this.getTokenFromCode(code);
			}
			case CLS_EQ: {
				// `=` not starting `==` or `=>`: skip readTokenEqExcl + finishOp slice
				const next = input.charCodeAt(pos + 1);
				if (next !== 61 && next !== 62) {
					// finishToken inlined: `=` has no context hook and an operand follows
					this.pos = this.end = pos + 1;
					this.type = tokTypes.eq;
					this.value = "=";
					this.exprAllowed = true;
					return;
				}
				return this.getTokenFromCode(code);
			}
			case CLS_UNICODE:
				return this.readToken(this.fullCharCodeAtPos());
			default:
				return this.getTokenFromCode(code);
		}
	}

	/**
	 * @param {TokenType} type the token's kind
	 * @param {TokenValue=} value what it carries
	 * @returns {void}
	 */
	finishToken(type, value) {
		this.end = this.pos;
		const prevType = this.type;
		this.type = type;
		this.value = value;
		/** @type {TokenTypeInternal} */
		const internal = type;
		// WHY: the types without a context hook are the majority and are answered
		// here, the rest in `_updateContext`. Keeping the two apart is what holds
		// this method under V8's inlining budget - inlined at its ~30 call sites it
		// costs no call at all, and whole it was over the limit and inlined nowhere.
		if (internal.updateContext === null) {
			// keyword-after-dot forbids an expression, else `beforeExpr` says whether
			// a `/` next opens a regexp or divides. `name` has a hook, so it is not
			// here; acorn gives every keyword-after-dot case one too.
			this.exprAllowed =
				(prevType === tokTypes.dot || prevType === tokTypes.questionDot) &&
				internal.keyword !== undefined
					? false
					: internal.beforeExpr;
			return;
		}
		this._updateContext(internal, prevType, value);
	}

	/**
	 * `finishToken`'s tail for the token types carrying a context hook: acorn's
	 * `updateContext`, inlined per type.
	 * @param {TokenTypeInternal} internal the token's kind
	 * @param {TokenType} prevType the kind before it
	 * @param {(string | number | bigint | null | { pattern: string, flags: string, value: RegExp | null })=} value what it carries
	 * @returns {void}
	 */
	_updateContext(internal, prevType, value) {
		/** @type {TokenType} */
		const type = internal;
		if (type === tokTypes.name) {
			// name.updateContext, inlined for the commonest token: only `of` /
			// `yield` (outside a `.` access, ES6+) can re-allow an expression
			this.exprAllowed =
				((value === "of" && !this.exprAllowed && !this.parsing) ||
					(value === "yield" && this.inGeneratorContext())) &&
				prevType !== tokTypes.dot &&
				prevType !== tokTypes.questionDot &&
				this._ecmaVersion >= 6;
		} else {
			const update =
				/** @type {(prevType: TokenType) => void} */
				(internal.updateContext);
			if (
				internal.keyword !== undefined &&
				(prevType === tokTypes.dot || prevType === tokTypes.questionDot)
			) {
				// `.function` etc.: keyword-after-dot wins over the type's own hook
				this.exprAllowed = false;
			} else {
				update.call(this, prevType);
			}
		}
	}

	/**
	 * Whether a `{` here opens a block rather than an object literal, which the
	 * token before it decides.
	 * @param {TokenType} prevType the token before the brace
	 * @returns {boolean} whether it opens a block
	 */
	braceIsBlock(prevType) {
		const context = this.context;
		/** @type {TokContextShim} */
		const parent = context[context.length - 1];
		if (parent === CTX_F_EXPR || parent === CTX_F_STAT) return true;
		if (
			prevType === tokTypes.colon &&
			(parent === CTX_B_STAT || parent === CTX_B_EXPR)
		) {
			return !parent.isExpr;
		}
		// after `return`, or after `yield`/`of` (name with exprAllowed), a line
		// terminator decides between block and expression
		if (
			prevType === tokTypes._return ||
			(prevType === tokTypes.name && this.exprAllowed)
		) {
			return this._gapHasNewline();
		}
		if (
			prevType === tokTypes._else ||
			prevType === tokTypes.semi ||
			prevType === tokTypes.eof ||
			prevType === tokTypes.parenR ||
			prevType === tokTypes.arrow
		) {
			return true;
		}
		if (prevType === tokTypes.braceL) return parent === CTX_B_STAT;
		if (
			prevType === tokTypes._var ||
			prevType === tokTypes._const ||
			prevType === tokTypes.name
		) {
			return false;
		}
		return !this.exprAllowed;
	}

	/**
	 * Allocation-free mirror of acorn's `skipWhiteSpace` regexp: advances over
	 * whitespace and comments from `pos` without touching tokenizer state,
	 * flagging line terminators (including inside comments) in
	 * `_scanGapNewline`. An unterminated block comment stops the scan, exactly
	 * like the regexp.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/whitespace.js
	 * @param {number} pos scan start offset
	 * @returns {number} offset of the first char past the gap
	 */
	_scanGap(pos) {
		const input = this.input;
		const len = input.length;
		let newline = false;
		while (pos < len) {
			const ch = input.charCodeAt(pos);
			if (ch === 32 || ch === 9 || ch === 11 || ch === 12 || ch === 160) {
				pos++;
			} else if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
				newline = true;
				pos++;
			} else if (ch === 60 && !this.inModule && input.startsWith("<!--", pos)) {
				pos += 4;
				while (pos < len) {
					const commentCh = input.charCodeAt(pos);
					if (
						commentCh === 10 ||
						commentCh === 13 ||
						commentCh === 0x2028 ||
						commentCh === 0x2029
					) {
						break;
					}
					pos++;
				}
			} else if (
				ch === 45 &&
				newline &&
				!this.inModule &&
				input.startsWith("-->", pos)
			) {
				pos += 3;
				while (pos < len) {
					const commentCh = input.charCodeAt(pos);
					if (
						commentCh === 10 ||
						commentCh === 13 ||
						commentCh === 0x2028 ||
						commentCh === 0x2029
					) {
						break;
					}
					pos++;
				}
			} else if (ch === 47) {
				const next = input.charCodeAt(pos + 1);
				if (next === 47) {
					pos += 2;
					while (pos < len) {
						const commentCh = input.charCodeAt(pos);
						if (
							commentCh === 10 ||
							commentCh === 13 ||
							commentCh === 0x2028 ||
							commentCh === 0x2029
						) {
							break;
						}
						pos++;
					}
				} else if (next === 42) {
					const end = input.indexOf("*/", pos + 2);
					if (end === -1) break;
					if (!newline) {
						for (let i = pos + 2; i < end; i++) {
							const commentCh = input.charCodeAt(i);
							if (
								commentCh === 10 ||
								commentCh === 13 ||
								commentCh === 0x2028 ||
								commentCh === 0x2029
							) {
								newline = true;
								break;
							}
						}
					}
					pos = end + 2;
				} else {
					break;
				}
			} else if (
				ch >= 5760 &&
				nonASCIIwhitespace.test(String.fromCharCode(ch))
			) {
				pos++;
			} else {
				break;
			}
		}
		this._scanGapNewline = newline;
		return pos;
	}

	/**
	 * Whether a `let` here opens a lexical declaration rather than naming a
	 * variable, which needs a look-ahead past the keyword.
	 * @param {string | null=} context the statement context
	 * @returns {boolean} whether it declares
	 */
	isLet(context) {
		if (this._ecmaVersion < 6 || !this.isContextual("let")) return false;
		let next = this._scanGap(this.pos);
		let nextCh = this.fullCharCodeAt(next);
		// `let [` is an explicit negative lookahead for ExpressionStatement
		if (nextCh === 91 || nextCh === 92) return true; // '[', '\'
		if (context) return false;
		if (nextCh === 123) return true; // '{'
		if (isIdentifierStart(nextCh)) {
			const start = next;
			do {
				next += nextCh <= 0xffff ? 1 : 2;
			} while (isIdentifierChar((nextCh = this.fullCharCodeAt(next))));
			if (nextCh === 92) return true;
			if (isRelationalKeyword(this.input, start, next)) return false;
			// A line break before a word no binding may take ends `let` as a name.
			return !(
				this._scanGapNewline &&
				this.keywords.test(this.input.slice(start, next))
			);
		}
		return false;
	}

	/**
	 * Whether `async` here heads a function declaration, which no line break may
	 * separate from the `function` keyword.
	 * @returns {boolean} whether it does
	 */
	isAsyncFunction() {
		if (this._ecmaVersion < 8 || !this.isContextual("async")) return false;
		const input = this.input;
		const next = this._scanGap(this.pos);
		if (this._scanGapNewline || !input.startsWith("function", next)) {
			return false;
		}
		if (next + 8 === input.length) return true;
		const after = this.fullCharCodeAt(next + 8);
		return !(isIdentifierChar(after) || after === 92);
	}

	/**
	 * Whether `using` (or `await using`) here heads a declaration rather than
	 * naming a variable.
	 * @param {boolean} isAwaitUsing whether the `await` form is being tested
	 * @param {boolean=} isFor whether this is the head of a `for` statement
	 * @returns {boolean} whether it declares
	 */
	isUsingKeyword(isAwaitUsing, isFor) {
		if (
			this._ecmaVersion < 17 ||
			!this.isContextual(isAwaitUsing ? "await" : "using")
		) {
			return false;
		}
		const input = this.input;
		let next = this._scanGap(this.pos);
		if (this._scanGapNewline) return false;
		if (isAwaitUsing) {
			const usingEndPos = next + 5;
			let after;
			if (
				!input.startsWith("using", next) ||
				usingEndPos === input.length ||
				isIdentifierChar((after = this.fullCharCodeAt(usingEndPos))) ||
				after === 92
			) {
				return false;
			}
			next = this._scanGap(usingEndPos);
			if (this._scanGapNewline) return false;
		}
		let ch = this.fullCharCodeAt(next);
		if (!isIdentifierStart(ch) && ch !== 92) return false;
		const idStart = next;
		do {
			next += ch <= 0xffff ? 1 : 2;
		} while (isIdentifierChar((ch = this.fullCharCodeAt(next))));
		if (ch === 92) return true;
		if (isRelationalKeyword(input, idStart, next)) return false;
		if (
			isFor &&
			!isAwaitUsing &&
			next - idStart === 2 &&
			input.charCodeAt(idStart) === 111 &&
			input.charCodeAt(idStart + 1) === 102
		) {
			// `for (using of ...)`: only an initializer keeps it a declaration,
			// or TypeScript's annotation of one
			next = this._scanGap(next);
			if (this._ts && input.charCodeAt(next) === 58) return true;
			if (
				input.charCodeAt(next) !== 61 ||
				(ch = input.charCodeAt(next + 1)) === 61 ||
				ch === 62
			) {
				return false;
			}
		}
		return true;
	}

	/**
	 * Whether the gap before the current token holds a line terminator, served
	 * from the owned tokenizer's flag when known.
	 * @returns {boolean} whether a line terminator precedes the current token
	 */
	_gapHasNewline() {
		const newlineBefore = this._newlineBefore;
		if (newlineBefore !== 2) return newlineBefore === 1;
		const input = this.input;
		const end = this.start;
		for (let i = this.lastTokEnd; i < end; i++) {
			const ch = input.charCodeAt(i);
			// LF, CR, LS, PS - acorn's `lineBreak` alternation
			if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
				// memoize: the gap is fixed until `nextToken` rewrites the flag, and
				// ASI probes repeat per token (e.g. names behind a /*#__PURE__*/ comment)
				this._newlineBefore = 1;
				return true;
			}
		}
		this._newlineBefore = 0;
		return false;
	}

	/**
	 * Move past the current token.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {boolean=} ignoreEscapeSequenceInKeyword whether an escaped keyword is allowed
	 * @returns {void}
	 */
	next(ignoreEscapeSequenceInKeyword) {
		// `containsEsc` is a parser field and almost always false; testing it first
		// keeps the TokenType load off the common path.
		if (
			this.containsEsc &&
			!ignoreEscapeSequenceInKeyword &&
			this.type.keyword
		) {
			this.raiseRecoverable(
				this.start,
				`Escape sequence in keyword ${this.type.keyword}`
			);
		}
		const onTokenRead = this._onTokenRead;
		if (onTokenRead !== null) onTokenRead(this);
		this.lastTokEnd = this.end;
		this.lastTokStart = this.start;
		this.nextToken();
	}

	/**
	 * @param {TokenType} type the token's kind
	 * @param {number} size how many characters it spans
	 * @returns {void}
	 */
	finishOp(type, size) {
		const pos = this.pos;
		const input = this.input;
		if (size === 1) {
			this.pos = pos + 1;
			return this.finishToken(type, input.slice(pos, pos + 1));
		}
		let key = input.charCodeAt(pos) | (input.charCodeAt(pos + 1) << 7);
		if (size > 2) {
			key |= input.charCodeAt(pos + 2) << 14;
			if (size > 3) key |= input.charCodeAt(pos + 3) << 21;
		}
		let str = OP_CACHE.get(key);
		if (str === undefined) {
			str = input.slice(pos, pos + size);
			OP_CACHE.set(key, str);
		}
		this.pos = pos + size;
		return this.finishToken(type, str);
	}

	/**
	 * Reads the longest operator the source holds where the tokenizer stands.
	 * @param {number} code the first character
	 * @param {Operator} operator the operator it is alone
	 * @returns {void}
	 */
	_readOperator(code, operator) {
		const { input, pos } = this;
		let end = pos + 1;
		let next = input.charCodeAt(end);
		if (next === operator.otherNext && this._readOtherOperator(code, pos)) {
			return;
		}
		for (;;) {
			const longer =
				next === 61 ? operator.equal : next === code ? operator.doubled : null;
			if (longer === null) break;
			operator = longer;
			next = input.charCodeAt(++end);
		}
		this.pos = end;
		this.finishToken(operator.type, operator.value);
	}

	/**
	 * Reads what an operator's `otherNext` may open: `=>`, `?.` or, in a script, the `<!--` or `-->` of an HTML comment.
	 * @param {number} code the first character
	 * @param {number} pos where it is
	 * @returns {boolean} whether it opened one, read with what follows a comment
	 */
	_readOtherOperator(code, pos) {
		const { input } = this;
		const after = input.charCodeAt(pos + 2);
		if (code === 61) {
			this.pos = pos + 2;
			this.finishToken(tokTypes.arrow);
			return true;
		}
		if (code === 63) {
			// before a digit, `?.5` is a conditional's, as acorn reads one at the end
			if (!(after < 48 || after > 57)) return false;
			this.pos = pos + 2;
			this.finishToken(tokTypes.questionDot, "?.");
			return true;
		}
		if (code === 45) {
			// `-->` opens an HTML line comment only at the start of a line
			// (acorn readToken_plus_min): https://github.com/acornjs/acorn/blob/8.15.0/acorn/src/tokenize.js#L599-L618
			if (
				after !== 62 ||
				this.inModule ||
				(this.lastTokEnd !== 0 &&
					!lineBreak.test(input.slice(this.lastTokEnd, pos)))
			) {
				return false;
			}
			this.skipLineComment(3);
		} else {
			// `<!--` opens an HTML line comment (acorn readTokenLtGt):
			// https://github.com/acornjs/acorn/blob/8.15.0/acorn/src/tokenize.js#L620-L649
			if (after !== 45 || input.charCodeAt(pos + 3) !== 45) return false;
			if (this.inModule) {
				this.readHtmlOpenAsOperators(pos);
				return false;
			}
			this.skipLineComment(4);
		}
		this.skipSpace();
		this.nextToken();
		return true;
	}

	/**
	 * @param {number} code the code point at the tokenizer's position
	 * @returns {void}
	 */
	getTokenFromCode(code) {
		if (!this._fullTokenFastPath) {
			return base.getTokenFromCode.call(this, code);
		}
		const operator = OPERATORS[code];
		if (operator !== undefined) return this._readOperator(code, operator);
		const input = this.input;
		const pos = this.pos;
		switch (code) {
			case 46: {
				// '.': number, ellipsis or plain dot
				const next = input.charCodeAt(pos + 1);
				if (next >= 48 && next <= 57) return this.readNumber(true);
				if (next === 46 && input.charCodeAt(pos + 2) === 46) {
					this.pos = pos + 3;
					return this.finishToken(tokTypes.ellipsis);
				}
				this.pos = pos + 1;
				return this.finishToken(tokTypes.dot);
			}
			case 47:
				// '/': regexp in expression position, otherwise /= or /
				if (this.exprAllowed) {
					this.pos = pos + 1;
					return this.readRegexp();
				}
				return this._readOperator(code, DIVISION);
			case 96:
				// '`'
				this.pos = pos + 1;
				return this.finishToken(tokTypes.backQuote);
			case 48: {
				// '0': radix literals split off before the decimal reader
				const next = input.charCodeAt(pos + 1);
				if (next === 120 || next === 88) return this._readRadixNumber(16);
				if (next === 111 || next === 79) return this._readRadixNumber(8);
				if (next === 98 || next === 66) return this._readRadixNumber(2);
				return this.readNumber(false);
			}
			case 49:
			case 50:
			case 51:
			case 52:
			case 53:
			case 54:
			case 55:
			case 56:
			case 57:
				return this.readNumber(false);
			case 34:
			case 39:
				return this.readString(code);
			default:
				return this._getUnknownOrPrivate(code);
		}
	}

	/**
	 * Read an identifier's text, recording in `containsEsc` whether any of it
	 * was written as an escape - which stops it reading as a keyword.
	 * @returns {string} the identifier
	 */
	readWord1() {
		const input = this.input;
		const start = this.pos;
		const len = input.length;
		let pos = start;
		let cls = CLS_OTHER;
		while (pos < len) {
			cls = CHAR_CLASS[input.charCodeAt(pos)];
			// CLS_DIGIT and CLS_IDENT are the two identifier-continue classes
			if (cls > CLS_IDENT) break;
			pos++;
		}
		if (cls === CLS_UNICODE) {
			// an escape or a non-ASCII char: restart cold, where those rules live
			return this._readWord1Cold();
		}
		this.containsEsc = false;
		this.pos = pos;
		const wordLen = pos - start;
		// Single-char words skip the cache (V8 serves those slices from its
		// single-character table without allocating); long words skip it too.
		if (wordLen >= 2 && wordLen <= WORD_CACHE_MAX_LEN) {
			// the keys `nextToken` packs, in one loop: this reads only private
			// names and regular expression flags
			let key0 = 0;
			let key1 = 0;
			let key2 = 0;
			for (let i = 0; i < wordLen; i++) {
				const ch = input.charCodeAt(start + i);
				if (i < 4) key0 = (key0 << 7) | ch;
				else if (i < 8) key1 = (key1 << 7) | ch;
				else key2 = (key2 << 7) | ch;
			}
			const keys = WORD_KEYS;
			const slot = wordSlot(key0, key1, key2);
			const keyBase = slot * 4;
			if (
				keys[keyBase] === key0 &&
				keys[keyBase + 1] === key1 &&
				keys[keyBase + 2] === key2
			) {
				return WORD_CACHE[slot];
			}
			const word = input.slice(start, pos);
			WORD_CACHE[slot] = word;
			keys[keyBase] = key0;
			keys[keyBase + 1] = key1;
			keys[keyBase + 2] = key2;
			keys[keyBase + 3] = 0;
			return word;
		}
		return input.slice(start, pos);
	}

	/**
	 * @param {number} quote which quote opened the string
	 * @returns {void}
	 */
	readString(quote) {
		if (this._ecmaVersion < 10) {
			return base.readString.call(this, quote);
		}
		const input = this.input;
		const len = input.length;
		const quotePos = this.pos;
		const start = quotePos + 1;
		let pos = start;
		for (;;) {
			const ch = input.charCodeAt(pos);
			// above a backslash is no quote, escape or line break: one compare for most
			if (ch > 92) {
				pos++;
				continue;
			}
			// acorn raises with `pos` at the end or line break that cut it short
			if (pos >= len) {
				this.pos = pos;
				this.raise(this.start, "Unterminated string constant");
			}
			if (ch === quote) break;
			if (ch === 92) {
				// any escape: restart in the cold reader (this.pos is still on the
				// quote), which cooks them all. Keeping none of that here is what keeps
				// this method small enough to inline, and an escaped string is rare.
				this.pos = quotePos;
				return this._readStringCold(quote);
			}
			if (ch === 10 || ch === 13) {
				// bare LF/CR is unterminated; LS/PS stay valid at ES2019+
				this.pos = pos;
				this.raise(this.start, "Unterminated string constant");
			}
			pos++;
		}
		this.pos = pos + 1;
		const valueLen = pos - start;
		this.finishToken(
			tokTypes.string,
			valueLen >= 2 && valueLen <= SLICE_CACHE_MAX_LEN
				? getShortSlice(input, start, pos)
				: input.slice(start, pos)
		);
	}

	/**
	 * @param {boolean} startsWithDot whether the literal opened with `.`
	 * @returns {void}
	 */
	readNumber(startsWithDot) {
		if (startsWithDot) return this._readNumberCold(startsWithDot);
		const input = this.input;
		const start = this.pos;
		const len = input.length;
		const first = input.charCodeAt(start);
		let pos;
		if (first === 48) {
			const c1 = start + 1 < len ? input.charCodeAt(start + 1) : 0;
			if (c1 === 46) {
				// `0.<digits>`
				pos = start + 1;
			} else if (c1 > 127 || IDENT_CHAR[c1] === 1) {
				// 0x/0o/0b, 0e..., 0n, 0_, legacy `0NN`, or `0`+identifier: acorn
				return this._readNumberCold(startsWithDot);
			} else {
				// bare `0` before punctuation/operator/whitespace/EOF
				this.pos = start + 1;
				return this.finishToken(tokTypes.num, 0);
			}
		} else {
			// integer digits, accumulated numerically for the integer-only case:
			// both getTokenFromCode call this on a digit, here `1`-`9`
			let value = first - 48;
			pos = start + 1;
			while (pos < len) {
				const ch = input.charCodeAt(pos);
				if (ch >= 48 && ch <= 57) {
					value = value * 10 + (ch - 48);
					pos++;
				} else {
					break;
				}
			}
			const after = pos < len ? input.charCodeAt(pos) : 0;
			if (after !== 46) {
				// no fraction: exponent, separator, bigint suffix or a trailing
				// identifier char all need acorn's full handling and exact errors
				if (
					after === 101 ||
					after === 69 ||
					after === 95 ||
					after === 110 ||
					after > 127 ||
					IDENT_CHAR[after] === 1
				) {
					return this._readNumberCold(startsWithDot);
				}
				// 15 digits always fit exactly into a double
				if (pos - start > 15) {
					return this._readNumberCold(startsWithDot);
				}
				this.pos = pos;
				return this.finishToken(tokTypes.num, value);
			}
			// a fraction follows the integer part
		}
		// decimal fraction: `pos` is at the '.'
		pos++;
		while (pos < len) {
			const ch = input.charCodeAt(pos);
			if (ch >= 48 && ch <= 57) pos++;
			else break;
		}
		const after = pos < len ? input.charCodeAt(pos) : 0;
		// exponent, a second dot, separator, bigint suffix or trailing identifier
		if (
			after === 46 ||
			after === 101 ||
			after === 69 ||
			after === 95 ||
			after === 110 ||
			after > 127 ||
			IDENT_CHAR[after] === 1
		) {
			return this._readNumberCold(startsWithDot);
		}
		this.pos = pos;
		// the cached slice also pre-warms the slot parseLiteral's raw reuses
		this.finishToken(
			tokTypes.num,
			Number.parseFloat(
				pos - start <= SLICE_CACHE_MAX_LEN
					? getShortSlice(input, start, pos)
					: input.slice(start, pos)
			)
		);
	}

	/**
	 * Whether a directive prologue starting at `start` opens with `"use strict"`.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.19.0/acorn/src/parseutil.js
	 * @param {number} start where the prologue may begin
	 * @returns {boolean} whether the code is strict
	 */
	strictDirective(start) {
		if (this.options.ecmaVersion < 5) return false;
		const input = this.input;
		// most bodies open with neither a string nor a comment, told off the
		// characters without running the regexps below
		let at = start;
		let first = input.charCodeAt(at);
		while (first === 32 || (first >= 9 && first <= 13)) {
			first = input.charCodeAt(++at);
		}
		if (first !== 34 && first !== 39 && first !== 47 && first < 128) {
			return false;
		}
		for (;;) {
			// Skip whitespace and comments (acorn's `skipWhiteSpace`, sticky).
			STRICT_SKIP_WS.lastIndex = start;
			start += /** @type {RegExpExecArray} */ (STRICT_SKIP_WS.exec(input))[0]
				.length;
			STRICT_LITERAL.lastIndex = start;
			const match = STRICT_LITERAL.exec(input);
			if (!match) return false;
			if ((match[1] || match[2]) === "use strict") {
				STRICT_SKIP_WS.lastIndex = start + match[0].length;
				const spaceAfter = /** @type {RegExpExecArray} */ (
					STRICT_SKIP_WS.exec(input)
				);
				const end = spaceAfter.index + spaceAfter[0].length;
				const next = input.charAt(end);
				return (
					end === input.length ||
					next === ";" ||
					next === "}" ||
					(STRICT_LINE_BREAK.test(spaceAfter[0]) &&
						!(
							/[(`.[/*%<>=,?^&]/.test(next) ||
							((next === "+" || next === "-") &&
								input.charAt(end + 1) !== next) ||
							(next === "!" && input.charAt(end + 1) === "=") ||
							(next === "i" && keywordOperatorAt(this, end))
						))
				);
			}
			start += match[0].length;

			// Skip semicolon, if any.
			STRICT_SKIP_WS.lastIndex = start;
			start += /** @type {RegExpExecArray} */ (STRICT_SKIP_WS.exec(input))[0]
				.length;
			if (input[start] === ";") start++;
		}
	}

	/** @returns {void} */
	readTmplToken() {
		const input = this.input;
		const start = this.pos;
		const len = input.length;
		let pos = start;
		while (pos < len) {
			const ch = input.charCodeAt(pos);
			// above the backtick is no end, `${`, escape or CR
			if (ch > 96) {
				pos++;
				continue;
			}
			if (ch === 96 || (ch === 36 && input.charCodeAt(pos + 1) === 123)) {
				if (
					pos === this.start &&
					(this.type === tokTypes.template ||
						this.type === tokTypes.invalidTemplate)
				) {
					if (ch === 36) {
						this.pos = pos + 2;
						return this.finishToken(tokTypes.dollarBraceL);
					}
					this.pos = pos + 1;
					return this.finishToken(tokTypes.backQuote);
				}
				this.pos = pos;
				return this.finishToken(tokTypes.template, input.slice(start, pos));
			}
			// backslash and CR need the cooked-string building of the cold reader
			if (ch === 92 || ch === 13) {
				return this._readTmplTokenCold();
			}
			pos++;
		}
		this.pos = pos;
		this.raise(this.start, "Unterminated template");
	}

	/** @returns {void} */
	skipSpace() {
		const input = this.input;
		const len = input.length;
		let pos = this.pos;
		while (pos < len) {
			const ch = input.charCodeAt(pos);
			// 9-13 and 32 cover tab, LF, VT, FF, CR and space
			if (ch === 32 || (ch > 8 && ch < 14)) {
				pos++;
			} else if (ch === 47 || ch > 127) {
				// comments or unicode whitespace: hand off to the cold reader
				this.pos = pos;
				return this._skipSpaceCold();
			} else {
				break;
			}
		}
		this.pos = pos;
	}

	// ----- cold-path readers (ported from acorn's tokenizer, reached only from
	// the fast paths above; the base tokenizer keeps acorn's own) -----

	/**
	 * acorn `readInt`: reads `radix`-base digits (optionally exactly `len` of
	 * them), honoring ES2021 `_` separators.
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {number} radix numeric radix
	 * @param {number=} len fixed digit count (for escapes), else read greedily
	 * @param {boolean=} maybeLegacyOctal whether a leading zero disallows separators
	 * @returns {number | null} the integer value, or null when no digits matched
	 */
	_readInt(radix, len, maybeLegacyOctal) {
		const input = this.input;
		const allowSeparators = this._ecmaVersion >= 12 && len === undefined;
		const isLegacyOctal =
			maybeLegacyOctal === true && input.charCodeAt(this.pos) === 48;
		const start = this.pos;
		let total = 0;
		let lastCode = 0;
		for (
			let i = 0, e = len === undefined ? Infinity : len;
			i < e;
			++i, ++this.pos
		) {
			const code = input.charCodeAt(this.pos);
			let val;
			if (allowSeparators && code === 95) {
				if (isLegacyOctal) {
					this.raiseRecoverable(
						this.pos,
						"Numeric separator is not allowed in legacy octal numeric literals"
					);
				}
				if (lastCode === 95) {
					this.raiseRecoverable(
						this.pos,
						"Numeric separator must be exactly one underscore"
					);
				}
				if (i === 0) {
					this.raiseRecoverable(
						this.pos,
						"Numeric separator is not allowed at the first of digits"
					);
				}
				lastCode = code;
				continue;
			}
			if (code >= 97) val = code - 97 + 10;
			else if (code >= 65) val = code - 65 + 10;
			else if (code >= 48 && code <= 57) val = code - 48;
			else val = Infinity;
			if (val >= radix) break;
			lastCode = code;
			total = total * radix + val;
		}
		if (allowSeparators && lastCode === 95) {
			this.raiseRecoverable(
				this.pos - 1,
				"Numeric separator is not allowed at the last of digits"
			);
		}
		if (this.pos === start || (len !== undefined && this.pos - start !== len)) {
			return null;
		}
		return total;
	}

	/**
	 * acorn `readRadixNumber`: `0x`/`0o`/`0b` integer or bigint literals.
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {number} radix numeric radix (2/8/16)
	 * @returns {void}
	 */
	_readRadixNumber(radix) {
		const input = this.input;
		const start = this.pos;
		this.pos += 2;
		/** @type {number | bigint | null} */
		let val = this._readInt(radix);
		if (val === null) {
			this.raise(this.start + 2, `Expected number in radix ${radix}`);
		}
		if (this._ecmaVersion >= 11 && input.charCodeAt(this.pos) === 110) {
			val = stringToBigInt(input.slice(start, this.pos));
			++this.pos;
		} else if (isIdentifierStart(this.fullCharCodeAtPos())) {
			this.raise(this.pos, "Identifier directly after number");
		} else if (val > Number.MAX_SAFE_INTEGER) {
			// acorn keeps the sum of the digits, which rounds more than once
			val = radixToNumber(input.slice(start, this.pos));
		}
		return this.finishToken(tokTypes.num, val);
	}

	/**
	 * acorn `readNumber`: decimal/float/legacy-octal/bigint literals (the fast
	 * path handles only plain integers and simple fractions).
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {boolean} startsWithDot whether the literal started with `.`
	 * @returns {void}
	 */
	_readNumberCold(startsWithDot) {
		const input = this.input;
		const start = this.pos;
		// readNumber hands over only at a digit, so the digits read are never none
		if (!startsWithDot) this._readInt(10, undefined, true);
		let octal = this.pos - start >= 2 && input.charCodeAt(start) === 48;
		if (octal && this.strict) this.raise(start, "Invalid number");
		let next = input.charCodeAt(this.pos);
		if (!octal && !startsWithDot && this._ecmaVersion >= 11 && next === 110) {
			const val = stringToBigInt(input.slice(start, this.pos));
			++this.pos;
			if (isIdentifierStart(this.fullCharCodeAtPos())) {
				this.raise(this.pos, "Identifier directly after number");
			}
			return this.finishToken(tokTypes.num, val);
		}
		if (octal && /[89]/.test(input.slice(start, this.pos))) octal = false;
		if (next === 46 && !octal) {
			++this.pos;
			this._readInt(10);
			next = input.charCodeAt(this.pos);
		}
		if ((next === 69 || next === 101) && !octal) {
			next = input.charCodeAt(++this.pos);
			if (next === 43 || next === 45) ++this.pos;
			if (this._readInt(10) === null) this.raise(start, "Invalid number");
		}
		if (isIdentifierStart(this.fullCharCodeAtPos())) {
			this.raise(this.pos, "Identifier directly after number");
		}
		const val = stringToNumber(input.slice(start, this.pos), octal);
		return this.finishToken(tokTypes.num, val);
	}

	/**
	 * acorn `readCodePoint`: a `\u{...}` or `\uXXXX` escape.
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @returns {number} the escaped code point
	 */
	_readCodePoint() {
		const input = this.input;
		const ch = input.charCodeAt(this.pos);
		let code;
		if (ch === 123) {
			if (this._ecmaVersion < 6) this.unexpected();
			const codePos = ++this.pos;
			code = this._readHexChar(input.indexOf("}", this.pos) - this.pos);
			++this.pos;
			if (code > 0x10ffff) {
				this.invalidStringToken(codePos, "Code point out of bounds");
			}
		} else {
			code = this._readHexChar(4);
		}
		return code;
	}

	/**
	 * acorn `readHexChar`: exactly `len` hex digits.
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {number} len number of hex digits
	 * @returns {number} the parsed code
	 */
	_readHexChar(len) {
		const codePos = this.pos;
		const n = this._readInt(16, len);
		if (n === null) {
			this.invalidStringToken(codePos, "Bad character escape sequence");
		}
		return /** @type {number} */ (n);
	}

	/**
	 * acorn `readString`: the escape-bearing string reader (the fast path cooks
	 * only the common single-char escapes inline).
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {number} quote quote char code
	 * @returns {void}
	 */
	_readStringCold(quote) {
		const input = this.input;
		const len = input.length;
		let out = "";
		let pos = this.pos + 1;
		let chunkStart = pos;
		for (;;) {
			// acorn raises with `pos` at the end or line break that cut it short
			if (pos >= len) {
				this.pos = pos;
				this.raise(this.start, "Unterminated string constant");
			}
			const ch = input.charCodeAt(pos);
			if (ch === quote) break;
			if (ch === 92) {
				// escapes often follow one another (`\n\t`), leaving nothing between
				if (pos !== chunkStart) out += input.slice(chunkStart, pos);
				this.pos = pos;
				out += this._readEscapedChar(false);
				chunkStart = pos = this.pos;
			} else {
				// readString delegates below ES2019, where LS and PS end a string too
				if (ch === 10 || ch === 13) {
					this.pos = pos;
					this.raise(this.start, "Unterminated string constant");
				}
				pos++;
			}
		}
		this.pos = pos + 1;
		out += input.slice(chunkStart, pos);
		return this.finishToken(tokTypes.string, out);
	}

	/**
	 * acorn `readTmplToken`: the escape/CR-normalizing template reader. Invalid
	 * escapes throw acorn's sentinel via `invalidStringToken`, which acorn's own
	 * `tryReadTemplateToken` (not overridden here) catches to re-read raw.
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @returns {void}
	 */
	_readTmplTokenCold() {
		const input = this.input;
		let out = "";
		let chunkStart = this.pos;
		for (;;) {
			if (this.pos >= input.length) {
				this.raise(this.start, "Unterminated template");
			}
			const ch = input.charCodeAt(this.pos);
			// Reached past the backslash or CR that sent it here, never at a chunk's
			// start, which `readTmplToken` reads itself.
			if (ch === 96 || (ch === 36 && input.charCodeAt(this.pos + 1) === 123)) {
				out += input.slice(chunkStart, this.pos);
				return this.finishToken(tokTypes.template, out);
			}
			if (ch === 92) {
				out += input.slice(chunkStart, this.pos);
				out += this._readEscapedChar(true);
				chunkStart = this.pos;
			} else if (isNewLine(ch)) {
				out += input.slice(chunkStart, this.pos);
				++this.pos;
				// only CR(LF) cooks to "\n"; LS/PS cook to themselves
				if (ch === 13) {
					if (input.charCodeAt(this.pos) === 10) ++this.pos;
					out += "\n";
				} else if (ch === 10) {
					out += "\n";
				} else {
					out += String.fromCharCode(ch);
				}
				chunkStart = this.pos;
			} else {
				++this.pos;
			}
		}
	}

	/**
	 * acorn `readEscapedChar`: cooks one backslash escape in a string/template.
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {boolean} inTemplate whether the escape is in a template literal
	 * @returns {string} the cooked replacement (may be `""`)
	 */
	_readEscapedChar(inTemplate) {
		const input = this.input;
		let ch = input.charCodeAt(++this.pos);
		++this.pos;
		switch (ch) {
			case 110:
				return "\n";
			case 114:
				return "\r";
			case 120:
				return String.fromCharCode(this._readHexChar(2));
			case 117:
				return codePointToString(this._readCodePoint());
			case 116:
				return "\t";
			case 98:
				return "\b";
			case 118:
				return "\v";
			case 102:
				return "\f";
			case 13:
				if (input.charCodeAt(this.pos) === 10) ++this.pos;
			// falls through
			case 10:
				return "";
			case 56:
			case 57:
				if (this.strict) {
					this.invalidStringToken(this.pos - 1, "Invalid escape sequence");
				}
				if (inTemplate) {
					this.invalidStringToken(
						this.pos - 1,
						"Invalid escape sequence in template string"
					);
				}
			// falls through
			default:
				if (ch >= 48 && ch <= 55) {
					let octalStr = /** @type {RegExpMatchArray} */ (
						/^[0-7]+/.exec(input.slice(this.pos - 1, this.pos + 2))
					)[0];
					let octal = Number.parseInt(octalStr, 8);
					if (octal > 255) {
						octalStr = octalStr.slice(0, -1);
						octal = Number.parseInt(octalStr, 8);
					}
					this.pos += octalStr.length - 1;
					ch = input.charCodeAt(this.pos);
					if (
						(octalStr !== "0" || ch === 56 || ch === 57) &&
						(this.strict || inTemplate)
					) {
						this.invalidStringToken(
							this.pos - 1 - octalStr.length,
							inTemplate
								? "Octal literal in template string"
								: "Octal literal in strict mode"
						);
					}
					return String.fromCharCode(octal);
				}
				if (isNewLine(ch)) return "";
				return String.fromCharCode(ch);
		}
	}

	/**
	 * acorn `readWord1`: the escape-/astral-aware identifier reader (the fast
	 * path handles pure-ASCII words).
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @returns {string} the (possibly escape-cooked) word
	 */
	_readWord1Cold() {
		const input = this.input;
		this.containsEsc = false;
		let word = "";
		let first = true;
		let chunkStart = this.pos;
		const astral = this._ecmaVersion >= 6;
		while (this.pos < input.length) {
			const ch = this.fullCharCodeAtPos();
			if (isIdentifierChar(ch, astral)) {
				this.pos += ch <= 0xffff ? 1 : 2;
			} else if (ch === 92) {
				this.containsEsc = true;
				word += input.slice(chunkStart, this.pos);
				const escStart = this.pos;
				if (input.charCodeAt(++this.pos) !== 117) {
					this.invalidStringToken(
						this.pos,
						"Expecting Unicode escape sequence \\uXXXX"
					);
				}
				++this.pos;
				const esc = this._readCodePoint();
				if (!(first ? isIdentifierStart : isIdentifierChar)(esc, astral)) {
					this.invalidStringToken(escStart, "Invalid Unicode escape");
				}
				word += codePointToString(esc);
				chunkStart = this.pos;
			} else {
				break;
			}
			first = false;
		}
		return word + input.slice(chunkStart, this.pos);
	}

	/**
	 * acorn `skipSpace` (location-free): unicode whitespace and comments. Only
	 * reached from the lazy fast paths, which keep no line bookkeeping.
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @returns {void}
	 */
	_skipSpaceCold() {
		const input = this.input;
		const len = input.length;
		loop: while (this.pos < len) {
			const ch = input.charCodeAt(this.pos);
			switch (ch) {
				case 32:
				case 160:
					++this.pos;
					break;
				case 13:
					if (input.charCodeAt(this.pos + 1) === 10) ++this.pos;
				// falls through
				case 10:
				case 8232:
				case 8233:
					++this.pos;
					break;
				case 47:
					switch (input.charCodeAt(this.pos + 1)) {
						case 42:
							this.skipBlockComment();
							break;
						case 47:
							this.skipLineComment(2);
							break;
						default:
							break loop;
					}
					break;
				default:
					if (
						(ch > 8 && ch < 14) ||
						(ch >= 5760 && nonASCIIwhitespace.test(String.fromCharCode(ch)))
					) {
						++this.pos;
					} else {
						break loop;
					}
			}
		}
	}

	/**
	 * acorn `readTokenNumberSign` plus `getTokenFromCode`'s default: a private
	 * identifier (`#x`) or an unexpected-character error.
	 * https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {number} code current char code
	 * @returns {void}
	 */
	_getUnknownOrPrivate(code) {
		if (
			code === 35 &&
			this._ecmaVersion >= 13 &&
			this.pos < this.input.length - 1
		) {
			++this.pos;
			const next = this.fullCharCodeAtPos();
			if (isIdentifierStart(next, true) || next === 92) {
				return this.finishToken(tokTypes.privateId, this.readWord1());
			}
			this.raise(this.pos, `Unexpected character '${codePointToString(next)}'`);
		}
		this.raise(this.pos, `Unexpected character '${codePointToString(code)}'`);
	}

	// ----- word classification (Map/Set lookups, replaces acorn's regexps) -----

	// WHY: `readString` and `finishToken` are each held under V8's callee
	// bytecode limit (460 at the time of writing) so TurboFan inlines them at
	// their call sites; growing `readWord` to 465 once cost 1.4% before
	// `nextToken` took its word scan in. Before growing either, read the size
	// back with `node --print-bytecode --print-bytecode-filter=finishToken` and
	// keep the cold arms (`_readStringCold`, `_updateContext`) carrying the rest.
	// a word `readToken` meets, one opening with an escape or a non-ASCII char
	// or read under a plugin's own context; `nextToken` scans every other word
	/** @returns {void} */
	readWord() {
		this._finishWordSlow(this._readWord1Cold());
	}

	/**
	 * `name.updateContext` for `of` and `yield`: whether the word re-allows an
	 * expression after it.
	 * @param {string} word `of` or `yield`
	 * @param {TokenType} prevType the kind before it
	 * @returns {boolean} whether an expression may follow
	 */
	_nameAllowsExpression(word, prevType) {
		return (
			((word === "of" && !this.exprAllowed && !this.parsing) ||
				(word === "yield" && this.inGeneratorContext())) &&
			prevType !== tokTypes.dot &&
			prevType !== tokTypes.questionDot &&
			this._ecmaVersion >= 6
		);
	}

	/**
	 * The word scan's miss arm: classify the word, record it against the current
	 * keyword set and finish the token. A stale keyword set lands here too, and
	 * keeps the cached text when it still matches.
	 * @param {number} start where the word starts
	 * @param {number} end where it ends
	 * @param {number} slot its index in WORD_CACHE
	 * @param {number} key0 its first key (see `wordSlot`)
	 * @param {number} key1 its second key
	 * @param {number} key2 its third key
	 * @returns {void}
	 */
	_readWordIntoCache(start, end, slot, key0, key1, key2) {
		const lookups = this._wordLookups;
		const keys = WORD_KEYS;
		const keyBase = slot * 4;
		let word = WORD_CACHE[slot];
		if (
			keys[keyBase] !== key0 ||
			keys[keyBase + 1] !== key1 ||
			keys[keyBase + 2] !== key2
		) {
			word = WORD_CACHE[slot] = this.input.slice(start, end);
			keys[keyBase] = key0;
			keys[keyBase + 1] = key1;
			keys[keyBase + 2] = key2;
		}
		const type = classifyWord(word, lookups.keywords);
		const kind = wordKind(word, lookups);
		keys[keyBase + 3] = wordRecord(lookups.id, type, kind);
		this._wordKind = kind;
		this.finishToken(type, word);
	}

	/**
	 * The word scan's tail for a word longer than WORD_CACHE holds, as the names
	 * concatenation generates: one native scan finds where it ends.
	 * @param {number} start where the word starts
	 * @param {number} pos where the word scan stopped, inside the word
	 * @returns {void}
	 */
	_readLongWord(start, pos) {
		const input = this.input;
		WORD_TAIL.lastIndex = pos;
		WORD_TAIL.test(input);
		const end = WORD_TAIL.lastIndex;
		if (CHAR_CLASS[input.charCodeAt(end)] === CLS_UNICODE) {
			return this._finishWordSlow(this._readWord1Cold());
		}
		this.containsEsc = false;
		this.pos = end;
		this._readWordUncacheable(start, end);
	}

	/**
	 * The word scan's tail for the lengths WORD_CACHE does not hold. Every keyword is
	 * 2-10 chars, so such a word is a plain name: neither `of` nor `yield`, nor
	 * reserved.
	 * @param {number} start where the word starts
	 * @param {number} end where it ends
	 * @returns {void}
	 */
	_readWordUncacheable(start, end) {
		const word = this.input.slice(start, end);
		this._wordKind = 0;

		this.end = end;
		this.type = tokTypes.name;
		this.value = word;
		this.exprAllowed = false;
	}

	/**
	 * Uncached tail of a word read: escaped/non-ASCII, 1-char and over-long words.
	 * @param {string} word the word
	 * @returns {void}
	 */
	_finishWordSlow(word) {
		this._wordKind = -1;
		const type = classifyWord(word, this._wordLookups.keywords);
		this.finishToken(
			this.containsEsc &&
				(type === tokTypes._in || type === tokTypes._instanceof)
				? tokTypes.name
				: type,
			word
		);
	}

	/**
	 * `checkUnreserved` on a name read off its token.
	 * @param {number} start where the name starts
	 * @param {number} end where it ends
	 * @param {string} name the name
	 * @returns {void}
	 */
	_checkUnreservedAt(start, end, name) {
		// every reserved word and special name below is short lowercase ASCII, so
		// most identifiers exit on this shape gate before any string compare;
		// `yield`, `await` and `arguments` all pass it
		const lookups = this._wordLookups;
		const nameLen = name.length;
		if (nameLen < 2 || nameLen > lookups.reservedMaxLen) return;
		const firstCC = name.charCodeAt(0);
		if (firstCC < 97 || firstCC > 122) return;
		// name-first ordering: acorn's `inGenerator`/`inAsync` are getters that
		// walk the scope stack, so gate them behind the cheap string compare -
		// a plain identifier never triggers them
		if (name === "yield" && this.inGenerator) {
			this.raiseRecoverable(
				start,
				"Cannot use 'yield' as identifier inside a generator"
			);
		} else if (name === "await" && this.inAsync) {
			this.raiseRecoverable(
				start,
				"Cannot use 'await' as identifier inside an async function"
			);
		}
		const isArgumentsID =
			name === "arguments" &&
			!(start === this.statementStart && this.type === tokTypes.colon);
		if (isArgumentsID && !(this.currentThisScope().flags & SCOPE_VAR)) {
			this.raiseRecoverable(
				start,
				"Cannot use 'arguments' in class field initializer"
			);
		}
		if ((isArgumentsID || name === "await") && this.inClassStaticBlock) {
			this.raise(
				start,
				`Cannot use ${name} in class static initialization block`
			);
		}
		const kind = lookups.reservedKinds.get(name);
		if (kind === undefined) return;
		if (kind === 1) {
			this.raise(start, `Unexpected keyword '${name}'`);
		}
		if (
			this.options.ecmaVersion < 6 &&
			this.input.slice(start, end).includes("\\")
		) {
			return;
		}
		if (kind === 2 || (kind === 3 && this.strict)) {
			if (name === "await" && !this.inAsync) {
				this.raiseRecoverable(
					start,
					"Cannot use keyword 'await' outside an async function"
				);
			}
			this.raiseRecoverable(start, `The keyword '${name}' is reserved`);
		}
	}

	/**
	 * Records what a checked target does for the scope analysis: a binding
	 * declares its name, and an assignment target under defaults reads it again
	 * once per default, as the analyzer's walk counted.
	 * @param {ScopeLog} scopes the log
	 * @param {TreeChild<AnyNode>} expr the identifier
	 * @param {string} name its name
	 * @param {number} start where it starts
	 * @param {number} bindingType what kind of binding it introduces
	 * @returns {void}
	 */
	_logTarget(scopes, expr, name, start, bindingType) {
		const end = this._endOf(expr);
		if (bindingType === BIND_NONE) {
			if (patternDefaults !== 0) {
				scopes.add(SCOPE_EXTRA_READS, start, end, name, 0, patternDefaults);
			}
		} else if (bindingType !== BIND_OUTSIDE) {
			scopes.add(
				SCOPE_DECLARE,
				start,
				end,
				name,
				bindingType === BIND_VAR ? BINDS_VAR : BINDS_HERE,
				patternDefaults
			);
		}
	}

	/**
	 * Check a target that may only be an identifier or member expression, and
	 * record the binding it introduces.
	 * @param {TreeChild<AnyNode>} expr the target
	 * @param {number=} bindingType what kind of binding it introduces
	 * @param {ClashCheck=} checkClashes where duplicate parameter names are tracked
	 * @returns {void}
	 */
	checkLValSimple(expr, bindingType, checkClashes) {
		if (bindingType === undefined) bindingType = BIND_NONE;
		const isBind = bindingType !== BIND_NONE;
		const tree = this._tree;
		// an identifier is always a tree node, so its columns are read directly
		if (typeof expr === "number" && tree._types[expr] === NodeType.Identifier) {
			const name = tree.name(expr);
			const start = tree._starts[expr];
			if (this.strict) {
				const lookups = this._wordLookups;
				const len = name.length;
				const reserved =
					len >= lookups.reservedBindMinLen &&
					len <= lookups.reservedBindMaxLen &&
					lookups.reservedBindSet.has(name);
				if (reserved) {
					this.raiseRecoverable(
						start,
						`${isBind ? "Binding " : "Assigning to "}${name} in strict mode`
					);
				}
			}
			if (isBind) {
				if (bindingType === BIND_LEXICAL && name === "let") {
					this.raiseRecoverable(
						start,
						"let is disallowed as a lexically bound name"
					);
				}
				if (checkClashes) {
					if (checkClashes.has(name)) {
						this.raiseRecoverable(start, "Argument name clash");
					}
					checkClashes.add(name);
				}
				if (bindingType !== BIND_OUTSIDE) {
					this.declareName(name, bindingType, start);
				}
			}
			const scopes = scopeLog;
			if (scopes !== null) {
				this._logTarget(scopes, expr, name, start, bindingType);
			}
			return;
		}
		const type = this._typeOf(expr);
		if (type === "ChainExpression") {
			this.raiseRecoverable(
				this._startOf(expr),
				"Optional chaining cannot appear in left-hand side"
			);
			return;
		}
		// a member expression binding nothing: `toAssignable` refused one that binds
		if (type === "MemberExpression") return;
		if (type === "ParenthesizedExpression") {
			if (isBind) {
				this.raiseRecoverable(
					this._startOf(expr),
					"Binding parenthesized expression"
				);
			}
			return this.checkLValSimple(
				/** @type {AnyNode} */ (this._childOf(expr, Field.expression)),
				bindingType,
				checkClashes
			);
		}
		this.raise(
			this._startOf(expr),
			`${isBind ? "Binding" : "Assigning to"} rvalue`
		);
	}

	/**
	 * @param {TreeChild<AnyNode>} expr the target
	 * @param {number=} bindingType what kind of binding it introduces
	 * @param {ClashCheck=} checkClashes where duplicate parameter names are tracked
	 * @returns {void}
	 */
	checkLValPattern(expr, bindingType, checkClashes) {
		this._checkLValPatternTree(this._treeId(expr), bindingType, checkClashes);
	}

	/**
	 * @param {TreeChild<AnyNode>} expr the target
	 * @param {number=} bindingType what kind of binding it introduces
	 * @param {ClashCheck=} checkClashes where duplicate parameter names are tracked
	 * @returns {void}
	 */
	checkLValInnerPattern(expr, bindingType, checkClashes) {
		this._checkLValInnerPatternTree(
			this._treeId(expr),
			bindingType,
			checkClashes
		);
	}

	/** @returns {boolean} whether a semicolon may be inserted here */
	canInsertSemicolon() {
		if (this.type === tokTypes.eof || this.type === tokTypes.braceR) {
			return true;
		}
		// the owned nextToken already classified the gap; 2 (comment/unicode in
		// the gap, or a token from acorn's tokenizer) falls back to the scan
		return this._gapHasNewline();
	}

	/** @returns {Position | undefined} where the tokenizer stands, when tracked */
	curPosition() {
		if (this.options.locations) return positionAt(this.input, this.pos);
	}

	// ----- comment collection without eager text slicing -----

	/**
	 * @param {number} startSkip how many characters open the comment
	 * @returns {void}
	 */
	skipLineComment(startSkip) {
		const comments = this._lazyComments;
		if (comments === undefined && this.options.onComment) {
			return base.skipLineComment.call(this, startSkip);
		}
		const input = this.input;
		const start = this.pos;
		const len = input.length;
		let pos = start + startSkip;
		while (pos < len) {
			const ch = input.charCodeAt(pos);
			// LF, CR, LS, PS terminate the comment but are not part of it
			if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) break;
			pos++;
		}
		this.pos = pos;
		if (comments !== undefined) {
			comments.push(
				new LazyComment(false, start + startSkip, start, pos, input)
			);
			const onComment = /** @type {Options} */ (this.options).onComment;
			if (onComment) {
				/** @type {OnComment} */ (onComment)(
					false,
					input.slice(start + startSkip, pos),
					start,
					pos
				);
			}
		}
	}

	/** @returns {void} */
	skipBlockComment() {
		const comments = this._lazyComments;
		if (comments === undefined && this.options.onComment) {
			return base.skipBlockComment.call(this);
		}
		const start = this.pos;
		const end = this.input.indexOf("*/", (this.pos += 2));
		if (end === -1) this.raise(this.pos - 2, "Unterminated comment");
		this.pos = end + 2;
		if (comments !== undefined) {
			comments.push(
				new LazyComment(true, start + 2, start, this.pos, this.input)
			);
			const onComment = /** @type {Options} */ (this.options).onComment;
			if (onComment) {
				/** @type {OnComment} */ (onComment)(
					true,
					this.input.slice(start + 2, end),
					start,
					this.pos
				);
			}
		}
	}

	// ----- lazy range -----

	/** @returns {UnfinishedNode} a node starting at the current token */
	startNode() {
		return new LazyLocNode(this.start);
	}

	/**
	 * @param {number} pos where the node starts
	 * @param {PositionLike | null=} loc its start position
	 * @returns {UnfinishedNode} the node
	 */
	startNodeAt(pos, loc) {
		return new LazyLocNode(pos);
	}

	/**
	 * @template {AnyNodeType} T
	 * @param {UnfinishedNode} node the node to finish
	 * @param {T} type its ESTree type
	 * @returns {NodeOf<T>} the same node
	 */
	finishNode(node, type) {
		node.type = type;
		node.end = this.lastTokEnd;
		return /** @type {NodeOf<T>} */ (node);
	}

	// ----- owned node construction (single-shape nodes, replaces acorn's
	// start-empty-then-mutate flow one node type at a time) -----

	/**
	 * Whether the token before the current one is a `.` or a `?.`, read from
	 * the text, as the parser no longer holds the type.
	 * @returns {boolean} true after a member access's dot
	 */
	followsDot() {
		const start = this.lastTokStart;
		const length = this.lastTokEnd - start;
		return (
			this.input.charCodeAt(start + length - 1) === 46 &&
			(length === 1 || (length === 2 && this.input.charCodeAt(start) === 63))
		);
	}

	/**
	 * @param {boolean=} liberal whether a keyword may be read as a name
	 * @returns {TreeOf<Identifier>} the identifier
	 */
	parseIdent(liberal) {
		/** @type {string} */
		let name;
		const type = this.type;
		if (type === tokTypes.name) {
			name = /** @type {string} */ (this.value);
		} else if (type.keyword) {
			// keyword as identifier (`obj.class`, `{ default: x }`)
			name = type.keyword;
			// acorn #575: class/function pushed a context this use never pops,
			// except after `.` or `?.` where updateContext already ignored the keyword
			if ((name === "class" || name === "function") && !this.followsDot()) {
				this.context.pop();
			}
			this.type = tokTypes.name;
		} else {
			return this.unexpected();
		}
		const start = this.start;
		const end = this.end;
		// the reserved kind readWord memoized for this token, before next() replaces it
		const kind = this._wordKind;
		// next() inlined: the token is a name now, so no escaped keyword check
		const onTokenRead = this._onTokenRead;
		if (onTokenRead !== null) onTokenRead(this);
		this.lastTokEnd = end;
		this.lastTokStart = start;
		this.nextToken();
		// `await` is among the words the memo is not 0 for
		if (!liberal && kind !== 0) {
			this._checkUnreservedAt(start, end, name);
			if (name === "await" && !this.awaitIdentPos) {
				this.awaitIdentPos = start;
			}
		}

		return this._tree.addValueNode(TreeType.Identifier, start, end, name);
	}

	/**
	 * @param {Expression | NodeOf<"Super">} baseExpr what the subscripts apply to
	 * @param {number} startPos where the whole expression starts
	 * @param {PositionLike | null | undefined} startLoc its start position
	 * @param {boolean} noCalls whether a call would belong to an enclosing `new`
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {Expression} the expression
	 */
	parseSubscripts(baseExpr, startPos, startLoc, noCalls, forInit) {
		// acorn's probe order is (ecmaVersion, type, name, offsets, ASI,
		// potentialArrowAt); every operand is pure, so the SMI compares run
		// first and the megamorphic `.type` load only when `async` matched
		let maybeAsyncArrow = false;
		// the offsets below put the last token's end five past the arrow
		// position, which two parser fields rule out before the base is read
		if (this.lastTokEnd - this.potentialArrowAt === 5) {
			const baseStart =
				typeof baseExpr === "number" ? this._startOf(baseExpr) : baseExpr.start;
			const baseEnd =
				typeof baseExpr === "number" ? this._endOf(baseExpr) : baseExpr.end;
			maybeAsyncArrow =
				baseStart === this.potentialArrowAt &&
				baseEnd - baseStart === 5 &&
				this.lastTokEnd === baseEnd &&
				this._ecmaVersion >= 8 &&
				this._typeOf(baseExpr) === "Identifier" &&
				this._nameOf(baseExpr) === "async" &&
				!this.canInsertSemicolon();
		}
		let optionalChained = false;
		// the owned `parseSubscript` hands the base back, reading nothing, unless
		// one of these five tokens is current, so it is called only for them
		for (;;) {
			const type = this.type;
			if (this._ts && type !== tokTypes.dot) {
				const linked = this._tsSubscript(
					maybeAsyncArrow,
					/** @type {number} */ (baseExpr),
					startPos,
					noCalls,
					optionalChained
				);
				if (linked !== 0) {
					// a generic async arrow takes no subscript of its own
					if (
						linked !== baseExpr &&
						this._tree.type(linked) === NodeType.ArrowFunctionExpression
					) {
						return /** @type {TreeOf<Expression>} */ (linked);
					}
					// an instantiation holds the chain before it
					if (this._tree.type(linked) === NodeType.TSInstantiationExpression) {
						optionalChained = false;
					}
					baseExpr = /** @type {TreeOf<Expression>} */ (linked);
					continue;
				}
			}
			if (type === tokTypes.dot) {
				// `.name`, the commonest link: read here, as `parseSubscript` would,
				// and kept on, as it is never optional nor an arrow
				this.next();
				const property =
					this.type === tokTypes.privateId &&
					/** @type {string} */ (this._typeOf(baseExpr)) !== "Super"
						? this.parsePrivateIdent()
						: this.parseIdent(this.options.allowReserved !== "never");
				baseExpr = /** @type {Expression} */ (
					this._treeRef(
						TreeType.MemberExpression,
						this._tree.addNode2(
							TreeType.MemberExpression,
							startPos,
							this.lastTokEnd,
							0,
							typeof baseExpr === "number" ? baseExpr : this._treeId(baseExpr),
							typeof property === "number" ? property : this._treeId(property)
						)
					)
				);
				maybeAsyncArrow = false;
				continue;
			}
			const element =
				type !== tokTypes.dot &&
				type !== tokTypes.parenL &&
				type !== tokTypes.bracketL &&
				type !== tokTypes.questionDot &&
				type !== tokTypes.backQuote
					? baseExpr
					: this.parseSubscript(
							baseExpr,
							startPos,
							startLoc,
							noCalls,
							maybeAsyncArrow,
							optionalChained,
							forInit
						);
			if (
				typeof element === "number"
					? element !== baseExpr && this._tree.flag(Flag.optional, element)
					: /** @type {Expression & { optional?: boolean }} */ (element)
							.optional
			) {
				optionalChained = true;
			}
			// a link read always ends past its base, so in the tree only the base
			// handed back unchanged ends where it does
			if (
				(typeof element === "number"
					? element === baseExpr
					: element.end ===
						(typeof baseExpr === "number"
							? this._endOf(baseExpr)
							: baseExpr.end)) ||
				this._isLastArrow(element)
			) {
				if (optionalChained) {
					return this._treeNode(TreeType.ChainExpression, startPos, 0, element);
				}
				return /** @type {Expression} */ (element);
			}
			baseExpr = element;
			maybeAsyncArrow = false;
		}
	}

	/**
	 * @param {Expression | NodeOf<"Super">} baseExpr what the subscript applies to
	 * @param {number} startPos where the whole expression starts
	 * @param {PositionLike | null | undefined} startLoc its start position
	 * @param {boolean} noCalls whether a call would belong to an enclosing `new`
	 * @param {boolean} maybeAsyncArrow whether the base may head an async arrow
	 * @param {boolean} optionalChained whether an earlier link was optional
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {Expression | NodeOf<"Super">} the expression, or the base when nothing applied
	 */
	parseSubscript(
		baseExpr,
		startPos,
		startLoc,
		noCalls,
		maybeAsyncArrow,
		optionalChained,
		forInit
	) {
		// each probe tests the type first: a call would only find it differs
		const optional =
			this.type === tokTypes.questionDot && this.eat(tokTypes.questionDot);
		const typeArguments =
			optional && this._ts && this._tsIsLessThan()
				? this._tsTypeArguments(tokTypes.questionDot)
				: 0;
		if (noCalls && optional) {
			this.raise(
				this.lastTokStart,
				"Optional chaining cannot appear in the callee of new expressions"
			);
		}

		const computed =
			this.type === tokTypes.bracketL && this.eat(tokTypes.bracketL);
		// `parseSubscripts` reads a `.` link itself, so none arrives here
		if (
			computed ||
			(optional &&
				this.type !== tokTypes.parenL &&
				this.type !== tokTypes.backQuote)
		) {
			/** @type {TreeChild<Node>} */
			let property;
			if (computed) {
				property = this.parseExpression();
				this.expect(tokTypes.bracketR);
			} else if (
				this.type === tokTypes.privateId &&
				/** @type {string} */ (this._typeOf(baseExpr)) !== "Super"
			) {
				property = this.parsePrivateIdent();
			} else {
				property = this.parseIdent(this.options.allowReserved !== "never");
			}

			// the commonest node a parse writes, so its two slots are written in place
			return /** @type {Expression} */ (
				this._treeRef(
					TreeType.MemberExpression,
					this._tree.addNode2(
						TreeType.MemberExpression,
						startPos,
						this.lastTokEnd,
						(computed ? Flag.computed : 0) | (optional ? Flag.optional : 0),
						typeof baseExpr === "number" ? baseExpr : this._treeId(baseExpr),
						typeof property === "number" ? property : this._treeId(property)
					)
				)
			);
		} else if (
			maybeAsyncArrow &&
			!optional &&
			!noCalls &&
			this._ts &&
			this.type === tokTypes.parenL &&
			this._tsArrowAhead(this._tsInConsequent)
		) {
			return this._tsArrow(startPos, startLoc, true, forInit);
		} else if (
			!noCalls &&
			this.type === tokTypes.parenL &&
			this.eat(tokTypes.parenL)
		) {
			const refDestructuringErrors = this._acquireDestructuringErrors();
			const oldYieldPos = this.yieldPos;
			const oldAwaitPos = this.awaitPos;
			const oldAwaitIdentPos = this.awaitIdentPos;
			this.yieldPos = 0;
			this.awaitPos = 0;
			this.awaitIdentPos = 0;
			// no holes: the list is read with `allowEmpty` off; the tree walk
			// writes it from the scratch array, as only an async arrow reads it
			const intoTree = !maybeAsyncArrow || optional;
			const argCount = this._readExprList(
				tokTypes.parenR,
				this._ecmaVersion >= 8,
				false,
				refDestructuringErrors
			);
			const exprList = intoTree
				? EMPTY_NEW_ARGS
				: /** @type {(Expression | NodeOf<"SpreadElement">)[]} */ (
						this._releaseScratch(this._arrStack[this._arrDepth - 1], argCount)
					);
			if (maybeAsyncArrow && !optional && this.shouldParseAsyncArrow()) {
				this.checkPatternErrors(refDestructuringErrors, false);
				this._releaseDestructuringErrors();
				this.checkYieldAwaitInDefaultParams();
				if (this.awaitIdentPos > 0) {
					this.raise(
						this.awaitIdentPos,
						"Cannot use 'await' as identifier inside an async function"
					);
				}
				this.yieldPos = oldYieldPos;
				this.awaitPos = oldAwaitPos;
				this.awaitIdentPos = oldAwaitIdentPos;
				return this.parseSubscriptAsyncArrow(
					startPos,
					startLoc,
					exprList,
					forInit
				);
			}
			this.checkExpressionErrors(refDestructuringErrors, true);
			this._releaseDestructuringErrors();
			this.yieldPos = oldYieldPos || this.yieldPos;
			this.awaitPos = oldAwaitPos || this.awaitPos;
			this.awaitIdentPos = oldAwaitIdentPos || this.awaitIdentPos;

			const callee =
				typeof baseExpr === "number" ? baseExpr : this._treeId(baseExpr);
			const list = intoTree
				? this._releaseScratchList(this._arrStack[this._arrDepth - 1], argCount)
				: this._treeListOf(exprList);
			const call = this._tree.addNode2(
				TreeType.CallExpression,
				startPos,
				this.lastTokEnd,
				optional ? Flag.optional : 0,
				callee,
				list
			);
			if (typeArguments !== 0) {
				this._tsKeep(call, "typeArguments", typeArguments);
			}
			return /** @type {Expression} */ (
				this._treeRef(TreeType.CallExpression, call)
			);
		} else if (this.type === tokTypes.backQuote) {
			if (optional || optionalChained) {
				this.raise(
					this.start,
					"Optional chaining cannot appear in the tag of tagged template expressions"
				);
			}
			const tag =
				typeof baseExpr === "number" ? baseExpr : this._treeId(baseExpr);
			const quasi = this.parseTemplate({ isTagged: true });
			return /** @type {Expression} */ (
				this._treeRef(
					TreeType.TaggedTemplateExpression,
					this._tree.addNode2(
						TreeType.TaggedTemplateExpression,
						startPos,
						this.lastTokEnd,
						0,
						tag,
						typeof quasi === "number" ? quasi : this._treeId(quasi)
					)
				)
			);
		}
		return baseExpr;
	}

	/**
	 * @returns {TreeOf<Program>} the parsed program
	 */
	parse() {
		const saved = parsesRunning > 0 ? setRecordPoolsAside() : undefined;
		parsesRunning++;
		resetRecordPools();
		try {
			const node = /** @type {NodeInProgress<"Program">} */ (this.startNode());
			this.parsing = true;
			this.nextToken();
			const program = this.parseTopLevel(node);
			this._handOnPools();
			return program;
		} catch (err) {
			// acorn's catchStackOverflow: translate an engine stack-overflow error
			if (
				err instanceof Error &&
				(/\bstack\b.*\b(exceeded|overflow)\b/i.test(err.message) ||
					/\btoo much recursion\b/i.test(err.message))
			) {
				this.raise(this.start, "Not enough stack space to parse input");
			}
			throw err;
		} finally {
			parsesRunning--;
			if (saved !== undefined) restoreRecordPools(saved);
		}
	}

	/**
	 * Hand this finished parse's pools to the next parser and keep empty ones,
	 * so no pool is ever shared by two parsers.
	 * @returns {void}
	 */
	_handOnPools() {
		sparePools = {
			_deStack: this._deStack,
			_propHashStack: this._propHashStack,
			_arrStack: this._arrStack,
			_scopePool: this._scopePool,
			_setPool: this._setPool,
			_labelsStack: this._labelsStack
		};
		this._deStack = [];
		this._propHashStack = [];
		this._arrStack = [];
		this._scopePool = [];
		this._setPool = [];
		this._labelsStack = [];
	}

	/**
	 * Read statements until the end of input and wrap them in a `Program`.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {NodeInProgress<"Program">} node the program node to fill
	 * @returns {TreeOf<Program>} the finished program
	 */
	parseTopLevel(node) {
		/** @type {Record<string, boolean>} */
		const exports = Object.create(null);
		/** @type {(Statement | ModuleDeclaration)[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		while (this.type !== tokTypes.eof) {
			if (this._ts && this._tsTypeOnlyStatement()) continue;
			scratch[count++] = this.parseStatement(null, true, exports);
		}
		const body = this._releaseScratchList(scratch, count);
		if (this.inModule) {
			// `in` over the names, almost always none, allocates no key array
			for (const name in this.undefinedExports) {
				this.raiseRecoverable(
					this._startOf(/** @type {AnyNode} */ (this.undefinedExports[name])),
					`Export '${name}' is not defined`
				);
			}
		}
		const sourceType =
			this.options.sourceType === "commonjs"
				? "script"
				: this.options.sourceType;
		this.next();
		const program = this._treeNode(
			TreeType.Program,
			node.start,
			0,
			body,
			this._tree.addValue(sourceType)
		);
		this._adaptTreeDirectives(program);
		return program;
	}

	/**
	 * Read one statement. A statement head that is only a keyword by position -
	 * `let`, `async`, `using` - is settled by the probes above.
	 * @param {string | null=} context what encloses the statement
	 * @param {boolean=} topLevel whether it sits at the top level
	 * @param {ExportedNames=} exports where module exports are tracked
	 * @returns {Statement | ModuleDeclaration} the statement
	 */
	parseStatement(context, topLevel, exports) {
		this.statementStart = this.start;
		if (context && this._ts) {
			// a skipped statement leaves an empty one, as Node.js writes a `;`
			const start = this.start;
			if (this._tsTypeOnlyStatement()) {
				// read as that `;`, so what holds the statement ends past it
				this.lastTokStart = start;
				this.lastTokEnd = start + 1;
				return this._treeNodeAt(
					TreeType.EmptyStatement,
					start,
					start + 1,
					0,
					null
				);
			}
		}
		const startType = this.type;
		switch (startType) {
			case tokTypes._var:
			case tokTypes._const: {
				const kind = /** @type {VariableKind} */ (this.value);
				if (context && kind !== "var") this.unexpected();
				return this._parseVarStatementAt(this.start, kind);
			}
			case tokTypes._if:
				return this._parseIfStatementAt(this.start);
			case tokTypes._return:
				return this._parseReturnStatementAt(this.start);
			case tokTypes.braceL:
				// the owned parseBlock never reads the started node
				return this.parseBlock(true);
			case tokTypes._function: {
				// acorn's hanging-function guard (context = single-statement position)
				if (
					context &&
					(this.strict || (context !== "if" && context !== "label")) &&
					this._ecmaVersion >= 6
				) {
					this.unexpected();
				}
				// parseFunctionStatement, inlined without the started node
				const start = this.start;
				this.next();
				return /** @type {TreeNode<"FunctionDeclaration">} */ (
					this._parseFunctionAt(
						start,
						FUNC_STATEMENT | (context ? FUNC_HANGING_STATEMENT : 0),
						false,
						false,
						undefined
					)
				);
			}
			case tokTypes._break:
			case tokTypes._continue:
				return this._parseBreakContinueStatementAt(
					this.start,
					/** @type {string} */ (startType.keyword)
				);
			case tokTypes._for:
				return this._parseForStatementAt(this.start);
			case tokTypes._switch:
				return this._parseSwitchStatementAt(this.start);
			case tokTypes._throw:
				return this._parseThrowStatementAt(this.start);
			case tokTypes._try:
				return this._parseTryStatementAt(this.start);
			case tokTypes._while:
				return this._parseWhileStatementAt(this.start);
			case tokTypes.semi: {
				const start = this.start;
				this.next();

				return this._treeNode(TreeType.EmptyStatement, start, 0);
			}
			case tokTypes._debugger: {
				const start = this.start;
				this.next();
				this.semicolon();

				return this._treeNode(TreeType.DebuggerStatement, start, 0);
			}
			case tokTypes._do: {
				const start = this.start;
				this.next();
				this.labels.push(LOOP_LABEL);
				const body = /** @type {Statement} */ (this.parseStatement("do"));
				this.labels.pop();
				this.expect(tokTypes._while);
				const test = this.parseParenExpression();
				// from ES2015 the semicolon after a do-while is optional
				if (this._ecmaVersion >= 6) this.eat(tokTypes.semi);
				else this.semicolon();

				return this._treeNode(TreeType.DoWhileStatement, start, 0, body, test);
			}
			case tokTypes._with: {
				if (this.strict) this.raise(this.start, "'with' in strict mode");
				const start = this.start;
				this.next();
				const object = this.parseParenExpression();
				const bodyStart = this.start;
				const body = /** @type {Statement} */ (this.parseStatement("with"));
				if (scopeLog !== null) {
					scopeLog.scope(
						"with",
						"WithStatement",
						start,
						bodyStart,
						this.lastTokEnd,
						0,
						-1
					);
				}

				return this._treeNode(TreeType.WithStatement, start, 0, object, body);
			}
			case tokTypes._export:
			case tokTypes._import: {
				// from ES2020 an import( / import. head is an expression statement,
				// peeked without acorn's skipWhiteSpace.exec allocation
				if (startType === tokTypes._import && this._ecmaVersion >= 11) {
					const next = this._scanGap(this.pos);
					const nextCh = this.input.charCodeAt(next);
					if (nextCh === 40 || nextCh === 46) {
						const start = this.start;
						return this._parseExpressionStatementAt(
							start,
							this.parseExpression()
						);
					}
				}
				if (!this.options.allowImportExportEverywhere) {
					if (!topLevel) {
						this.raise(
							this.start,
							"'import' and 'export' may only appear at the top level"
						);
					}
					if (!this.inModule) {
						this.raise(
							this.start,
							"'import' and 'export' may appear only with 'sourceType: module'"
						);
					}
				}
				const node = this.startNode();
				return startType === tokTypes._import
					? this.parseImport(node)
					: this.parseExport(node, exports);
			}
			case tokTypes._class: {
				if (context) this.unexpected();
				return /** @type {TreeNode<"ClassDeclaration">} */ (
					this.parseClass(this.startNode(), true)
				);
			}
			default: {
				if (startType === tokTypes.name) {
					const value = this.value;
					if (value === "let") {
						if (this.isLet(context)) {
							// mirrors acorn's `context && kind !== "var"` rejection
							if (context) this.unexpected();
							return this._parseVarStatementAt(this.start, "let");
						}
						// `let` as a plain identifier: expression/label tail below
					} else if (value === "async") {
						// `async function` statement head, acorn's dispatch with the
						// started node folded away
						if (this.isAsyncFunction()) {
							// a truthy context raises, so the statement bit stands alone
							if (context) this.unexpected();
							const start = this.start;
							this.next();
							this.next();
							return /** @type {TreeNode<"FunctionDeclaration">} */ (
								this._parseFunctionAt(
									start,
									FUNC_STATEMENT,
									false,
									true,
									undefined
								)
							);
						}
						// plain `async` identifier: expression/label tail below
					} else if (value === "using" || value === "await") {
						const usingKind = this.isAwaitUsing(false)
							? "await using"
							: this.isUsing(false)
								? "using"
								: null;
						if (usingKind !== null) {
							if (!this.allowUsing) {
								this.raise(
									this.start,
									"Using declaration cannot appear in the top level when source type is `script` or in the bare case statement"
								);
							}
							if (context) {
								this.raise(
									this.start,
									"Using declaration is not allowed in single-statement positions"
								);
							}
							const start = this.start;
							if (usingKind === "await using") {
								if (!this.canAwait) {
									this.raise(
										this.start,
										"Await using cannot appear outside of async function"
									);
								}
								this.next();
							}
							return this._parseVarStatementAt(start, usingKind);
						}
						// plain identifier or top-level await: expression/label tail below
					}
				}
				// unambiguous expression statement, with acorn's label tail
				const start = this.start;
				const maybeName = /** @type {string} */ (this.value);
				const expr = this.parseExpression();
				if (
					startType === tokTypes.name &&
					(typeof expr === "number" ? this._typeOf(expr) : expr.type) ===
						"Identifier" &&
					this.eat(tokTypes.colon)
				) {
					// labels are rare enough to pay for the started node
					return this.parseLabeledStatement(
						this.startNodeAt(start),
						maybeName,
						/** @type {Identifier} */ (expr),
						context
					);
				}
				return this._parseExpressionStatementAt(start, expr);
			}
		}
	}

	/**
	 * Statement-position `var`/`let`/`const` without a started node: the
	 * declaration lands directly on `VariableDeclarationNode`'s single shape.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @param {VariableKind} kind declaration kind
	 * @param {boolean=} allowMissingInitializer whether `const x;` is allowed
	 * @returns {TreeOf<NodeOf<"VariableDeclaration">>} variable declaration
	 */
	_parseVarStatementAt(start, kind, allowMissingInitializer) {
		this.next();
		/** @type {NodeOf<"VariableDeclarator">[]} */
		const scratch = this._acquireScratch();
		const count = this._parseVarInto(
			scratch,
			false,
			kind,
			allowMissingInitializer
		);

		const list = this._releaseScratchList(scratch, count);
		this.semicolon();
		return this._treeNode(
			TreeType.VariableDeclaration,
			start,
			0,
			list,
			this._tree.addValue(kind)
		);
	}

	/**
	 * The declarator loop of the owned `parseVar`, shared with the owned
	 * `parseStatement`'s node-free statement path.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {TreeChild<NodeOf<"VariableDeclarator">>[]} declarations scratch array for the declarators
	 * @param {boolean} isFor whether parsing a `for` head
	 * @param {VariableKind} kind declaration kind
	 * @param {boolean=} allowMissingInitializer whether `const x;` is allowed
	 * @returns {number} number of declarators written
	 */
	_parseVarInto(declarations, isFor, kind, allowMissingInitializer) {
		const ecmaVersion = this._ecmaVersion;
		const usingKind = kind === "using" || kind === "await using";
		let count = 0;
		for (;;) {
			const declStart = this.start;
			const id = usingKind ? this.parseIdent() : this.parseBindingAtom();
			let definite = 0;
			if (this._ts) {
				definite = this._tsDefinite();
				this._tsAnnotation(id);
			}
			const scopes = scopeLog;
			const declared = scopes !== null ? scopes.count : 0;
			this.checkLValPattern(
				id,
				kind === "var" ? BIND_VAR : BIND_LEXICAL,
				false
			);
			const declaredEnd = scopes !== null ? scopes.count : 0;
			/** @type {Expression | null} */
			let init = null;
			if (this.eat(tokTypes.eq)) {
				// an initializer writes each name the declarator declares
				if (scopes !== null) scopes.readDeclared(declared, declaredEnd);
				init = this.parseMaybeAssign(isFor);
			} else if (
				!allowMissingInitializer &&
				kind === "const" &&
				!(
					isFor &&
					(this.type === tokTypes._in ||
						(ecmaVersion >= 6 && this.isContextual("of")))
				)
			) {
				this.raise(
					this.lastTokEnd,
					this._typeOf(id) !== "Identifier"
						? "Complex binding patterns require an initialization value"
						: `Missing initializer in ${kind} declaration`
				);
			} else if (
				!allowMissingInitializer &&
				usingKind &&
				ecmaVersion >= 17 &&
				!(isFor && (this.type === tokTypes._in || this.isContextual("of")))
			) {
				this.raise(
					this.lastTokEnd,
					`Missing initializer in ${kind} declaration`
				);
			} else if (
				!allowMissingInitializer &&
				this._typeOf(id) !== "Identifier" &&
				!(isFor && (this.type === tokTypes._in || this.isContextual("of")))
			) {
				this.raise(
					this.lastTokEnd,
					"Complex binding patterns require an initialization value"
				);
			}
			// set once the declarator is whole, so one nested in it cannot
			// leave its own range behind for a loop head to read
			lastDeclaredFrom = declared;
			lastDeclaredEnd = declaredEnd;

			declarations[count++] = this._treeNode(
				TreeType.VariableDeclarator,
				declStart,
				definite,
				id,
				init
			);
			if (this.type !== tokTypes.comma || !this.eat(tokTypes.comma)) break;
		}
		return count;
	}

	/**
	 * `parseExpressionStatement` without a started node.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @param {Expression} expr the parsed expression
	 * @returns {TreeOf<NodeOf<"ExpressionStatement">>} expression statement
	 */
	_parseExpressionStatementAt(start, expr) {
		this.semicolon();

		return this._treeNode(TreeType.ExpressionStatement, start, 0, expr);
	}

	/**
	 * Whether a statement declares something a block's own scope has to hold,
	 * as the analyzer's `needsScope` reads one: a syntax it has not heard of does.
	 * @param {TreeChild<AnyNode>} statement the statement
	 * @returns {boolean} true when it does
	 */
	_declaresInBlock(statement) {
		if (typeof statement === "number") {
			const tree = this._tree;
			const kind = STATEMENT_BINDINGS[tree._types[statement]];
			if (kind !== STATEMENT_DECLARATIONS) return kind === STATEMENT_BINDS;
			return tree.textOf(Part.kind, statement) !== "var";
		}
		// an import or export, which may stand in a block where module syntax may
		// stand everywhere, stays an object
		return /** @type {Node & { kind: string }} */ (statement).kind !== "var";
	}

	/**
	 * @param {boolean=} createNewLexicalScope whether the block opens a scope
	 * @param {UnfinishedNode=} node the block node
	 * @param {boolean=} exitStrict whether to leave strict mode after it
	 * @returns {TreeOf<NodeOf<"BlockStatement">>} the finished block
	 */
	parseBlock(createNewLexicalScope, node, exitStrict) {
		if (createNewLexicalScope === undefined) createNewLexicalScope = true;
		const start = this.start;
		/** @type {(Statement | ModuleDeclaration)[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		this.expect(tokTypes.braceL);
		if (createNewLexicalScope) this.enterScope(0);
		const scopes = scopeLog;
		let declares = false;
		// a block's statements are no conditional's consequent; only TypeScript sets it
		const inConsequent = this._tsInConsequent;
		if (inConsequent) this._tsInConsequent = false;
		while (this.type !== tokTypes.braceR) {
			if (this._ts && this._tsTypeOnlyStatement()) continue;
			const statement = this.parseStatement(null);

			if (scopes !== null && !declares) {
				declares = this._declaresInBlock(statement);
			}
			scratch[count++] = statement;
		}
		if (inConsequent) this._tsInConsequent = true;
		if (exitStrict) this.strict = false;
		this.next();
		if (createNewLexicalScope) this.exitScope();
		if (scopes !== null) {
			// a function body is the function's scope; a catch body logs its own
			blockDeclares = declares;
			if (declares && createNewLexicalScope) {
				scopes.scope(
					"block",
					"BlockStatement",
					start,
					start,
					this.lastTokEnd,
					0,
					-1
				);
			}
		}

		return this._treeNode(
			TreeType.BlockStatement,
			start,
			0,
			this._releaseScratchList(scratch, count)
		);
	}

	/**
	 * `parseIfStatement` without a started node.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @returns {TreeOf<NodeOf<"IfStatement">>} if statement
	 */
	_parseIfStatementAt(start) {
		this.next();
		const test = this.parseParenExpression();
		// function declarations are allowed in branches outside strict mode
		const consequent = /** @type {Statement} */ (this.parseStatement("if"));
		const alternate =
			this.type === tokTypes._else && this.eat(tokTypes._else)
				? /** @type {Statement} */ (this.parseStatement("if"))
				: null;

		return this._treeNode(
			TreeType.IfStatement,
			start,
			0,
			test,
			consequent,
			alternate
		);
	}

	/**
	 * In `auto` source type a top-level `return` is script-only syntax. With no
	 * module construct seen yet, switch to script in place and retain strictness
	 * required by the source or parser options.
	 * @returns {boolean} true when the parse was downgraded to script
	 */
	_tryModuleFallback() {
		if (
			!this._moduleFallback ||
			this._moduleSyntaxSeen ||
			!(this.currentVarScope().flags & SCOPE_TOP)
		) {
			return false;
		}
		this.options.allowReturnOutsideFunction = true;
		// acorn stamps Program.sourceType from this at parseTopLevel's end
		this.options.sourceType = "script";
		this.strict = this.strictDirective(0);
		this.inModule = false;
		// WHY: a module reserves `await` and, before ES2015, more keywords; the
		// word lookups read the regexps, so rebuild both as a script's.
		const ecmaVersion = this._ecmaVersion;
		this.keywords = wordsRegexp(keywordLists[ecmaVersion >= 6 ? 6 : 5]);
		const reserved =
			this.options.allowReserved === true
				? ""
				: reservedWords[ecmaVersion >= 6 ? 6 : ecmaVersion === 5 ? 5 : 3];
		this.reservedWords = wordsRegexp(reserved);
		const reservedStrict = `${reserved ? `${reserved} ` : ""}${
			reservedWords.strict
		}`;
		this.reservedWordsStrict = wordsRegexp(reservedStrict);
		this.reservedWordsStrictBind = wordsRegexp(
			`${reservedStrict} ${reservedWords.strictBind}`
		);
		this._wordLookups = getWordLookups(/** @type {ParserInternals} */ (this));
		this._wordLookupsId = this._wordLookups.id;
		this._moduleFallback = false;
		return true;
	}

	/**
	 * `parseReturnStatement` without a started node.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @returns {TreeOf<NodeOf<"ReturnStatement">>} return statement
	 */
	_parseReturnStatementAt(start) {
		if (!this.allowReturn && !this._tryModuleFallback()) {
			this.raise(this.start, "'return' outside of function");
		}
		this.next();
		/** @type {Expression | null} */
		let argument = null;
		// `return` takes an optional argument, so eagerly look for a semicolon
		if (!(this.eat(tokTypes.semi) || this.insertSemicolon())) {
			argument = this.parseExpression();
			this.semicolon();
		}

		return this._treeNode(TreeType.ReturnStatement, start, 0, argument);
	}

	/**
	 * `parseBreakContinueStatement` without a started node, landing on
	 * `BreakContinueNode`'s single shape.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @param {string} keyword `break` or `continue`
	 * @returns {TreeOf<NodeOf<"BreakStatement" | "ContinueStatement">>} break or continue statement
	 */
	_parseBreakContinueStatementAt(start, keyword) {
		const isBreak = keyword === "break";
		this.next();
		/** @type {TreeChild<Identifier> | null} */
		let label = null;
		if (this.eat(tokTypes.semi) || this.insertSemicolon()) {
			// no label
		} else if (this.type !== tokTypes.name) {
			this.unexpected();
		} else {
			label = this.parseIdent(true);
			this.semicolon();
		}
		// verify there is an actual destination to break or continue to
		const labels = this.labels;
		let i = 0;
		for (; i < labels.length; ++i) {
			const lab = labels[i];
			if (label === null || lab.name === this._nameOf(label)) {
				if (
					lab.kind !== null &&
					lab.kind !== undefined &&
					(isBreak || lab.kind === "loop")
				) {
					break;
				}
				if (label && isBreak) break;
			}
		}
		if (i === labels.length) this.raise(start, `Unsyntactic ${keyword}`);

		return this._treeNode(
			isBreak ? TreeType.BreakStatement : TreeType.ContinueStatement,
			start,
			0,
			label
		);
	}

	/**
	 * `parseForStatement` without a started node.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @returns {TreeOf<NodeOf<"ForStatement" | "ForInStatement" | "ForOfStatement">>} for/for-in/for-of statement
	 */
	_parseForStatementAt(start) {
		this.next();
		const awaitAt =
			this._ecmaVersion >= 9 && this.canAwait && this.eatContextual("await")
				? this.lastTokStart
				: -1;
		this.labels.push(LOOP_LABEL);
		this.enterScope(0);
		this.expect(tokTypes.parenL);
		if (this.type === tokTypes.semi) {
			if (awaitAt > -1) this.unexpected(awaitAt);
			return this._parseForAt(start, null);
		}
		const isLet = this.isLet();
		if (this.type === tokTypes._var || this.type === tokTypes._const || isLet) {
			const initStart = this.start;
			const kind = isLet ? "let" : /** @type {VariableKind} */ (this.value);
			this.next();
			/** @type {NodeOf<"VariableDeclarator">[]} */
			const scratch = this._acquireScratch();
			const count = this._parseVarInto(scratch, true, kind);
			const init = this._treeVarHead(initStart, scratch, count, kind);
			return this._parseForAfterInitAt(
				start,
				init,
				awaitAt,
				lastDeclaredFrom,
				lastDeclaredEnd
			);
		}
		const startsWithLet = this.isContextual("let");
		let isForOf = false;
		const usingKind = this.isUsing(true)
			? "using"
			: this.isAwaitUsing(true)
				? "await using"
				: null;
		if (usingKind) {
			const initStart = this.start;
			this.next();
			if (usingKind === "await using") {
				if (!this.canAwait) {
					this.raise(
						this.start,
						"Await using cannot appear outside of async function"
					);
				}
				this.next();
			}
			/** @type {NodeOf<"VariableDeclarator">[]} */
			const scratch = this._acquireScratch();
			const count = this._parseVarInto(scratch, true, usingKind);
			const init = this._treeVarHead(initStart, scratch, count, usingKind);
			return this._parseForAfterInitAt(
				start,
				init,
				awaitAt,
				lastDeclaredFrom,
				lastDeclaredEnd
			);
		}
		const containsEsc = this.containsEsc;
		const refDestructuringErrors = this._acquireDestructuringErrors();
		const initPos = this.start;
		const init =
			awaitAt > -1
				? this.parseExprSubscripts(refDestructuringErrors, "await")
				: this.parseExpression(true, refDestructuringErrors);
		if (
			this.type === tokTypes._in ||
			(isForOf = this._ecmaVersion >= 6 && this.isContextual("of"))
		) {
			let isAwait = false;
			if (awaitAt > -1) {
				if (this.type === tokTypes._in) this.unexpected(awaitAt);
				isAwait = true;
			} else if (
				isForOf &&
				this._ecmaVersion >= 8 &&
				this._startOf(init) === initPos &&
				!containsEsc &&
				this._typeOf(init) === "Identifier" &&
				this._nameOf(init) === "async"
			) {
				this.unexpected();
			}
			if (startsWithLet && isForOf) {
				this.raise(
					this._startOf(init),
					"The left-hand side of a for-of loop may not start with 'let'."
				);
			}
			this.toAssignable(init, false, refDestructuringErrors);
			this.checkLValPattern(init);
			this._releaseDestructuringErrors();
			return this._parseForInAt(start, isAwait, /** @type {Pattern} */ (init));
		}
		this.checkExpressionErrors(refDestructuringErrors, true);
		this._releaseDestructuringErrors();
		if (awaitAt > -1) this.unexpected(awaitAt);
		return this._parseForAt(start, init);
	}

	/**
	 * `parseForAfterInit` without a started node.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @param {TreeChild<NodeOf<"VariableDeclaration">>} init parsed variable declaration
	 * @param {number} awaitAt offset of a consumed `await`, or -1
	 * @param {number} declaredFrom where the scope log's events of the declarator's own names start
	 * @param {number} declaredEnd where they end
	 * @returns {TreeOf<NodeOf<"ForStatement" | "ForInStatement" | "ForOfStatement">>} for/for-in/for-of statement
	 */
	_parseForAfterInitAt(start, init, awaitAt, declaredFrom, declaredEnd) {
		const tree = this._tree;
		const id = this._treeId(init);
		if (
			(this.type === tokTypes._in ||
				(this._ecmaVersion >= 6 && this.isContextual("of"))) &&
			tree.fieldCount(Field.declarations, id) === 1
		) {
			// the loop head writes each name it declares on every iteration
			if (scopeLog !== null) scopeLog.readDeclared(declaredFrom, declaredEnd);
			if (this.type === tokTypes._in) {
				const kind = tree.textOf(Part.kind, id);
				if (
					(kind === "using" || kind === "await using") &&
					tree.field(0, Field.init, tree.field(0, Field.declarations, id)) === 0
				) {
					this.raise(
						this.start,
						"Using declaration is not allowed in for-in loops"
					);
				}
				if (awaitAt > -1) this.unexpected(awaitAt);
				return this._parseForInAt(start, false, init);
			}
			return this._parseForInAt(start, awaitAt > -1, init);
		}
		if (awaitAt > -1) this.unexpected(awaitAt);
		return this._parseForAt(start, init);
	}

	/**
	 * Writes a loop head's declaration, ending at the last token, into the tree.
	 * @param {number} start where it starts
	 * @param {NodeOf<"VariableDeclarator">[]} scratch its declarators, in the scratch
	 * @param {number} count how many
	 * @param {VariableKind} kind which keyword opened it
	 * @returns {TreeOf<NodeOf<"VariableDeclaration">>} it, standing as its id
	 */
	_treeVarHead(start, scratch, count, kind) {
		const list = this._releaseScratchList(scratch, count);
		return this._treeNode(
			TreeType.VariableDeclaration,
			start,
			0,
			list,
			this._tree.addValue(kind)
		);
	}

	/**
	 * Records the scope a loop head declaring with `let`, `const` or `using`
	 * opens over the whole loop.
	 * @param {number} start where the loop starts
	 * @param {TreeChild<AnyNode> | null} init its head
	 * @param {string} type the loop's type
	 * @returns {void}
	 */
	_logFor(start, init, type) {
		if (
			init !== null &&
			this._typeOf(init) === "VariableDeclaration" &&
			this._tree.textOf(Part.kind, this._treeId(init)) !== "var"
		) {
			/** @type {ScopeLog} */ (scopeLog).scope(
				"for",
				type,
				start,
				start,
				this.lastTokEnd,
				0,
				-1
			);
		}
	}

	/**
	 * `parseFor` without a started node, landing on `ForStatementNode`'s
	 * single shape.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @param {TreeChild<NodeOf<"VariableDeclaration">> | Expression | null} init init clause
	 * @returns {TreeOf<NodeOf<"ForStatement">>} for statement
	 */
	_parseForAt(start, init) {
		this.expect(tokTypes.semi);
		const test = this.type === tokTypes.semi ? null : this.parseExpression();
		this.expect(tokTypes.semi);
		const update =
			this.type === tokTypes.parenR ? null : this.parseExpression();
		this.expect(tokTypes.parenR);
		const body = /** @type {Statement} */ (this.parseStatement("for"));
		this.exitScope();
		this.labels.pop();
		if (scopeLog !== null) this._logFor(start, init, "ForStatement");

		return this._treeNode(
			TreeType.ForStatement,
			start,
			0,
			init,
			test,
			update,
			body
		);
	}

	/**
	 * `parseForIn` without a started node, landing on `ForInStatementNode`/
	 * `ForOfStatementNode`'s single shapes.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @param {boolean} isAwait whether this is `for await`
	 * @param {TreeChild<NodeOf<"VariableDeclaration">> | Pattern} init loop target
	 * @returns {TreeOf<NodeOf<"ForInStatement" | "ForOfStatement">>} for-in or for-of statement
	 */
	_parseForInAt(start, isAwait, init) {
		const isForIn = this.type === tokTypes._in;
		// an expression follows the `of` the tokenizer could not tell from a name
		if (!isForIn) this.exprAllowed = true;
		this.next();
		const tree = this._tree;
		const declarator =
			this._typeOf(init) === "VariableDeclaration"
				? tree.field(0, Field.declarations, this._treeId(init))
				: 0;
		if (
			declarator !== 0 &&
			tree.field(0, Field.init, declarator) !== 0 &&
			(!isForIn ||
				this._ecmaVersion < 8 ||
				this.strict ||
				tree.textOf(Part.kind, this._treeId(init)) !== "var" ||
				tree.type(tree.field(0, Field.id, declarator)) !== NodeType.Identifier)
		) {
			this.raise(
				this._startOf(init),
				`${
					isForIn ? "for-in" : "for-of"
				} loop variable declaration may not have an initializer`
			);
		}
		const right = isForIn ? this.parseExpression() : this.parseMaybeAssign();
		this.expect(tokTypes.parenR);
		const body = /** @type {Statement} */ (this.parseStatement("for"));
		this.exitScope();
		this.labels.pop();
		if (scopeLog !== null) {
			this._logFor(start, init, isForIn ? "ForInStatement" : "ForOfStatement");
		}

		return isForIn
			? this._treeNode(TreeType.ForInStatement, start, 0, init, right, body)
			: this._treeNode(
					TreeType.ForOfStatement,
					start,
					isAwait ? Flag.await : 0,
					init,
					right,
					body
				);
	}

	/**
	 * `parseSwitchStatement` without a started node, landing on
	 * `SwitchStatementNode`'s single shape with pre-shaped `SwitchCaseNode`s.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @returns {TreeOf<NodeOf<"SwitchStatement">>} switch statement
	 */
	_parseSwitchStatementAt(start) {
		this.next();
		const discriminant = this.parseParenExpression();
		const casesFrom = this.lastTokEnd;
		const scopes = scopeLog;
		let declares = false;
		/** @type {number[]} */
		const cases = this._acquireScratch();
		let caseCount = 0;
		this.expect(tokTypes.braceL);
		this.labels.push(SWITCH_LABEL);
		this.enterScope(SCOPE_SWITCH);
		// the open case: where it starts, its test, and its statements so far,
		// written into the tree once the next case or the closing brace is read
		let caseStart = -1;
		/** @type {AnyNode | number | null} */
		let test = null;
		/** @type {(Statement | ModuleDeclaration)[] | undefined} */
		let consequent;
		let count = 0;
		for (let sawDefault = false; this.type !== tokTypes.braceR;) {
			if (this.type === tokTypes._case || this.type === tokTypes._default) {
				const isCase = this.type === tokTypes._case;
				if (consequent !== undefined) {
					cases[caseCount++] = this._treeSwitchCase(
						caseStart,
						test,
						consequent,
						count
					);
				}
				caseStart = this.start;
				this.next();
				if (isCase) {
					test = this.parseExpression();
				} else {
					if (sawDefault) {
						this.raiseRecoverable(
							this.lastTokStart,
							"Multiple default clauses"
						);
					}
					sawDefault = true;
					test = null;
				}
				this.expect(tokTypes.colon);
				consequent = this._acquireScratch();
				count = 0;
			} else {
				if (consequent === undefined) this.unexpected();
				if (this._ts && this._tsTypeOnlyStatement()) continue;
				const statement = this.parseStatement(null);

				if (scopes !== null && !declares) {
					declares = this._declaresInBlock(statement);
				}
				consequent[count++] = statement;
			}
		}
		this.exitScope();
		if (consequent !== undefined) {
			cases[caseCount++] = this._treeSwitchCase(
				caseStart,
				test,
				consequent,
				count
			);
		}
		this.next(); // closing brace
		this.labels.pop();
		if (declares) {
			/** @type {ScopeLog} */ (scopes).scope(
				"switch",
				"SwitchStatement",
				start,
				casesFrom,
				this.lastTokEnd,
				0,
				-1
			);
		}

		return this._treeNode(
			TreeType.SwitchStatement,
			start,
			0,
			discriminant,
			this._releaseScratchList(cases, caseCount)
		);
	}

	/**
	 * Writes a switch case ending at the last token, and lets its scratch go.
	 * @param {number} start where it starts
	 * @param {AnyNode | number | null} test its test, null for `default`
	 * @param {(Statement | ModuleDeclaration)[]} consequent its statements, in the scratch
	 * @param {number} count how many
	 * @returns {number} it, in the tree
	 */
	_treeSwitchCase(start, test, consequent, count) {
		const list = this._releaseScratchList(consequent, count);
		return this._tree.addNode(
			NodeType.SwitchCase,
			start,
			this.lastTokEnd,
			0,
			list,
			this._treeId(test)
		);
	}

	/**
	 * `parseThrowStatement` without a started node; the illegal-newline probe
	 * runs on the tokenizer's newline flag instead of acorn's gap slice+regexp.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @returns {TreeOf<NodeOf<"ThrowStatement">>} throw statement
	 */
	_parseThrowStatementAt(start) {
		this.next();
		if (this._gapHasNewline()) {
			this.raise(this.lastTokEnd, "Illegal newline after throw");
		}
		const argument = this.parseExpression();
		this.semicolon();

		return this._treeNode(TreeType.ThrowStatement, start, 0, argument);
	}

	/**
	 * `parseTryStatement` without a started node, landing on
	 * `TryStatementNode`/`CatchClauseNode`'s single shapes.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @returns {TreeOf<NodeOf<"TryStatement">>} try statement
	 */
	_parseTryStatementAt(start) {
		this.next();
		const block = this.parseBlock();
		/** @type {TreeChild<NodeOf<"CatchClause">> | null} */
		let handler = null;
		if (this.type === tokTypes._catch) {
			const clauseStart = this.start;
			this.next();
			/** @type {TreeChild<Node> | null} */
			let param;
			if (this.eat(tokTypes.parenL)) {
				param = this.parseCatchClauseParam();
			} else {
				if (this._ecmaVersion < 10) this.unexpected();
				param = null;
				this.enterScope(0);
			}
			const body = this.parseBlock(false);
			this.exitScope();
			const scopes = scopeLog;
			if (scopes !== null) {
				const end = this.lastTokEnd;
				scopes.scope(
					"catch",
					"CatchClause",
					clauseStart,
					clauseStart,
					end,
					0,
					-1
				);
				if (blockDeclares) {
					const bodyStart = this._startOf(body);
					scopes.scope(
						"block",
						"BlockStatement",
						bodyStart,
						bodyStart,
						end,
						0,
						-1
					);
				}
			}
			handler = this._treeNode(
				TreeType.CatchClause,
				clauseStart,
				0,
				param,
				body
			);
		}
		const finalizer = this.eat(tokTypes._finally) ? this.parseBlock() : null;
		if (!handler && !finalizer) {
			this.raise(start, "Missing catch or finally clause");
		}

		return this._treeNode(
			TreeType.TryStatement,
			start,
			0,
			block,
			handler,
			finalizer
		);
	}

	/**
	 * `parseWhileStatement` without a started node, landing on
	 * `WhileStatementNode`'s single shape.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start statement start offset
	 * @returns {TreeOf<NodeOf<"WhileStatement">>} while statement
	 */
	_parseWhileStatementAt(start) {
		this.next();
		const test = this.parseParenExpression();
		this.labels.push(LOOP_LABEL);
		const body = /** @type {Statement} */ (this.parseStatement("while"));
		this.labels.pop();

		return this._treeNode(TreeType.WhileStatement, start, 0, test, body);
	}

	/**
	 * @param {UnfinishedNode} node the statement node
	 * @param {LabelName} maybeName the label's name
	 * @param {Identifier} expr the identifier that named it
	 * @param {string | null=} context what encloses the statement
	 * @returns {TreeOf<NodeOf<"LabeledStatement">>} the finished statement
	 */
	parseLabeledStatement(node, maybeName, expr, context) {
		// the label was read as an expression before its colon showed it is none
		const scopes = scopeLog;
		if (scopes !== null) {
			scopes.add(SCOPE_UNREAD, this._startOf(expr), 0, "", 0, 0);
		}
		const labels = this.labels;
		for (let i = 0; i < labels.length; i++) {
			if (labels[i].name === maybeName) {
				this.raise(
					this._startOf(expr),
					`Label '${maybeName}' is already declared`
				);
			}
		}
		const kind = /** @type {TokenTypeInternal} */ (this.type).isLoop
			? "loop"
			: this.type === tokTypes._switch
				? "switch"
				: null;
		for (let i = labels.length - 1; i >= 0; i--) {
			const label = labels[i];
			if (label.statementStart === node.start) {
				// update information about previous labels on this node
				label.statementStart = this.start;
				label.kind = kind;
			} else {
				break;
			}
		}
		labels.push({ name: maybeName, kind, statementStart: this.start });
		const body = /** @type {Statement} */ (
			this.parseStatement(
				context
					? !context.includes("label")
						? `${context}label`
						: context
					: "label"
			)
		);
		labels.pop();

		return this._treeNode(TreeType.LabeledStatement, node.start, 0, body, expr);
	}

	/**
	 * @param {RefDestructuringErrors=} refDestructuringErrors what the expression parser recorded
	 * @returns {TreeOf<NodeOf<"SpreadElement">>} the finished element
	 */
	parseSpread(refDestructuringErrors) {
		const start = this.start;
		this.next();
		const argument = this.parseMaybeAssign(false, refDestructuringErrors);

		return this._treeNode(TreeType.SpreadElement, start, 0, argument);
	}

	/**
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @returns {Expression} the expression
	 */
	parseMaybeConditional(forInit, refDestructuringErrors) {
		const startPos = this.start;
		const expr = this.parseExprOps(forInit, refDestructuringErrors);
		if (
			refDestructuringErrors &&
			(refDestructuringErrors.shorthandAssign >= 0 ||
				refDestructuringErrors.doubleProto >= 0)
		) {
			return expr;
		}
		const isArrowAtStart =
			typeof expr === "number" &&
			expr === this._lastArrowId &&
			this._startOf(expr) === startPos;
		if (
			!isArrowAtStart &&
			this.type === tokTypes.question &&
			this.eat(tokTypes.question)
		) {
			const consequent = !this._ts
				? this.parseMaybeAssign()
				: this._parseConsequent();
			this.expect(tokTypes.colon);
			const alternate = this.parseMaybeAssign(forInit);

			return this._treeNode(
				TreeType.ConditionalExpression,
				startPos,
				0,
				expr,
				consequent,
				alternate
			);
		}
		return expr;
	}

	/**
	 * @param {UnfinishedNode} node the arrow node
	 * @param {(Expression | Pattern | NodeOf<"SpreadElement">)[]} params what stood before the arrow
	 * @param {boolean} isAsync whether it is async
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {TreeOf<NodeOf<"ArrowFunctionExpression">>} the arrow function
	 */
	parseArrowExpression(node, params, isAsync, forInit) {
		// acorn's body with the started node replaced by the pre-shaped
		// FunctionNode (initFunction's writes are its constructor defaults)
		const arrow = acquireRecord(FUNCTION_RECORDS, FunctionNode, node.start);
		const functionNode =
			/** @type {NodeInProgress<"ArrowFunctionExpression">} */ (arrow);
		const oldYieldPos = this.yieldPos;
		const oldAwaitPos = this.awaitPos;
		const oldAwaitIdentPos = this.awaitIdentPos;
		this.enterScope(SCOPE_FUNCTION | (isAsync ? SCOPE_ASYNC : 0) | SCOPE_ARROW);
		functionNode.async = isAsync;
		this.yieldPos = 0;
		this.awaitPos = 0;
		this.awaitIdentPos = 0;
		functionNode.params = /** @type {Pattern[]} */ (
			this.toAssignableList(params, true)
		);
		this.parseFunctionBody(functionNode, true, false, forInit);
		if (scopeLog !== null) {
			this._logFunction(arrow, "ArrowFunctionExpression", null);
		}
		this.yieldPos = oldYieldPos;
		this.awaitPos = oldAwaitPos;
		this.awaitIdentPos = oldAwaitIdentPos;
		const result = this._treeFunction(
			functionNode,
			TreeType.ArrowFunctionExpression,
			this.lastTokEnd
		);
		FUNCTION_RECORDS.depth--;
		this._lastArrowId = result;
		return result;
	}

	/**
	 * @param {AnyNode | number} expr an expression just read
	 * @returns {boolean} whether it is the arrow function finished last
	 */
	_isLastArrow(expr) {
		// WHY: an id and an object each get a compare of their own. One `===`
		// reading both collects mixed type feedback and is compiled as a call to
		// the generic strict-equality builtin.
		return typeof expr === "number" && expr === this._lastArrowId;
	}

	/**
	 * @param {UnfinishedNode} node the function node
	 * @param {number} statement how the function was reached
	 * @param {boolean=} allowExpressionBody whether a concise body is allowed
	 * @param {boolean=} isAsync whether it is async
	 * @param {(boolean | string)=} forInit whether `in` is held back as an operator
	 * @returns {TreeOf<NodeOf<"FunctionDeclaration"> | NodeOf<"FunctionExpression">>} the finished function
	 */
	parseFunction(node, statement, allowExpressionBody, isAsync, forInit) {
		return this._parseFunctionAt(
			node.start,
			statement,
			allowExpressionBody === true,
			isAsync === true,
			forInit
		);
	}

	/**
	 * Records a function's scope, from after its name, and for a named function
	 * expression the scope above it holding only that name.
	 * @param {FunctionNode} node the function, its body parsed
	 * @param {string} type its type
	 * @param {TreeChild<AnyNode> | null} id its name, declared here when the parser does not
	 * @returns {void}
	 */
	_logFunction(node, type, id) {
		const scopes = /** @type {ScopeLog} */ (scopeLog);
		const start = node.start;
		const end = this.lastTokEnd;
		// a tree parse holds the body as its id
		const body = /** @type {AnyNode | number} */ (node.body);
		const idEnd = id === null ? start : this._endOf(id);
		scopes.scope(
			"function",
			type,
			start,
			idEnd,
			end,
			type === "ArrowFunctionExpression" ? 1 : 3,
			/** @type {Node[]} */ (node.params).length !== 0
				? this._startOf(body)
				: -1
		);
		if (id === null) return;
		scopes.add(
			SCOPE_DECLARE_OWN,
			this._startOf(id),
			idEnd,
			this._nameOf(id),
			BINDS_HERE,
			0
		);
		if (type === "FunctionExpression") {
			scopes.scope("function-expression-name", type, start, start, end, 0, -1);
		}
	}

	/**
	 * `parseFunction` without a started node.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @param {number} start function start offset
	 * @param {number} statement FUNC_* statement bit flags
	 * @param {boolean} allowExpressionBody whether an expression body is allowed
	 * @param {boolean} isAsync whether the function is async
	 * @param {boolean | string=} forInit for-init context flag
	 * @returns {TreeOf<NodeOf<"FunctionDeclaration" | "FunctionExpression">>} function declaration or expression
	 */
	_parseFunctionAt(start, statement, allowExpressionBody, isAsync, forInit) {
		const created = acquireRecord(FUNCTION_RECORDS, FunctionNode, start);
		const node =
			/** @type {Node & { id: TreeChild<Identifier> | null, generator: boolean, async: boolean }} */ (
				created
			);
		const ecmaVersion = this._ecmaVersion;
		if (ecmaVersion >= 9 || (ecmaVersion >= 6 && !isAsync)) {
			if (this.type === tokTypes.star && statement & FUNC_HANGING_STATEMENT) {
				this.unexpected();
			}
			node.generator = this.type === tokTypes.star && this.eat(tokTypes.star);
		} else {
			node.generator = false;
		}
		node.async = isAsync;
		if (statement & FUNC_STATEMENT) {
			node.id =
				statement & FUNC_NULLABLE_ID && this.type !== tokTypes.name
					? null
					: this.parseIdent();
			if (node.id && !(statement & FUNC_HANGING_STATEMENT)) {
				// Annex B: sloppy-mode function declarations bind like vars
				this.checkLValSimple(
					node.id,
					this.strict || node.generator || node.async
						? this.treatFunctionsAsVar
							? BIND_VAR
							: BIND_LEXICAL
						: /* BIND_FUNCTION */ 3
				);
			}
		}
		const oldYieldPos = this.yieldPos;
		const oldAwaitPos = this.awaitPos;
		const oldAwaitIdentPos = this.awaitIdentPos;
		this.yieldPos = 0;
		this.awaitPos = 0;
		this.awaitIdentPos = 0;
		this.enterScope(
			SCOPE_FUNCTION |
				(node.async ? SCOPE_ASYNC : 0) |
				(node.generator ? SCOPE_GENERATOR : 0)
		);
		if (!(statement & FUNC_STATEMENT)) {
			node.id = this.type === tokTypes.name ? this.parseIdent() : null;
		}
		if (this._ts) {
			this._tsKeep(created, "typeParameters", this._tsTypeParameters());
			// the `:` of a return type pops the context `function` pushed,
			// below the one the current `(` pushed
			const context = this.context;
			const functionContext = context[context.length - 2];
			this.parseFunctionParams(node);
			if (this.type === tokTypes.colon) {
				if (
					/** @type {TokContextShim} */ (functionContext).token ===
						"function" &&
					context[context.length - 1] !== functionContext
				) {
					context.push(functionContext);
				}
				this._tsKeep(created, "returnType", this._tsReturnType());
			}
		} else {
			this.parseFunctionParams(node);
		}
		this.parseFunctionBody(node, allowExpressionBody, false, forInit);
		if (scopeLog !== null) {
			this._logFunction(
				created,
				statement & FUNC_STATEMENT
					? "FunctionDeclaration"
					: "FunctionExpression",
				node.id &&
					(!(statement & FUNC_STATEMENT) || statement & FUNC_HANGING_STATEMENT)
					? node.id
					: null
			);
			if (
				node.id &&
				statement & FUNC_STATEMENT &&
				!(statement & FUNC_HANGING_STATEMENT)
			) {
				// a declaration's name binds in the scope around, which the
				// parser's own check already declared it in; its scope starts after
				const scopes = scopeLog;
				scopes.scopeStarts[scopes.scopeCount - 1] = this._endOf(node.id);
			}
		}
		this.yieldPos = oldYieldPos;
		this.awaitPos = oldAwaitPos;
		this.awaitIdentPos = oldAwaitIdentPos;

		const result = this._treeFunction(
			node,
			statement & FUNC_STATEMENT
				? TreeType.FunctionDeclaration
				: TreeType.FunctionExpression,
			this.lastTokEnd
		);
		FUNCTION_RECORDS.depth--;
		return result;
	}

	/**
	 * @param {UnfinishedNode} node the function node
	 * @param {boolean=} isArrowFunction whether it is an arrow
	 * @param {boolean=} isMethod whether it is a method
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {void}
	 */
	parseFunctionBody(node, isArrowFunction, isMethod, forInit) {
		const target =
			/** @type {Node & { id: TreeChild<Identifier> | null, params: TreeChild<Node>[], body: TreeChild<Node>, expression: boolean }} */ (
				node
			);
		const isExpression = isArrowFunction && this.type !== tokTypes.braceL;
		const oldStrict = this.strict;
		if (isExpression) {
			target.body = this.parseMaybeAssign(forInit);
			target.expression = true;
			this.checkParams(node, false);
		} else {
			// acorn's isSimpleParamList, inlined and shared by both its call sites
			const params = target.params;
			let simpleParams = true;
			for (let i = 0; i < params.length; i++) {
				const param = params[i];
				if (
					this._typeOf(param) !== "Identifier" &&
					!this._tsIsSimpleParameterProperty(param)
				) {
					simpleParams = false;
					break;
				}
			}
			// a directive only conflicts with non-simple parameters from ES2016
			const nonSimple = !simpleParams && this._ecmaVersion >= 7;
			let useStrict = false;
			if (!oldStrict || nonSimple) {
				useStrict = this.strictDirective(this.end);
				if (useStrict && nonSimple) {
					this.raiseRecoverable(
						node.start,
						"Illegal 'use strict' directive in function with non-simple parameter list"
					);
				}
			}
			const oldLabels = this.labels;
			// pooled per nesting depth like _arrStack: one array per function body
			// otherwise, and labels are pushed, so stale entries must be dropped
			const labelsStack = this._labelsStack;
			const labelsDepth = this._labelsDepth++;
			let labels = labelsStack[labelsDepth];
			if (labels === undefined) labelsStack[labelsDepth] = labels = [];
			// the length setter is a runtime call, and a body seldom holds a label
			else if (labels.length !== 0) labels.length = 0;
			this.labels = labels;
			if (useStrict) this.strict = true;
			this.checkParams(
				node,
				!oldStrict &&
					!useStrict &&
					!isArrowFunction &&
					!isMethod &&
					simpleParams
			);
			if (this.strict && target.id) {
				this.checkLValSimple(target.id, BIND_OUTSIDE);
			}
			const body = this.parseBlock(false, undefined, useStrict && !oldStrict);
			target.body = body;
			target.expression = false;
			this._labelsDepth--;
			this.labels = oldLabels;

			this._adaptTreeDirectives(body);
		}
		this.exitScope();
		// a parse runs no base prototype code: `rereadYieldContext` inlined
		if (this.type === tokTypes.name && this.value === "yield") {
			this.exprAllowed = this.inGeneratorContext();
		}
	}

	/**
	 * @param {UnfinishedNode} node the function node
	 * @param {boolean} allowDuplicates whether repeated parameter names are allowed
	 * @returns {void}
	 */
	checkParams(node, allowDuplicates) {
		const params = /** @type {Pattern[]} */ (node.params);
		const names =
			allowDuplicates ||
			params.length === 0 ||
			(params.length === 1 && this._typeOf(params[0]) === "Identifier")
				? null
				: this._takeSet();
		for (let i = 0; i < params.length; i++) {
			this.checkLValInnerPattern(params[i], BIND_VAR, names);
		}
		if (names !== null) {
			names.clear();
			this._setPool.push(names);
		}
	}

	/**
	 * Rewrite an expression as the binding pattern it turns out to be, which is
	 * only known once the `=` or `of` after it has been read.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/lval.js
	 * @template {TreeChild<AnyNode> | null} T
	 * @param {T} node the parsed expression
	 * @param {boolean=} isBinding whether it binds rather than assigns
	 * @param {RefDestructuringErrors=} refDestructuringErrors what the expression parser recorded
	 * @returns {T} the same node, rewritten
	 */
	toAssignable(node, isBinding, refDestructuringErrors) {
		if (this._ecmaVersion >= 6 && node) {
			this._toAssignableTree(
				this._treeId(node),
				isBinding,
				refDestructuringErrors
			);
		} else if (refDestructuringErrors) {
			this.checkPatternErrors(refDestructuringErrors, true);
		}
		return node;
	}

	/**
	 * @template {TreeChild<AnyNode> | null} T
	 * @param {T[]} exprList the parsed expressions
	 * @param {boolean=} isBinding whether they bind rather than assign
	 * @returns {T[]} the same list, rewritten
	 */
	toAssignableList(exprList, isBinding) {
		// ES2015's rest parameter binds a name only, which `parseRestBinding`
		// checked already: a call's spread argument is no parameter before ES2017
		for (let i = 0; i < exprList.length; i++) {
			this.toAssignable(exprList[i], isBinding);
		}
		return exprList;
	}

	/**
	 * @param {number} startPos where the target starts
	 * @param {PositionLike | null | undefined} startLoc its start position
	 * @param {Pattern=} left the already-parsed target
	 * @returns {Pattern} the target, wrapped when it has a default
	 */
	parseMaybeDefault(startPos, startLoc, left) {
		const target = left || this.parseBindingAtom();
		if (
			this._ecmaVersion < 6 ||
			this.type !== tokTypes.eq ||
			!this.eat(tokTypes.eq)
		) {
			return target;
		}
		const right = this.parseMaybeAssign();

		return this._treeNode(
			TreeType.AssignmentPattern,
			startPos,
			0,
			target,
			right
		);
	}

	/** @returns {TreeOf<NodeOf<"RestElement">>} the finished element */
	parseRestBinding() {
		const start = this.start;
		this.next();
		// a rest element inside a function parameter must be an identifier in ES6
		if (this._ecmaVersion === 6 && this.type !== tokTypes.name) {
			this.unexpected();
		}
		const argument = this.parseBindingAtom();

		return this._treeNode(TreeType.RestElement, start, 0, argument);
	}

	/** @returns {Pattern} the binding target */
	parseBindingAtom() {
		if (this._ecmaVersion < 6) return this.parseIdent();
		const type = this.type;
		if (type === tokTypes.bracketL) {
			const start = this.start;
			this.next();
			const elements = this.parseBindingList(tokTypes.bracketR, true, true);
			return this._treeNode(
				TreeType.ArrayPattern,
				start,
				0,
				this._treeListOf(elements)
			);
		}

		if (type === tokTypes.braceL) return this.parseObj(true);
		return this.parseIdent();
	}

	/**
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {Expression} the expression
	 */
	parseExprSubscripts(refDestructuringErrors, forInit) {
		const startPos = this.start;
		const startLoc = this.startLoc;
		let oldDoubleProto = -1;
		let oldShorthandAssign = -1;
		if (refDestructuringErrors) {
			oldDoubleProto = refDestructuringErrors.doubleProto;
			oldShorthandAssign = refDestructuringErrors.shorthandAssign;
			refDestructuringErrors.doubleProto =
				refDestructuringErrors.shorthandAssign = -1;
		}
		const expr = this.parseExprAtom(refDestructuringErrors, forInit);
		if (
			typeof expr === "number" &&
			expr === this._lastArrowId &&
			// acorn compares the last token's text against ")"; a ")" token always
			// spans exactly one char, so two offset probes replace the gap slice
			!(
				this.lastTokEnd - this.lastTokStart === 1 &&
				this.input.charCodeAt(this.lastTokStart) === 41
			)
		) {
			return /** @type {Expression} */ (expr);
		}
		// the owned `parseSubscripts` hands the atom back, reading nothing,
		// unless one of these five tokens follows it (an object's `optional`
		// would still wrap it in a chain, as acorn's loop does)
		const type = this.type;
		const result =
			type !== tokTypes.dot &&
			type !== tokTypes.parenL &&
			type !== tokTypes.bracketL &&
			type !== tokTypes.questionDot &&
			type !== tokTypes.backQuote &&
			(typeof expr === "number" ||
				!(
					/** @type {Expression & { optional?: boolean }} */ (expr).optional
				)) &&
			(!this._ts || !this._tsLinkFollows())
				? /** @type {Expression} */ (expr)
				: this.parseSubscripts(expr, startPos, startLoc, false, forInit);
		if (refDestructuringErrors) {
			// in the tree a read link is a new node, ending past its atom
			if (
				typeof result === "number" && typeof expr === "number"
					? result !== expr
					: (typeof result === "number" ? this._endOf(result) : result.end) >
						(typeof expr === "number" ? this._endOf(expr) : expr.end)
			) {
				const resultStart =
					typeof result === "number" ? this._startOf(result) : result.start;
				this.checkExpressionErrors(refDestructuringErrors, true);
				if (refDestructuringErrors.parenthesizedAssign >= resultStart) {
					refDestructuringErrors.parenthesizedAssign = -1;
				}
				if (refDestructuringErrors.parenthesizedBind >= resultStart) {
					refDestructuringErrors.parenthesizedBind = -1;
				}
				if (refDestructuringErrors.trailingComma >= resultStart) {
					refDestructuringErrors.trailingComma = -1;
				}
			}
			if (oldDoubleProto > -1) {
				refDestructuringErrors.doubleProto = oldDoubleProto;
			}
			if (oldShorthandAssign > -1) {
				refDestructuringErrors.shorthandAssign = oldShorthandAssign;
			}
		}
		return result;
	}

	/**
	 * `parseExprList` into a scratch array left acquired, which the caller
	 * releases as an array or, in the tree walk, as a list without a copy.
	 * @param {TokenType} close the token that ends the list
	 * @param {boolean} allowTrailingComma whether a trailing comma is allowed
	 * @param {boolean} allowEmpty whether holes are allowed
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @returns {number} how many items the scratch array at the top holds
	 */
	_readExprList(close, allowTrailingComma, allowEmpty, refDestructuringErrors) {
		/** @type {(Expression | TreeChild<NodeOf<"SpreadElement">> | null)[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		let first = true;
		// a list's items are no conditional's consequent; only TypeScript sets it
		const inConsequent = this._tsInConsequent;
		if (inConsequent) this._tsInConsequent = false;
		// the type compare spares the call each element would otherwise make
		while (this.type !== close || !this.eat(close)) {
			if (!first) {
				this.expect(tokTypes.comma);
				// only the closing token can make the comma trailing
				if (
					allowTrailingComma &&
					this.type === close &&
					this.afterTrailingComma(close)
				) {
					break;
				}
			} else {
				first = false;
			}
			let elt;
			if (allowEmpty && this.type === tokTypes.comma) {
				elt = null;
			} else if (this.type === tokTypes.ellipsis) {
				elt = this.parseSpread(refDestructuringErrors);
				if (
					refDestructuringErrors &&
					this.type === tokTypes.comma &&
					refDestructuringErrors.trailingComma < 0
				) {
					refDestructuringErrors.trailingComma = this.start;
				}
			} else {
				elt = this.parseMaybeAssign(false, refDestructuringErrors);
			}
			scratch[count++] = elt;
		}
		if (inConsequent) this._tsInConsequent = true;
		return count;
	}

	/**
	 * @param {TokenType} close the token that ends the list
	 * @param {boolean} allowEmpty whether holes are allowed
	 * @param {boolean} allowTrailingComma whether a trailing comma is allowed
	 * @param {boolean=} allowModifiers whether items may carry modifiers
	 * @returns {(Pattern | null)[]} the bound targets
	 */
	parseBindingList(close, allowEmpty, allowTrailingComma, allowModifiers) {
		/** @type {(Pattern | null)[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		let first = true;
		// the type compare spares the call each element would otherwise make
		const ts = this._ts && close === tokTypes.parenR;
		while (this.type !== close || !this.eat(close)) {
			if (first) first = false;
			else this.expect(tokTypes.comma);
			if (ts && this._tsParameterPrefix()) {
				first = true;
				continue;
			}
			if (allowEmpty && this.type === tokTypes.comma) {
				scratch[count++] = null;
			} else if (
				allowTrailingComma &&
				this.type === close &&
				this.afterTrailingComma(close)
			) {
				break;
			} else if (this.type === tokTypes.ellipsis) {
				const rest = this.parseRestBinding();
				if (ts) this._tsAnnotation(rest);
				this.parseBindingListItem(rest);
				scratch[count++] = rest;
				if (this.type === tokTypes.comma) {
					this.raiseRecoverable(
						this.start,
						"Comma is not permitted after the rest element"
					);
				}
				this.expect(close);
				break;
			} else {
				scratch[count++] = this.parseAssignableListItem(allowModifiers);
			}
		}
		return this._releaseScratch(scratch, count);
	}

	/**
	 * Read a parenthesized expression, which is only known to be an arrow's
	 * parameter list once the `=>` after the closing paren is seen.
	 * @param {boolean} canBeArrow whether an arrow may start here
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {Expression} the expression
	 */
	parseParenAndDistinguishExpression(canBeArrow, forInit) {
		if (this._ecmaVersion < 6) {
			const start = this.start;
			const val = this.parseParenExpression();
			if (!this.options.preserveParens) return val;
			return /** @type {Expression} */ (
				/** @type {TreeOf<Expression | ParenthesizedExpression>} */ (
					this._treeNode(TreeType.ParenthesizedExpression, start, 0, val)
				)
			);
		}
		const startPos = this.start;
		const startLoc = this.startLoc;
		if (canBeArrow && this._ts && this._tsArrowAhead(this._tsInConsequent)) {
			return this._tsArrow(startPos, startLoc, false, forInit);
		}
		const allowTrailingComma = this._ecmaVersion >= 8;
		this.next();

		const innerStartPos = this.start;
		/** @type {(Expression | TreeChild<NodeOf<"RestElement">>)[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		let first = true;
		let lastIsComma = false;
		const refDestructuringErrors = this._acquireDestructuringErrors();
		const oldYieldPos = this.yieldPos;
		const oldAwaitPos = this.awaitPos;
		let spreadStart;
		this.yieldPos = 0;
		this.awaitPos = 0;
		// what the parentheses hold is no conditional's consequent; only TypeScript sets it
		const inConsequent = this._tsInConsequent;
		if (inConsequent) this._tsInConsequent = false;
		// Do not save awaitIdentPos to allow checking awaits nested in parameters
		while (this.type !== tokTypes.parenR) {
			if (first) first = false;
			else this.expect(tokTypes.comma);
			if (
				allowTrailingComma &&
				this.type === tokTypes.parenR &&
				this.afterTrailingComma(tokTypes.parenR, true)
			) {
				lastIsComma = true;
				break;
			} else if (this.type === tokTypes.ellipsis) {
				spreadStart = this.start;
				// a rest element is only valid as an arrow parameter, which is
				// what the list becomes when it is one
				scratch[count++] = this.parseParenItem(this.parseRestBinding());
				if (this.type === tokTypes.comma) {
					this.raiseRecoverable(
						this.start,
						"Comma is not permitted after the rest element"
					);
				}
				break;
			} else {
				scratch[count++] = this.parseMaybeAssign(
					false,
					refDestructuringErrors,
					/** @type {AfterLeftParse} */ (this.parseParenItem)
				);
			}
		}
		const singleExpression = scratch[0];
		/** @type {(Expression | TreeChild<NodeOf<"RestElement">>)[] | undefined} */
		let exprList;
		if (
			count === 1 &&
			this.shouldParseArrow === WebpackParser.prototype.shouldParseArrow
		) {
			// Save the expression before releasing its slot for nested parsing.
			this._arrDepth--;
		} else {
			exprList = this._releaseScratch(scratch, count);
		}
		if (inConsequent) this._tsInConsequent = true;
		const innerEndPos = this.lastTokEnd;
		this.expect(tokTypes.parenR);

		if (
			canBeArrow &&
			(exprList
				? this.shouldParseArrow(exprList)
				: !this.canInsertSemicolon()) &&
			this.eat(tokTypes.arrow)
		) {
			this.checkPatternErrors(refDestructuringErrors, false);
			this.checkYieldAwaitInDefaultParams();
			// last read of the pooled record was above, so the arrow body parse
			// below can already reuse its pool slot
			this._releaseDestructuringErrors();
			this.yieldPos = oldYieldPos;
			this.awaitPos = oldAwaitPos;
			return this.parseParenArrowList(
				startPos,
				startLoc,
				exprList || [singleExpression],
				forInit
			);
		}

		if ((exprList && exprList.length === 0) || lastIsComma) {
			this.unexpected(this.lastTokStart);
		}
		if (spreadStart) this.unexpected(spreadStart);
		this.checkExpressionErrors(refDestructuringErrors, true);
		this._releaseDestructuringErrors();
		this.yieldPos = oldYieldPos || this.yieldPos;
		this.awaitPos = oldAwaitPos || this.awaitPos;

		/** @type {Expression} */
		let val;
		if (exprList && exprList.length > 1) {
			val = /** @type {Expression} */ (
				this._treeNodeAt(
					TreeType.SequenceExpression,
					innerStartPos,
					innerEndPos,
					0,
					this._treeListOf(exprList)
				)
			);
		} else {
			// a rest element raised above unless the list became an arrow's parameters
			val = /** @type {Expression} */ (singleExpression);
		}

		if (this.options.preserveParens) {
			return /** @type {Expression} */ (
				/** @type {TreeOf<Expression | ParenthesizedExpression>} */ (
					this._treeNode(TreeType.ParenthesizedExpression, startPos, 0, val)
				)
			);
		}

		return val;
	}

	/**
	 * @param {TokenType} tokType the token that may close the list
	 * @param {boolean=} notNext whether to leave the token unconsumed
	 * @returns {boolean | undefined} whether a trailing comma was accepted
	 */
	afterTrailingComma(tokType, notNext) {
		if (this.type === tokType) {
			const onTrailingComma =
				/** @type {Options & { onTrailingComma?: (pos: number, loc?: Position) => void }} */
				(this.options).onTrailingComma;
			if (onTrailingComma) onTrailingComma(this.lastTokStart);
			if (!notNext) this.next();
			return true;
		}
		return false;
	}

	/**
	 * @param {RefDestructuringErrors=} refDestructuringErrors what the expression parser recorded
	 * @param {boolean=} andThrow whether to raise rather than report
	 * @returns {boolean | undefined} whether anything was recorded
	 */
	checkExpressionErrors(refDestructuringErrors, andThrow) {
		if (!refDestructuringErrors) return false;
		const shorthandAssign = refDestructuringErrors.shorthandAssign;
		const doubleProto = refDestructuringErrors.doubleProto;
		if (!andThrow) return shorthandAssign >= 0 || doubleProto >= 0;
		if (shorthandAssign >= 0) {
			this.raise(
				shorthandAssign,
				"Shorthand property assignments are valid only in destructuring patterns"
			);
		}
		if (doubleProto >= 0) {
			this.raiseRecoverable(doubleProto, "Redefinition of __proto__ property");
		}
		return false;
	}

	/**
	 * Read a full expression, including the comma operator.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/expression.js
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @returns {Expression} the expression
	 */
	parseExpression(forInit, refDestructuringErrors) {
		try {
			const startPos = this.start;
			const startLoc = this.startLoc;
			const expr = this.parseMaybeAssign(forInit, refDestructuringErrors);
			if (this.type === tokTypes.comma) {
				/** @type {NodeInProgress<"SequenceExpression">} */
				const node = this.startNodeAt(startPos, startLoc);
				node.expressions = [expr];
				while (this.type === tokTypes.comma && this.eat(tokTypes.comma)) {
					node.expressions.push(
						this.parseMaybeAssign(forInit, refDestructuringErrors)
					);
				}

				return /** @type {Expression} */ (
					this._treeNode(
						TreeType.SequenceExpression,
						startPos,
						0,
						this._treeListOf(node.expressions)
					)
				);
			}
			return expr;
		} catch (err) {
			// acorn's catchStackOverflow: translate an engine stack-overflow error
			if (
				err instanceof Error &&
				(/\bstack\b.*\b(exceeded|overflow)\b/i.test(err.message) ||
					/\btoo much recursion\b/i.test(err.message))
			) {
				this.raise(this.start, "Not enough stack space to parse input");
			}
			throw err;
		}
	}

	/**
	 * Read a `new` expression, whose callee takes subscripts but not a call -
	 * the argument list belongs to the `new` itself.
	 * @returns {TreeChild<NodeOf<"NewExpression"> | MetaProperty>} the expression
	 */
	parseNew() {
		if (this.containsEsc) {
			this.raiseRecoverable(this.start, "Escape sequence in keyword new");
		}
		const nodeStart = this.start;
		this.next();
		if (this._ecmaVersion >= 6 && this.type === tokTypes.dot) {
			const meta = this._identifierAt(nodeStart, this.lastTokEnd, "new");
			this.next();
			const containsEsc = this.containsEsc;
			const property = this.parseIdent(true);
			if (this._nameOf(property) !== "target") {
				this.raiseRecoverable(
					this._startOf(property),
					"The only valid meta property for new is 'new.target'"
				);
			}
			if (containsEsc) {
				this.raiseRecoverable(
					nodeStart,
					"'new.target' must not contain escaped characters"
				);
			}
			if (!this.allowNewDotTarget) {
				this.raiseRecoverable(
					nodeStart,
					"'new.target' can only be used in functions and class static block"
				);
			}
			return this._metaProperty(nodeStart, meta, property);
		}
		const startPos = this.start;
		const startLoc = this.startLoc;
		const callee = this.parseSubscripts(
			this.parseExprAtom(null, false, true),
			startPos,
			startLoc,
			true,
			false
		);
		if (
			/** @type {string} */ (
				typeof callee === "number" ? this._typeOf(callee) : callee.type
			) === "Super"
		) {
			this.raiseRecoverable(startPos, "Invalid use of 'super'");
		}
		const typeArguments = this._ts ? this._tsTakeTypeArguments() : 0;

		// the arguments go from the scratch array into the tree, with no copy
		let list;
		if (this.eat(tokTypes.parenL)) {
			const count = this._readExprList(
				tokTypes.parenR,
				this._ecmaVersion >= 8,
				false
			);
			list = this._releaseScratchList(
				this._arrStack[this._arrDepth - 1],
				count
			);
		} else {
			list = this._tree.addList([], 0);
		}
		const node = this._treeNode(
			TreeType.NewExpression,
			nodeStart,
			0,
			callee,
			list
		);
		if (typeArguments !== 0) {
			this._tsKeep(node, "typeArguments", typeArguments);
		}
		return node;
	}

	/**
	 * @param {{ isTagged: boolean }} opts whether the template is tagged
	 * @returns {TreeOf<NodeOf<"TemplateElement">>} the finished element
	 */
	parseTemplateElement(opts) {
		const start = this.start;
		/** @type {{ raw: string, cooked: string | null }} */
		let value;
		if (this.type === tokTypes.invalidTemplate) {
			if (!opts.isTagged) {
				this.raiseRecoverable(
					this.start,
					"Bad escape sequence in untagged template literal"
				);
			}
			value = {
				raw: /** @type {string} */ (this.value).replace(/\r\n?/g, "\n"),
				cooked: null
			};
		} else {
			// `${...}` closed at the end of input reads eof, which parseTemplate reports
			if (this.type === tokTypes.eof) {
				this.raise(this.pos, "Unterminated template literal");
			}
			const cooked = /** @type {string} */ (this.value);
			// every escape and CRLF cook shorter and a lone CR cooks to the LF raw
			// normalization yields: an equal-length cooked string IS the normalized raw
			value = {
				raw:
					cooked.length === this.end - this.start
						? cooked
						: this.input.slice(this.start, this.end).replace(/\r\n?/g, "\n"),
				cooked
			};
		}
		this.next();

		return this._treeNode(
			TreeType.TemplateElement,
			start,
			this.type === tokTypes.backQuote ? Flag.tail : 0,
			this._tree.addValue(value)
		);
	}

	/**
	 * @param {{ isTagged?: boolean }=} opts whether the template is tagged
	 * @returns {TreeOf<NodeOf<"TemplateLiteral">>} the finished template
	 */
	parseTemplate(opts) {
		const isTagged = (opts !== undefined && opts.isTagged) === true;
		const start = this.start;
		this.next();
		/** @type {Expression[]} */
		const exprScratch = this._acquireScratch();
		/** @type {TreeChild<NodeOf<"TemplateElement">>[]} */
		const quasiScratch = this._acquireScratch();
		let exprCount = 0;
		let quasiCount = 0;
		// one options object for all chunks (only `isTagged` is ever read)
		const eltOpts = { isTagged };
		quasiScratch[quasiCount++] = this.parseTemplateElement(eltOpts);
		// a substitution is no conditional's consequent; only TypeScript sets it
		const inConsequent = this._tsInConsequent;
		if (inConsequent) this._tsInConsequent = false;
		// an element is the tail when the backtick closing it is the token after it
		while (this.type !== tokTypes.backQuote) {
			// an element read at eof was refused by parseTemplateElement already
			this.expect(tokTypes.dollarBraceL);
			exprScratch[exprCount++] = this.parseExpression();
			this.expect(tokTypes.braceR);
			quasiScratch[quasiCount++] = this.parseTemplateElement(eltOpts);
		}
		if (inConsequent) this._tsInConsequent = true;
		this.next();

		// released in the order acquired backwards, as the pool is a stack
		const quasiList = this._releaseScratchList(quasiScratch, quasiCount);
		return this._treeNode(
			TreeType.TemplateLiteral,
			start,
			0,
			this._releaseScratchList(exprScratch, exprCount),
			quasiList
		);
	}

	/**
	 * @param {RefDestructuringErrors | undefined} refDestructuringErrors where to record deferred errors
	 * @param {boolean=} sawUnary whether a unary operator was already read
	 * @param {boolean=} incDec whether the operand belongs to `++`/`--`
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {Expression | NodeOf<"PrivateIdentifier">} the expression
	 */
	parseMaybeUnary(refDestructuringErrors, sawUnary, incDec, forInit) {
		const startPos = this.start;
		const startLoc = this.startLoc;
		/** @type {Expression} */
		let expr;
		// `readWord`'s memo is 0 for a word that is neither `await` nor `yield`,
		// which the owned `isContextual` then has no need to compare
		if (this._wordKind !== 0 && this.isContextual("await") && this.canAwait) {
			expr = this.parseAwait(forInit);
			sawUnary = true;
		} else if (/** @type {TokenTypeInternal} */ (this.type).prefix) {
			const update = this.type === tokTypes.incDec;
			const operator = /** @type {UnaryOperator | UpdateOperator} */ (
				this.value
			);
			this.next();
			const argument = this.parseMaybeUnary(null, true, update, forInit);
			this.checkExpressionErrors(refDestructuringErrors, true);
			if (update) {
				this.checkLValSimple(argument);
			} else if (
				this.strict &&
				operator === "delete" &&
				this._isLocalVariableAccess(argument)
			) {
				this.raiseRecoverable(
					startPos,
					"Deleting local variable in strict mode"
				);
			} else if (
				operator === "delete" &&
				this._isPrivateFieldAccess(argument)
			) {
				this.raiseRecoverable(startPos, "Private fields can not be deleted");
			} else {
				sawUnary = true;
			}
			expr = this._treeNode(
				update ? TreeType.UpdateExpression : TreeType.UnaryExpression,
				startPos,
				Flag.prefix,
				this._tree.addValue(operator),
				argument
			);
		} else if (!sawUnary && this.type === tokTypes.privateId) {
			if (
				(forInit || this.privateNameStack.length === 0) &&
				this.options.checkPrivateFields
			) {
				this.unexpected();
			}
			expr = /** @type {Expression} */ (
				/** @type {Expression | PrivateIdentifier} */ (this.parsePrivateIdent())
			);
			// a private name is only valid as `#x in obj`
			if (this.type !== tokTypes._in) this.unexpected();
		} else {
			expr = this.parseExprSubscripts(refDestructuringErrors, forInit);
			if (
				refDestructuringErrors &&
				(refDestructuringErrors.shorthandAssign >= 0 ||
					refDestructuringErrors.doubleProto >= 0)
			) {
				return expr;
			}
			while (
				/** @type {TokenTypeInternal} */ (this.type).postfix &&
				!this.canInsertSemicolon()
			) {
				const operator = /** @type {UpdateOperator} */ (this.value);
				this.checkLValSimple(expr);
				this.next();

				expr = /** @type {Expression} */ (
					this._treeNode(
						TreeType.UpdateExpression,
						startPos,
						0,
						this._tree.addValue(operator),
						expr
					)
				);
			}
		}

		if (!incDec && this.type === tokTypes.starstar) {
			// acorn 8.18: `**` must not take a naked arrow function as its left
			// operand; leaving the token unconsumed makes the caller raise there
			const isArrowAtStart =
				this._isLastArrow(expr) && this._startOf(expr) === startPos;
			if (!isArrowAtStart) {
				this.next();
				if (sawUnary) {
					this.unexpected(this.lastTokStart);
				} else {
					return this.buildBinary(
						startPos,
						startLoc,
						expr,
						this.parseMaybeUnary(null, false, false, forInit),
						"**",
						false
					);
				}
			}
		}
		return expr;
	}

	/**
	 * Collapses the commonest expression shape - a name/number/string/keyword
	 * literal or `this` whose next source character can only begin a token that
	 * cannot continue an expression - into the atom, skipping the seven-layer
	 * `parseMaybeAssign` -> `parseExprAtom` descent and its destructuring-error
	 * bookkeeping (which is a net no-op for a bare atom).
	 * @param {boolean | string=} forInit for-init context flag
	 * @returns {Expression | null} the atom, or `null` when the shape does not apply
	 */
	_parseTrivialAtom(forInit) {
		const code = this.input.charCodeAt(this.end);
		if (code >= 128 || EXPRESSION_END_CHAR[code] !== 1) return null;
		const type = this.type;
		if (type === tokTypes.name) {
			// both steer the chain themselves (`yield x`, `await x`), and
			// `readWord`'s memo is 0 for a word that is neither
			const name = /** @type {string} */ (this.value);
			if (this._wordKind !== 0 && (name === "yield" || name === "await")) {
				return null;
			}
			this.potentialArrowAt = this.start;
			const scopes = scopeLog;
			if (scopes !== null) {
				scopes.read(this.start, this.end, name);
			}
			return /** @type {Expression} */ (this.parseIdent(false));
		}
		if (type === tokTypes.num || type === tokTypes.string) {
			return /** @type {Expression} */ (
				this.parseLiteral(/** @type {string | number | bigint} */ (this.value))
			);
		}
		if (type === tokTypes._this) {
			const start = this.start;
			this.next();
			return /** @type {Expression} */ (
				this._treeRef(
					TreeType.ThisExpression,
					this._tree.addNode0(
						TreeType.ThisExpression,
						start,
						this.lastTokEnd,
						0
					)
				)
			);
		}
		if (
			type === tokTypes._null ||
			type === tokTypes._true ||
			type === tokTypes._false
		) {
			return this._treeKeywordLiteral(type);
		}
		return null;
	}

	/**
	 * `parseMaybeConditional` for an operand with no destructuring record: its
	 * atom and subscripts, then the postfix, `**`, binary and conditional tails
	 * the three skipped layers add, of which an arrow takes the postfix alone.
	 * @param {number} startPos where the operand starts
	 * @param {Position | undefined} startLoc its location, when tracked
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @returns {Expression} the operand
	 */
	_parseOperandTail(startPos, startLoc, forInit, refDestructuringErrors) {
		let expr = this.parseExprSubscripts(refDestructuringErrors, forInit);
		// the atom changes no record, so each skipped layer would see the same
		// pending error and hand the operand back as it is
		if (
			refDestructuringErrors &&
			(refDestructuringErrors.shorthandAssign >= 0 ||
				refDestructuringErrors.doubleProto >= 0)
		) {
			return expr;
		}
		const arrow =
			typeof expr === "number" &&
			expr === this._lastArrowId &&
			this._startOf(expr) === startPos;
		while (
			/** @type {TokenTypeInternal} */ (this.type).postfix &&
			!this.canInsertSemicolon()
		) {
			const operator = /** @type {UpdateOperator} */ (this.value);
			this.checkLValSimple(expr);
			this.next();
			expr = /** @type {Expression} */ (
				this._treeNode(
					TreeType.UpdateExpression,
					startPos,
					0,
					this._tree.addValue(operator),
					expr
				)
			);
		}
		if (arrow) return expr;
		if (this.type === tokTypes.starstar) {
			this.next();
			expr = this.buildBinary(
				startPos,
				startLoc,
				expr,
				this.parseMaybeUnary(null, false, false, forInit),
				"**",
				false
			);
		}
		// TypeScript's `as` and `satisfies` are names, read there too
		if (
			/** @type {TokenTypeInternal} */ (this.type).binop !== null ||
			this._ts
		) {
			expr = this.parseExprOp(expr, startPos, startLoc, -1, forInit);
		}
		if (this.eat(tokTypes.question)) {
			const consequent = !this._ts
				? this.parseMaybeAssign()
				: this._parseConsequent();
			this.expect(tokTypes.colon);
			const alternate = this.parseMaybeAssign(forInit);
			return this._treeNode(
				TreeType.ConditionalExpression,
				startPos,
				0,
				expr,
				consequent,
				alternate
			);
		}
		return expr;
	}

	/**
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @param {AfterLeftParse=} afterLeftParse a hook run on the parsed left side
	 * @returns {Expression} the expression
	 */
	parseMaybeAssign(forInit, refDestructuringErrors, afterLeftParse) {
		if (afterLeftParse === undefined) {
			const atom = this._parseTrivialAtom(forInit);
			if (atom !== null) return atom;
		}
		if (this._wordKind !== 0 && this.isContextual("yield")) {
			if (this.inGenerator) return this.parseYield(forInit);
			// the tokenizer assumed an expression follows `yield`, but this
			// isn't that kind of yield
			this.exprAllowed = false;
		}

		let ownDestructuringErrors = false;
		let oldParenAssign = -1;
		let oldTrailingComma = -1;
		let oldDoubleProto = -1;
		if (refDestructuringErrors) {
			oldParenAssign = refDestructuringErrors.parenthesizedAssign;
			oldTrailingComma = refDestructuringErrors.trailingComma;
			oldDoubleProto = refDestructuringErrors.doubleProto;
			refDestructuringErrors.parenthesizedAssign =
				refDestructuringErrors.trailingComma = -1;
		} else if (
			this.type === tokTypes.parenL ||
			this.type === tokTypes.bracketL ||
			this.type === tokTypes.braceL
		) {
			// only an atom opening with `(`, `[` or `{` writes a record, so the
			// owned chain reads any other expression without one
			refDestructuringErrors = this._acquireDestructuringErrors();
			ownDestructuringErrors = true;
		}

		const startPos = this.start;
		const startLoc = this.startLoc;
		if (this.type === tokTypes.parenL || this.type === tokTypes.name) {
			this.potentialArrowAt = this.start;
		}
		const type = this.type;
		let left =
			// an operand opening with a plain name, `this` or a literal writes no
			// destructuring record, so it skips the three layers above its atom
			afterLeftParse === undefined &&
			((type === tokTypes.name &&
				this._wordKind === 0 &&
				this.value !== "async") ||
				type === tokTypes._this ||
				type === tokTypes.num ||
				type === tokTypes.string)
				? this._parseOperandTail(
						startPos,
						startLoc,
						forInit,
						refDestructuringErrors
					)
				: this.parseMaybeConditional(forInit, refDestructuringErrors);
		if (afterLeftParse) {
			left = afterLeftParse.call(this, left, startPos, startLoc);
		}
		if (/** @type {TokenTypeInternal} */ (this.type).isAssign) {
			const operator = /** @type {AssignmentOperator} */ (this.value);
			if (this.type === tokTypes.eq) {
				left = /** @type {Expression} */ (
					this.toAssignable(left, false, refDestructuringErrors)
				);
			}
			if (refDestructuringErrors && !ownDestructuringErrors) {
				refDestructuringErrors.parenthesizedAssign =
					refDestructuringErrors.trailingComma = -1;
				if (refDestructuringErrors.shorthandAssign >= this._startOf(left)) {
					refDestructuringErrors.shorthandAssign = -1;
				}
				if (refDestructuringErrors.doubleProto >= this._startOf(left)) {
					refDestructuringErrors.doubleProto = -1;
				}
			}
			if (this.type === tokTypes.eq) this.checkLValPattern(left);
			else this.checkLValSimple(left);
			// the own record's last read was above, so the nested right-side
			// parse below can already reuse its pool slot
			if (ownDestructuringErrors) this._releaseDestructuringErrors();
			this.next();
			const right = this.parseMaybeAssign(forInit);
			if (refDestructuringErrors) {
				if (oldDoubleProto > -1) {
					refDestructuringErrors.doubleProto = oldDoubleProto;
				}
				if (oldTrailingComma > -1) {
					refDestructuringErrors.trailingComma = oldTrailingComma;
				}
				if (oldParenAssign > -1) {
					refDestructuringErrors.parenthesizedAssign = oldParenAssign;
				}
			}

			return /** @type {Expression} */ (
				this._treeNode(
					TreeType.AssignmentExpression,
					startPos,
					0,
					left,
					right,
					this._tree.addValue(operator)
				)
			);
		} else if (ownDestructuringErrors) {
			this.checkExpressionErrors(refDestructuringErrors, true);
			this._releaseDestructuringErrors();
		}
		if (refDestructuringErrors) {
			if (oldParenAssign > -1) {
				refDestructuringErrors.parenthesizedAssign = oldParenAssign;
			}
			if (oldTrailingComma > -1) {
				refDestructuringErrors.trailingComma = oldTrailingComma;
			}
		}
		return left;
	}

	/**
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @returns {Expression} the expression
	 */
	parseExprOps(forInit, refDestructuringErrors) {
		const startPos = this.start;
		const startLoc = this.startLoc;
		// a private name stands only before `in`, which `parseExprOp` consumes
		const expr = /** @type {Expression} */ (
			this.parseMaybeUnary(refDestructuringErrors, false, false, forInit)
		);
		if (
			refDestructuringErrors &&
			(refDestructuringErrors.shorthandAssign >= 0 ||
				refDestructuringErrors.doubleProto >= 0)
		) {
			return expr;
		}
		const isArrow =
			typeof expr === "number" &&
			expr === this._lastArrowId &&
			this._startOf(expr) === startPos;
		return isArrow
			? expr
			: this.parseExprOp(expr, startPos, startLoc, -1, forInit);
	}

	/**
	 * Read binary operators by precedence climbing, stopping where an operator
	 * binds less tightly than the caller is parsing.
	 * @param {Expression | NodeOf<"PrivateIdentifier">} left the left operand
	 * @param {number} leftStartPos where the left operand starts
	 * @param {PositionLike | null | undefined} leftStartLoc its start position
	 * @param {number} minPrec the precedence to stop below
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {Expression} the expression
	 */
	parseExprOp(left, leftStartPos, leftStartLoc, minPrec, forInit) {
		for (;;) {
			/** @type {TokenTypeInternal} */
			const type = this.type;
			let prec = type.binop;
			// acorn's TokenType sets binop to null (never undefined) when absent
			if (
				prec === null ||
				prec <= minPrec ||
				(forInit && type === tokTypes._in)
			) {
				if (prec === null && this._ts) {
					const asserted = this._tsAssertion(
						minPrec,
						/** @type {number} */ (left),
						leftStartPos
					);
					if (asserted !== 0) {
						left = /** @type {TreeOf<Expression>} */ (asserted);
						// `a as T ** b` raises what was asserted
						if (this.type === tokTypes.starstar) {
							this.next();
							left = this.buildBinary(
								leftStartPos,
								leftStartLoc,
								left,
								this.parseMaybeUnary(null, false, false, forInit),
								"**",
								false
							);
						}
						continue;
					}
				}
				return /** @type {Expression} */ (left);
			}
			const logical =
				type === tokTypes.logicalOR || type === tokTypes.logicalAND;
			const coalesce = type === tokTypes.coalesce;
			if (coalesce) {
				// acorn parses `??`'s right at logical precedence so the mixing
				// check below sees any unparenthesized `&&`/`||` as a sibling
				prec = /** @type {number} */ (
					/** @type {TokenTypeInternal} */ (tokTypes.logicalAND).binop
				);
			}
			const op = /** @type {BinaryOperator | LogicalOperator} */ (this.value);
			this.next();
			const startPos = this.start;
			const right = this.parseExprOp(
				this.parseMaybeUnary(null, false, false, forInit),
				startPos,
				this.startLoc,
				prec,
				forInit
			);
			left = this.buildBinary(
				leftStartPos,
				leftStartLoc,
				left,
				right,
				op,
				logical || coalesce
			);
			if (
				(logical && this.type === tokTypes.coalesce) ||
				(coalesce &&
					(this.type === tokTypes.logicalOR ||
						this.type === tokTypes.logicalAND))
			) {
				this.raiseRecoverable(
					this.start,
					"Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"
				);
			}
		}
	}

	/**
	 * @param {number} startPos where the expression starts
	 * @param {PositionLike | null | undefined} startLoc its start position
	 * @param {Expression | NodeOf<"PrivateIdentifier">} left the left operand
	 * @param {Expression | NodeOf<"PrivateIdentifier">} right the right operand
	 * @param {BinaryOperator | LogicalOperator} op the operator
	 * @param {boolean} logical whether it is a logical operator
	 * @returns {TreeOf<NodeOf<"BinaryExpression"> | NodeOf<"LogicalExpression">>} the expression
	 */
	buildBinary(startPos, startLoc, left, right, op, logical) {
		if (
			(typeof right === "number" ? this._typeOf(right) : right.type) ===
			"PrivateIdentifier"
		) {
			this.raise(
				this._startOf(right),
				"Private identifier can only be left side of binary expression"
			);
		}

		return this._treeNode(
			logical ? TreeType.LogicalExpression : TreeType.BinaryExpression,
			startPos,
			0,
			left,
			this._tree.addValue(op),
			right
		);
	}

	/**
	 * Read an expression that no operator binds into: a token that is an
	 * expression on its own, or one that punctuation encloses.
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @param {boolean=} forNew whether an enclosing `new` reads the callee
	 * @returns {Expression | NodeOf<"Super">} the expression
	 */
	parseExprAtom(refDestructuringErrors, forInit, forNew) {
		// division in expression position: the tokenizer got confused, force a
		// regexp re-read (acorn's misses `/=`, as in `await /=a/`)
		if (this.type === tokTypes.slash) {
			this.readRegexp();
		} else if (this.type === tokTypes.assign && this.value === "/=") {
			this.pos = this.start + 1;
			this.readRegexp();
		}
		const type = this.type;
		if (type === tokTypes.name) {
			const canBeArrow = this.potentialArrowAt === this.start;
			const startPos = this.start;
			const startLoc = this.startLoc;
			const containsEsc = this.containsEsc;
			// the token's own name, which a written identifier would read back
			const name = /** @type {string} */ (this.value);
			const scopes = scopeLog;
			if (scopes !== null) {
				scopes.read(startPos, this.end, name);
			}
			let id = this.parseIdent(false);
			// `async` compare first - almost every identifier fails it, skipping
			// the version probe (all operands are pure)
			if (
				name === "async" &&
				!containsEsc &&
				this._ecmaVersion >= 8 &&
				!this.canInsertSemicolon() &&
				this.type === tokTypes._function
			) {
				// `async` was a keyword, not a read
				if (scopes !== null) scopes.add(SCOPE_UNREAD, startPos, 0, "", 0, 0);
				this.overrideContext(tokContexts.fExpr);
				this.next();
				return /** @type {TreeNode<"FunctionExpression">} */ (
					this.parseFunction(
						this.startNodeAt(startPos, startLoc),
						0,
						false,
						true,
						forInit
					)
				);
			}
			// only `=>`, or a name after `async`, can go on into an arrow, so the
			// token is tested before the gap
			if (
				canBeArrow &&
				(this.type === tokTypes.arrow ||
					(name === "async" &&
						this.type === tokTypes.name &&
						(!(
							this._ts &&
							(this.value === "as" || this.value === "satisfies")
						) ||
							this.input.startsWith("=>", this._scanGap(this.end))))) &&
				!this.canInsertSemicolon()
			) {
				if (this.eat(tokTypes.arrow)) {
					return this.parseArrowExpression(
						this.startNodeAt(startPos, startLoc),
						[id],
						false,
						forInit
					);
				}
				// acorn's `potentialArrowInForAwait` test dropped, as in the base port
				if (
					name === "async" &&
					!containsEsc &&
					this._ecmaVersion >= 8 &&
					this.type === tokTypes.name
				) {
					if (scopes !== null) scopes.add(SCOPE_UNREAD, startPos, 0, "", 0, 0);
					id = this.parseIdent(false);
					if (this.canInsertSemicolon() || !this.eat(tokTypes.arrow)) {
						this.unexpected();
					}
					return this.parseArrowExpression(
						this.startNodeAt(startPos, startLoc),
						[id],
						true,
						forInit
					);
				}
			}
			return id;
		}
		if (type === tokTypes.num || type === tokTypes.string) {
			return /** @type {Expression} */ (
				this.parseLiteral(/** @type {string | number | bigint} */ (this.value))
			);
		}
		if (
			type === tokTypes._null ||
			type === tokTypes._true ||
			type === tokTypes._false
		) {
			return this._treeKeywordLiteral(type);
		}
		if (type === tokTypes._this) {
			const start = this.start;
			this.next();
			return /** @type {Expression} */ (
				this._treeRef(
					TreeType.ThisExpression,
					this._tree.addNode0(
						TreeType.ThisExpression,
						start,
						this.lastTokEnd,
						0
					)
				)
			);
		}
		if (type === tokTypes.bracketL) {
			const start = this.start;
			this.next();

			// the elements go from the scratch array into the tree, with no copy
			const count = this._readExprList(
				tokTypes.bracketR,
				true,
				true,
				refDestructuringErrors
			);
			return /** @type {Expression} */ (
				this._treeNode(
					TreeType.ArrayExpression,
					start,
					0,
					this._releaseScratchList(this._arrStack[this._arrDepth - 1], count)
				)
			);
		}
		// the remaining hot atoms only dispatch to methods owned above, so the
		// bounce through acorn's own switch is skipped (acorn's exact bodies)
		if (type === tokTypes.parenL) {
			const canBeArrow = this.potentialArrowAt === this.start;
			const start = this.start;
			const expr = this.parseParenAndDistinguishExpression(canBeArrow, forInit);
			if (refDestructuringErrors) {
				if (
					refDestructuringErrors.parenthesizedAssign < 0 &&
					!this.isSimpleAssignTarget(expr)
				) {
					refDestructuringErrors.parenthesizedAssign = start;
				}
				if (refDestructuringErrors.parenthesizedBind < 0) {
					refDestructuringErrors.parenthesizedBind = start;
				}
			}
			return expr;
		}
		if (type === tokTypes.braceL) {
			this.overrideContext(CTX_B_EXPR);
			return /** @type {Expression} */ (
				this.parseObj(false, refDestructuringErrors)
			);
		}
		if (type === tokTypes._function) {
			// the tokenizer guessed from the token before; this is an expression
			this.overrideContext(CTX_F_EXPR);
			const start = this.start;
			this.next();
			return /** @type {TreeNode<"FunctionExpression">} */ (
				this._parseFunctionAt(start, 0, false, false, undefined)
			);
		}
		if (type === tokTypes._new) return this.parseNew();
		if (type === tokTypes.backQuote) {
			return /** @type {Expression} */ (this.parseTemplate());
		}
		if (type === tokTypes._class) {
			this.overrideContext(CTX_F_EXPR);
			return /** @type {Expression} */ (
				this.parseClass(this.startNode(), false)
			);
		}
		if (type === tokTypes._import && this._ecmaVersion >= 11) {
			return this.parseExprImport(forNew === true);
		}
		if (type === tokTypes._super) {
			if (!this.allowSuper) {
				this.raise(this.start, "'super' keyword outside a method");
			}
			const node = this.startNode();
			this.next();
			if (this.type === tokTypes.parenL && !this.allowDirectSuper) {
				this.raise(
					node.start,
					"super() call outside constructor of a subclass"
				);
			}
			// `super` may only start super[expr], super.name or super(args)
			if (
				this.type !== tokTypes.dot &&
				this.type !== tokTypes.bracketL &&
				this.type !== tokTypes.parenL
			) {
				this.unexpected();
			}
			return /** @type {Expression} */ (
				/** @type {Expression | TreeOf<Super>} */ (
					this._treeRef(
						TreeType.Super,
						this._tree.addNode0(NodeType.Super, node.start, this.lastTokEnd, 0)
					)
				)
			);
		}
		if (type === tokTypes.regexp) {
			const value =
				/** @type {{ pattern: string, flags: string, value: RegExp | null }} */ (
					this.value
				);
			const node =
				/** @type {Expression & { regex?: { pattern: string, flags: string } }} */ (
					this.parseLiteral(value.value)
				);
			// the tree reads a pattern and its flags off the literal's raw text

			return node;
		}
		if (this._jsx && this._tsIsLessThan() && !this._jsxTypeParametersAhead()) {
			return this._jsxExpression();
		}
		if (this._ts && this._tsIsLessThan()) {
			// `<T>(x: T) => x`; `<T>x` is an assertion Node.js does not strip
			const end = this._tsScan(this._tsReadGenericArrow, this._tsInConsequent);
			if (end < 0) {
				this.raise(
					this.start,
					"TypeScript angle-bracket type assertion is not supported in strip-only mode"
				);
			}
			const angle = this.start;
			const word = this.input.slice(this.lastTokStart, this.lastTokEnd);
			this._tsSkipTo(end, tokTypes.eq, true);
			if (!this._tsArrowAhead(false)) {
				this.unexpected();
			}
			// a line break after these ends the statement or the operand
			const start =
				word === "return" || word === "throw" || word === "yield"
					? this._tsMoveArrowParen(angle)
					: this.start;
			return this._tsArrow(start, this.startLoc, false, forInit);
		}
		return this.unexpected();
	}

	// ----- JSX: read off the source by the methods below, which leave the
	// tokenizer in the state it was in, past the element -----

	/**
	 * Hands on the current token and reads the next one as a tag holds it: a
	 * name with its `-`, a string with no escapes, or one character.
	 * @param {number=} from where to read from, past the current token by default
	 * @returns {void}
	 */
	_jsxNextInTag(from) {
		if (from === undefined) this._jsxTokenRead();
		else this.pos = from;
		this.skipSpace();
		const input = this.input;
		const start = this.pos;
		const code = input.charCodeAt(start);
		if (code === 34 || code === 39) {
			const close = input.indexOf(input[start], start + 1);
			if (close === -1) this.raise(start, "Unterminated string constant");
			this._jsxFinishToken(
				tokTypes.string,
				close + 1,
				decodeJsxText(input.slice(start + 1, close))
			);
			return;
		}
		const type = JSX_TAG_TOKENS[code];
		if (type !== undefined) {
			this._jsxFinishToken(type, start + 1, input[start]);
			return;
		}
		let end = start;
		for (;;) {
			const point = this.fullCharCodeAt(end);
			if (
				end === start
					? !isIdentifierStart(point, true)
					: point !== 45 && !isIdentifierChar(point, true)
			) {
				break;
			}
			end += point > 0xffff ? 2 : 1;
		}
		if (end === start) {
			this.raise(
				start,
				start >= input.length ? "Unterminated JSX contents" : "Unexpected token"
			);
		}
		this._jsxFinishToken(tokTypes.name, end, input.slice(start, end));
	}

	/**
	 * Hands on the current token and reads the next one as an element's
	 * children hold it: a `<`, a `{` or the text up to either.
	 * @returns {void}
	 */
	_jsxNextChild() {
		this._jsxTokenRead();
		const input = this.input;
		const start = this.pos;
		for (let end = start; end < input.length; end++) {
			const code = input.charCodeAt(end);
			if (code === 60 || code === 123) {
				if (end !== start) {
					this._jsxFinishToken(tokTypes.string, end, input.slice(start, end));
				} else {
					this._jsxFinishToken(JSX_TAG_TOKENS[code], end + 1, input[end]);
				}
				return;
			}
			if (code === 62 || code === 125) this.raise(end, "Unexpected token");
		}
		this.raise(start, "Unterminated JSX contents");
	}

	/** @returns {boolean} whether the current token is a `>` */
	_jsxIsTagEnd() {
		return this.type === tokTypes.relational && this.value === ">";
	}

	/**
	 * Hands the current token to who listens for tokens and moves past it.
	 * @returns {void}
	 */
	_jsxTokenRead() {
		const onTokenRead = this._onTokenRead;
		if (onTokenRead !== null) onTokenRead(this);
		this.lastTokStart = this.start;
		this.lastTokEnd = this.end;
	}

	/**
	 * @param {TokenType} type the token's kind
	 * @param {number} end where it ends
	 * @param {string} value what it carries
	 * @returns {void}
	 */
	_jsxFinishToken(type, end, value) {
		this.start = this.pos;
		this.pos = this.end = end;
		this.type = type;
		this.value = value;
		this.containsEsc = false;
	}

	/**
	 * Moves from a `{` to the first token of the expression it holds.
	 * @returns {void}
	 */
	_jsxEnterBraces() {
		this._jsxTokenRead();
		this.context.push(/** @type {TokContextShim} */ (tokContexts.bExpr));
		this.exprAllowed = true;
		this.nextToken();
	}

	/**
	 * Moves from an element's last `>` to the token after it, read as one
	 * after an operand is.
	 * @returns {void}
	 */
	_jsxLeave() {
		this._jsxTokenRead();
		this.type = tokTypes.parenR;
		this.exprAllowed = false;
		this.nextToken();
	}

	/**
	 * Whether the current `<` opens a generic arrow's type parameters, not an
	 * element, as TypeScript tells the two apart in a `.tsx` file.
	 * @param {boolean=} inScan whether a scan asks, which enters no function, so `await` and `yield` may be operators anywhere
	 * @returns {boolean} true for `<T,`, `<T =` and `<T extends U`
	 */
	_jsxTypeParametersAhead(inScan) {
		if (!this._ts) return false;
		const input = this.input;
		let start = this._scanGap(this.end);
		let end = this._tsNameEnd(start);
		if (this._tsTextIs(start, end, "const")) {
			start = this._scanGap(end);
			end = this._tsNameEnd(start);
		}
		if (
			end === start ||
			// an operator here, so no type parameter's name
			((inScan || this.inAsync) && this._tsTextIs(start, end, "await")) ||
			((inScan || this.inGenerator) && this._tsTextIs(start, end, "yield"))
		) {
			return false;
		}
		start = this._scanGap(end);
		const next = input.charCodeAt(start);
		if (next === 44 || next === 61) return true;
		end = this._tsNameEnd(start);
		return (
			this._tsTextIs(start, end, "extends") &&
			!/[/=>]/.test(input.charAt(this._scanGap(end)))
		);
	}

	/**
	 * Whether an operand may start after the current token of a scan. With JSX,
	 * `await`, `yield` and `of` count too, the last where no operand may start.
	 * @param {boolean} operand whether one may start at the current token
	 * @returns {boolean} whether one may start at the next token
	 */
	_jsxOperandFollows(operand) {
		if (this.type.beforeExpr || !this._jsx) return this.type.beforeExpr;
		const { input, start } = this;
		return (
			(operand || input.charCodeAt(this.lastTokEnd - 1) !== 46) &&
			(this._tsTextIs(start, this.end, "await") ||
				this._tsTextIs(start, this.end, "yield") ||
				(!operand && this._tsTextIs(start, this.end, "of")))
		);
	}

	/**
	 * Reads past an element as tokens, writing no node, for a scan.
	 * @returns {boolean} whether the current `<` opened one, the tokenizer left there where not
	 */
	_jsxSkip() {
		// a `/` after `yield` reads otherwise in a generator
		const key = this.inGenerator ? ~this.start : this.start;
		if (
			// each scan around one that failed would read it again
			(this._jsxFailures !== undefined && this._jsxFailures.has(key)) ||
			this._jsxTypeParametersAhead(true)
		) {
			return false;
		}
		const failAt = this._tsFailAt;
		const mark = this._tsMark();
		if (this._tsRun(this._jsxSkipElement) !== -1) {
			this._jsxLeave();
			return true;
		}
		this._tsReset(mark);
		this._tsFailAt = failAt;
		this._jsxInTag = false;
		if (this._jsxFailures === undefined) this._jsxFailures = new Set();
		this._jsxFailures.add(key);
		return false;
	}

	/**
	 * Reads an element as tokens up to its last `>`, which stays the current token.
	 * @returns {number} where it ends
	 */
	_jsxSkipElement() {
		let depth = 0;
		do {
			// a tag, from its `<`
			this._jsxNextInTag();
			const closing = this.type === tokTypes.slash;
			let last = this.type;
			while (!this._jsxIsTagEnd()) {
				last = this.type;
				if (last === tokTypes.braceL) {
					this._jsxSkipBraces();
				} else if (last === tokTypes.relational) {
					this._jsxSkipTypeArguments();
					continue;
				} else if (last === tokTypes.eq) {
					this._jsxNextInTag();
					if (!this._tsIsLessThan()) continue;
					this._jsxSkipElement();
				}
				this._jsxNextInTag();
			}
			if (closing) depth--;
			else if (last !== tokTypes.slash) depth++;
			if (depth === 0) break;
			this._jsxNextChild();
			while (!this._tsIsLessThan()) {
				if (this.type === tokTypes.braceL) this._jsxSkipBraces();
				this._jsxNextChild();
			}
		} while (depth > 0);
		return this.end;
	}

	/**
	 * Reads as tokens from a `{` to its `}`.
	 * @returns {void}
	 */
	_jsxSkipBraces() {
		this.type = tokTypes.braceL;
		this.context.push(/** @type {TokContextShim} */ (tokContexts.bExpr));
		this.exprAllowed = true;
		this._tsReadBalanced(true);
	}

	/**
	 * Reads type arguments as tokens, then the tag's next token.
	 * @returns {void}
	 */
	_jsxSkipTypeArguments() {
		const depth = this.context.length;
		this._jsxInTag = true;
		this._tsReadTypeArguments();
		this._jsxInTag = false;
		this.context.length = depth;
		this._jsxNextInTag(this.start);
	}

	/**
	 * Reads the element the current `<` opens, where an expression stands.
	 * @returns {Expression} the element or fragment
	 */
	_jsxExpression() {
		const inConsequent = this._tsInConsequent;
		if (inConsequent) this._tsInConsequent = false;
		const element = this._jsxElement();
		if (inConsequent) this._tsInConsequent = true;
		this._jsxLeave();
		if (this._tsIsLessThan()) {
			this.raise(
				this.start,
				"Adjacent JSX elements must be wrapped in an enclosing tag"
			);
		}
		return /** @type {Expression} */ (
			/** @type {TreeNode<"Identifier">} */ (element)
		);
	}

	/**
	 * Writes a node of JSX, which ends at the current token.
	 * @param {number} type its `NodeType`
	 * @param {number} start where it starts
	 * @param {number=} slot0 its record's first field
	 * @param {number=} slot1 the second
	 * @param {number=} slot2 the third
	 * @returns {number} the node
	 */
	_jsxWrite(type, start, slot0, slot1, slot2) {
		return this._tree.addNode(type, start, this.end, 0, slot0, slot1, slot2);
	}

	/**
	 * Reads an element or a fragment from its `<`, up to its last `>`, which
	 * stays the current token.
	 * @returns {number} the node
	 */
	_jsxElement() {
		const { start } = this;
		this._jsxNextInTag();
		const fragment = this._jsxIsTagEnd();
		const opening = fragment
			? this._jsxWrite(NodeType.JSXOpeningFragment, start)
			: this._jsxOpeningElement(start);
		if (this._tree._flags[opening] !== 0) {
			return this._jsxWrite(
				NodeType.JSXElement,
				start,
				opening,
				this._tree.addList([], 0),
				0
			);
		}
		/** @type {number[]} */
		const children = [];
		let closing = 0;
		do {
			this._jsxNextChild();
			if (this._tsIsLessThan()) {
				const at = this._scanGap(this.end);
				if (this.input.charCodeAt(at) === 47) {
					closing = this._jsxClosingElement(fragment ? 0 : opening);
				} else {
					children.push(this._jsxElement());
				}
			} else if (this.type === tokTypes.braceL) {
				children.push(this._jsxExpressionContainer(true));
			} else {
				const raw = /** @type {string} */ (this.value);
				const value = decodeJsxText(
					raw.includes("\r\n") ? raw.replace(/\r\n/g, "\n") : raw
				);
				children.push(
					this._jsxWrite(
						NodeType.JSXText,
						this.start,
						this._tree.addValue(value),
						this._tree.addValue(raw)
					)
				);
			}
		} while (closing === 0);
		return this._jsxWrite(
			fragment ? NodeType.JSXFragment : NodeType.JSXElement,
			start,
			opening,
			this._tree.addList(children, children.length),
			closing
		);
	}

	/**
	 * Reads an opening tag from its name to its `>`.
	 * @param {number} start where its `<` is
	 * @returns {number} the node
	 */
	_jsxOpeningElement(start) {
		const name = this._jsxElementName(true);
		let typeArguments = 0;
		if (this._ts && this._tsIsLessThan()) {
			typeArguments = this._jsxTypeArguments();
		}
		/** @type {number[]} */
		const attributes = [];
		while (this.type !== tokTypes.slash && this.type !== tokTypes.relational) {
			attributes.push(this._jsxAttribute());
		}
		const selfClosing = this.type === tokTypes.slash;
		if (selfClosing) this._jsxNextInTag();
		if (!this._jsxIsTagEnd()) this.unexpected();
		const node = this._jsxWrite(
			NodeType.JSXOpeningElement,
			start,
			name,
			this._tree.addList(attributes, attributes.length),
			typeArguments
		);
		if (selfClosing) this._tree._flags[node] = Flag.selfClosing;
		return node;
	}

	/**
	 * Reads a closing tag from its `<` to its `>`.
	 * @param {number} opening the opening tag it closes, `0` for a fragment's
	 * @returns {number} the node
	 */
	_jsxClosingElement(opening) {
		const { start } = this;
		this._jsxNextInTag();
		this._jsxNextInTag();
		const name = this._jsxIsTagEnd() ? 0 : this._jsxElementName(false);
		if (!this._jsxIsTagEnd()) this.unexpected();
		const expected =
			opening === 0
				? ""
				: this._jsxNameText(this._tree.field(0, Field.name, opening));
		if (expected !== (name === 0 ? "" : this._jsxNameText(name))) {
			this.raise(
				start,
				`Expected corresponding JSX closing tag for <${expected}>`
			);
		}
		return name === 0
			? this._jsxWrite(NodeType.JSXClosingFragment, start)
			: this._jsxWrite(NodeType.JSXClosingElement, start, name);
	}

	/**
	 * @param {number} name a tag's name
	 * @returns {string} it as written, without the space between its parts
	 */
	_jsxNameText(name) {
		const tree = this._tree;
		const type = tree._types[name];
		if (type === NodeType.JSXNamespacedName) {
			return `${this._jsxNameText(tree.field(0, Field.namespace, name))}:${this._jsxNameText(tree.field(0, Field.name, name))}`;
		}
		if (type === NodeType.JSXMemberExpression) {
			return `${this._jsxNameText(tree.field(0, Field.object, name))}.${this._jsxNameText(tree.field(0, Field.property, name))}`;
		}
		return tree.name(name);
	}

	/**
	 * Reads a name's one part.
	 * @returns {number} its `JSXIdentifier`
	 */
	_jsxIdentifier() {
		if (this.type !== tokTypes.name) this.unexpected();
		const node = this._jsxWrite(
			NodeType.JSXIdentifier,
			this.start,
			this._tree.addValue(/** @type {string} */ (this.value))
		);
		this._jsxNextInTag();
		return node;
	}

	/**
	 * Reads a name, or one with a namespace, `a:b`.
	 * @returns {number} the node
	 */
	_jsxNamespacedName() {
		const { start } = this;
		const name = this._jsxIdentifier();
		if (this.type !== tokTypes.colon) return name;
		this._jsxNextInTag();
		const local = this._jsxIdentifier();
		return this._tree.addNode(
			NodeType.JSXNamespacedName,
			start,
			this.lastTokEnd,
			0,
			name,
			local
		);
	}

	/**
	 * Reads a tag's name, `a`, `a:b` or `a.b.c`.
	 * @param {boolean} reads whether it reads the component it names
	 * @returns {number} the node
	 */
	_jsxElementName(reads) {
		const { start, end, value } = this;
		let node = this._jsxNamespacedName();
		const namespaced = this._tree._types[node] === NodeType.JSXNamespacedName;
		const scopes = scopeLog;
		if (
			reads &&
			scopes !== null &&
			!namespaced &&
			value !== "this" &&
			// a name of its own is an element of the page, not a variable
			(this.type === tokTypes.dot ||
				!/^[a-z]|-/.test(/** @type {string} */ (value)))
		) {
			scopes.read(start, end, /** @type {string} */ (value));
		}
		while (this.type === tokTypes.dot) {
			if (namespaced) this.unexpected();
			this._jsxNextInTag();
			const property = this._jsxIdentifier();
			node = this._tree.addNode(
				NodeType.JSXMemberExpression,
				start,
				this.lastTokEnd,
				0,
				node,
				property
			);
		}
		return node;
	}

	/**
	 * Reads a tag's type arguments and its next token.
	 * @returns {number} their node, `0` where they are skipped
	 */
	_jsxTypeArguments() {
		const depth = this.context.length;
		this._jsxInTag = true;
		const node = this._tsTypeArguments(tokTypes.name);
		this._jsxInTag = false;
		this.context.length = depth;
		// from the token after them, whose gap's comments are read
		this._jsxNextInTag(this.start);
		return node;
	}

	/**
	 * Reads an attribute, and the tag's next token.
	 * @returns {number} the node
	 */
	_jsxAttribute() {
		const { start } = this;
		if (this.type === tokTypes.braceL) {
			this._jsxEnterBraces();
			if (this.type !== tokTypes.ellipsis) this.unexpected();
			this.next();
			const argument = this._treeId(this.parseMaybeAssign());
			if (this.type !== tokTypes.braceR) this.unexpected();
			const spread = this._jsxWrite(
				NodeType.JSXSpreadAttribute,
				start,
				argument
			);
			this._jsxNextInTag();
			return spread;
		}
		const name = this._jsxNamespacedName();
		if (this.type !== tokTypes.eq) {
			return this._tree.addNode(
				NodeType.JSXAttribute,
				start,
				this.lastTokEnd,
				0,
				name,
				0
			);
		}
		this._jsxNextInTag();
		/** @type {number} */
		let value;
		if (this.type === tokTypes.braceL) {
			value = this._jsxExpressionContainer(false);
		} else if (this._tsIsLessThan()) {
			value = this._jsxElement();
		} else if (this.type === tokTypes.string) {
			value = this._tree.addLiteralNode(
				this.start,
				this.end,
				/** @type {string} */ (this.value),
				this.input.slice(this.start, this.end)
			);
		} else {
			this.unexpected();
		}
		const node = this._jsxWrite(NodeType.JSXAttribute, start, name, value);
		this._jsxNextInTag();
		return node;
	}

	/**
	 * Reads `{expression}` up to its `}`, which stays the current token.
	 * @param {boolean} child whether it is an element's child, which may be empty or spread
	 * @returns {number} the node
	 */
	_jsxExpressionContainer(child) {
		const { start, end } = this;
		this._jsxEnterBraces();
		if (this.type === tokTypes.braceR) {
			if (!child) {
				this.raise(
					start,
					"JSX attributes must only be assigned a non-empty expression"
				);
			}
			const empty = this._tree.addNode(
				NodeType.JSXEmptyExpression,
				end,
				this.start,
				0
			);
			return this._jsxWrite(NodeType.JSXExpressionContainer, start, empty);
		}
		const spread = child && this.type === tokTypes.ellipsis;
		if (spread) this.next();
		const expression = this._treeId(this.parseExpression());
		if (this.type !== tokTypes.braceR) this.unexpected();
		return this._jsxWrite(
			spread ? NodeType.JSXSpreadChild : NodeType.JSXExpressionContainer,
			start,
			expression
		);
	}

	/**
	 * @template {BindsPattern} P
	 * @param {P} isPattern whether it binds rather than builds a value
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @returns {TreeChild<ObjectNodeFor<P>>} the object literal or pattern
	 */
	parseObj(isPattern, refDestructuringErrors) {
		const start = this.start;
		let first = true;
		// `checkPropClash` only touches `.proto`, so records pool by depth like
		// `_deStack` (a raise aborts the parse: no unwind); overrides and ES5's
		// record of every name get a fresh `{}`
		const pooled = this._ecmaVersion >= 6;
		/** @type {{ proto?: boolean }} */
		let propHash;
		if (pooled) {
			const stack = this._propHashStack;
			const depth = this._propHashDepth++;
			const cached = stack[depth];
			if (cached !== undefined) {
				cached.proto = false;
				propHash = cached;
			} else {
				propHash = stack[depth] = { proto: false };
			}
		} else {
			propHash = {};
		}
		/** @type {(NodeOf<"Property"> | NodeOf<"SpreadElement"> | NodeOf<"RestElement"> | number)[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		// a property's value is no conditional's consequent; only TypeScript sets it
		const inConsequent = this._tsInConsequent;
		if (inConsequent) this._tsInConsequent = false;
		this.next();
		while (this.type !== tokTypes.braceR || !this.eat(tokTypes.braceR)) {
			if (!first) {
				this.expect(tokTypes.comma);
				if (
					this._ecmaVersion >= 5 &&
					this.type === tokTypes.braceR &&
					this.afterTrailingComma(tokTypes.braceR)
				) {
					break;
				}
			} else {
				first = false;
			}
			const prop = this.parseProperty(isPattern, refDestructuringErrors);
			if (!isPattern) {
				this.checkPropClash(
					/** @type {NodeOf<"Property" | "SpreadElement">} */ (prop),
					propHash,
					refDestructuringErrors
				);
			}
			scratch[count++] =
				typeof prop === "number"
					? prop
					: this._treeProperty(/** @type {NodeOf<"Property">} */ (prop));
		}
		if (pooled) this._propHashDepth--;
		if (inConsequent) this._tsInConsequent = true;
		return /** @type {TreeOf<ObjectNodeFor<P>>} */ (
			this._treeNode(
				isPattern ? TreeType.ObjectPattern : TreeType.ObjectExpression,
				start,
				0,
				this._releaseScratchList(scratch, count)
			)
		);
	}

	/**
	 * @param {boolean} isPattern whether it binds rather than builds a value
	 * @param {RefDestructuringErrors=} refDestructuringErrors where to record deferred errors
	 * @returns {TreeChild<NodeOf<"Property"> | NodeOf<"SpreadElement"> | NodeOf<"RestElement">>} the property
	 */
	parseProperty(isPattern, refDestructuringErrors) {
		const nodeStart = this.start;
		const ecmaVersion = this._ecmaVersion;
		if (
			ecmaVersion >= 9 &&
			this.type === tokTypes.ellipsis &&
			this.eat(tokTypes.ellipsis)
		) {
			if (isPattern) {
				const argument = this.parseIdent(false);
				if (this.type === tokTypes.comma) {
					this.raiseRecoverable(
						this.start,
						"Comma is not permitted after the rest element"
					);
				}

				return this._treeNode(TreeType.RestElement, nodeStart, 0, argument);
			}
			const argument = this.parseMaybeAssign(false, refDestructuringErrors);
			// disallow trailing comma via `this.toAssignable()`
			if (
				this.type === tokTypes.comma &&
				refDestructuringErrors &&
				refDestructuringErrors.trailingComma < 0
			) {
				refDestructuringErrors.trailingComma = this.start;
			}

			return this._treeNode(TreeType.SpreadElement, nodeStart, 0, argument);
		}
		// in use until `parseObj` writes it
		const prop = /** @type {KeyedNode} */ (
			acquireRecord(PROPERTY_RECORDS, PropertyNode, nodeStart)
		);
		let isGenerator = false;
		/** @type {number | undefined} */
		let startPos;
		/** @type {Position | undefined} */
		let startLoc;
		if (isPattern || refDestructuringErrors) {
			startPos = this.start;
			startLoc = this.startLoc;
		}
		if (!isPattern && ecmaVersion >= 6) {
			isGenerator = this.type === tokTypes.star && this.eat(tokTypes.star);
		}
		const containsEsc = this.containsEsc;
		this.parsePropertyName(prop);
		let isAsync = false;
		if (
			!isPattern &&
			!containsEsc &&
			ecmaVersion >= 8 &&
			!isGenerator &&
			this.isAsyncProp(prop)
		) {
			isAsync = true;
			isGenerator =
				ecmaVersion >= 9 &&
				this.type === tokTypes.star &&
				this.eat(tokTypes.star);
			this._dropKey(/** @type {AnyNode | number | null} */ (prop.key));
			this.parsePropertyName(prop);
		}
		this.parsePropertyValue(
			prop,
			isPattern,
			isGenerator,
			isAsync,
			startPos,
			startLoc,
			refDestructuringErrors,
			containsEsc
		);
		return this.finishNode(prop, "Property");
	}

	// ----- class bodies (declarations/expressions, methods, fields) -----

	/**
	 * @param {UnfinishedNode} node the class node
	 * @param {(boolean | string)=} isStatement whether it is a declaration
	 * @returns {TreeOf<NodeOf<"ClassDeclaration"> | NodeOf<"ClassExpression">>} the finished class
	 */
	parseClass(node, isStatement) {
		const classNode = /** @type {UnfinishedNode} */ (
			acquireRecord(CLASS_RECORDS, ClassNode, node.start)
		);
		this.next();
		// ecma-262 14.6: a class definition is always strict mode code
		const oldStrict = this.strict;
		this.strict = true;
		this.parseClassId(classNode, isStatement);
		if (this._ts) {
			this._tsKeep(classNode, "typeParameters", this._tsTypeParameters());
		}
		this.parseClassSuper(classNode);
		if (this._ts) {
			if (
				/** @type {Node & { superClass: Expression | null }} */ (classNode)
					.superClass !== null
			) {
				this._tsKeep(
					classNode,
					"superTypeArguments",
					this._tsIsLessThan()
						? this._tsTypeArguments(tokTypes.name)
						: this._tsTakeTypeArguments()
				);
			}
			if (this.isContextual("implements")) this._tsImplements(classNode);
		}
		const outerAbstract = this._tsAbstractClass;
		const outerDerived = this._tsDerivedClass;
		if (this._ts) {
			this._tsAbstractClass = this._tsNextClassAbstract;
			this._tsNextClassAbstract = false;
			this._tsDerivedClass =
				/** @type {Node & { superClass: Expression | null }} */ (classNode)
					.superClass !== null;
		}
		const privateNameMap = this.enterClassBody();
		const bodyStart = this.start;
		let hadConstructor = false;
		const scratch = this._acquireScratch();
		let count = 0;
		this.expect(tokTypes.braceL);
		while (this.type !== tokTypes.braceR) {
			const element =
				/** @type {(Node & { kind?: string, static?: boolean, key?: Node & { name: string } }) | null} */ (
					this.parseClassElement(classNode.superClass !== null)
				);
			if (typeof element === "number") {
				scratch[count++] = element;
			} else if (element) {
				if (
					element.type === "MethodDefinition" &&
					element.kind === "constructor"
				) {
					if (hadConstructor) {
						this.raiseRecoverable(
							element.start,
							"Duplicate constructor in the same class"
						);
					}
					hadConstructor = true;
				} else if (
					element.key &&
					this._typeOf(element.key) === "PrivateIdentifier" &&
					isPrivateNameConflicted(
						privateNameMap,
						this._nameOf(element.key),
						element
					)
				) {
					this.raiseRecoverable(
						this._startOf(element.key),
						`Identifier '#${this._nameOf(element.key)}' has already been declared`
					);
				}
				/** @type {(AnyNode | number)[]} */ (scratch)[count++] =
					this._treeClassElement(element);
			}
		}
		this.strict = oldStrict;
		if (this._ts) {
			this._tsAbstractClass = outerAbstract;
			this._tsDerivedClass = outerDerived;
		}
		this.next();
		const scopes = scopeLog;
		if (scopes !== null) {
			// the name binds outside, so siblings see the class, and inside, so
			// the body sees a binding an outer reassignment cannot change
			const id = /** @type {AnyNode | null} */ (classNode.id);
			if (id !== null) {
				scopes.add(
					SCOPE_DECLARE_OWN,
					this._startOf(id),
					this._endOf(id),
					this._nameOf(id),
					isStatement ? BINDS_HERE_AND_ABOVE : BINDS_HERE,
					0
				);
			}
			scopes.scope(
				"class",
				isStatement ? "ClassDeclaration" : "ClassExpression",
				classNode.start,
				classNode.start,
				this.lastTokEnd,
				0,
				-1
			);
		}

		const body = this._treeNode(
			TreeType.ClassBody,
			bodyStart,
			0,
			this._releaseScratchList(scratch, count)
		);
		this.exitClassBody();
		const id = this._treeNode(
			isStatement ? TreeType.ClassDeclaration : TreeType.ClassExpression,
			classNode.start,
			0,
			/** @type {Identifier | null} */ (classNode.id),
			/** @type {Expression | null} */ (classNode.superClass),
			body
		);
		if (this._ts) this._tsFinishClass(id, classNode);
		CLASS_RECORDS.depth--;
		return id;
	}

	/**
	 * @param {boolean} constructorAllowsSuper whether the class has a superclass
	 * @returns {TreeChild<NodeOf<"MethodDefinition"> | NodeOf<"PropertyDefinition"> | NodeOf<"StaticBlock"> | null>} the element, or `null` for a stray semicolon
	 */
	parseClassElement(constructorAllowsSuper) {
		if (this.eat(tokTypes.semi)) return null;
		if (this._ts) {
			// a member only types make up is skipped whole
			const end = this._tsMayBeTypeOnlyMember()
				? this._tsScan(this._tsReadTypeOnlyClassMember)
				: -1;
			if (end >= 0) {
				this._tsSkipTo(end, tokTypes.semi, true, TS_WRITE_SEMICOLON);
				return null;
			}
			this._tsClassModifiers(true);
		}
		const start = this.start;
		let keyName = "";
		let isGenerator = false;
		let isAsync = false;
		/** @type {"method" | "get" | "set"} */
		let kind = "method";
		let isStatic = false;
		const ecmaVersion = this._ecmaVersion;
		if (this.eatContextual("static")) {
			// static initialization block
			if (ecmaVersion >= 13 && this.eat(tokTypes.braceL)) {
				return this.parseClassStaticBlock(start);
			}
			if (this.isClassElementNameStart() || this.type === tokTypes.star) {
				isStatic = true;
				if (this._ts) this._tsClassModifiers(false);
			} else {
				keyName = "static";
			}
		}
		if (!keyName && ecmaVersion >= 8 && this.eatContextual("async")) {
			if (
				(this.isClassElementNameStart() || this.type === tokTypes.star) &&
				!this.canInsertSemicolon()
			) {
				isAsync = true;
			} else {
				keyName = "async";
			}
		}
		if (!keyName && (ecmaVersion >= 9 || !isAsync) && this.eat(tokTypes.star)) {
			isGenerator = true;
		}
		if (!keyName && !isAsync && !isGenerator) {
			const lastValue = this.value;
			if (this.eatContextual("get") || this.eatContextual("set")) {
				if (this.isClassElementNameStart()) {
					kind = /** @type {"get" | "set"} */ (lastValue);
				} else {
					keyName = /** @type {string} */ (lastValue);
				}
			}
		}
		// in use until `parseClass` writes it
		const element =
			/** @type {NodeInProgress<"MethodDefinition"> & { static: boolean, computed: boolean }} */ (
				acquireRecord(METHOD_RECORDS, MethodDefinitionNode, start)
			);
		element.static = isStatic;
		if (keyName) {
			// `async`/`get`/`set`/`static` was the element name, not a modifier
			element.computed = false;
			element.key = this._identifierAt(
				this.lastTokStart,
				this.lastTokEnd,
				keyName
			);
		} else {
			this.parseClassElementName(element);
		}
		if (
			this._ts &&
			(this.type === tokTypes.question ||
				(this.type === tokTypes.prefix && this.value === "!"))
		) {
			this._tsMemberSuffix();
		}
		if (
			ecmaVersion < 13 ||
			this.type === tokTypes.parenL ||
			(this._ts && this._tsIsLessThan()) ||
			kind !== "method" ||
			isGenerator ||
			isAsync
		) {
			const isConstructor =
				!element.static &&
				this._keyNamed(
					/** @type {NodeOf<"MethodDefinition">} */ (element),
					"constructor"
				);
			const allowsDirectSuper = isConstructor && constructorAllowsSuper;
			// acorn keeps this check out of parseClassMethod for backward compat
			if (isConstructor && kind !== "method") {
				this.raise(
					this._startOf(/** @type {AnyNode | number} */ (element.key)),
					"Constructor can't have get/set modifier"
				);
			}
			element.kind = isConstructor ? "constructor" : kind;
			this.parseClassMethod(element, isGenerator, isAsync, allowsDirectSuper);
			return /** @type {NodeOf<"MethodDefinition">} */ (element);
		}
		// field: rebuild on PropertyDefinition's own `kind`-less shape, its
		// record in use until `parseClass` writes it
		const key = /** @type {NodeOf<"PropertyDefinition">["key"]} */ (
			element.key
		);
		METHOD_RECORDS.depth--;
		let fieldRecord = FIELD_RECORDS[fieldDepth];
		if (fieldRecord === undefined) {
			fieldRecord = FIELD_RECORDS[fieldDepth] = new PropertyDefinitionNode(
				start,
				element.static,
				element.computed,
				key
			);
		} else {
			fieldRecord.reset(start, element.static, element.computed, key);
		}
		fieldDepth++;
		const field = /** @type {NodeOf<"PropertyDefinition">} */ (fieldRecord);
		this.parseClassField(field);
		return field;
	}

	/**
	 * @param {UnfinishedNode} element the element node
	 * @returns {void}
	 */
	parseClassElementName(element) {
		const target =
			/** @type {Node & { computed: boolean, key: Node | number | null }} */ (
				element
			);
		if (this.type === tokTypes.privateId) {
			if (this.value === "constructor") {
				this.raise(
					this.start,
					"Classes can't have an element named '#constructor'"
				);
			}
			target.computed = false;
			target.key = this.parsePrivateIdent();
		} else {
			this.parsePropertyName(element);
		}
	}

	/**
	 * @param {UnfinishedNode} method the method node
	 * @param {boolean} isGenerator whether it is a generator
	 * @param {boolean} isAsync whether it is async
	 * @param {boolean} allowsDirectSuper whether `super()` may be called in it
	 * @returns {NodeOf<"MethodDefinition">} the finished method
	 */
	parseClassMethod(method, isGenerator, isAsync, allowsDirectSuper) {
		const target =
			/** @type {Node & { static: boolean, kind: string, key: AnyNode | number, value: Node | null }} */ (
				method
			);
		const keyStart = this._startOf(target.key);
		if (target.kind === "constructor") {
			if (isGenerator) {
				this.raise(keyStart, "Constructor can't be a generator");
			}
			if (isAsync) {
				this.raise(keyStart, "Constructor can't be an async method");
			}
		} else if (target.static && this._keyNamed(target, "prototype")) {
			this.raise(
				keyStart,
				"Classes may not have a static property named prototype"
			);
		}
		const value = /** @type {Node & { params: Node[] }} */ (
			target.value = /** @type {Node} */ (
				this.parseMethod(isGenerator, isAsync, allowsDirectSuper)
			)
		);
		if (target.kind === "get" && value.params.length !== 0) {
			this.raiseRecoverable(value.start, "getter should have no params");
		}
		if (target.kind === "set" && value.params.length !== 1) {
			this.raiseRecoverable(
				value.start,
				"setter should have exactly one param"
			);
		} else if (
			target.kind === "set" &&
			this._typeOf(value.params[0]) === "RestElement"
		) {
			this.raiseRecoverable(
				this._startOf(value.params[0]),
				"Setter cannot use rest params"
			);
		}
		return this.finishNode(method, "MethodDefinition");
	}

	/**
	 * @param {UnfinishedNode} field the field node
	 * @returns {NodeOf<"PropertyDefinition">} the finished field
	 */
	parseClassField(field) {
		const target =
			/** @type {Node & { static: boolean, key: AnyNode | number, value: Node | null }} */ (
				field
			);
		if (this._keyNamed(target, "constructor")) {
			this.raise(
				this._startOf(target.key),
				"Classes can't have a field named 'constructor'"
			);
		} else if (target.static && this._keyNamed(target, "prototype")) {
			this.raise(
				this._startOf(target.key),
				"Classes can't have a static field named 'prototype'"
			);
		}
		if (this._ts) this._tsAnnotation(target);
		if (this.eat(tokTypes.eq)) {
			// a dedicated scope so `arguments` in the initializer raises
			this.enterScope(SCOPE_CLASS_FIELD_INIT | SCOPE_SUPER);
			target.value = /** @type {Node} */ (this.parseMaybeAssign());
			this.exitScope();
			const scopes = scopeLog;
			if (scopes !== null) {
				// each field initializer runs in its own scope
				const value = /** @type {AnyNode} */ (target.value);
				const start = this._startOf(value);
				scopes.scope(
					"class-field-initializer",
					this._typeOf(value),
					start,
					start,
					this.lastTokEnd,
					1,
					-1
				);
			}
		} else {
			target.value = null;
			if (this._ts) this._tsKeepFieldApart(target.key);
		}
		this.semicolon();
		return this.finishNode(field, "PropertyDefinition");
	}

	/**
	 * Blanked, `get: T` would take the member on the next line as its name, so
	 * a `;` is written where what was skipped after the field's name starts.
	 * @param {AnyNode | number} key the field's name
	 * @returns {void}
	 */
	_tsKeepFieldApart(key) {
		const ranges = this._tsRanges;
		if (ranges === null || ranges.length === 0) return;
		if (
			ranges[ranges.length - 3] >= this._endOf(key) &&
			this._gapHasNewline() &&
			FIELD_MODIFIERS.has(
				this.input.slice(this._startOf(key), this._endOf(key))
			)
		) {
			ranges[ranges.length - 1] = 59;
		}
	}

	/**
	 * @param {number} start where the block starts, at `static`
	 * @returns {TreeOf<NodeOf<"StaticBlock">>} the finished block
	 */
	parseClassStaticBlock(start) {
		/** @type {(Statement | ModuleDeclaration)[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		const oldLabels = this.labels;
		this.labels = [];
		this.enterScope(SCOPE_CLASS_STATIC_BLOCK | SCOPE_SUPER);
		while (this.type !== tokTypes.braceR) {
			if (this._ts && this._tsTypeOnlyStatement()) continue;
			scratch[count++] = this.parseStatement(null);
		}
		this.next();
		this.exitScope();
		this.labels = oldLabels;
		if (scopeLog !== null) {
			scopeLog.scope(
				"class-static-block",
				"StaticBlock",
				start,
				start,
				this.lastTokEnd,
				1,
				-1
			);
		}
		return this._treeNode(
			TreeType.StaticBlock,
			start,
			0,
			this._releaseScratchList(scratch, count)
		);
	}

	/**
	 * @param {UnfinishedNode} node the class node
	 * @param {(boolean | string)=} isStatement whether it is a declaration
	 * @returns {void}
	 */
	parseClassId(node, isStatement) {
		const target = /** @type {Node & { id: TreeChild<Identifier> | null }} */ (
			node
		);
		if (
			this.type === tokTypes.name &&
			!(
				this._ts &&
				isStatement !== true &&
				this.isContextual("implements") &&
				this._tsScan(this._tsReadImplementsClause) >= 0
			)
		) {
			target.id = this.parseIdent();
			if (isStatement) {
				this.checkLValSimple(target.id, BIND_LEXICAL, false);
			} else if (
				this.strict &&
				this.reservedWordsStrictBind.test(this._nameOf(target.id))
			) {
				this.raiseRecoverable(
					this._startOf(target.id),
					`Binding ${this._nameOf(target.id)} in strict mode`
				);
			}
		} else {
			if (isStatement === true) this.unexpected();
			target.id = null;
		}
	}

	/**
	 * @param {UnfinishedNode} node the class node
	 * @returns {void}
	 */
	parseClassSuper(node) {
		/** @type {Node & { superClass: Expression | null }} */ (node).superClass =
			this.eat(tokTypes._extends)
				? this.parseExprSubscripts(null, false)
				: null;
	}

	/** @returns {PrivateNameMap} the map of private names this body declares */
	enterClassBody() {
		/** @type {PrivateNameStackEntry} */
		const element = {
			declared: /** @type {PrivateNameMap} */ (Object.create(null)),
			used: []
		};
		this.privateNameStack.push(element);
		return element.declared;
	}

	/** @returns {void} */
	exitClassBody() {
		const entry = /** @type {PrivateNameStackEntry} */ (
			this.privateNameStack.pop()
		);
		const declared = entry.declared;
		const used = entry.used;
		if (!this.options.checkPrivateFields) return;
		const len = this.privateNameStack.length;
		const parent = len === 0 ? null : this.privateNameStack[len - 1];
		const tree = this._tree;
		for (let i = 0; i < used.length; ++i) {
			const id = used[i];
			const name = tree.name(id);
			if (!Object.prototype.hasOwnProperty.call(declared, name)) {
				if (parent) {
					parent.used.push(id);
				} else {
					this.raiseRecoverable(
						tree._starts[id],
						`Private field '#${name}' must be declared in an enclosing class`
					);
				}
			}
		}
	}

	/**
	 * @param {boolean=} isGenerator whether it is a generator
	 * @param {boolean=} isAsync whether it is async
	 * @param {boolean=} allowDirectSuper whether `super()` may be called in it
	 * @returns {NodeOf<"FunctionExpression">} the method's function expression
	 */
	parseMethod(isGenerator, isAsync, allowDirectSuper) {
		const typeParameters = this._ts ? this._tsTypeParameters() : 0;
		// its record is in use until the property or element holding it is written
		const method = acquireRecord(FUNCTION_RECORDS, FunctionNode, this.start);
		const node = /** @type {NodeInProgress<"FunctionExpression">} */ (method);
		if (typeParameters !== 0) {
			this._tsKeep(method, "typeParameters", typeParameters);
		}
		const oldYieldPos = this.yieldPos;
		const oldAwaitPos = this.awaitPos;
		const oldAwaitIdentPos = this.awaitIdentPos;
		node.generator = /** @type {boolean} */ (isGenerator);
		node.async = Boolean(isAsync);
		this.yieldPos = 0;
		this.awaitPos = 0;
		this.awaitIdentPos = 0;
		this.enterScope(
			SCOPE_FUNCTION |
				(isAsync ? SCOPE_ASYNC : 0) |
				(node.generator ? SCOPE_GENERATOR : 0) |
				SCOPE_SUPER |
				(allowDirectSuper ? SCOPE_DIRECT_SUPER : 0)
		);
		this.expect(tokTypes.parenL);
		// fast-path gate guarantees ES9+, so trailing commas are allowed
		node.params = /** @type {Pattern[]} */ (
			this.parseBindingList(tokTypes.parenR, false, this._ecmaVersion >= 8)
		);
		this.checkYieldAwaitInDefaultParams();
		if (this._ts) this._tsKeep(method, "returnType", this._tsReturnType());
		this.parseFunctionBody(/** @type {Node} */ (node), false, true, false);
		if (scopeLog !== null) {
			this._logFunction(method, "FunctionExpression", null);
		}
		this.yieldPos = oldYieldPos;
		this.awaitPos = oldAwaitPos;
		this.awaitIdentPos = oldAwaitIdentPos;
		return this.finishNode(node, "FunctionExpression");
	}

	/**
	 * @param {UnfinishedNode} prop the property to name
	 * @returns {NodeOf<"Property">["key"]} the key
	 */
	parsePropertyName(prop) {
		const target =
			/** @type {Node & { computed: boolean, key: Expression | null }} */ (
				prop
			);
		if (
			this._ecmaVersion >= 6 &&
			this.type === tokTypes.bracketL &&
			this.eat(tokTypes.bracketL)
		) {
			target.computed = true;
			target.key = this.parseMaybeAssign();
			this.expect(tokTypes.bracketR);
			return target.key;
		}
		target.computed = false;
		return (target.key =
			this.type === tokTypes.num || this.type === tokTypes.string
				? /** @type {Expression} */ (
						this.parseLiteral(
							/** @type {string | number | bigint} */ (this.value)
						)
					)
				: /** @type {Expression} */ (
						this.parseIdent(this.options.allowReserved !== "never")
					));
	}

	/**
	 * @param {KeyedNode} prop the property whose key was read
	 * @param {boolean} isPattern whether it binds rather than builds a value
	 * @param {boolean | undefined} isGenerator whether it is a generator method
	 * @param {boolean | undefined} isAsync whether it is an async method
	 * @param {number | undefined} startPos where the property starts
	 * @param {PositionLike | null | undefined} startLoc its start position
	 * @param {RefDestructuringErrors | undefined} refDestructuringErrors where to record deferred errors
	 * @param {boolean} containsEsc whether the key was written with an escape
	 * @returns {void}
	 */
	parsePropertyValue(
		prop,
		isPattern,
		isGenerator,
		isAsync,
		startPos,
		startLoc,
		refDestructuringErrors,
		containsEsc
	) {
		const target =
			/** @type {Node & { computed: boolean, key: TreeChild<Node>, value: TreeChild<Node> | null, kind: string, method: boolean, shorthand: boolean }} */ (
				prop
			);
		if ((isGenerator || isAsync) && this.type === tokTypes.colon) {
			this.unexpected();
		}
		// the parsed key's plain name, read once for the get/set and shorthand arms
		const plainKeyName =
			!target.computed && this._typeOf(target.key) === "Identifier"
				? this._nameOf(target.key)
				: null;
		if (this.eat(tokTypes.colon)) {
			target.value = isPattern
				? this.parseMaybeDefault(this.start, this.startLoc)
				: /** @type {Node} */ (
						this.parseMaybeAssign(false, refDestructuringErrors)
					);
			target.kind = "init";
		} else if (
			this._ecmaVersion >= 6 &&
			(this.type === tokTypes.parenL || (this._ts && this._tsIsLessThan()))
		) {
			if (isPattern) this.unexpected();
			target.method = true;
			target.value = /** @type {Node} */ (
				this.parseMethod(isGenerator, isAsync)
			);
			target.kind = "init";
		} else if (
			!isPattern &&
			!containsEsc &&
			this._ecmaVersion >= 5 &&
			(plainKeyName === "get" || plainKeyName === "set") &&
			this.type !== tokTypes.comma &&
			this.type !== tokTypes.braceR &&
			this.type !== tokTypes.eq
		) {
			if (isGenerator || isAsync) this.unexpected();
			this.parseGetterSetter(prop);
		} else if (plainKeyName !== null && this._ecmaVersion >= 6) {
			if (isGenerator || isAsync) this.unexpected();
			const keyStart = this._startOf(target.key);
			const keyEnd = this._endOf(target.key);
			this._checkUnreservedAt(keyStart, keyEnd, plainKeyName);
			if (plainKeyName === "await" && !this.awaitIdentPos) {
				// acorn assigns startPos raw; it is undefined only where acorn's is
				this.awaitIdentPos = /** @type {number} */ (startPos);
			}
			const scopes = scopeLog;
			if (scopes !== null) {
				scopes.shorthand(keyStart);
				// the value copies the key, so no atom logged its read; a binding
				// pattern declares it later instead
				if (!isPattern) {
					scopes.read(keyStart, keyEnd, plainKeyName);
				}
			}
			if (isPattern) {
				target.value = this.parseMaybeDefault(
					/** @type {number} */ (startPos),
					startLoc,
					this._identifierAt(keyStart, keyEnd, plainKeyName)
				);
			} else if (this.type === tokTypes.eq && refDestructuringErrors) {
				if (refDestructuringErrors.shorthandAssign < 0) {
					refDestructuringErrors.shorthandAssign = this.start;
				}
				target.value = this.parseMaybeDefault(
					/** @type {number} */ (startPos),
					startLoc,
					this._identifierAt(keyStart, keyEnd, plainKeyName)
				);
			} else {
				target.value = this._identifierAt(keyStart, keyEnd, plainKeyName);
			}
			target.kind = "init";
			target.shorthand = true;
		} else {
			this.unexpected();
		}
	}

	/**
	 * @param {KeyedNode} prop the property whose key was just read
	 * @returns {boolean} whether `async` there was a modifier rather than the name
	 */
	isAsyncProp(prop) {
		const target = /** @type {Node & { computed: boolean, key: Node }} */ (
			prop
		);
		return (
			!target.computed &&
			this._typeOf(target.key) === "Identifier" &&
			this._nameOf(target.key) === "async" &&
			(this.type === tokTypes.name ||
				this.type === tokTypes.num ||
				this.type === tokTypes.string ||
				this.type === tokTypes.bracketL ||
				Boolean(this.type.keyword) ||
				this.type === tokTypes.star) &&
			!this._gapHasNewline()
		);
	}

	/**
	 * Report a property name that may not be repeated: a getter or setter that
	 * clashes, and under ES5 a repeated `init` in strict mode.
	 * @param {ObjectMember} prop the property
	 * @param {PropHash} propHash where names seen so far are tracked
	 * @param {RefDestructuringErrors=} refDestructuringErrors what the expression parser recorded
	 * @returns {void}
	 */
	checkPropClash(prop, propHash, refDestructuringErrors) {
		const target =
			/** @type {Node & { computed?: boolean, method?: boolean, shorthand?: boolean, key: AnyNode | number, kind: "init" | "get" | "set" }} */ (
				prop
			);
		// a property written already is a spread
		if (typeof prop === "number" || target.type === "SpreadElement") return;
		const ecmaVersion = this._ecmaVersion;
		if (
			ecmaVersion >= 6 &&
			(target.computed || target.method || target.shorthand)
		) {
			return;
		}
		const key = target.key;
		// a key not computed is an identifier or a literal: an object has no private name
		const name = this._keyText(key);
		const kind = target.kind;
		if (ecmaVersion >= 6) {
			if (name === "__proto__" && kind === "init") {
				if (propHash.proto) {
					if (refDestructuringErrors) {
						if (refDestructuringErrors.doubleProto < 0) {
							refDestructuringErrors.doubleProto = this._startOf(key);
						}
					} else {
						this.raiseRecoverable(
							this._startOf(key),
							"Redefinition of __proto__ property"
						);
					}
				}
				propHash.proto = true;
			}
			return;
		}
		// before ES2015 every repeated name may clash, as acorn tracks them
		const hashed = `$${name}`;
		let other = /** @type {Record<string, boolean> | undefined} */ (
			propHash[hashed]
		);
		if (other) {
			const redefinition =
				kind === "init"
					? (this.strict && other.init) || other.get || other.set
					: other.init || other[kind];
			if (redefinition) {
				this.raiseRecoverable(this._startOf(key), "Redefinition of property");
			}
		} else {
			other = propHash[hashed] = { init: false, get: false, set: false };
		}
		other[kind] = true;
	}

	/**
	 * @param {LiteralValue} value the literal's value
	 * @returns {TreeOf<NodeOf<"Literal">>} the finished literal
	 */
	parseLiteral(value) {
		const start = this.start;
		const end = this.end;
		const len = end - start;
		const raw =
			len >= 2 && len <= SLICE_CACHE_MAX_LEN
				? getShortSlice(this.input, start, end)
				: this.input.slice(start, end);
		// next() inlined: a literal token is never an escaped keyword
		const onTokenRead = this._onTokenRead;
		if (onTokenRead !== null) onTokenRead(this);
		this.lastTokEnd = end;
		this.lastTokStart = start;
		this.nextToken();
		return /** @type {TreeOf<NodeOf<"Literal">>} */ (
			this._treeRef(
				TreeType.Literal,
				this._tree.addLiteralNode(start, end, value, raw)
			)
		);
	}

	/** @returns {void} */
	readRegexp() {
		const input = this.input;
		const start = this.pos;
		const len = input.length;
		let escaped = false;
		let inClass = false;
		let pos = start;
		for (;;) {
			// acorn raises with `pos` at the end or line break that cut it short
			if (pos >= len) {
				this.pos = pos;
				this.raise(start, "Unterminated regular expression");
			}
			const ch = input.charCodeAt(pos);
			// LF, CR, LS, PS
			if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
				this.pos = pos;
				this.raise(start, "Unterminated regular expression");
			}
			if (escaped) {
				escaped = false;
			} else {
				if (ch === 91) inClass = true;
				else if (ch === 93 && inClass) inClass = false;
				else if (ch === 47 && !inClass) break;
				escaped = ch === 92;
			}
			pos++;
		}
		const pattern = input.slice(start, pos);
		this.pos = pos + 1;
		const flagsStart = this.pos;
		const flags = this.readWord1();
		if (this.containsEsc) this.unexpected(flagsStart);

		// acorn's per-ecmaVersion flag validation, kept for its exact errors;
		// the whitelist is precomputed in the constructor
		const ecmaVersion = this._ecmaVersion;
		const validFlags = this._validRegexpFlags;
		let hasU = false;
		let hasV = false;
		for (let i = 0; i < flags.length; i++) {
			const flag = flags.charAt(i);
			if (!validFlags.includes(flag)) {
				this.raise(start, "Invalid regular expression flag");
			}
			if (flags.includes(flag, i + 1)) {
				this.raise(start, "Duplicate regular expression flag");
			}
			if (flag === "u") hasU = true;
			else if (flag === "v") hasV = true;
		}
		if (ecmaVersion >= 15 && hasU && hasV) {
			this.raise(start, "Invalid regular expression flag");
		}

		// V8 stands in for acorn's validator only from the newest edition that
		// validator gates syntax on: V8 knows no ecmaVersion, so before that it
		// would accept named groups, lookbehind or `\p{...}` an edition lacks
		/** @type {RegExp | null} */
		let value = null;
		if (ecmaVersion >= 16) {
			try {
				value = new RegExp(pattern, flags);
			} catch (_err) {
				// This engine cannot build it, so acorn re-reads the literal below:
				// its validator says whether the pattern is invalid or merely newer
			}
		}
		if (value === null) {
			this.pos = start;
			return base.readRegexp.call(this);
		}
		return this.finishToken(tokTypes.regexp, { pattern, flags, value });
	}

	// ----- scope tracking (Set-based, replaces acorn's array + indexOf) -----

	/**
	 * @param {number} flags what kind of scope it is
	 * @returns {void}
	 */
	enterScope(flags) {
		// the top-level scope enters from acorn's base constructor, before the
		// subclass constructor body created the pool
		const pool = this._scopePool;
		const cached = pool === undefined ? undefined : pool.pop();
		if (cached !== undefined) {
			cached.flags = flags;
			this.scopeStack.push(cached);
			return;
		}
		this.scopeStack.push(new ParserScope(flags));
	}

	/** @returns {void} */
	exitScope() {
		const scope = /** @type {ParserScope} */ (this.scopeStack.pop());
		// harvest the name sets emptied (an idle pooled scope must not retain
		// names) so declareName reuses the wrappers
		const setPool = this._setPool;
		const varSet = scope.var;
		if (varSet !== undefined) {
			varSet.clear();
			setPool.push(varSet);
			scope.var = undefined;
		}
		const lexicalSet = scope.lexical;
		if (lexicalSet !== undefined) {
			lexicalSet.clear();
			setPool.push(lexicalSet);
			scope.lexical = undefined;
		}
		const functionsSet = scope.functions;
		if (functionsSet !== undefined) {
			functionsSet.clear();
			setPool.push(functionsSet);
			scope.functions = undefined;
		}
		scope.firstLexical = undefined;
		// a recorded list is the consumer's now, and an empty one is still a
		// record - what must never reach it is the list of some earlier scope
		this._scopePool.push(scope);
	}

	/**
	 * @returns {Set<string>} empty name set, pooled by `exitScope`
	 */
	_takeSet() {
		const cached = this._setPool.pop();
		return cached === undefined ? new Set() : cached;
	}

	/**
	 * Record a name in the scope its binding belongs to, and report a name that
	 * was already declared there.
	 * @param {string} name the bound name
	 * @param {number} bindingType what kind of binding it is
	 * @param {number} pos where it was written
	 * @returns {void}
	 */
	declareName(name, bindingType, pos) {
		let redeclared = false;
		if (bindingType === BIND_LEXICAL) {
			const scope = this.currentScope();
			redeclared =
				(scope.lexical !== undefined && scope.lexical.has(name)) ||
				(scope.functions !== undefined && scope.functions.has(name)) ||
				(scope.var !== undefined && scope.var.has(name));
			if (scope.lexical === undefined) {
				scope.firstLexical = name;
				scope.lexical = this._takeSet();
			}
			scope.lexical.add(name);
			if (this.inModule && scope.flags & SCOPE_TOP) {
				delete this.undefinedExports[name];
			}
		} else if (bindingType === /* BIND_SIMPLE_CATCH */ 4) {
			// the catch clause's own scope, entered for its one name just before
			const scope = this.currentScope();
			scope.firstLexical = name;
			scope.lexical = this._takeSet();
			scope.lexical.add(name);
		} else if (bindingType === /* BIND_FUNCTION */ 3) {
			const scope = this.currentScope();
			redeclared = this.treatFunctionsAsVar
				? scope.lexical !== undefined && scope.lexical.has(name)
				: (scope.lexical !== undefined && scope.lexical.has(name)) ||
					(scope.var !== undefined && scope.var.has(name));
			(scope.functions || (scope.functions = this._takeSet())).add(name);
		} else {
			for (let i = this.scopeStack.length - 1; i >= 0; --i) {
				const scope = this.scopeStack[i];
				if (
					(scope.lexical !== undefined &&
						scope.lexical.has(name) &&
						!(
							scope.flags & SCOPE_SIMPLE_CATCH && scope.firstLexical === name
						)) ||
					// lazy-Set check first: `functions` is undefined for almost all
					// scopes, and the method call walks no state worth paying for then
					(scope.functions !== undefined &&
						!this.treatFunctionsAsVarInScope(scope) &&
						scope.functions.has(name))
				) {
					redeclared = true;
					break;
				}
				(scope.var || (scope.var = this._takeSet())).add(name);
				if (this.inModule && scope.flags & SCOPE_TOP) {
					delete this.undefinedExports[name];
				}
				if (scope.flags & SCOPE_VAR) break;
			}
		}
		if (redeclared) {
			this.raiseRecoverable(
				pos,
				`Identifier '${name}' has already been declared`
			);
		}
	}

	/**
	 * @param {Identifier} id the exported identifier
	 * @returns {void}
	 */
	checkLocalExport(id) {
		const topScope = this.scopeStack[0];
		const name = this._nameOf(id);
		if (
			(topScope.lexical === undefined || !topScope.lexical.has(name)) &&
			(topScope.var === undefined || !topScope.var.has(name))
		) {
			this.undefinedExports[name] = id;
		}
	}

	// ----- import attributes (`with { ... }` / legacy `assert { ... }`) -----

	/** @returns {TreeOf<ImportAttribute>[]} the attributes a `with` clause states */
	parseWithClause() {
		/** @type {TreeOf<ImportAttribute>[] & { [LEGACY_ASSERT_ATTRIBUTES]?: boolean }} */
		const nodes = [];

		// The legacy `assert` keyword takes no line break before it, so a statement
		// calling `assert(...)` on the next line is not an import assertion.
		// TODO in the next major release: remove the legacy `assert` keyword, read `with` only
		const isAssertLegacy =
			this.isContextual("assert") && !this._gapHasNewline();

		if (isAssertLegacy) {
			this.next();
		} else if (!this.eat(tokTypes._with)) {
			return nodes;
		}

		this.expect(tokTypes.braceL);

		/** @type {Record<string, boolean>} */
		const attributeKeys = {};
		let first = true;

		while (this.type !== tokTypes.braceR || !this.eat(tokTypes.braceR)) {
			if (!first) {
				this.expect(tokTypes.comma);
				if (this.afterTrailingComma(tokTypes.braceR)) {
					break;
				}
			} else {
				first = false;
			}

			const attr = this.parseImportAttribute();
			const key = this._childOf(attr, Field.key);
			const keyName =
				this._typeOf(key) === "Identifier"
					? this._nameOf(key)
					: /** @type {string} */ (this._valueOf(key));

			if (Object.prototype.hasOwnProperty.call(attributeKeys, keyName)) {
				this.raiseRecoverable(
					this._startOf(key),
					`Duplicate attribute key '${keyName}'`
				);
			}

			attributeKeys[keyName] = true;
			nodes.push(attr);
		}

		if (isAssertLegacy) {
			nodes[LEGACY_ASSERT_ATTRIBUTES] = true;
		}

		return nodes;
	}

	// ----- import phases (`import defer/source`, `import.defer/source()`) -----

	/** @returns {TreeOf<ImportAttribute>} the finished attribute */
	parseImportAttribute() {
		const start = this.start;
		const key =
			this.type === tokTypes.string
				? this.parseLiteral(/** @type {string} */ (this.value))
				: this.parseIdent(this.options.allowReserved !== "never");
		this.expect(tokTypes.colon);
		if (this.type !== tokTypes.string) {
			this.unexpected();
		}
		const value = this.parseExprAtom();
		return this._treeRef(
			TreeType.ImportAttribute,
			this._tree.addNode2(
				TreeType.ImportAttribute,
				start,
				this.lastTokEnd,
				0,
				typeof key === "number" ? key : this._treeId(key),
				typeof value === "number" ? value : this._treeId(value)
			)
		);
	}

	/** @returns {TreeChild<ModuleExportName>} the name, as an identifier or a string literal */
	parseModuleExportName() {
		if (this.type === tokTypes.string && this._ecmaVersion >= 13) {
			const stringLiteral = this.parseLiteral(
				/** @type {string} */ (this.value)
			);
			if (
				LONE_SURROGATE_REGEXP.test(
					/** @type {string} */ (this._valueOf(stringLiteral))
				)
			) {
				this.raise(
					this._startOf(stringLiteral),
					"An export name cannot include a lone surrogate."
				);
			}
			return stringLiteral;
		}
		return this.parseIdent(true);
	}

	/**
	 * @param {UnfinishedNode} node the import node
	 * @returns {TreeOf<NodeOf<"ImportDeclaration">>} the finished import
	 */
	parseImport(node) {
		return this._parseImport(node);
	}

	/**
	 * @param {UnfinishedNode & { phase?: ImportPhase }} node the import node
	 * @returns {TreeOf<NodeOf<"ImportDeclaration">>} the finished import
	 */
	_parseImport(node) {
		this._moduleSyntaxSeen = true;
		this._importPhase = null;

		this.next();
		/** @type {AnyImportSpecifier[]} */
		let specifiers;
		/** @type {NodeOf<"Literal">} */
		let source;
		// import '...'
		if (this.type === tokTypes.string) {
			specifiers = EMPTY_IMPORT_SPECIFIERS;
			source = /** @type {NodeOf<"Literal">} */ (this.parseExprAtom());
		} else {
			specifiers = this.parseImportSpecifiers();
			this.expectContextual("from");
			source =
				this.type === tokTypes.string
					? /** @type {NodeOf<"Literal">} */ (this.parseExprAtom())
					: this.unexpected();
		}
		const attributes = this._ecmaVersion >= 16 ? this.parseWithClause() : [];
		this.semicolon();
		const tree = this._tree;
		const phase = this._importPhase;
		return this._treeRef(
			TreeType.ImportDeclaration,
			this._markLegacyAssert(
				tree.addNode(
					NodeType.ImportDeclaration,
					node.start,
					this.lastTokEnd,
					0,
					this._treeListOf(specifiers),
					this._treeId(source),
					this._treeListOf(attributes),
					phase ? tree.addValue(phase) : 0
				),
				attributes
			)
		);
	}

	/** @returns {TreeOf<ImportSpecifier>} the finished specifier */
	parseImportSpecifier() {
		const start = this.start;
		const imported = this.parseModuleExportName();
		/** @type {TreeChild<Identifier>} */
		let local;
		if (this.eatContextual("as")) {
			local = this.parseIdent();
		} else {
			if (this._typeOf(imported) === "Identifier") {
				this._checkUnreservedAt(
					this._startOf(imported),
					this._endOf(imported),
					this._nameOf(imported)
				);
			}
			local = /** @type {TreeNode<"Identifier">} */ (
				this._copyExportName(imported)
			);
		}
		this.checkLValSimple(local, BIND_LEXICAL);
		return this._treeRef(
			TreeType.ImportSpecifier,
			this._tree.addNode(
				NodeType.ImportSpecifier,
				start,
				this.lastTokEnd,
				0,
				this._treeId(imported),
				this._treeId(local)
			)
		);
	}

	/** @returns {TreeOf<ImportDefaultSpecifier>} the finished specifier */
	parseImportDefaultSpecifier() {
		// import defaultObj, { x, y as z } from '...'
		const start = this.start;
		const local = this.parseIdent();
		this.checkLValSimple(local, BIND_LEXICAL);
		return this._treeRef(
			TreeType.ImportDefaultSpecifier,
			this._tree.addNode(
				NodeType.ImportDefaultSpecifier,
				start,
				this.lastTokEnd,
				0,
				this._treeId(local)
			)
		);
	}

	/** @returns {TreeOf<ImportNamespaceSpecifier>} the finished specifier */
	parseImportNamespaceSpecifier() {
		const start = this.start;
		this.next();
		this.expectContextual("as");
		const local = this.parseIdent();
		this.checkLValSimple(local, BIND_LEXICAL);
		return this._treeRef(
			TreeType.ImportNamespaceSpecifier,
			this._tree.addNode(
				NodeType.ImportNamespaceSpecifier,
				start,
				this.lastTokEnd,
				0,
				this._treeId(local)
			)
		);
	}

	/**
	 * Acorn's `parseImportSpecifiers` list body over a pooled scratch array;
	 * the phase detection wrapping it lives in `parseImportSpecifiers`.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/statement.js
	 * @returns {AnyImportSpecifier[]} import specifiers
	 */
	_parseImportSpecifiersBase() {
		/** @type {AnyImportSpecifier[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		let first = true;
		if (this.type === tokTypes.name) {
			scratch[count++] = this.parseImportDefaultSpecifier();
			if (!this.eat(tokTypes.comma)) {
				return this._releaseScratch(scratch, count);
			}
		}
		if (this.type === tokTypes.star) {
			scratch[count++] = this.parseImportNamespaceSpecifier();
			return this._releaseScratch(scratch, count);
		}
		this.expect(tokTypes.braceL);
		while (this.type !== tokTypes.braceR || !this.eat(tokTypes.braceR)) {
			if (!first) {
				this.expect(tokTypes.comma);
				if (this.afterTrailingComma(tokTypes.braceR)) break;
			} else {
				first = false;
			}
			if (this._ts && this._tsTypeSpecifier()) {
				first = true;
				continue;
			}
			scratch[count++] = this.parseImportSpecifier();
		}
		return this._releaseScratch(scratch, count);
	}

	/**
	 * @param {UnfinishedNode} node the export node
	 * @param {ExportedNames | undefined} exports where module exports are tracked
	 * @returns {TreeOf<NodeOf<"ExportNamedDeclaration" | "ExportDefaultDeclaration" | "ExportAllDeclaration">>} the finished export
	 */
	parseExport(node, exports) {
		return this._parseExport(node, exports);
	}

	/**
	 * @param {UnfinishedNode} node the export node
	 * @param {ExportedNames | undefined} exports where module exports are tracked
	 * @returns {TreeOf<NodeOf<"ExportNamedDeclaration" | "ExportDefaultDeclaration" | "ExportAllDeclaration">>} the finished export
	 */
	_parseExport(node, exports) {
		this._moduleSyntaxSeen = true;

		this.next();
		if (
			this._ts &&
			this.isContextual("abstract") &&
			this._tsPeekWord("class")
		) {
			this._tsAbstractModifier(tokTypes._export, false);
		}
		// export * from '...'
		if (this.eat(tokTypes.star)) {
			return this.parseExportAllDeclaration(node, exports);
		}
		if (this.eat(tokTypes._default)) {
			// export default ...
			this.checkExport(exports, "default", this.lastTokStart);
			const declaration = this.parseExportDefaultDeclaration();
			return this._treeRef(
				TreeType.ExportDefaultDeclaration,
				this._tree.addNode(
					NodeType.ExportDefaultDeclaration,
					node.start,
					this.lastTokEnd,
					0,
					this._treeId(/** @type {AnyNode | number} */ (declaration))
				)
			);
		}
		/** @type {Declaration | null} */
		let declaration;
		/** @type {TreeOf<NodeOf<"ExportSpecifier">>[]} */
		let specifiers;
		/** @type {NodeOf<"Literal"> | null} */
		let source;
		/** @type {TreeOf<ImportAttribute>[]} */
		let attributes;
		// export var|const|let|function|class ...
		if (this.shouldParseExportStatement()) {
			declaration = this.parseExportDeclaration(node);
			this._checkTreeDeclarationExport(exports, this._treeId(declaration));
			specifiers = [];
			source = null;
			attributes = [];
		} else {
			// export { x, y as z } [from '...']
			declaration = null;
			specifiers = this.parseExportSpecifiers(exports);
			if (this.eatContextual("from")) {
				if (this.type !== tokTypes.string) this.unexpected();
				source = /** @type {NodeOf<"Literal">} */ (this.parseExprAtom());
				attributes = this._ecmaVersion >= 16 ? this.parseWithClause() : [];
			} else {
				for (let i = 0; i < specifiers.length; i++) {
					// check for keywords used as local names
					const local = this._childOf(specifiers[i], Field.local);
					const localType = this._typeOf(local);
					const localStart = this._startOf(local);
					if (localType === "Identifier") {
						const name = this._nameOf(local);
						this._checkUnreservedAt(localStart, this._endOf(local), name);
						// check if export is defined
						this.checkLocalExport(/** @type {Identifier} */ (local));
						if (scopeLog !== null) {
							scopeLog.read(localStart, this._endOf(local), name);
						}
					} else if (localType === "Literal") {
						this.raise(
							localStart,
							"A string literal cannot be used as an exported binding without `from`."
						);
					}
				}
				source = null;
				attributes = [];
			}
			this.semicolon();
		}
		return this._treeRef(
			TreeType.ExportNamedDeclaration,
			this._markLegacyAssert(
				this._tree.addNode(
					NodeType.ExportNamedDeclaration,
					node.start,
					this.lastTokEnd,
					0,
					this._treeId(declaration),
					this._treeListOf(specifiers),
					this._treeId(source),
					this._treeListOf(attributes)
				),
				attributes
			)
		);
	}

	/**
	 * @param {UnfinishedNode} node the export node
	 * @param {ExportedNames | undefined} exports where module exports are tracked
	 * @returns {TreeOf<NodeOf<"ExportAllDeclaration">>} the finished export
	 */
	parseExportAllDeclaration(node, exports) {
		/** @type {TreeChild<ModuleExportName> | null} */
		let exported;
		if (this._ecmaVersion >= 11 && this.eatContextual("as")) {
			exported = this.parseModuleExportName();
			this.checkExport(exports, exported, this.lastTokStart);
		} else {
			exported = null;
		}
		this.expectContextual("from");
		if (this.type !== tokTypes.string) this.unexpected();
		const source = /** @type {NodeOf<"Literal">} */ (this.parseExprAtom());
		const attributes = this._ecmaVersion >= 16 ? this.parseWithClause() : [];
		this.semicolon();
		return this._treeRef(
			TreeType.ExportAllDeclaration,
			this._markLegacyAssert(
				this._tree.addNode(
					NodeType.ExportAllDeclaration,
					node.start,
					this.lastTokEnd,
					0,
					this._treeId(exported),
					this._treeId(source),
					this._treeListOf(attributes)
				),
				attributes
			)
		);
	}

	/** @returns {NodeOf<"ExportDefaultDeclaration">["declaration"]} what `export default` exports */
	parseExportDefaultDeclaration() {
		return this._parseExportDefaultDeclaration();
	}

	/** @returns {TreeChild<MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration | Expression>} what `export default` exports */
	_parseExportDefaultDeclaration() {
		if (
			this._ts &&
			this.isContextual("abstract") &&
			this._tsPeekWord("class")
		) {
			this._tsAbstractModifier(tokTypes._default, true);
		}
		let isAsync = false;
		if (
			this.type === tokTypes._function ||
			(isAsync = this.isAsyncFunction())
		) {
			const functionNode = this.startNode();
			this.next();
			if (isAsync) this.next();
			return /** @type {TreeNode<"FunctionDeclaration">} */ (
				this.parseFunction(
					functionNode,
					FUNC_STATEMENT | FUNC_NULLABLE_ID,
					false,
					isAsync
				)
			);
		}
		if (this.type === tokTypes._class) {
			const classNode = this.startNode();
			return this.parseClass(classNode, "nullableID");
		}
		const declaration = this.parseMaybeAssign();
		this.semicolon();
		return declaration;
	}

	/**
	 * @param {ExportedNames | undefined} exports where module exports are tracked
	 * @param {ExportedName} name the exported name
	 * @param {number} pos where it was written
	 * @returns {void}
	 */
	checkExport(exports, name, pos) {
		if (!exports) return;
		/** @type {Record<string, boolean>} */
		const record = exports;
		const key =
			typeof name === "string"
				? name
				: this._typeOf(name) === "Identifier"
					? this._nameOf(name)
					: /** @type {string} */ (this._valueOf(name));
		if (Object.prototype.hasOwnProperty.call(record, key)) {
			this.raiseRecoverable(pos, `Duplicate export '${key}'`);
		}
		record[key] = true;
	}

	/**
	 * Tracks the names a declaration written into the tree exports, read back
	 * by node: a variable declaration's patterns, else its name.
	 * @param {ExportedNames | undefined} exports where module exports are tracked
	 * @param {number} declaration the declaration
	 * @returns {void}
	 */
	_checkTreeDeclarationExport(exports, declaration) {
		if (!exports) return;
		const tree = this._tree;
		if (tree._types[declaration] !== NodeType.VariableDeclaration) {
			const id = tree.field(0, Field.id, declaration);
			this.checkExport(exports, tree.name(id), tree._starts[id]);
			return;
		}
		const count = tree.fieldCount(Field.declarations, declaration);
		for (let i = 0; i < count; i++) {
			const declarator = tree.field(i, Field.declarations, declaration);
			this._checkTreePatternExport(
				exports,
				tree.field(0, Field.id, declarator)
			);
		}
	}

	/**
	 * `checkPatternExport` over a pattern written into the tree.
	 * @param {ExportedNames} exports where module exports are tracked
	 * @param {number} pat the pattern, or a property of one
	 * @returns {void}
	 */
	_checkTreePatternExport(exports, pat) {
		const tree = this._tree;
		switch (tree._types[pat]) {
			case NodeType.Identifier:
				this.checkExport(exports, tree.name(pat), tree._starts[pat]);
				break;
			case NodeType.ObjectPattern:
				for (let i = 0; i < tree.fieldCount(Field.properties, pat); i++) {
					this._checkTreePatternExport(
						exports,
						tree.field(i, Field.properties, pat)
					);
				}
				break;
			case NodeType.ArrayPattern:
				for (let i = 0; i < tree.fieldCount(Field.elements, pat); i++) {
					const element = tree.field(i, Field.elements, pat);
					if (element !== 0) this._checkTreePatternExport(exports, element);
				}
				break;
			case NodeType.Property:
				this._checkTreePatternExport(exports, tree.field(0, Field.value, pat));
				break;
			case NodeType.AssignmentPattern:
				this._checkTreePatternExport(exports, tree.field(0, Field.left, pat));
				break;
			case NodeType.RestElement:
				this._checkTreePatternExport(
					exports,
					tree.field(0, Field.argument, pat)
				);
				break;
		}
	}

	/**
	 * @param {ExportedNames | undefined} exports where module exports are tracked
	 * @returns {TreeOf<NodeOf<"ExportSpecifier">>} the finished specifier
	 */
	parseExportSpecifier(exports) {
		const start = this.start;
		const local = this.parseModuleExportName();
		const exported = this.eatContextual("as")
			? this.parseModuleExportName()
			: this._copyExportName(local);
		this.checkExport(exports, exported, this._startOf(exported));
		return this._treeRef(
			TreeType.ExportSpecifier,
			this._tree.addNode(
				NodeType.ExportSpecifier,
				start,
				this.lastTokEnd,
				0,
				this._treeId(local),
				this._treeId(exported)
			)
		);
	}

	/**
	 * @param {ExportedNames | undefined} exports where module exports are tracked
	 * @returns {TreeOf<NodeOf<"ExportSpecifier">>[]} the specifiers
	 */
	parseExportSpecifiers(exports) {
		/** @type {TreeOf<NodeOf<"ExportSpecifier">>[]} */
		const scratch = this._acquireScratch();
		let count = 0;
		let first = true;
		// export { x, y as z } [from '...']
		this.expect(tokTypes.braceL);
		while (this.type !== tokTypes.braceR || !this.eat(tokTypes.braceR)) {
			if (!first) {
				this.expect(tokTypes.comma);
				if (this.afterTrailingComma(tokTypes.braceR)) break;
			} else {
				first = false;
			}
			if (this._ts && this._tsTypeSpecifier()) {
				first = true;
				continue;
			}
			scratch[count++] = this.parseExportSpecifier(exports);
		}
		return this._releaseScratch(scratch, count);
	}

	/**
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {TreeOf<NodeOf<"AwaitExpression">>} the await expression
	 */
	parseAwait(forInit) {
		if (this.inModule && this.currentVarScope().flags & SCOPE_TOP) {
			this._moduleSyntaxSeen = true;
		}

		if (!this.awaitPos) this.awaitPos = this.start;
		const start = this.start;
		this.next();
		const argument = /** @type {Expression} */ (
			this.parseMaybeUnary(null, true, false, forInit)
		);

		return this._treeNode(TreeType.AwaitExpression, start, 0, argument);
	}

	/**
	 * @param {boolean | string=} forInit whether `in` is held back as an operator
	 * @returns {TreeOf<NodeOf<"YieldExpression">>} the yield expression
	 */
	parseYield(forInit) {
		if (!this.yieldPos) this.yieldPos = this.start;
		const start = this.start;
		this.next();
		let delegate = false;
		/** @type {Expression | null} */
		let argument = null;
		if (!(
			this.type === tokTypes.semi ||
			this.canInsertSemicolon() ||
			(this.type !== tokTypes.star &&
				!(/** @type {TokenTypeInternal} */ (this.type).startsExpr) &&
				// `yield <T>(x) => x`, `yield <a />`
				!((this._ts || this._jsx) && this._tsIsTypeArgumentsStart()))
		)) {
			delegate = this.eat(tokTypes.star);
			argument = this.parseMaybeAssign(forInit);
		}

		return this._treeNode(
			TreeType.YieldExpression,
			start,
			delegate ? Flag.delegate : 0,
			argument
		);
	}

	/**
	 * Reads the current token, a private name, as every caller checked.
	 * @returns {TreeOf<NodeOf<"PrivateIdentifier">>} the private identifier
	 */
	parsePrivateIdent() {
		const start = this.start;
		const name = /** @type {string} */ (this.value);
		const node = this._tree.addValueNode(
			NodeType.PrivateIdentifier,
			start,
			this.end,
			name
		);
		this.next();
		// for validating existence when the enclosing class closes
		if (this.options.checkPrivateFields) {
			if (this.privateNameStack.length === 0) {
				this.raise(
					start,
					`Private field '#${name}' must be declared in an enclosing class`
				);
			} else {
				this.privateNameStack[this.privateNameStack.length - 1].used.push(node);
			}
		}
		return this._treeRef(TreeType.PrivateIdentifier, node);
	}

	/** @returns {AnyImportSpecifier[]} the specifiers */
	parseImportSpecifiers() {
		if (!this._importPhasesEnabled) {
			return this._parseImportSpecifiersBase();
		}

		/** @type {ImportPhase | null} */
		const phase = this.isContextual("defer")
			? "defer"
			: this.isContextual("source")
				? "source"
				: null;
		if (!phase) return this._parseImportSpecifiersBase();

		const phaseId = this.parseIdent();
		const phaseStart = this._startOf(phaseId);
		if (this.isContextual("from") || this.type === tokTypes.comma) {
			// `defer`/`source` was the default import name, not a phase modifier
			this.checkLValSimple(phaseId, BIND_LEXICAL);

			/** @type {AnyImportSpecifier[]} */
			const nodes = [
				this._treeRef(
					TreeType.ImportDefaultSpecifier,
					this._tree.addNode(
						NodeType.ImportDefaultSpecifier,
						phaseStart,
						this.lastTokEnd,
						0,
						this._treeId(phaseId)
					)
				)
			];
			if (this.eat(tokTypes.comma)) {
				if (this.type !== tokTypes.star && this.type !== tokTypes.braceL) {
					this.unexpected();
				}
				nodes.push(...this._parseImportSpecifiersBase());
			}
			return nodes;
		}

		this._importPhase = phase;

		if (phase === "defer") {
			if (this.type !== tokTypes.star) {
				this.raiseRecoverable(
					phaseStart,
					"'import defer' can only be used with namespace imports ('import defer * as identifierName from ...')."
				);
			}
		} else if (this.type !== tokTypes.name) {
			this.raiseRecoverable(
				phaseStart,
				"'import source' can only be used with direct identifier specifier imports."
			);
		}

		const specifiers = this._parseImportSpecifiersBase();

		if (
			phase === "source" &&
			specifiers.some((s) => this._typeOf(s) !== "ImportDefaultSpecifier")
		) {
			this.raiseRecoverable(
				phaseStart,
				"'import source' can only be used with direct identifier specifier imports ('import source identifierName from ...')."
			);
		}

		return specifiers;
	}

	/**
	 * @param {number} start where `import` starts
	 * @param {ImportPhase=} phase the phase `import.defer(...)` or `import.source(...)` states
	 * @returns {TreeOf<ImportExpression>} the finished expression
	 */
	parseDynamicImport(start, phase) {
		this.next();

		const source = this._treeId(this.parseMaybeAssign());
		let options = 0;

		if (this.options.ecmaVersion >= 16) {
			if (!this.eat(tokTypes.parenR)) {
				this.expect(tokTypes.comma);
				if (!this.afterTrailingComma(tokTypes.parenR)) {
					options = this._treeId(this.parseMaybeAssign());
					if (!this.eat(tokTypes.parenR)) {
						this.expect(tokTypes.comma);
						if (!this.afterTrailingComma(tokTypes.parenR)) this.unexpected();
					}
				}
			}
		} else if (!this.eat(tokTypes.parenR)) {
			const errorPos = this.start;
			if (this.eat(tokTypes.comma) && this.eat(tokTypes.parenR)) {
				this.raiseRecoverable(
					errorPos,
					"Trailing comma is not allowed in import()"
				);
			} else {
				this.unexpected(errorPos);
			}
		}

		const tree = this._tree;
		return this._treeRef(
			TreeType.ImportExpression,
			tree.addNode(
				NodeType.ImportExpression,
				start,
				this.lastTokEnd,
				0,
				source,
				options,
				phase === undefined ? 0 : tree.addValue(phase)
			)
		);
	}

	/**
	 * @param {boolean=} forNew whether an enclosing `new` reads the callee
	 * @returns {TreeOf<ImportExpression | MetaProperty>} the import expression or meta property
	 */
	parseExprImport(forNew) {
		const start = this.start;
		// `import` reads as an identifier for `import.meta`, and `parseIdent(true)`
		// does not check escapes, so the keyword's own check is here
		if (this.containsEsc) {
			this.raiseRecoverable(this.start, "Escape sequence in keyword import");
		}
		this.next();
		/** @type {TreeOf<ImportExpression | MetaProperty>} */
		let node;
		if (this.type === tokTypes.parenL && !forNew) {
			node = this.parseDynamicImport(start);
		} else if (this.type === tokTypes.dot) {
			const meta = this._identifierAt(start, this.lastTokEnd, "import");
			node = this.parseImportMeta(start, meta);
		} else {
			return this.unexpected();
		}

		if (this._importPhasesEnabled && this._typeOf(node) === "MetaProperty") {
			const phase = this._nameOf(this._childOf(node, Field.property));
			if (phase === "defer" || phase === "source") {
				const nodeStart = this._startOf(node);
				if (this.type === tokTypes.parenL) {
					if (forNew) {
						// same guard acorn applies to `new import(...)`
						this.raise(nodeStart, "import call cannot be the target of `new`");
					}
					return this.parseDynamicImport(nodeStart, phase);
				}
				this.raiseRecoverable(
					nodeStart,
					`'import.${phase}' can only be used in a dynamic import.`
				);
			}
		}

		return node;
	}

	/**
	 * @param {number} start where `import` starts
	 * @param {number} meta the `import` identifier, written into the tree
	 * @returns {TreeOf<MetaProperty>} the finished expression
	 */
	parseImportMeta(start, meta) {
		if (!this._importPhasesEnabled) {
			// only `import.meta` is accepted here, and it is module-only
			this._moduleSyntaxSeen = true;
			this.next();
			const onlyEsc = this.containsEsc;
			const onlyProperty = this.parseIdent(true);
			if (this._nameOf(onlyProperty) !== "meta") {
				this.raiseRecoverable(
					this._startOf(onlyProperty),
					"The only valid meta property for import is 'import.meta'"
				);
			}
			if (onlyEsc) {
				this.raiseRecoverable(
					start,
					"'import.meta' must not contain escaped characters"
				);
			}
			if (
				this.options.sourceType !== "module" &&
				!this.options.allowImportExportEverywhere
			) {
				this.raiseRecoverable(
					start,
					"Cannot use 'import.meta' outside a module"
				);
			}
			return this._metaProperty(start, meta, onlyProperty);
		}

		this.next();

		const containsEsc = this.containsEsc;
		const property = this.parseIdent(true);
		const name = this._nameOf(property);

		// only `import.meta` is module-only; `import.defer`/`.source` are dynamic
		if (name === "meta") this._moduleSyntaxSeen = true;

		if (name !== "meta" && name !== "defer" && name !== "source") {
			this.raiseRecoverable(
				this._startOf(property),
				"The only valid meta property for import is 'import.meta'"
			);
		}
		if (containsEsc) {
			this.raiseRecoverable(
				start,
				`'import.${name}' must not contain escaped characters`
			);
		}
		if (
			name === "meta" &&
			this.options.sourceType !== "module" &&
			!this.options.allowImportExportEverywhere
		) {
			this.raiseRecoverable(start, "Cannot use 'import.meta' outside a module");
		}

		return this._metaProperty(start, meta, property);
	}

	/**
	 * Writes a meta property, as `new.target` or `import.meta`, into the tree.
	 * @param {number} start where it starts
	 * @param {number} meta its `new` or `import` identifier
	 * @param {number} property its property identifier
	 * @returns {TreeOf<MetaProperty>} the meta property, ending at the last token
	 */
	_metaProperty(start, meta, property) {
		return this._treeRef(
			TreeType.MetaProperty,
			this._tree.addNode2(
				NodeType.MetaProperty,
				start,
				this.lastTokEnd,
				0,
				meta,
				property
			)
		);
	}
}

/**
 * @typedef {object} MemberModifiers what stands before or after a class member's name
 * @property {string | undefined} accessibility `public`, `private` or `protected`
 * @property {number} flags the `Flag` bits of the others
 */

/** @typedef {{ [field: string]: number | number[] }} HeldFields what a record's node gets once it is written, by field */
/** @typedef {AnyNode | UnfinishedNode} NodeRecord a record the parser fills before it writes the node */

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
	 * Reads a list between angle brackets from its `<` to its `>`, which a comma may end.
	 * @param {() => number} read reads an item
	 * @returns {number} the list
	 */
	_angleList(read) {
		this._splitAngle("<");
		this._typeNext();
		/** @type {number[]} */
		const items = [];
		do {
			if (items.length !== 0 && this._closesAngle()) break;
			items.push(read.call(this));
		} while (this._typeEat(tokTypes.comma));
		this._splitAngle(">");
		this.exprAllowed = false;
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
		// `await` and `yield` may name one, whatever function the type is in
		const { awaitIdentPos } = this;
		this.enterScope(SCOPE_FUNCTION);
		this._typeExpect(tokTypes.parenL);
		const parameters = this._treeListOf(
			this.parseBindingList(tokTypes.parenR, false, true)
		);
		this.exitScope();
		this.awaitIdentPos = awaitIdentPos;
		return parameters;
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
			this._angleList(this._type)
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
			this._angleList(this._typeParameter)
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

	/**
	 * @param {AnyNode | number} param a parameter that is no name
	 * @returns {boolean} whether it is a property with no default, `private a`, as simple as a name
	 */
	_tsIsSimpleParameterProperty(param) {
		const tree = this._tree;
		const id = this._treeId(param);
		return (
			tree.type(id) === NodeType.TSParameterProperty &&
			tree.type(tree.field(0, Field.parameter, id)) === NodeType.Identifier
		);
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
		if (
			maybeAsyncArrow &&
			this._tsScan(this._tsReadGenericArrow, this._tsInConsequent) >= 0
		) {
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
		if (
			!this._tsIsTypeArgumentsStart() ||
			(this._jsx && this._tsIsLessThan() && !this._jsxTypeParametersAhead())
		) {
			return super.parseExprAtom(...args);
		}
		const forInit = args[1];
		const start = this.start;
		if (this._tsScan(this._tsReadGenericArrow, this._tsInConsequent) >= 0) {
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
					!(word === "type" && this._assertionAhead()) &&
					// no declaration starts with either
					!(
						word === "declare" &&
						(this._tsPeekWord("as") || this._tsPeekWord("satisfies"))
					)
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
				const declarationStart = this.start;
				const node = this._treeId(this.parseStatement(null, true, exports));
				this._ambient = outer;
				if (!/Declaration$|^TSDeclare/.test(this._typeOf(node))) {
					this.unexpected(declarationStart);
				}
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
		// `await` and `yield` are no operators in one, whatever function it is
		// in, and `super` is the method's around it, as in an arrow
		this.enterScope(SCOPE_FUNCTION | SCOPE_ARROW);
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
		this.exitScope();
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
		const block = this._write(
			NodeType.TSModuleBlock,
			start,
			0,
			this._list(statements)
		);
		this._adaptTreeDirectives(block);
		return block;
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
		// reserved in a module, so nothing else a line break could part
		if (
			this._tsIsWord("interface") &&
			this._tsWordEnd(this.end) > this._scanGap(this.end)
		) {
			return /** @type {TreeNode<"Identifier">} */ (
				this._interfaceDeclaration(this.start)
			);
		}
		return super._parseExportDefaultDeclaration();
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

/** @type {AnyNodeType[] | undefined} */
let treeTypeNames;

/**
 * @returns {AnyNodeType[]} every node type's ESTree name, by its `NodeType`
 */
const getTreeTypeNames = () => {
	if (treeTypeNames !== undefined) return treeTypeNames;
	/** @type {AnyNodeType[]} */
	const names = [];
	for (const name of /** @type {AnyNodeType[]} */ (Object.keys(NodeType))) {
		names[/** @type {Record<string, number>} */ (NodeType)[name]] = name;
	}
	return (treeTypeNames = names);
};

/**
 * Statement types that provably declare nothing in the block that holds them -
 * `var` hoists past it, and the rest bind nowhere.
 * @type {Set<string>}
 */
const STATEMENT_TYPES_WITHOUT_BINDINGS = new Set([
	"BlockStatement",
	"BreakStatement",
	"ContinueStatement",
	"DebuggerStatement",
	"DoWhileStatement",
	"EmptyStatement",
	"ExpressionStatement",
	"ForInStatement",
	"ForOfStatement",
	"ForStatement",
	"IfStatement",
	"ReturnStatement",
	"SwitchStatement",
	"ThrowStatement",
	"TryStatement",
	"WhileStatement",
	"WithStatement"
]);

/** What a statement declares into its block, by its tree type. */
const STATEMENT_BINDS = 1;
const STATEMENT_DECLARATIONS = 2;
/** @type {Uint8Array} */
const STATEMENT_BINDINGS = new Uint8Array(256).fill(STATEMENT_BINDS);
for (const name of STATEMENT_TYPES_WITHOUT_BINDINGS) {
	STATEMENT_BINDINGS[NodeType[/** @type {keyof typeof NodeType} */ (name)]] = 0;
}
STATEMENT_BINDINGS[NodeType.VariableDeclaration] = STATEMENT_DECLARATIONS;

/** A name read in an expression. */
const SCOPE_READ = 1;
/** A read the parser takes back: a label, a dropped `async`, a re-export. */
const SCOPE_UNREAD = 2;
/** A name a binding declares, `args` saying where. */
const SCOPE_DECLARE = 3;
/** A declaration the parser states itself, over the one a check makes. */
const SCOPE_DECLARE_OWN = 4;
/** Reads a pattern target makes once more, one per default around it. */
const SCOPE_EXTRA_READS = 5;

/** Where a declared name binds, relative to the scope it sits in. */
const BINDS_HERE = 1;
const BINDS_VAR = 2;
// a class declaration's name: in the class scope and the one around it
const BINDS_HERE_AND_ABOVE = 3;

/**
 * What a parse with `scopes` saw of names and scopes, in the order it saw
 * them, keyed by where each name starts: a name can be an object or a tree
 * node at that point, and a key the parser writes late still starts where it is.
 * @experimental exposed as `webpack.javascript.syntax.scopes.ScopeLog`; unstable API
 */
class ScopeLog {
	constructor() {
		/** @type {number} how many events it holds */
		this.count = 0;
		// WHY: plain arrays, not typed ones: a typed array's store is allocated
		// outside the heap and lives until a collection, so the many small
		// parses a concatenation makes would raise peak memory.
		/** @type {number[]} each event's `SCOPE_*` kind, then its `BINDS_*` from bit 3 and its reads from bit 5 */
		this.infos = [];
		/** @type {number[]} where the name starts */
		this.starts = [];
		/** @type {number[]} where it ends */
		this.ends = [];
		/** @type {string[]} the name, escapes resolved */
		this.names = [];
		/** @type {number} how many scopes it holds */
		this.scopeCount = 0;
		/** @type {string[]} what opens each scope */
		this.scopeTypes = [];
		/** @type {string[]} the type of the node that opens it */
		this.blockTypes = [];
		/** @type {number[]} where that node starts */
		this.blockStarts = [];
		/** @type {number[]} where the names it holds start */
		this.scopeStarts = [];
		/** @type {number[]} where they end */
		this.scopeEnds = [];
		/** @type {number[]} `1` where `var` hoists to it, `2` where it binds `arguments` too */
		this.scopeFlags = [];
		/** @type {number[]} where a function's body starts, `-1` without parameters */
		this.paramBoundaries = [];
		/** @type {number} how many shorthand properties it holds */
		this.shorthandCount = 0;
		/** @type {number[]} where each shorthand property's name starts */
		this.shorthands = [];
	}

	/**
	 * Empties the log for the next parse; its arrays keep their room, so a log
	 * reused across parses grows once rather than on every parse.
	 * @returns {void}
	 */
	reset() {
		this.count = 0;
		this.scopeCount = 0;
		this.shorthandCount = 0;
	}

	/**
	 * @param {number} start where a shorthand property's name starts
	 * @returns {void}
	 */
	shorthand(start) {
		this.shorthands[this.shorthandCount++] = start;
	}

	/**
	 * @param {number} kind a `SCOPE_*`
	 * @param {number} start where the name starts
	 * @param {number} end where it ends
	 * @param {string} name the name
	 * @param {number} binds where a declaration binds
	 * @param {number} reads how many reads it makes
	 * @returns {void}
	 */
	add(kind, start, end, name, binds, reads) {
		const index = this.count++;
		this.infos[index] = kind | (binds << 3) | (reads << 5);
		this.starts[index] = start;
		this.ends[index] = end;
		this.names[index] = name;
	}

	/**
	 * Logs a name an expression reads, the most common event.
	 * @param {number} start where the name starts
	 * @param {number} end where it ends
	 * @param {string} name the name
	 * @returns {void}
	 */
	read(start, end, name) {
		const index = this.count++;
		this.infos[index] = SCOPE_READ;
		this.starts[index] = start;
		this.ends[index] = end;
		this.names[index] = name;
	}

	/**
	 * @param {number} info an event's info, as `infos` holds it
	 * @returns {boolean} whether the event declares its name
	 */
	static declares(info) {
		const kind = info & 7;
		return kind === SCOPE_DECLARE || kind === SCOPE_DECLARE_OWN;
	}

	/**
	 * Logs a name a `var`, `let` or `const` declares, as the parse logs one.
	 * @param {number} start where the name starts
	 * @param {number} end where it ends
	 * @param {string} name the name
	 * @param {boolean} hoisted whether it binds in the function, as `var` does
	 * @param {number} reads how many reads it makes, `1` with an initializer
	 * @returns {void}
	 */
	declare(start, end, name, hoisted, reads) {
		this.add(
			SCOPE_DECLARE,
			start,
			end,
			name,
			hoisted ? BINDS_VAR : BINDS_HERE,
			reads
		);
	}

	/**
	 * Counts one more read of each name declared from `from` to `to`, as an
	 * initializer or a loop head writes them.
	 * @param {number} from the event count before the declarations
	 * @param {number} to the event count after them
	 * @returns {void}
	 */
	readDeclared(from, to) {
		const infos = this.infos;
		for (let i = from; i < to; i++) {
			if ((infos[i] & 7) === SCOPE_DECLARE) infos[i] += 1 << 5;
		}
	}

	/**
	 * @param {string} type what opens it
	 * @param {string} blockType the type of the node that opens it
	 * @param {number} blockStart where that node starts
	 * @param {number} from where the names it holds start
	 * @param {number} to where they end
	 * @param {number} flags `1` where `var` hoists to it, `2` where it binds `arguments` too
	 * @param {number} paramBoundary where a function's body starts, `-1` without parameters
	 * @returns {void}
	 */
	scope(type, blockType, blockStart, from, to, flags, paramBoundary) {
		const index = this.scopeCount++;
		this.scopeTypes[index] = type;
		this.blockTypes[index] = blockType;
		this.blockStarts[index] = blockStart;
		this.scopeStarts[index] = from;
		this.scopeEnds[index] = to;
		this.scopeFlags[index] = flags;
		this.paramBoundaries[index] = paramBoundary;
	}
}

/**
 * @overload
 * @param {TypeScriptProgramHandle} node the full TypeScript program
 * @param {EstreeObjectOptions=} options what the objects hold beside ESTree's fields
 * @returns {TypeScriptEstreeProgram | null} the full program's object
 */
/**
 * @overload
 * @param {number} node the node, or 0 for none
 * @param {EstreeObjectOptions=} options what the objects hold beside ESTree's fields
 * @returns {EstreeNode | null} the node's object
 */
/**
 * The ESTree object of a node of the last parse, the same object each time it
 * is asked for with the same options. A long node's child is made when its
 * field is first read, from the tree: the next parse copies what they read.
 * @param {number} node the node, or `0` for none
 * @param {EstreeObjectOptions=} options what the objects hold beside ESTree's fields
 * @returns {EstreeNode | TypeScriptEstreeProgram | null} the node's object, or null for none
 */
function toEstreeObject(node, options) {
	return /** @type {SyntaxTree} */ (S._walkTree).estreeObject(
		node,
		options,
		S._input
	);
}

/**
 * @overload
 * @param {TypeScriptEstreeProgramInput} program the external full TypeScript program
 * @param {string} input the source text its offsets point into
 * @param {{ typescript: true }} options write a full TypeScript tree
 * @returns {TypeScriptProgramHandle} the program's node
 */
/**
 * @overload
 * @param {EstreeProgram} program the JavaScript program
 * @param {string} input the source text its offsets point into
 * @param {{ typescript?: boolean }=} options tree options
 * @returns {number} the program's node
 */
/**
 * Writes an ESTree program another parser built, or a plugin, into a new tree
 * that `A` then reads in place of the last parse's, `toEstreeObject`'s way back.
 * Its object of the tree `A` reads, unread, leaves `A` on that tree.
 * @param {EstreeProgram | TypeScriptEstreeProgramInput} program the program, each node with `start` and `end` or `range`
 * @param {string} input the source text its offsets point into
 * @param {{ typescript?: boolean }=} options `typescript` writes a full TypeScript tree, as the parse option `typescript: true` does, else its fields are left out and its nodes throw
 * @returns {number} the program's node
 */
function fromEstreeObject(program, input, options = {}) {
	const typescript = Boolean(options.typescript);
	if (S._walking) {
		throw new Error(
			"javascript syntax: process() is running; a visitor cannot start another JavaScript parse"
		);
	}
	// the program's object of the tree `A` reads, unread: the tree is kept
	const sources = A._tree._estreeSources;
	if (
		sources !== undefined &&
		A._tree._typescript === typescript &&
		ESTREE_SOURCE in program
	) {
		const node = estreeUnreadNode(program, sources, typescript);
		if (node !== 0) {
			S._input = input;
			S._locConverter = null;
			return node;
		}
	}
	releaseParsedTree();
	const tree = typescript ? new TypeScriptTree() : new SyntaxTree();
	let node;
	try {
		node = tree.addEstree(program, input);
	} catch (error) {
		tree.release();
		throw error;
	}
	S._walkTree = tree;
	A._tree = tree;
	S._walkOwned = true;
	S._input = input;
	S._locConverter = null;
	return node;
}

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
 * The options webpack's parser reads a source as `sourceType` with.
 * @param {JavascriptSourceType=} sourceType what the source is, a module where not given
 * @returns {{ sourceType: "module" | "script" | "commonjs", allowHashBang: boolean }} acorn's goal, `commonjs` reading a program as a function's body, and whether a `#!` line opens it
 */
const parserGoal = (sourceType) => ({
	sourceType:
		sourceType === "event-handler" || sourceType === "commonjs"
			? "commonjs"
			: sourceType === "script"
				? "script"
				: "module",
	allowHashBang: sourceType !== "event-handler"
});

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
	if (S._writer !== undefined) {
		S._walkNode = node;
		S._walkIndex = index;
		S._writer.printNode(node, S._walkPath);
	}
};

// One options object reused by every `parseProgram`, as a build parses many
// sources: acorn copies it, and the fast construction path reads it as is.
/** @type {ParserOptions} */
const PROGRAM_OPTIONS = {
	ecmaVersion: "latest",
	sourceType: "module",
	allowHashBang: true,
	allowReturnOutsideFunction: false,
	importPhases: true,
	moduleFallback: false,
	lazyComments: undefined,
	strict: false,
	allowReserved: undefined,
	allowImportExportEverywhere: false,
	allowAwaitOutsideFunction: undefined,
	allowSuperOutsideMethod: undefined,
	// only present as `true` keeps the fast construction path
	checkPrivateFields: true,
	preserveParens: false,
	onToken: undefined,
	onTokenRead: undefined,
	onComment: undefined,
	onInsertedSemicolon: undefined,
	onTrailingComma: undefined,
	/** @type {SyntaxTree | undefined} */
	syntaxTree: undefined,
	typescript: false,
	jsx: false,
	/** @type {number[] | undefined} */
	typeRanges: undefined
};

// Whether `parseProgram` is running, which reads past the errors it can, and
// its callback, each error reported once by `offset:code`.
let programParsing = false;
/** @type {JavascriptParseOptions["parseError"]} */
let parseError;
// Whether the callback threw, so a `SyntaxError` it threw is rethrown.
let parseErrorThrew = false;
/** @type {Set<string>} */
const parseErrorsSeen = new Set();
/** @type {[RegExp, string, RegExp | undefined, boolean][] | undefined} */
let parseErrorPatterns;

/**
 * The code `parseError` reports an error by, for the message a parse or the
 * tokenizer throws it with, its ` (line:column)` position and ` in <file>`
 * source file included or not.
 * @experimental exposed as `webpack.javascript.syntax.parser.parseErrorCode`; unstable API
 * @param {string} message a parse error's message
 * @param {string=} input the source it was raised in, which tells apart two errors one message names
 * @param {number=} pos where it was raised in `input`
 * @param {boolean=} strict whether the code it was raised in is strict, which tells apart two errors one text raises
 * @returns {string} its code: Babel's name for it, kebab-cased
 */
const parseErrorCode = (message, input, pos, strict) => {
	if (parseErrorPatterns === undefined) {
		// Loaded by the first error reported, which most parses never have.
		/** @type {([string, string] | [string, string, string] | [string, string, string, true])[]} */
		const codes = require("./parse-error-codes");

		parseErrorPatterns = codes.map(([template, code, at, strictOnly]) => [
			new RegExp(
				`^${template
					.replace(/[.+?^${}()|[\]\\]/g, "\\$&")
					.replace(/\*/g, "[\\s\\S]*")}$`
			),
			code,
			at === undefined ? undefined : new RegExp(at, "y"),
			strictOnly === true
		]);
	}
	const bare = message.replace(/ \(\d+:\d+\)(?: in [\s\S]*)?$/, "");
	// The table ends in a template matching any message.
	for (let index = 0; ; index++) {
		const [template, code, at, strictOnly] = parseErrorPatterns[index];
		if (!template.test(bare)) continue;
		if (at === undefined) return code;
		if (input === undefined || pos === undefined) continue;
		if (strictOnly && strict === false) continue;
		at.lastIndex = pos;
		if (at.test(input)) return code;
	}
};

/**
 * Where the token starting at a parse error's position ends, so its range covers
 * what it names; the position itself where no token starts there.
 * @param {SyntaxParser} parser the parser raising it
 * @param {number} pos where the error is
 * @returns {number} the end of the error's range
 */
const tokenEndAt = (parser, pos) => {
	try {
		const reader = new SyntaxParser(
			{ ecmaVersion: "latest", sourceType: parser.options.sourceType },
			parser.input,
			pos
		);
		reader.nextToken();
		return reader.start === pos ? reader.end : pos;
	} catch (_err) {
		return pos;
	}
};

/**
 * Report a parse error to the running `parseProgram` call's callback.
 * @param {SyntaxParser} parser the parser raising it
 * @param {number} pos where the error is
 * @param {string} message what is wrong
 * @param {ParseErrorSeverity} severity `"error"` when it stops the parse
 * @returns {void}
 */
const reportParseError = (parser, pos, message, severity) => {
	if (parseError === undefined) return;
	const code = parseErrorCode(message, parser.input, pos, parser.strict);
	const key = `${pos}:${code}`;
	if (parseErrorsSeen.has(key)) return;
	parseErrorsSeen.add(key);
	// Inside the token being read (a regular expression is validated before it
	// is finished, so only `pos` has reached its end) the range runs to its end;
	// while skipping to the next one, `start` is still the last token's.
	const tokenEnd = Math.max(parser.end, parser.pos);
	const end =
		parser.start >= parser.lastTokEnd && parser.start <= pos && pos < tokenEnd
			? tokenEnd
			: tokenEndAt(parser, pos);
	parseErrorThrew = true;
	parseError(parser.input, code, pos, end, severity);
	parseErrorThrew = false;
};

/**
 * @overload
 * @param {string} input source text
 * @param {number | undefined} pos where the program starts
 * @param {JavascriptParseOptions & { typescript: true, parseError?: undefined }} options read a full TypeScript tree
 * @returns {TypeScriptProgramHandle} the program's node
 */
/**
 * @overload
 * @param {string} input source text
 * @param {number | undefined} pos where the program starts
 * @param {JavascriptParseOptions & { typescript: true }} options read a full TypeScript tree
 * @returns {TypeScriptProgramHandle | undefined} the program's node, or undefined on error
 */
/**
 * Parse a program, ECMA-262 §16.1 or §16.2, into a `SyntaxTree` read through
 * `A`, its node ids valid until the next JavaScript parse.
 * @overload
 * @param {string} input source text
 * @param {number=} pos where the program starts
 * @param {JavascriptParseOptions & { parseError?: undefined }=} options what to read it as
 * @returns {number} the program's node
 */
/**
 * @overload
 * @param {string} input source text
 * @param {number=} pos where the program starts
 * @param {JavascriptParseOptions=} options what to read it as, and the parse-error callback
 * @returns {number | undefined} the program's node, or undefined where a syntax error the callback was told of stops the parse
 */
/**
 * @param {string} input source text
 * @param {number=} pos where the program starts
 * @param {JavascriptParseOptions=} options what to read it as, and the parse-error callback
 * @returns {number | undefined} the program's node, or undefined where a syntax error the callback was told of stops the parse
 */
function parseProgram(input, pos = 0, options = {}) {
	if (S._walking) {
		throw new Error(
			"javascript syntax: process() is running; a visitor cannot start another JavaScript parse"
		);
	}
	if (programParsing) {
		throw new Error(
			"javascript syntax: parseProgram() is running; its parseError callback cannot start another JavaScript parse"
		);
	}
	const { sourceType = "module" } = options;
	const parserOptions = PROGRAM_OPTIONS;
	const goal = parserGoal(sourceType === "auto" ? "module" : sourceType);
	parserOptions.sourceType = goal.sourceType;
	parserOptions.allowHashBang = goal.allowHashBang;
	parserOptions.moduleFallback = sourceType === "auto";
	// `auto` allows a top-level return by turning into a script there
	parserOptions.allowReturnOutsideFunction =
		sourceType !== "auto" && options.allowReturnOutsideFunction === true;
	parserOptions.importPhases = options.importPhases !== false;
	const { typescript = false } = options;
	if (typescript === true && options.scopes) {
		throw new Error(
			'javascript syntax: parseProgram() reads no scopes of a full TypeScript tree; read them with `typescript: "strip"`'
		);
	}
	parserOptions.typescript = typescript;
	parserOptions.jsx = options.jsx === true;
	parserOptions.typeRanges = options.typeRanges;
	parserOptions.lazyComments = options.comments;
	const scopes = options.scopes;
	if (scopes instanceof ScopeLog) {
		scopes.reset();
		scopeLog = scopes;
	} else {
		scopeLog = scopes === true ? new ScopeLog() : null;
	}
	patternDefaults = 0;
	if (options.allowHashBang !== undefined) {
		parserOptions.allowHashBang = options.allowHashBang;
	}
	parserOptions.strict = options.strict === true;
	parserOptions.allowReserved = options.allowReserved;
	parserOptions.allowImportExportEverywhere =
		options.allowImportExportEverywhere === true;
	parserOptions.allowAwaitOutsideFunction = options.allowAwaitOutsideFunction;
	parserOptions.allowSuperOutsideMethod = options.allowSuperOutsideMethod;
	parserOptions.checkPrivateFields = options.checkPrivateFields !== false;
	parserOptions.preserveParens = options.preserveParens === true;
	parserOptions.onToken = options.onToken;
	parserOptions.onTokenRead = options.onTokenRead;
	parserOptions.onComment = options.onComment;
	parserOptions.onInsertedSemicolon = options.onInsertedSemicolon;
	parserOptions.onTrailingComma = options.onTrailingComma;
	parserOptions.ecmaVersion =
		options.ecmaVersion === undefined ? "latest" : options.ecmaVersion;
	const start = pos === 0 ? undefined : pos;
	// Without a callback the first error throws, recoverable or not, as acorn's.
	parseError = options.parseError;
	programParsing = parseError !== undefined;
	if (parseErrorsSeen.size > 0) parseErrorsSeen.clear();
	releaseParsedTree();
	const { comments, onComment, onToken } = options;
	// what a failed module parse wrote, taken back before an `auto` retry
	const commentCount = comments === undefined ? 0 : comments.length;
	const onCommentCount = Array.isArray(onComment) ? onComment.length : 0;
	const onTokenCount = Array.isArray(onToken) ? onToken.length : 0;
	const typeRanges = options.typeRanges;
	const typeRangeCount = typeRanges === undefined ? 0 : typeRanges.length;
	const parseAsGoal = () => {
		if (typescript !== true) {
			return parseIntoTree(
				WebpackParser,
				takeSpareTree(),
				input,
				start,
				parserOptions
			);
		}

		return parseIntoTree(
			TypeScriptParser,
			new TypeScriptTree(),
			input,
			start,
			parserOptions
		);
	};
	try {
		try {
			return parseAsGoal();
		} catch (error) {
			// `auto` reads the whole source again as a script where the module
			// parse fails and could not turn into one in place, keeping its error
			if (
				sourceType !== "auto" ||
				// one a callback threw is no syntax error to read past
				!(error instanceof SyntaxError) ||
				typeof (
					/** @type {SyntaxError & { raisedAt?: number }} */ (error).raisedAt
				) !== "number" ||
				!canReadAgain(options)
			) {
				throw error;
			}
			if (comments !== undefined) comments.length = commentCount;
			if (typeRanges !== undefined) typeRanges.length = typeRangeCount;
			if (Array.isArray(onComment)) onComment.length = onCommentCount;
			if (Array.isArray(onToken)) onToken.length = onTokenCount;
			if (scopeLog !== null) scopeLog.reset();
			patternDefaults = 0;
			parserOptions.sourceType = "script";
			parserOptions.moduleFallback = false;
			parserOptions.allowReturnOutsideFunction = true;
			try {
				return parseAsGoal();
			} catch (_err) {
				throw error;
			}
		}
	} catch (error) {
		if (programParsing && error instanceof SyntaxError && !parseErrorThrew) {
			return undefined;
		}
		throw error;
	} finally {
		// callbacks and arrays the caller gave are not kept past the parse
		parserOptions.lazyComments = undefined;
		parserOptions.typeRanges = undefined;
		parserOptions.onToken = undefined;
		parserOptions.onTokenRead = undefined;
		parserOptions.onComment = undefined;
		parserOptions.onInsertedSemicolon = undefined;
		parserOptions.onTrailingComma = undefined;
		scopeLog = null;
		programParsing = false;
		parseError = undefined;
		parseErrorThrew = false;
	}
}

/**
 * Reads the character references JSX takes, those XHTML names among them.
 * @param {string} text an element's text or an attribute's string, as written
 * @returns {string} it with its entities read
 * @experimental exposed as `webpack.javascript.syntax.parser.decodeJsxText`; unstable API
 */
const decodeJsxText = (text) => {
	if (!text.includes("&")) return text;

	const { JSX_ENTITIES } = require("./jsx-data");

	return text.replace(
		/&(?:#(\d+)|#x([\dA-Fa-f]+)|([\dA-Za-z]+));/g,
		(entity, decimal, hex, name) => {
			if (name !== undefined) return JSX_ENTITIES[name] || entity;
			const point = Number.parseInt(decimal || hex, decimal ? 10 : 16);
			return point > 0x10ffff ? entity : String.fromCodePoint(point);
		}
	);
};

/**
 * The options a parse into `tree` constructs its parser with. A callback the
 * constructor reports may parse again and rewrite the shared options, so only
 * options with none are handed over as they are.
 * @param {Partial<ParserOptions>} options the parse's options
 * @param {SyntaxTree} tree the tree it writes
 * @returns {ParserOptions} the options with `tree` in them
 */
const _optionsWithTree = (options, tree) => {
	if (
		options.onComment === undefined &&
		options.onToken === undefined &&
		options.onTokenRead === undefined &&
		options.onInsertedSemicolon === undefined &&
		options.onTrailingComma === undefined
	) {
		options.syntaxTree = tree;
		return /** @type {ParserOptions} */ (options);
	}
	return /** @type {ParserOptions} */ ({ ...options, syntaxTree: tree });
};

/**
 * Whether a parse may be read again, nothing it told a caller being past
 * taking back: arrays are cut back to their length, but a callback was told.
 * @param {JavascriptParseOptions} options what the parse was given
 * @returns {boolean} true where no callback was given
 */
const canReadAgain = (options) =>
	options.parseError === undefined &&
	options.onTokenRead === undefined &&
	options.onInsertedSemicolon === undefined &&
	options.onTrailingComma === undefined &&
	(options.onComment === undefined || Array.isArray(options.onComment)) &&
	(options.onToken === undefined || Array.isArray(options.onToken));

/**
 * Parses into a new `SyntaxTree`, which `A`, `toEstreeObject` and
 * `parsedTree` then read in place of the last parse's.
 * @param {typeof WebpackParser} Parser the parser class, perhaps extended
 * @param {SyntaxTree} tree the tree it writes: a released one reset with its columns kept, or a new one
 * @param {string} input source text
 * @param {number | undefined} pos where the program starts
 * @param {Partial<ParserOptions>} options the parser's options
 * @returns {number} the program's node
 */
const parseIntoTree = (Parser, tree, input, pos, options) => {
	let program;
	try {
		const parser = new Parser(_optionsWithTree(options, tree), input, pos);
		program = parser.parse();
		tree._edition = parser._ecmaVersion;
		tree._jsx = options.jsx === true;
		const opens = parser._htmlOpensAsOperators;
		if (opens !== null) tree._htmlOpensAsOperators = opens;
	} catch (error) {
		tree.release();
		throw error;
	} finally {
		options.syntaxTree = undefined;
	}
	tree._scopeLog = scopeLog;
	S._walkTree = tree;
	A._tree = tree;
	S._walkOwned = true;
	S._input = input;
	S._locConverter = null;
	return program;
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
 * @param {NodeVisits=} visits visitors to wait for, which go over the tree before it prints
 * @returns {Iterator<PromiseLike<void>, { release: () => void } | undefined, void> & { [Symbol.iterator](): Iterator<PromiseLike<void>, { release: () => void } | undefined, void> }} the kept tree's handle, where `tree: true` asked for one
 */
function* grammarSteps(input, visitors, writer, options, path, visits) {
	if (typeof input !== "string") {
		throwIfWalking();
		releaseParsedTree();
		yield* walkKept(
			/** @type {{ release: () => void }} */ (input),
			visitors,
			writer,
			options,
			path,
			visits
		);
		return undefined;
	}
	if (options.tree === true) {
		throwIfWalking();
		releaseParsedTree();
		const program = parseProgram(input, 0, {
			sourceType: options.sourceType,
			typescript: options.typescript,
			jsx: options.jsx
		});
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		return keepTree(
			input,
			options.sourceType,
			tree,
			program,
			options.typescript,
			options.jsx
		);
	}
	yield* walkReadSteps(
		() => {
			const program = parseProgram(input, 0, {
				sourceType: options.sourceType,
				typescript: options.typescript,
				jsx: options.jsx
			});
			return {
				tree: /** @type {SyntaxTree} */ (takeParsedTree()),
				program,
				text: input,
				inlined: undefined
			};
		},
		visitors,
		writer,
		options,
		path,
		visits
	);
	return undefined;
}

/**
 * The JavaScript `SourceProcessor` grammar, run whole (see `grammarSteps`).
 * @param {string | GenericKeptTree} input the source, or a tree `tree: true` kept
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath=} path the processor's own path, handed to the visitors
 * @returns {{ release: () => void } | undefined} the kept tree's handle, where `tree: true` asked for one
 */
const grammar = (input, visitors, writer, options, path) =>
	/** @type {{ release: () => void } | undefined} */ (
		grammarSteps(input, visitors, writer, options, path).next().value
	);

/**
 * @param {string} input the source
 * @param {JavascriptSourceType | undefined} sourceType what it is parsed as
 * @param {SyntaxTree | null} tree the tree parsed from it, null to parse it on the first walk
 * @param {number} program the tree's program, 0 without one
 * @param {JavascriptParseOptions["typescript"]} typescript whether it is read as TypeScript
 * @param {boolean | undefined} jsx whether it is read as JSX
 * @returns {{ release: () => void }} the kept tree's handle, one of its own so that one released stays refused once its pooled tree is kept again
 */
const keepTree = (input, sourceType, tree, program, typescript, jsx) => {
	const handle = { release: releaseKept };
	keptReads.set(handle, {
		tree,
		program,
		input,
		sourceType,
		typescript,
		jsx,
		spent: false,
		active: false
	});
	return handle;
};

/**
 * Keeps a source as `tree: true` does, parsed only by the first run that walks
 * it: a print that reads `keptSource` its own way never needs that parse.
 * @param {string} input the source
 * @param {JavascriptSourceType | undefined} sourceType what it is parsed as
 * @returns {{ release: () => void }} the kept tree's handle
 * @experimental exposed as `webpack.javascript.syntax.parser.keepSource`; unstable API
 */
const keepSource = (input, sourceType) => {
	throwIfWalking();
	return keepTree(input, sourceType, null, 0, undefined, undefined);
};

/**
 * Refuses to start a run while another walks: the walk's state is one `S`.
 * @returns {void}
 */
const throwIfWalking = () => {
	if (S._walking) {
		throw new Error(
			"javascript syntax: process() is already running; a visitor cannot start another JavaScript walk"
		);
	}
};

/**
 * Walks, and where `writer` is given prints, the tree `read` writes, as
 * `grammar` walks one it parsed, then releases it.
 * @param {() => { tree: SyntaxTree, program: number, text: string, inlined: Uint8Array | undefined, decide?: () => ((printTree: () => string) => string | undefined) | undefined | void }} read reads the tree, once no other walk runs: its program, the text it was read from, by `NodeType` 1 for nodes printed inside their parents, and what a print of the whole tree decides before it, once the visitors are done with the tree
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath=} path the processor's own path, handed to the visitors
 * @param {NodeVisits=} visits visitors to wait for, which go over the tree before it prints
 * @returns {Iterator<PromiseLike<void>, void, void> & { [Symbol.iterator](): Iterator<PromiseLike<void>, void, void> }} the walk
 */
function* walkReadSteps(read, visitors, writer, options, path, visits) {
	throwIfWalking();
	releaseParsedTree();
	S._walkSourceType = options.sourceType;
	S._walkAllowReturnOutsideFunction = allowsReturnOutsideFunction(options);
	/** @type {SyntaxTree | undefined} */
	let tree;
	try {
		const readTree = read();
		tree = readTree.tree;
		yield* walkTreeSteps(
			tree,
			readTree.program,
			readTree.text,
			visitors,
			writer,
			readTree.inlined,
			path,
			readTree.decide,
			visits
		);
	} finally {
		S._walkSourceType = undefined;
		S._walkAllowReturnOutsideFunction = false;
		if (tree !== undefined) tree.release();
	}
}

/**
 * Walks, and where `writer` is given prints, the tree `read` writes, as
 * `grammar` walks one it parsed, then releases it.
 * @param {() => { tree: SyntaxTree, program: number, text: string, inlined: Uint8Array | undefined }} read reads the tree, once no other walk runs: its program, the text it was read from and by `NodeType` 1 for nodes printed inside their parents
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath=} path the processor's own path, handed to the visitors
 * @returns {void}
 * @experimental exposed as `webpack.javascript.syntax.parser.walkRead`; unstable API
 */
const walkRead = (read, visitors, writer, options, path) => {
	walkReadSteps(read, visitors, writer, options, path).next();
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
	if (kept.tree !== null) kept.tree.release();
}

/**
 * The tree a `tree: true` handle holds, refused where it holds none or a
 * print consumed it.
 * @param {{ release: () => void }} handle the handle `tree: true` returned
 * @returns {KeptTree} what it holds
 */
const keptTreeOf = (handle) => {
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
	return kept;
};

/**
 * The source a `tree: true` handle's tree was parsed from, for a print that
 * reads it its own way, the kept tree left for the next run.
 * @param {{ release: () => void }} handle the handle `tree: true` returned
 * @returns {string} the source
 * @experimental exposed as `webpack.javascript.syntax.parser.keptSource`; unstable API
 */
const keptSource = (handle) => {
	const kept = keptTreeOf(handle);
	// Read as JavaScript, `f<T>(x)` would be two comparisons.
	if (kept.typescript || kept.jsx) {
		throw new TypeError(
			`A ${kept.typescript ? "TypeScript" : "JSX"} source prints with no minify option or plugin yet`
		);
	}
	return kept.input;
};

/**
 * A source, and what it is read as, for the plugins of a print that prints no
 * `minify` option.
 * @param {string | { release: () => void }} input the source, or the handle `tree: true` returned, whose tree is left for the next run
 * @param {JavascriptReadOptions} options what a source is read as, a kept one being read as it was
 * @returns {{ tree: SyntaxTree, program: number, text: string, comments: CollectedComment[] }} the source read
 * @experimental exposed as `webpack.javascript.syntax.parser.readForPlugins`; unstable API
 */
const readForPlugins = (input, options) => {
	const kept = typeof input === "string" ? undefined : keptTreeOf(input);
	const { sourceType, typescript, jsx } = kept === undefined ? options : kept;
	const text = kept === undefined ? /** @type {string} */ (input) : kept.input;
	/** @type {CollectedComment[]} */
	const comments = [];
	const program = parseProgram(text, 0, {
		sourceType,
		typescript,
		jsx,
		comments
	});
	const tree = /** @type {SyntaxTree} */ (takeParsedTree());
	return { tree, program, text, comments };
};

/**
 * Walk, and where `writer` is given print, a tree `tree: true` kept, as
 * `grammar` does a source.
 * @param {{ release: () => void }} handle the handle `tree: true` returned
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath=} path the processor's own path, handed to the visitors
 * @param {NodeVisits=} visits visitors to wait for, which go over the tree before it prints
 * @returns {Generator<PromiseLike<void>, void, void>} the walk
 */
function* walkKept(handle, visitors, writer, options, path, visits) {
	const kept = keptTreeOf(handle);
	if (kept.active) {
		throw new Error(
			"javascript syntax: process was given a tree a run of it is still reading"
		);
	}
	if (writer !== undefined && options.sourceType !== kept.sourceType) {
		throw new Error(
			"javascript syntax: a kept tree prints only as the print it was kept for"
		);
	}
	if (kept.tree === null) {
		kept.program = parseProgram(kept.input, 0, {
			sourceType: kept.sourceType
		});
		kept.tree = /** @type {SyntaxTree} */ (takeParsedTree());
	}
	const { tree } = kept;
	S._walkSourceType = options.sourceType;
	S._walkAllowReturnOutsideFunction = allowsReturnOutsideFunction(options);
	// A walk's edits would outlive it; a print's edits consume the tree.
	S._keptRun = true;
	S._keptWalkOnly = writer === undefined;
	kept.active = true;
	try {
		yield* walkTreeSteps(
			tree,
			kept.program,
			kept.input,
			visitors,
			writer,
			undefined,
			path,
			undefined,
			visits
		);
	} finally {
		S._walkSourceType = undefined;
		S._walkAllowReturnOutsideFunction = false;
		kept.active = false;
		if (S._keptEdited) kept.spent = true;
		S._keptRun = false;
		S._keptWalkOnly = false;
		S._keptEdited = false;
	}
}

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
 * @param {(() => ((printTree: () => string) => string | undefined) | undefined | void)=} decide what a print decides on the whole tree before it, for which the visitors fire first, returning what settles it by printing it first
 * @param {NodeVisits=} visits visitors to wait for, which go over the tree before it prints
 * @returns {Generator<PromiseLike<void>, void, void>} the walk
 */
function* walkTreeSteps(
	tree,
	program,
	input,
	visitors,
	writer,
	inlined,
	path = A,
	decide = undefined,
	visits = undefined
) {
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
	S._walkNames =
		writer === undefined
			? undefined
			: /** @type {{ names?: import("./syntax-printer").TreeNames | null }} */ (
					writer.options
				).names;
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
	// Read here, as a released tree tells nothing.
	const { _typescript: typescript, _jsx: jsx } = tree;
	try {
		if (writer !== undefined && visitors.length === 0 && visits === undefined) {
			const settle = decide === undefined ? undefined : decide();
			// After the edits, which add nodes past the program.
			const handles = tree.size + 1;
			writer.reserve(
				handles,
				decide === undefined
					? undefined
					: getScratchTables().scratchInts(handles).fill(0)
			);
			const settled = settle
				? settle(() => {
						printNodeTree(tree, program);
						return writer.get(program);
					})
				: undefined;
			if (settled === undefined) printNodeTree(tree, program);
			else writer.printedAs(program, settled);
		} else {
			// A plugin adds nodes past the program, the last a parse adds.
			if (writer !== undefined) writer.reserve(tree.size + 1);
			const { size } = tree;
			if (decide !== undefined) {
				S._writer = undefined;
				S._walkReached = {
					definitions: new Set(),
					placed: [],
					// Only compression counts reads, which an edit taking one out changes.
					counts: Boolean(
						writer &&
						/** @type {import("./syntax-printer").NodePrintOptions} */ (
							writer.options
						).compression
					)
				};
			}
			let edited = false;
			if (visits !== undefined) {
				edited = yield* getEditContext().visit(visits, program);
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
			if (decide !== undefined) {
				if (S._walkHalted !== null) {
					getHaltVisitors().resumeVisitors(S._walkHalted);
					S._walkHalted = null;
				}
				S._walkVisitors = [];
				S._walkStopped = false;
				S._walkBreaks = false;
				S._walkParents.length = 0;
				S._writer = writer;
				endEdits(size);
				decide();
				printNodeTree(tree, program);
			} else if (edited) {
				getEditContext().walkAgain();
			} else if (visits !== undefined) {
				printNodeTree(tree, program);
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
		S._walkNames = undefined;
		S._walkReached = null;
		S._walkPath = A;
		S._walkInlined = undefined;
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
		checkEditedPrint(
			editedPrint,
			editedSourceType,
			editedAllowReturn,
			typescript,
			jsx
		);
	}
}

/**
 * Walks a tree a parse already wrote as `grammar` walks its own, and where
 * `writer` is given, prints it: the tree is left as it was, for its owner.
 * @param {SyntaxTree} tree the tree
 * @param {number} program its program
 * @param {string} input the source it was parsed from
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext=} writer the print context, when printing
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
	path
) => {
	walkTreeSteps(tree, program, input, visitors, writer, inlined, path).next();
};

/**
 * Parses what an edited tree printed, as each edit read alone parses but a
 * scope's rules, a name declared twice among them, read the whole.
 * @param {string} code the printed program
 * @param {JavascriptProgramSourceType} sourceType what the walk read the source as
 * @param {boolean} allowReturnOutsideFunction whether that read allowed a top-level `return`
 * @param {boolean} typescript whether the tree holds TypeScript's nodes
 * @param {boolean} jsx whether the source was read with JSX
 * @returns {void}
 */
const checkEditedPrint = (
	code,
	sourceType,
	allowReturnOutsideFunction,
	typescript,
	jsx
) => {
	try {
		// What `minify` may read a source with, which no whole-scope rule turns on,
		// except a top-level `return` only where the original read allowed it.
		parseProgram(code, 0, {
			sourceType,
			typescript,
			jsx,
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

/**
 * Give the walk's edits the parse their new text goes through.
 * @returns {void}
 */
const installEditParsing = () => {
	editedWalk.parse = function parse(text, sourceType) {
		const tree = /** @type {SyntaxTree} */ (S._walkTree);
		const Parser = tree._typescript ? TypeScriptParser : WebpackParser;
		return new Parser(
			{
				typescript: tree._typescript,
				jsx: tree._jsx,
				ecmaVersion: "latest",
				...parserGoal(sourceType),
				importPhases: true,
				syntaxTree: tree
			},
			text
		).parse();
	};
};

installEditParsing();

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
module.exports.decodeJsxText = decodeJsxText;
module.exports.defaultOptions = defaultOptions;
module.exports.fromEstreeObject = fromEstreeObject;
module.exports.getLineInfo = getLineInfo;
module.exports.getOptions = getOptions;
module.exports.grammar = grammar;
module.exports.grammarSteps = grammarSteps;
module.exports.hasOctalEscape = hasOctalEscape;
module.exports.isIdentifierChar = isIdentifierChar;
module.exports.isIdentifierStart = isIdentifierStart;
module.exports.isNewLine = isNewLine;
module.exports.isWalkingSyntaxTree = isWalkingSyntaxTree;
module.exports.keepSource = keepSource;
module.exports.keptSource = keptSource;
module.exports.keywordTypes = keywordTypes;
module.exports.lazyObjectOfSource = lazyObjectOfSource;
module.exports.lineBreak = lineBreak;
module.exports.nextLineBreak = nextLineBreak;
module.exports.nonASCIIwhitespace = nonASCIIwhitespace;
module.exports.parseErrorCode = parseErrorCode;
module.exports.parseProgram = parseProgram;
module.exports.parsedTree = parsedTree;
module.exports.readForPlugins = readForPlugins;
module.exports.readParsedTree = readParsedTree;
module.exports.releaseParserCaches = releaseParserCaches;
module.exports.syntaxTreeOfEstree = syntaxTreeOfEstree;
module.exports.takeParsedTree = takeParsedTree;
module.exports.throwIfWalking = throwIfWalking;
module.exports.toEstreeObject = toEstreeObject;
module.exports.tokContexts = tokContexts;
module.exports.tokTypes = tokTypes;
module.exports.walkRead = walkRead;
module.exports.walkReadSteps = walkReadSteps;
module.exports.walkSyntaxTree = walkSyntaxTree;
module.exports.wordsRegexp = wordsRegexp;
