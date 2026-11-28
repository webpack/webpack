/**
 * @param {typeof globalThis.eval} eval the evaluator
 * @param {number} secret a local an indirect call cannot read
 * @returns {void}
 */
function evaluateIndirectly(eval, secret) {
	console.log(secret, (eval !== null ? eval : null)("typeof secret"));
}
evaluateIndirectly(eval, 1);
