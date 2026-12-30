type A = any | unknown | never | void | null | undefined | string | number | boolean | bigint | symbol | object;
type A = intrinsic;
type A = intrinsic.b;
type A = this;
type A = this["a"];
type A = "a" | 'b' | 1 | -1 | 1n | -1n | true | false | `a`;
type A = 0x1f | 1e3 | .5 | 1_000 | -.5;
type A = any.b;
type A = string[];
type A = string[][];
type A = string[number];
type A = A["a"]["b"][];
type A = a.b.c<d>[];
type any1 = any;
let a: typeof b;
{
	let a: typeof b.c.d;
}
{
	let a: typeof b<string>;
}
{
	let a: typeof b.c<string, number>[];
}
{
	let a: typeof this;
}
{
	let a: typeof this.a.b;
}
{
	let a: typeof import("a");
}
{
	let a: typeof import("a").b.c<d>;
}
{
	let a: typeof b.default;
}
{
	let a: typeof b["c"];
}
type A = keyof B;
type A = keyof typeof b;
type A = keyof B[];
type A = (keyof B)[];
type A = readonly string[];
type A = readonly [a, b];
type A = unique symbol;
type A = keyof readonly string[];
type A = (string);
type A = ((string));
type A = (string | number)[];
type A = | a;
type A = | a | b;
type A = & a & b;
type A = & a;
type A = a | b & c | d;
type A = (a | b) & c;
type A = | (& a);
type A = asserts;
type A = asserts.b;
type A = is;
type A = infer1;
type A = readonly1;
type A = keyof1<unique1>;
type A = object.b;
type A = undefined;
type A = null[];
type A = void;
