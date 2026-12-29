import * as ns from "SHAPE";

export const observe = () => {
	const copy = { missing: false, ...ns };
	return {
		missing: copy.missing !== false || "missing" in ns,
		own: "own" in copy,
		parse: "parse" in copy
	};
};
