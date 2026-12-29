import * as ns from "SHAPE";

export const observe = () => {
	const { missing = false, own, parse } = ns;
	return {
		missing: missing || "missing" in ns,
		own: own !== undefined,
		parse: parse !== undefined
	};
};
