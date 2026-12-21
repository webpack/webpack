import { forwarded } from "./cjs";
import { declared, rewrite, rewritten } from "./decl";
import twice, { arrow, evaluated, notArrow, plain, renamed } from "./lib";
import { namespace, reexported } from "./reexport";

export const calls = () => [arrow(1), renamed(1), twice(2), plain(), notArrow()];

export const declarationCalls = () => {
	const before = [declared(1), rewritten(), evaluated(1), reexported(2)];
	rewrite();
	return [...before, rewritten()];
};

export const commonJsCalls = () => [forwarded(1)];

export const namespaceCall = () => {
	try {
		return namespace();
	} catch (error) {
		return error instanceof TypeError;
	}
};
