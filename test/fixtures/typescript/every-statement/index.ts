type A = b;
type A<T> = b;
type A<T, U extends V = W> = b;
type A<in T, out U, in out V> = b;
type A<in out> = b;
type
A = b;
type = 1;
type(1);
type.a;
type[1];
type;
type `a`;
type A = b
type B = c
type of = a;
type type = a;
type as = a;
type async = a;
type await1 = a;
type declare = a;
type A = b; type C = d;
type A
= b;
let type; type = 1;
{
	let type = 1, declare = 2, namespace = 3, module = 4, abstract = 5, readonly = 6, is = 7, infer = 8, keyof = 9, unique = 10, global = 11, asserts = 12, any = 13, override = 14, out = 15, accessor = 16, satisfies = 17;
}
type: a;
declare: a;
interface A {}
interface A<T> {}
interface A extends B {}
interface A extends B, C.D, E<f> {}
interface A<T> extends B<T> { a: b }
interface A { a: b, c(): d; e
f }
interface A extends B.C<d>, E {}
interface type {}
interface of {}
declare enum A { a }
declare const enum A { a = 1 }
namespace A {}
namespace A.B.C {}
namespace A { namespace B {} export namespace C {} }
declare module "a";
declare module "a" {}
declare module 'a' { export default a; export = b; import c from "d"; }
declare namespace A { let a: b; const c; function d(): e; class F { g(): h } }
declare namespace A.B { export type c = d }
declare global {}
declare global { interface Window { a: b } var c: d; }
declare module "a" { global { let b } }
global;
global = 1;
global.a = 1;
global(a);
namespace;
namespace = 1;
namespace.a;
namespace(a);
module.exports = a;
module("a");
module;
module = 1;
module
A
{}
declare let a: b;
declare let a, b: c;
declare var a;
declare const a: b;
declare const a = 1;
declare const a = "b", c = -1;
declare const { a }: b;
declare function f();
declare function f(): a;
declare function f(a: b): c
declare function f<T>(a?: T, ...b: c[]): d;
declare class A { a: b; c(): d }
declare interface A {}
declare type A = b;
declare;
declare = 1;
declare(a);
declare.a;
abstract;
abstract = 1;
abstract.a;
{
	let a: b;
}
{
	let a: b = c;
}
{
	let a: b, c: d = e, f;
}
{
	let a!: b;
}
{
	let a!: b, c!: d;
}
{
	let { a }: b = c;
}
{
	let { a, ...b }: c = d;
}
{
	let [a, b]: c = d;
}
let { a: { b } }: c = d;
{
	const a: b = c;
}
{
	const a: b<c> = d;
}
{
	const a: b<c>= d;
}
{
	const a: b<c<d>>= e;
}
{
	const a: b[] = [];
}
{
	const a: { b: c } = d;
}
{
	let a: b | c = d;
}
{
	let a: () => b = c;
}
{
	let a: <T>() => b = c;
}
{
	using a: b = c;
}
{
	await using a: b = c;
}
for (let a: b = 0; ; ) {}
for (const a of b as c) {}
for (const a in b as c) {}
for (let a = b<c>(d); ; ) {}
for (type of a) {}
for (type in a) {}
for (declare of a) {}
try {} catch (a: any) {}
try {} catch (a: unknown) {}
try {} catch ({ a }: any) {}
try {} catch {}
if (a) type
if (a) interface1
do type; while (a)
"use strict"; type A = b;
switch (a) { case 1: type A = b; interface C {} }
debugger; type A = b;
;type A = b;;
{
	/* a */ type /* b */ A /* c */ = /* d */ b /* e */; // f
	let/**/a/**/:/**/b/**/=/**/c;
}
export type A = {
	/** doc */
	a: string;
};
