/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore defun

// What the JavaScript printer is answered where nothing compresses: every
// statement, value and name prints as it is written. It loads no compression.

const { A, Field, NodeType, Part } = require("./syntax-parser");
const { hasEdgeComments, typeOf } = require("./syntax-reader");

/** @import { Answers } from "./syntax-printer.js" */

/**
 * @param {number} statement a statement
 * @returns {boolean} whether it is a `break` of no label, with no comment kept, under labels or not
 */
const endsCase = (statement) => {
	let inner = statement;
	while (
		typeOf(inner) === NodeType.LabeledStatement &&
		!hasEdgeComments(inner)
	) {
		inner = A.field(0, Field.body, inner);
	}
	return (
		typeOf(inner) === NodeType.BreakStatement &&
		A.field(0, Field.label, inner) === 0 &&
		!hasEdgeComments(inner)
	);
};

/** @type {Answers} */
const plainAnswers = {
	andedInner: () => 0,
	andsTest: () => false,
	assignedBy: () => null,
	bindsInBody: () => false,
	bindsReference: () => false,
	bracketedKeyOf: () => undefined,
	branchCall: () => 0,
	branchFormAt: () => 0,
	branchLogical: () => false,
	callOfStatement: () => 0,
	callsEmptyFunction: () => false,
	comparesUnread: () => false,
	defunMoved: () => false,
	dropsDeclarator: () => false,
	dropsName: () => false,
	dropsToArgument: () => false,
	elseOf: (node) => A.field(0, Field.alternate, node),
	endingBreakOf: (item) => {
		const last = A.fieldCount(Field.consequent, item) - 1;
		return last !== -1 && endsCase(A.field(last, Field.consequent, item))
			? last
			: -1;
	},
	endsInOpenIf: () => false,
	endsInPlainBreak: (statement) => {
		if (typeOf(statement) !== NodeType.BlockStatement) return false;
		const last = A.fieldCount(Field.body, statement) - 1;
		return (
			last !== -1 &&
			endsCase(A.field(last, Field.body, statement)) &&
			!hasEdgeComments(statement)
		);
	},
	enumerationOf: () => undefined,
	evaluateConstant: () => undefined,
	fewIfs: () => false,
	foldedPartOf: () => 0,
	foldedTo: (node) => node,
	heldSpreadValue: () => 0,
	hoistOf: () => null,
	ifElseCasesOf: () => undefined,
	ifForm: () => 0,
	inConditionalForm: () => false,
	inReducedPrefix: () => false,
	isInlinedRead: () => false,
	isMovedRead: () => false,
	isPlainBreak: endsCase,
	isPureValue: () => false,
	isUndefinedValue: () => false,
	isUnsetLocal: () => false,
	isUnusedBinding: () => false,
	joinsLogical: () => false,
	keepsMovedFrame: () => false,
	keepsNameOf: () => false,
	keepsOwnEffect: () => false,
	keptParams: (node) => A.fieldCount(Field.params, node),
	kindOf: (node) => /** @type {string} */ (A.textOf(Part.kind, node)),
	knownTruth: () => undefined,
	leadsUnlabeledNothing: () => false,
	liftedKeyOf: () => undefined,
	liftedSide: () => 0,
	liftsBody: () => false,
	liftsElse: () => false,
	liftsPastOperator: () => false,
	memberKeyOf: () => undefined,
	movedCallOf: () => 0,
	negatesCall: () => false,
	nullCheckedValue: () => 0,
	numberConstantOf: () => undefined,
	opensAmbiguously: () => false,
	opensUnreadTemplate: () => false,
	opensWithString: () => false,
	opensWithTest: () => false,
	pairedNullCheck: () => 0,
	plainKeyOf: () => undefined,
	printedCases: (node) => A.fieldCount(Field.cases, node),
	printedPrefix: () => [],
	printedSoleTest: () => 0,
	printedValues: () => -1,
	printsAboveEquality: () => false,
	printsApart: () => false,
	printsAsDo: (node) => typeOf(node) === NodeType.DoWhileStatement,
	printsAsOne: () => false,
	printsAsValue: () => false,
	printsCaseAssignment: () => false,
	printsCommentsAlone: () => false,
	printsDeclaredParam: () => false,
	printsDoubleNegated: () => false,
	printsElseOnly: () => false,
	printsEmptyObject: () => false,
	printsItemBefore: () => true,
	printsLoopApart: () => false,
	printsNothing: () => false,
	printsOneStatement: () => false,
	printsTestStatement: () => false,
	printsTestedExit: () => false,
	printsTestedIf: () => false,
	printsUnreadObject: () => false,
	readsArguments: () => true,
	readsEmptyGlobalDefinition: () => false,
	reducesWithPrefix: () => false,
	returnsChain: () => false,
	runsMovedBody: () => false,
	sameLocalName: () => false,
	sameValue: () => false,
	sequenceReturn: () => 0,
	sharedBodyLabel: () => -1,
	shownAs: (node) => node,
	shownBranch: (node) => node,
	soleStatement: (body) =>
		A.fieldCount(Field.body, body) === 1 ? A.field(0, Field.body, body) : 0,
	spreadsAs: () => 0,
	spreadsForPrint: () => 0,
	spreadsParts: () => false,
	switchAsIf: () => 0,
	switchAsIfElse: () => 0,
	takesLeadingAnnotations: () => true,
	takesSequence: () => false,
	unreadArgumentsOf: () => null,
	unreadListOf: () => null,
	unreadPartsOf: () => null,
	unwrappedBranch: (statement) => statement,
	unwrappedStatement: () => 0,
	valueAtPrint: () => undefined,
	valueUnreadAt: () => false,
	writesBuiltIn: () => true
};

module.exports = { plainAnswers };
