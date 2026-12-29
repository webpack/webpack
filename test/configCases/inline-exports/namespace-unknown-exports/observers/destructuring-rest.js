import * as ns from "SHAPE";

export const observe = () => {
	const { missing = false, ...rest } = ns;
	return { missing, own: "own" in rest, parse: "parse" in rest };
};
