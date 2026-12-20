import { declared as cjsDeclared, expression, self, twice as cjsTwice } from "./cjs";
import { direct, directSelf } from "./cjs/direct";
import { declared, rewrite, rewritten } from "./decl";
import twice, { arrow, evaluated, notArrow, plain, renamed } from "./lib";

export const calls = () => [arrow(1), renamed(1), twice(2), plain(), notArrow()];

export const declarationCalls = () => {
	const before = [declared(1), rewritten(), evaluated(1)];
	rewrite();
	return [...before, rewritten()];
};

export const commonJsCalls = () => [
	expression(1),
	cjsDeclared(1),
	self(),
	cjsTwice(),
	direct(1),
	directSelf()
];
