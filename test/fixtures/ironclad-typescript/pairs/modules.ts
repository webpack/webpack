import type { i32, f64, Mutable } from "../../../../tooling/ironclad/ironclad";
import half, {
	Box,
	Color,
	SIZE,
	type Pair,
	less as minusOne,
	Word
} from "./files/library";
import * as library from "./files/library.js";
import { Limits, valueOf } from "./files/library.ts";

const pick = (color: Color): i32 => (color === Color.Green ? 1 : color);
const say = (word: Word): i32 => (word === Word.Yes ? word.length : 0);
const both = (pairs: Pair<i32>): i32 => pairs.first * pairs.second;
const least = (limit: library.Limits.Limit): i32 =>
	limit < Limits.low ? Limits.low : limit > Limits.high ? Limits.high : limit;

export const main = (): f64 => {
	const box: Mutable<Box> = new Box(SIZE);
	const other = new library.Box(1);
	return (
		half(3) +
		box.grown(1) +
		valueOf(other) +
		library.less(5) +
		minusOne(2) +
		pick(Color.Green) +
		pick(Color.All) +
		say(Word.Yes) +
		both({ first: 3, second: 4 }) +
		least(100)
	);
};
