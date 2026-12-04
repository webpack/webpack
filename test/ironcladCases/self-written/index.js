"use strict";

// Rust's `fn push_chunk(&self, …)` cannot write `self`; that takes `&mut self`.
// The constructor builds the value, and an arrow shares its method's `this`.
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
