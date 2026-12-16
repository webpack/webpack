export const log = [];
export const ok = true;

/**
 * @returns {boolean} true after recording side effect execution
 */
export function record() {
	log.push("side");
	return ok;
}
