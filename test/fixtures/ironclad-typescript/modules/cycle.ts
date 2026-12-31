import type { i32, Borrowed } from "../../../../tooling/ironclad/ironclad";
import type { Told, Many } from "./files/declared";
import { type Leaf, grown } from "./files/cycle-part";

export interface Tree {
	leaf: Leaf;
	size: i32;
}
export const base = (): i32 => 2;
const told = (it: Told): i32 => it.a + (it.b === undefined ? 1 : it.b.length);
const many = (items: Many): i32 => items.length;
const treeOf = (tree: Tree): i32 => tree.leaf.at + tree.size;
export const main = (): i32 =>
	told({ a: 3 }) +
	many([{ a: 1 }]) +
	treeOf({ leaf: { at: 1 }, size: 2 }) +
	grown({ leaf: { at: 4 }, size: 1 });
