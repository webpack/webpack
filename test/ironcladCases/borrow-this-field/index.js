"use strict";

// From lib/Compilation.js's shape: `/** @b */ const chunks = this.chunks` borrows
// `self.chunks`, so a `@mut this` method called meanwhile is Rust's E0502; a
// disjoint field may still be written.
class ChunkGroup {
	constructor() {
		this.chunks = /** @mut */ [{ id: 0 }, { id: 1 }];
		this.size = 2;
	}

	/**
	 * @mut this
	 * @param {number} id the chunk to remove
	 */
	removeChunk(id) {
		const index = this.chunks.findIndex(/** @b chunk */ (chunk) => chunk.id === id);
		if (index >= 0) this.chunks.splice(index, 1);
	}

	/**
	 * @mut this
	 * @returns {number} how many chunks it held
	 */
	clear() {
		/** @b */
		const chunks = this.chunks;
		this.removeChunk(0);
		this.size = 0;
		return chunks.length;
	}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @mut */
		const group = new ChunkGroup();
		group.clear();
	}
};
