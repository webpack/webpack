a as typeof f << b;
a satisfies typeof f << b;
a satisfies keyof typeof f << b;
a satisfies () => typeof f << b;
a satisfies T | typeof f << b;
a as typeof f<U> << b;
a as typeof f<U> < b;
a as typeof import("m").T<U> < b;
a as typeof import("m").T<U> << b;
a as typeof import("m") <= b;
a as typeof f< <T>() => T> < b;
a as typeof f
< b;
a as typeof f >> b;
type A = typeof import("m").T<U>;
type B = typeof import("m").T<<U>() => U>;
type C = typeof f< <T>() => T>;
