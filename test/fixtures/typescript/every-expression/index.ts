a as b;
a as any;
a as const;
"a" as const;
[1, 2] as const;
({ a: 1 }) as const;
a as b as c;
a as b | c;
a as b & c;
a as b[];
a as b["c"];
a as () => c;
(a as b).c;
(a as b)[c];
(a as b)();
new (a as b)();
a.b as c;
a + b as c;
a as b + c;
a as b === c;
a === b as c;
a < b as c;
a as b > c;
a as b >= c;
a as b >> c;
a as b >>> c;
a as b && c;
a && b as c;
a || b as c || d;
a ?? b as c;
a as b ?? c;
a as b ? c : d;
a ? b as c : d as e;
a ? b as c extends d ? e : f : g;
a, b as c, d;
!a as b;
typeof a as b;
await a as b;
-a as b;
a++ as b;
a ** b as c;
a as b ** c;
a in b as c;
a as b in c;
a instanceof b as c;
a as b instanceof c;
a satisfies b;
a satisfies b as c;
a as b satisfies c;
a as satisfies;
a satisfies as;
a as as;
as as as;
satisfies satisfies satisfies;
a
as (b);
a
satisfies (b);
as;
satisfies;
as = 1;
as(1);
as.b;
as[1];
satisfies(a);
f(a as b, c satisfies d);
[a as b, ...c as d];
({ a: b as c, ...d as e, [f as g]: h });
`${a as b}`;
return1 as a;
throw1 as a;
a!;
a!!;
a!.b;
a!.b!.c!;
a![0];
a!();
a!(b)!;
a?.b!;
a?.b!.c;
a?.b!.c!.d;
(a?.b)!.c;
a?.[b]!.c;
a?.b!();
a?.()!.b;
a!?.b;
a![b]?.c!;
a!`b`;
new a!();
new a!.b();
a! as b;
a!++;
++a!;
a! + b!;
a! = b;
a! += b;
a!=b;
a!==b;
a! ==b;
a ! ;
a!
b;
a
!b;
(a!) = b;
(a as b) = c;
(a satisfies b) = c;
(a as b) += c;
(a as b)++;
--(a as b);
[a as b] = c;
[a!] = c;
[(a as b)] = c;
[a! = 1] = c;
({ a: b as c } = d);
({ a: b! } = d);
({ a: (b as c) } = d);
({ a: b! = 1 } = d);
for (a as b of c) {}
for ((a as b) of c) {}
for ((a as b) in c) {}
for (a! of b) {}
delete a!.b;
delete (a as b).c;
void a as b;
a < b > c;
a<b>(c);
a<b, c>(d);
a<b>;
a<b>?.();
a?.<b>(c);
a?.b<c>(d);
a?.[b]<c>(d);
a.b<c>(d);
a.b<c>;
a<b>`c`;
a.b<c>`d`;
new a<b>;
new a<b>();
new a.b<c>(d);
new a<b, c<d>>();
new (a<b>)();
a<b>(c)<d>(e);
a<b<c>>(d);
a<b<c<d>>>(e);
a<b<c>>;
a<b>=c;
a<b>>c;
a < b, c > d;
a < b, c > (d);
f(a < b, c > d);
f(a < b, c > (d));
f(a<b>, c);
[a<b>, c<d>];
a<b>
c;
a<b>
(c);
a<b> ? c : d;
a<b> || c;
a<b> && c;
a<b> as c;
a<b> == c;
a<b> + c;
a<b> - c;
a<b> !c;
a<b> in c;
a<b> instanceof c;
a<b> [c];
a<() => b>(c);
a<{ b: c }>(d);
a<"b">(c);
a<-1>(b);
a<typeof b>(c);
a<b | c>(d);
a<b[]>(c);
a<(b)>(c);
a<this>(b);
super1<a>(b);
import("a") as b;
import.meta as a;
this as a;
this!.a;
(this as a).b;
null!;
undefined as any as a;
(function () {} as a);
(class {} as a);
(() => {}) as a;
() => a as b;
() => ({}) as a;
async () => await a as b;
a = b as c;
a = b!;
let a = b as c, d = e!;
{
	let a = b satisfies c;
}
yield1 as a;
(yield1);
(a as b, c as d);
((a as b));
((a) as b);
(a) as b;
(a, b) as c;
(a) satisfies b;
if (a as b) {}
if (a!) {}
while (a as b) {}
switch (a as b) { case c as d: }
throw a as b;
return1!;
a as b
c;
a as (b)
c;
a as b;/c/;
a as b
/c/g;
a!/b/c;
a! / b;
(a as b) / c / d;
a as b / c;
a as any / 2;
a as {} / 2;
let x = a as b
[c];
{
	let x = a as b
	(c);
}
{
	let x = a!
	(c);
}
{
	let x = a as b
	`c`;
}
{
	let x = a as b
	++c;
}
a?.b as c;
a?.b!;
a?.b<c>()!.d;
