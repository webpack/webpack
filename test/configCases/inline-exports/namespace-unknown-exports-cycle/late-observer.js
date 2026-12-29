import * as ns from "./late-star";

const has = () => ({
	missing: "missing" in ns,
	own: ns.own === 1,
	parse: "parse" in ns
});

export const early = has();
export const late = has;
