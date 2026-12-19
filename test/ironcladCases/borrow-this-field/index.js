"use strict";

// From lib/Compilation.js's shape: `const chunks = this.chunks` typed `Borrowed<T>`
// borrows `self.chunks`, so a `&mut self` method called meanwhile is Rust's E0502; a
// disjoint field may still be written.
class ChunkGroup {
	constructor() {
		this.chunks = [{ id: 0 }, { id: 1 }];
		this.size = 2;
	}

	/**
	 * @param {number} id the chunk to remove
	 */
	removeChunk(id) {
		const index = this.chunks.findIndex(/** @param {Borrowed<{ id: number }>} chunk */ (chunk) => chunk.id === id);
		if (index >= 0) this.chunks.splice(index, 1);
	}

	/**
	 * @returns {number} how many chunks it held
	 */
	clear() {
		/** @type {Borrowed<{ id: number; }[]>} */
		const chunks = this.chunks;
		this.removeChunk(0);
		this.size = 0;
		return chunks.length;
	}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<ChunkGroup>} */
		const group = new ChunkGroup();
		group.clear();
	}
};
