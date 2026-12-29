import { missing, own, parse } from "SHAPE";

export const observe = () => ({
	missing: missing !== undefined,
	own: own !== undefined,
	parse: parse !== undefined
});
