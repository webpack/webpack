"use strict";

// `Borrowed<T>` on `const b = …` declares a reference — Rust's `let b = &self.graph;`
// — so nothing moves, out of `this` or out of a local.
class Compilation {
	constructor() {
		this.graph = { modules: [] };
	}

	seal() {
		/** @type {Borrowed<{ modules: number[] }>} */
		const graph = this.graph;
		return graph.modules.length + this.graph.modules.length;
	}
}

module.exports.run = () => {
	new Compilation().seal();
	const options = { resolve: { alias: {} } };
	/** @type {Borrowed<{ alias: Record<string, string> }>} */
	const resolve = options.resolve;
	void resolve.alias;
	void options.resolve.alias;
};
