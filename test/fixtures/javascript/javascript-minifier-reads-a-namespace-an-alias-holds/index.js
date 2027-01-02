import * as space from "space";
import value, { named } from "named";

export function read() {
	const alias = space;
	return () => [alias, alias.a, alias.b()];
}
// A name declared around a read hides the namespace: the alias stays.
export function shadowed() {
	const alias = space;
	return space => [space, alias.c, alias.d];
}
// The module exporting these can set them again: their aliases stay.
export function snapshot() {
	const first = value;
	const second = named;
	return () => [first, first, second, second];
}
