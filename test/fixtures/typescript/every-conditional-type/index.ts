type A = a extends b ? c : d;
type A = a extends b ? c extends d ? e : f : g;
type A = a extends b ? c : d extends e ? f : g;
type A = a extends (infer U)[] ? U : never;
type A = a extends infer U ? U : never;
type A = a extends infer U extends string ? U : never;
type A = a extends [infer H, ...infer T] ? H : T;
type A = a extends [infer H extends string, ...infer T extends string[]] ? H : T;
type A = a extends (...args: infer P) => infer R ? [P, R] : never;
type A = a extends new (...args: infer P) => infer R ? [P, R] : never;
type A = a extends { b: infer U } ? U : never;
type A = a extends { b: infer U extends c ? d : e } ? U : never;
type A = a extends (infer U extends b ? c : d) ? e : f;
type A = a extends infer U extends b ? c : d;
type A = a extends (infer U extends b) ? c : d;
type A = a extends `${infer H}-${infer T}` ? H : T;
type A = a extends `${infer H extends number}` ? H : T;
type A = a extends Promise<infer U> ? U : never;
type A = a extends Map<infer K, infer V> ? K : V;
type A = a extends (b extends c ? d : e) ? f : g;
type A = (a extends b ? c : d)[];
type A = (a extends b ? c : d) extends e ? f : g;
type A = a extends () => b ? c : d;
type A = a extends (() => b extends c ? d : e) ? f : g;
type A = a extends ((x: infer U extends string) => void) ? U : never;
type A = a extends keyof b ? c : d;
type A = a extends typeof b ? c : d;
type A = a extends b | c ? d : e;
type A = a | b extends c ? d : e;
type A = a extends b["c"] ? d : e;
type A = a extends b[] ? d : e;
type A = a extends b
	? c
	: d;
type A = a extends b ? (c) : (d);
type A = a extends b ? (c) => d : e;
type A = a extends b ? (c?: d) => e : f;
type A = a extends b ? { c?: d } : [e?];
type A = a extends b ? () => c : () => d;
type A = a extends b ? new () => c : d;
type A = keyof a extends b ? c : d;
type A = a extends infer infer1 ? infer1 : b;
type A = a extends infer U extends infer V ? U : V;
let a: b extends c ? d : e = f;
{
	let a = b as c extends d ? e : f;
}
function f<T extends a extends b ? c : d>() {}
{
	function f(): a extends b ? c : d {}
}
type A = [a extends b ? c : d, e extends f ? g : h];
type A = a<b extends c ? d : e>;
