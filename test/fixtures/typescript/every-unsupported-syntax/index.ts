import a = require("a");
import type = require("a");
import a = b;
import a = b.c.d;
export import a = b.c;
export import a = require("a");
export enum A {}
export const enum A {}
export module A {}
export = a;
export = a.b;
export = { a: 1 };
export = class {};
`${a!}${<b>c}`;
(<a>b) = c;
<a>b;
<a><c>b;
<a>b.c;
<a>b();
<a>b + c;
<a>b as c;
<a>{};
<a>{ b: 1 };
<a>(b);
<a>(b, c);
<a>function () {};
<a | b>c;
<a<b>>c;
<a<b<c>>>d;
<() => a>b;
<{ a: b }>c;
typeof <a>b;
!<a>b;
<a>!b;
<a>-b;
<a>await b;
<any>a ? b : c;
a = <b>c;
() => <a>{};
let a = <b>c;
class A { constructor(public a, private b: c, protected d = e, readonly f?: g, public readonly h: i = j) {} }
class A { constructor(override a, public override b, override readonly c) {} }
class A { constructor(public readonly, private override) {} }
class A { constructor(public a?) {} }
class A { protected constructor(private a) {} }
class A { a = <b>c; d = e<f>(); g = h! }
let a = class { constructor(private b: c) {} };
enum A {}
enum A { a }
enum A { a, }
enum A { a, b, c }
enum A { a = 1, b = a << 1, c = "x".length }
enum A { "a", 'b' = 1, "c-d" }
enum A { a = -1, b = ~1, c = `x` }
enum A { if, class = 2, enum }
const enum A {}
const enum A { a = 1 }
enum type {}
enum A { a = (() => 1)(), b = <any>1, c = 1 as any }
enum A {
	// first
	a,
	/** doc */ b = 2 // after
}
const
enum A { a }
namespace A { export const a = 1; const b: c = d; }
namespace A { export import a = b.c; import d = e; }
namespace A { export default 1; }
namespace A { export { a }; }
namespace A { type b = c; interface D {} enum E {} class F {} function g(): h; }
namespace A { let a; } namespace A { let a; }
module A {}
module A.B {}
declare module A { let a: b }
for (const a of <b>c) {}
for (let a = b as c, d = <e>f; a < d; a++) {}
{ type A = b; interface C {} enum D {} }
function f() { type A = b; interface C {} enum D {} abstract class E {} declare let g; }
if (a) { enum B {} } else { namespace C {} }
<const>["a"];
export import type a = require("a");
