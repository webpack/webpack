import * as ns from "./barrel";

const has = () => ({
	missing: "missing" in ns,
	own: ns.own === 1,
	parse: "parse" in ns
});

export const early = has();
export const late = has;
