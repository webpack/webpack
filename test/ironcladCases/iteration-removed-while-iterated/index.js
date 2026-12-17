"use strict";

// From lib/Compilation.js: removing each chunk from the array the loop reads
// shifts the next one into the slot just visited, so every other one is skipped.
class ChunkGroup {
	constructor() {
		this.chunks = [{ id: 0 }, { id: 1 }, { id: 2 }, { id: 3 }];
	}

	/**
	 * @param {number} id the chunk to remove
	 */
	removeChunk(id) {
		const index = this.chunks.findIndex(/** @param {Borrowed<{ id: number }>} chunk */ (chunk) => chunk.id === id);
		if (index >= 0) this.chunks.splice(index, 1);
	}
}

module.exports.run = () => {
	/** @type {Mutable<ChunkGroup>} */
	const group = new ChunkGroup();
	/** @type {Borrowed<{ id: number; }[]>} */
	const chunks = group.chunks;
	for (const chunk of chunks) {
		group.removeChunk(chunk.id);
	}
	// Only chunks 0 and 2 were visited, so 1 and 3 are left.
	if (group.chunks.length !== 2) throw new Error("every chunk was visited");
};
