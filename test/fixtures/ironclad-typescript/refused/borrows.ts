import type { i32, Borrowed, MutablyBorrowed, Mutable } from "../../../../tooling/ironclad/ironclad";

class Chunk {
	constructor(public size: i32) {}
}
const take = (chunk: Chunk): i32 => chunk.size;
const read = (chunk: Borrowed<Chunk>): i32 => chunk.size;
const grow = (chunk: MutablyBorrowed<Chunk>): void => {
	chunk.size++;
};
export const written = (input: Borrowed<Chunk>): i32 => (input.size = 1);
export const moved = (): i32 => {
	const chunk: Mutable<Chunk> = new Chunk(1);
	return take(chunk) + read(chunk);
};
export const unmarked = (): i32 => {
	const chunk = new Chunk(1);
	grow(chunk);
	return read(chunk);
};
export const lent = (chunk: Borrowed<Chunk>): i32 => take(chunk);
export const both = (): i32 => {
	const chunk: Mutable<Chunk> = new Chunk(1);
	const held: MutablyBorrowed<Chunk> = chunk;
	read(chunk);
	held.size = 2;
	return chunk.size;
};
