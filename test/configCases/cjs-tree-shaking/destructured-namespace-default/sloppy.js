import * as dynamic from "./sloppy.cjs";

// The namespace of a module that may be flagged is its exports object
export const read = () => {
	const { default: value } = dynamic;
	return value;
};
