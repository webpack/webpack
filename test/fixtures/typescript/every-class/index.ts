class A {}
{
	class A<T> {}
}
{
	class A<T extends U = V> {}
}
{
	class A<in T, out U, in out V> {}
}
{
	class A<const T> {}
}
{
	class A extends B {}
}
{
	class A extends B<c> {}
}
{
	class A extends B.C<d> {}
}
{
	class A extends (B as c) {}
}
{
	class A extends B()<c> {}
}
{
	class A extends B<c>() {}
}
{
	class A extends B<c>()<d> {}
}
{
	class A extends f<a>(b) {}
}
{
	class A implements B {}
}
{
	class A implements B, C.D<e> {}
}
{
	class A extends B implements C {}
}
{
	class A<T> extends B<T> implements C<T>, D {}
}
let a = class {};
{
	let a = class<T> {};
}
{
	let a = class implements B {};
}
{
	let a = class B<T> implements C {};
}
{
	let a = class extends B<c> {};
}
{
	abstract class A {}
}
{
	abstract class A<T> extends B {}
}
declare class A {}
declare abstract class A {}
{
	abstract
	class A {}
}
{
	class A { a; }
}
{
	class A { a: b }
}
{
	class A { a: b = c }
}
{
	class A { a = b as c }
}
{
	class A { a?: b }
}
{
	class A { a?; }
}
{
	class A { a!: b }
}
{
	class A { "a": b; 1: c; [d]: e; #f: g; #h?: i }
}
{
	class A { static a: b }
}
{
	class A { readonly a: b }
}
{
	class A { public a; private b; protected c }
}
{
	class A { public readonly a; private static readonly b: c = d }
}
{
	class A { declare a: b }
}
{
	abstract class A { abstract a; abstract b: c; abstract readonly d; public abstract e; protected abstract readonly f: g }
}
{
	abstract class A { abstract a(): b; abstract c?(): d; abstract get e(): f; abstract set e(g); }
}
{
	class A { a() {} }
}
{
	class A { a(): b {} }
}
{
	class A { a<T>(b: T): T { return b } }
}
{
	class A { a?() {} }
}
{
	class A { a?(): b {} }
}
{
	class A { "a"() {} 1() {} [b]() {} #c() {} }
}
{
	class A { async a(): Promise<b> {} *c(): d {} async *e<T>() {} }
}
{
	class A { static a() {} static async b() {} static *c() {} static async *d() {} }
}
{
	class A { public a() {} private static b() {} protected async c() {} public *d() {} public async *e() {} }
}
{
	class A { get a(): b { return 1 } set a(c: d) {} }
}
{
	class A { static get a(): b { return 1 } public static set a(c) {} }
}
{
	class A { a(): b; a(c: d): e; a(f?) {} }
}
{
	class A { constructor(); constructor(a: b); constructor(a?: b) {} }
}
{
	class A { constructor(readonly) {} }
}
{
	class A { public constructor() {} }
}
{
	class A { private constructor(); private constructor(a?) {} }
}
{
	class A { "constructor"() {} }
}
{
	class A { [a: string]: b }
}
{
	class A { static [a: string]: b }
}
{
	class A { readonly [a: string]: b; static readonly [c: number]: d }
}
{
	class A { [a: string]: b; [c]: d; [e](): f {} }
}
{
	class A { static {} }
}
{
	class A { static { let a: b = c as d; } }
}
{
	class A { static; public; private; readonly; declare; abstract; override }
}
{
	class A { static = 1; public = 2; readonly = 3; declare = 4; abstract = 5; override = 6 }
}
{
	class A { static: a; public: b; readonly: c; declare: d; abstract: e; override: f }
}
{
	class A { static() {} public() {} readonly() {} declare() {} abstract() {} override() {} }
}
{
	class A { static<T>() {} public<T>() {} readonly<T>() {} get<T>() {} set<T>() {} async<T>() {} }
}
{
	class A { static?: a; readonly?: b; get?: c; set?: d; async?: e }
}
{
	class A { static!: a; readonly!: b; get!: c; async!: d }
}
{
	class A { static static; static readonly; static public; public public; readonly readonly }
}
{
	class A { get; set; async; static get; static set; static async }
}
{
	class A { get
	a() {} }
}
{
	class A { readonly
	a }
}
{
	class A { public
	a }
}
{
	class A { static
	a }
}
{
	class A { declare
	a }
}
{
	class A { a
	b }
}
{
	class A { a: b
	c: d }
}
{
	class A { a: b
	[c] }
}
{
	class A { a: b
	*c() {} }
}
{
	class A { a
	["b"]: c }
}
{
	class A { a: string; ; ; b }
}
{
	class A { in; instanceof; type; of; as; is; new; class; if }
}
{
	class A { a: b; } class C {}
}
{
	class A { a = (b: c): d => e; f = async <T>(g: T) => g }
}
{
	class A { a: () => b = () => c }
}
{
	class A { a: { b: c } = {} }
}
{
	class A { #a!: b; readonly #c = 1; static #d; declare e }
}
{
	class A { static async; static async a() {} static readonly async }
}
{
	class A<T> { a: T; b(c: T): this { return this } d(): this is e { return true } f(): asserts this {} }
}
{
	class A { m(this: A) {} }
}
{
	class A { declare a: b; declare "c"; declare [d]: e }
}
declare class A { a(): b; c; constructor(d: e); static f(): g; get h(): i; set h(j); private k; [l: string]: m }
declare class A { a(): b
c(): d }
declare class A<T> extends B<T> implements C {}
{
	class A { a() { super.b<c>(d); super.e!; } }
}
{
	class A { public a = 1; b() {} ; }
}
{
	class A { accessor; }
}
{
	class A { accessor = 1; accessor() {} }
}
{
	class A { accessor: a }
}
