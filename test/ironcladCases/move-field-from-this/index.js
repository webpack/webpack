"use strict";

// Rust's E0507 "cannot move out of `self.graph` which is behind a shared
// reference": `this` is `&self`, so a field can only be borrowed from it.
class Compilation {
	constructor() {
		this.graph = { modules: [] };
	}

	seal() {
		const graph = this.graph;
		return graph.modules.length;
	}
}

module.exports.run = () => {
	const compilation = new Compilation();
	compilation.seal();
	compilation.seal();
};
