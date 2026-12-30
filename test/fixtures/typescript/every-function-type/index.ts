type A = () => void;
type A = (a) => b;
type A = (a: b, c?: d, ...e: f[]) => g;
type A = (this: B, a: c) => d;
type A = <T>(a: T) => T;
type A = <T extends U = V, W = X>() => T;
type A = <const T>(a: T) => T;
type A = new () => B;
type A = new <T>(a: T) => B<T>;
type A = abstract new () => B;
type A = abstract new <T>() => B;
type A = ({ a, b: c }: D) => e;
type A = ([a, , b]: D) => e;
type A = ({ a, ...b }: D, [c, ...d]: E) => e;
type A = ({}) => e;
type A = ([]) => e;
type A = () => () => a;
type A = () => a | b;
type A = (() => a) | b;
type A = a | (() => b);
type A = (a: (b: c) => d) => e;
type A = (a, b) => c;
type A = (a,) => c;
type A = (a: b,) => c;
type A = (a?) => c;
type A = (...a) => c;
type A = (a: string) => a is string;
type A = (a: string) => asserts a is string;
type A = (a: string) => asserts a;
type A = (this: B) => this is C;
type A = (this: B) => asserts this;
type A = (this: B) => asserts this is C;
type A = (asserts: string) => asserts asserts;
type A = (is: string) => is is string;
type A = (a) => asserts;
type A = () => typeof a;
type A = () => keyof B;
type A = () => a extends b ? c : d;
type A = (a: b extends c ? d : e) => f;
type A = (new () => B)[];
type A = () => B[];
type A = (a: "a" | 1) => 1;
type A = (get: a, set: b, readonly: c, abstract: d, declare: e) => f;
type A = (type: a, of: b, as: c, satisfies: d) => f;
let a: () => void = () => {};
{
	let a: () => void, b: new () => c;
}
{
	let a = (b: () => c): (() => d) => e;
}
{
	let a = (): (b) => c => d;
}
{
	let a = (): ((b) => c) => d;
}
type A = (/* c */) => void;
type A = (a: b /* c */) => void // d;
type A = abstract;
type A = abstract.b;
type A = (
	// first
	a: string,
	/* second */ b: number
) => void;
