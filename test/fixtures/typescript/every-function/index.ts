function f(a: string): void {}
{
	function f(a?: string) {}
}
{
	function f(a: string = "b") {}
}
{
	function f(a = 1, b?: c, ...d: e[]) {}
}
{
	function f(this: A) {}
}
{
	function f(this: A, b: c) {}
}
{
	function f(this) {}
}
{
	function f({ a, b }: C) {}
}
{
	function f({ a, b }: C = {}) {}
}
{
	function f([a, b]: C = []) {}
}
{
	function f([a, b]?: C) {}
}
function f({ a }?: C): void;
{
	function f(...[a, b]: C) {}
}
{
	function f<T>() {}
}
{
	function f<T, U>() {}
}
{
	function f<T,>() {}
}
{
	function f<T extends U>() {}
}
{
	function f<T = U>() {}
}
{
	function f<T extends U = V>() {}
}
{
	function f<const T>() {}
}
{
	function f<const T extends readonly a[]>() {}
}
{
	function f(): asserts a is b {}
}
{
	function f(): asserts a {}
}
{
	function f(): a is b {}
}
{
	function f(): this is b {}
}
{
	function f(): asserts this {}
}
{
	function f(): asserts {}
}
{
	function f(): is {}
}
{
	function f(): { a: b } {}
}
{
	function f(): {} {}
}
{
	function f(): () => a {}
}
{
	function f(): a.b<c> {}
}
{
	function f(): typeof a {}
}
{
	function f(): unique symbol {}
}
{
	async function f(): Promise<a> {}
}
{
	async function f<T>(a: T): Promise<T> { await a; }
}
{
	function* f(): Generator<a> { yield 1; }
}
{
	async function* f<T>(): AsyncGenerator<T> {}
}
function f(a: string): void;
{
	function f(a: string): void
	function f(a: string)
	function f(a: number)
	function f(a) {}
}
{
	function f(a: string): void; function f(a: any) {}
}
async function f(): a;
{
	const f = function (a: b): c {};
}
{
	const f = function <T>(a: T): T { return a; };
}
{
	const f = function g<T>(this: A) {};
}
{
	const f = async function* <T>(): b {};
}
{
	const f = (a: b) => c;
}
{
	const f = (a: b): c => d;
}
{
	const f = (a?: b) => c;
}
{
	const f = (a?) => c;
}
{
	const f = (a = 1, b?: c) => d;
}
{
	const f = (...a: b[]) => c;
}
{
	const f = ({ a }: B) => c;
}
{
	const f = ({ a }: B = {}) => c;
}
{
	const f = ([a]: B) => c;
}
{
	const f = <T>(a: T) => a;
}
{
	const f = <T,>(a: T) => a;
}
{
	const f = <T extends U>(a: T): T => a;
}
{
	const f = <const T>(a: T) => a;
}
{
	const f = <T, U = T>(a: T): U => a;
}
{
	const f = async (a: b) => c;
}
{
	const f = async (a: b): Promise<c> => d;
}
{
	const f = async <T>(a: T) => a;
}
{
	const f = async <T,>(a: T): Promise<T> => a;
}
{
	const f = async a => a;
}
{
	const f = (a): a is b => c;
}
{
	const f = (a): asserts a => c;
}
{
	const f = (a): asserts a is b => {};
}
{
	const f = (): void => {};
}
{
	const f = (): { a: b } => ({ a: 1 });
}
{
	const f = (): [a, b] => c;
}
{
	const f = (): "a" => c;
}
{
	const f = () => (): a => b;
}
{
	const f = (a: () => b) => c;
}
{
	const f = (a: b, c = (d: e) => f) => g;
}
{
	const f = (a: b,) => c;
}
{
	const f = (a: { b: c }, d: [e]) => f;
}
a ? (b) : c => d;
a ? (b): c => d : e;
a ? (b, c) : d;
a ? (b) => c : d;
a ? (b): c => d : (e): f => g;
a ? async (b): Promise<c> => d : e;
a ? (b) : (c) : d => e;
a ? { b: (c) } : d;
a ? (b = (c: d) => e) : f;
a ? (b, c): d => e : f;
a ? ((b): c => d) : e;
a ? b ? (c) : (d) : (e);
a ? b ? (c) : (d): e => f : g;
a ? <T>(b: T): c => d : e;
a ? x => (y): z => w : v;
a ? (b)(c) : d;
(a: b) => c;
((a: b) => c)(d);
f((a: b) => c, (d): e => f);
f(a, (b?: c) => d);
new Foo((a: b): c => d);
[(a: b) => c, (d): e => f];
({ a: (b: c) => d, e: (f): g => h });
({ a(b: c): d {}, async e<T>(f: T): Promise<T> {}, *g(): h {}, get i(): j { return 1 }, set i(k: l) {} });
({ a<T>() {}, [b]<T>() {}, "c"<T>() {}, 1<T>() {} });
({ get: 1, set: 2, async: 3, type: 4, get<T>() {}, set<T>() {}, async<T>() {} });
({ async *a<T>(): b {} });
async (a);
async(a, b);
async<T>(a);
async < b;
async < b > (c);
async < b > c;
{
	const f = async function (a: b) {};
}
for (const a = (b): c => d;;) {}
(async (a: b): Promise<c> => d)();
(<T>(a: T) => a)(1);
{
	function f(a: b = c as d) {}
}
{
	function f(a: b | undefined = undefined, { c = 1, d: { e } }: F) {}
}
{
	function f(readonly, declare, abstract, type) {}
}
