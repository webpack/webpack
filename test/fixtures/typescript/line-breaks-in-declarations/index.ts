type A = B extends infer U
extends string ? U : never;
type C = B extends `${infer D
extends number}` ? D : never;
declare enum
E {}
declare const
enum F {}
class G {
	static
	[a: string]: B;
	static
	readonly [a: number]: B;
	readonly
	[a: string]: B;
}
interface H extends I
<B> {}
class J implements K, L
<B> {}
const m = a as
	unknown as B;
const n = a as {
	b: B
} as B satisfies
	C as D;
const o = p<{
	a: B
}> as B;
import
type { P } from "a";
export
type { R } from "a";
export
type S = B;
export
interface T {}
export
declare function u(): B;
declare const v = -
1;
