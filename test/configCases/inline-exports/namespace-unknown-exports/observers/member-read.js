import * as ns from "SHAPE";

export const observe = () => ({
	missing: ns.missing !== undefined,
	own: ns.own !== undefined,
	parse: ns.parse !== undefined
});
