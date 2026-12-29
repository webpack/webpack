import * as ns from "SHAPE";

export const observe = () => {
	const seen = { missing: "missing" in ns, own: false, parse: false };
	for (const key in ns) {
		if (key in seen) seen[key] = true;
	}
	return seen;
};
