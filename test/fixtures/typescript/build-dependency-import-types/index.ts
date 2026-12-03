let a1: import("./a1.ts").T;
type A2 = typeof import("./a2.ts");
function f3(x: import("./a3.ts").T): import("./a4.ts").T { return x; }
interface I5 { p: import("./a5.ts").T }
declare const d6: import("./a6.ts").T;
const v7 = 1 as unknown as import("./a7.ts").T;
const v8 = 1 satisfies import("./a8.ts").T;
type A9 = Array<import("./a9.ts").T>;
type A10 = string | import("./a10.ts").T;
type A11 = import("./a11.ts").T;
let a12: typeof import("./a12.ts");
type A13 = keyof typeof import("./a13.ts");
class C14 { p!: import("./a14.ts").T }
const id = <T,>(x: T) => x;
const v15 = id<import("./a15.ts").T>(1);
type A16<T extends import("./a16.ts").T> = T;
function f17(x?: import("./a17.ts").T) {}
const f18 = (): import("./a18.ts").T => 1;
let a19: { p: import("./a19.ts").T };
let a20: [import("./a20.ts").T];
let a21 = <const T extends import("./a21.ts").T>() => 1;
const o1 = { k: import("./v1.ts") };
const c2 = Math.random() > 2 ? null : import("./v2.ts");
const t3 = typeof import("./v3.ts");
label4: import("./v4.ts");
switch (1) { case 1: import("./v5.ts"); }
const p6 = import("./v6.ts") as Promise<unknown>;
const a7 = [1].map((): Promise<unknown> => import("./v7.ts"));
void import("./v8.ts");
const l9 = [import("./v9.ts")];
const u10 = (0, import("./v10.ts"));
let a22: import("./a22.ts");
type A23 = import("./a23.ts");
const w24 = 1 as unknown as import("./a24.ts");
let type: unknown, A25: unknown;
type
A25 = import("./v11.ts");
import("./v12.ts").then(() => {});
const w13 = import("./v13.ts").catch(() => {});
const w14 = true ? import("./v14.ts") : null;
const w15 = (x15 == import("./v15.ts")); var x15;
let as: unknown;
as
import("./v16.ts");
const w17 = import("./v17.ts").y;
