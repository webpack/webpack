const options = Object.keys(env).reduce((all, key) => all, {});
/** Whether to color. */
function useColors() {}
/** The date, where shown. */
function getDate() {
	if (options.hideDate) return "";
	return `${(/* @__PURE__ */ new Date()).toISOString()} `;
}
/** Colors. */
function formatArgs(name, args) {
	if (useColors) {
	} else args[0] = `${getDate()}${name} ${args[0]}`;
}
const defaults = {
	formatArgs,
	formatters: {
		/** One. */
		O(v) {}
	}
};
export const create = (name) => run(name, defaults);
