import {
	cjsArrow,
	cjsDeclared,
	cjsNestedArrow,
	cjsReading,
	cjsTwice,
	forwarded
} from "./cjs";
import { cjsBlock, cjsRedeclared } from "./cjs/block";
import { cjsDestructured } from "./cjs/destructured";
import { cjsDuplicate } from "./cjs/duplicate";
import { cjsEscaped } from "./cjs/escaped";
import { cjsEscapedId } from "./cjs/escaped-id";
import { cjsEvaluated } from "./cjs/evaluated";
import { cjsNested } from "./cjs/nested";
import "./cjs/written/writer";
import "./cjs/written/default-writer";
import { cjsWrittenBinding } from "./cjs/written/binding";
import { cjsWrittenDefault } from "./cjs/written/default";
import { cjsWrittenDirect } from "./cjs/written/direct";
import { cjsWrittenForwarded } from "./cjs/written/forward-impl";
import { nestedCall } from "./cjs/written/nested";
import { cjsWrittenObject } from "./cjs/written/object";
import { cjsThrown, cjsThrownLater, cjsThrownReading } from "./cjs/thrown";
import {
	cjsMethod,
	cjsMethodReading,
	cjsProperty,
	cjsShorthand
} from "./cjs/object";
import { toString as cjsDeletedToString } from "./cjs/deleted";
import { cjsReplacedByMethod } from "./cjs/replaced";
import { cjsShadowed } from "./cjs/shadowed";
import { declared, rewrite, rewritten } from "./decl";
import twice, { arrow, evaluated, notArrow, plain, renamed } from "./lib";
import { escapedEvaluated } from "./escaped-eval";
import { namespace, reexported } from "./reexport";
import { bumped, looped, reassigned, required, swapped } from "./writes";

export const calls = () => [arrow(1), renamed(1), twice(2), plain(), notArrow()];

export const declarationCalls = () => {
	const before = [
		declared(1),
		rewritten(),
		evaluated(1),
		reexported(2),
		escapedEvaluated(1)
	];
	rewrite();
	return [...before, rewritten()];
};

export const commonJsCalls = () => [
	forwarded(1),
	cjsDeclared(1),
	cjsArrow(1),
	cjsMethod(1),
	cjsProperty(1),
	cjsShorthand(1)
];

export const commonJsReceiverCalls = () => [
	cjsReading(),
	cjsNestedArrow(),
	cjsTwice(),
	cjsEvaluated(),
	cjsMethodReading(),
	cjsDuplicate(),
	cjsEscaped(),
	cjsShadowed(),
	cjsDestructured(),
	cjsEscapedId(),
	cjsBlock(),
	cjsRedeclared(),
	cjsNested(),
	cjsThrown(),
	cjsThrownReading(),
	cjsThrownLater()
];

export const writtenCalls = () => [
	swapped(),
	looped(),
	bumped(),
	reassigned(),
	required()
];

// A method of the exports object or a `delete` replaces these exports.
export const commonJsReplacedCalls = () => {
	require("./cjs/replaced").replace();
	return [cjsReplacedByMethod(), cjsDeletedToString()];
};

// Other modules replace these exports with functions reading their receiver.
export const commonJsWrittenOutsideCalls = () => [
	cjsWrittenDirect(),
	cjsWrittenBinding(),
	cjsWrittenObject(),
	cjsWrittenDefault(),
	cjsWrittenForwarded(),
	nestedCall()
];

export const namespaceCall = () => {
	try {
		return namespace();
	} catch (error) {
		return error instanceof TypeError;
	}
};
