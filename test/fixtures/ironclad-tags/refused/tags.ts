// TypeScript writes ownership as types: a tag beside them is refused.

/** @borrow input */
const size = (input: number[]): number => input.length;

/** @cell */
const kept: number[] = [];

/** 'static */
const counts: number[] = [];

export const main = (): number => size(kept) + counts.length;
