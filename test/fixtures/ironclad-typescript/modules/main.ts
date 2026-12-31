import type { i32 } from "../../../../tooling/ironclad/ironclad";
import plus, {
	folder,
	four,
	which,
	type Size,
	type Area
} from "./files/barrel";
import { which as same } from "./files/both.js";
import { common as five } from "./files/common.cjs";
import { width } from "./typed.js";

const areaOf = (size: Size): i32 => size.width * size.height;
const other = (size: Area): i32 => size.width + size.height;
export const main = (): i32 =>
	folder() * 1000 +
	four() * 100 +
	which() * 10 +
	same() +
	plus(1) +
	five(1) +
	width({ width: 7, height: 1 }) +
	areaOf({ width: 2, height: 3 }) +
	other({ width: 2, height: 3 });
