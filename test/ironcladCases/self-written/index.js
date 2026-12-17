"use strict";

// A method that writes `this` takes it as `&mut self`, inferred: an arrow shares
// its method's `this`, and an immutable binding cannot call one.
class ChunkGroup {
	constructor() {
		this.chunks = [];
		this.size = 0;
	}

	/**
	 * @param {{ id: number }} chunk the chunk to add
	 */
	pushChunk(chunk) {
		this.chunks.push(chunk);
		this.size++;
	}

	/**
	 * @param {number[]} ids chunk ids to drop
	 */
	removeChunks(ids) {
		ids.forEach((id) => {
			this.chunks = this.chunks.filter((chunk) => chunk.id !== id);
		});
	}

	/**
	 * @returns {number} how many chunks there are
	 */
	count() {
		return this.chunks.length;
	}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const group = new ChunkGroup();
		group.pushChunk({ id: i });
		group.removeChunks([i]);
		group.count();
	}
};
