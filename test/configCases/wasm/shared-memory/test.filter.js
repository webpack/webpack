"use strict";

module.exports = () => {
	try {
		return (
			new WebAssembly.Memory({ initial: 1, maximum: 1, shared: true })
				.buffer instanceof SharedArrayBuffer
		);
	} catch (_err) {
		return false;
	}
};
