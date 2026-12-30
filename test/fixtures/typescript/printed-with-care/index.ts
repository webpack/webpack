// What a print reads otherwise without a space, a quote or parentheses.
a! = b;
a! == b;
[c! = 1] = d;
class A {
  b!: T;
}
x < (<T>y);
x << y;
const generic = < <T>() => T>x;
enum Computed { ["a"] = 1, [`b`] = 2 }
enum Lines { "a\n\n\n\nb" = 1, c = "x\n\n\n\n\n\ny" }
type Text = "x\n\n\n\n\n\ny";
type Module = import("x\n\n\n\n\n\ny").Z;
(x as T)`a`;
(x satisfies T)`a`;
x!`a`;
(<T>x)`a`;
(f<T>)`a`;
(<T>x) ** 2;
2 ** (<number>x);
[(e < f), g > (h)];
[(e < f), , g];
f((e < f), g > (h, i));
f(g > (h, i), (e < f));
(e < f), g > (h);
(e < f) & g;
(await x)!;
await x!;
await (x as T);
(yield_ as T)++;
(x, y) as T;
(() => x) as T;
new (x as any)();
new (x!)();
new x.y!.z();
(x?.y)!.z;
x?.y!.z;
(a ? b : c)!;
type Keys = (keyof T)[] | (typeof x)[] | (new () => T)[] | (A | B)["c"];
type Infinite = 1e999 | -1e999;
x as 1e999;
enum Tagged { a = f`\x61` }
f(x || (e < f), g > (h, i));
f(x == (e < f), g > (h, i));
f(x ? y : (e < f), g > (h, i));
f(...(e < f), g > (h, i));
[() => (e < f), g > (h)];
f((x = (e < f)), g > (h, i));
f(((e < f) < g), h >> (i));
(x == (e < f)) & (g > (h));
import((e < f), g > (h));
import((e < f));
f(x || (e < f), g);
(e < f) < g >> (h);
(x, e < f), g > (h);
