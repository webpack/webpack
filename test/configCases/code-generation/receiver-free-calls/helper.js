import { declared, rewrite, rewritten } from "./decl";
import twice, { arrow, evaluated, notArrow, plain, renamed } from "./lib";

export const calls = () => [arrow(1), renamed(1), twice(2), plain(), notArrow()];

export const declarationCalls = () => {
	const before = [declared(1), rewritten(), evaluated(1)];
	rewrite();
	return [...before, rewritten()];
};
