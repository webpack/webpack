/* eslint-disable no-undef */

export function read() {
	let out;
	// see the docs.
	index_value.read((result) => {
		out = result;
	});
	return out;
}
