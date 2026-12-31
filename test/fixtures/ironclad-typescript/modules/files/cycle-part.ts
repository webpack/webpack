import type { i32 } from "../../../../../tooling/ironclad/ironclad";
import { base, type Tree } from "../cycle";

export interface Leaf {
	at: i32;
}
export const grown = (tree: Tree): i32 => tree.leaf.at * base();
