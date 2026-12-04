const n1 = function () {} / (import("./v1.ts"), 1);
const n2 = function (a = { b: 1 }) { return a; } / (import("./v2.ts"), 1);
const n3 = 0 < (import("./v3.ts"), 1) > (0);
import("./v4.ts")
{}
declare const a1: { a: number } | import("./a1.ts").T;
declare let a2: () => { a: number } | import("./a2.ts").T;
declare namespace N { const a: number; }
const n4 = 1 < 2 < 3 < 4;
import("./v5.ts");
const id = (x: unknown) => x;
id<(() => import("./a3.ts").T)>(import("./v6.ts"));
id<("a" | import("./a4.ts").T)>(import("./v7.ts"));
id<(`a${string}` | import("./a5.ts").T)>(import("./v8.ts"));
const n5 = 0 < (import("./v9.ts").then(() => 0)) > (0);
const n6 = 0 < import("./v10.ts").then(id) > (0);
const n7 = async function () {} / (import("./v11.ts"), 1);
const n8 = 0 < (id(id)(import("./v12.ts"))) > (0);
const n9 = 0 < ([id][0](import("./v13.ts"))) > (0);
id<(keyof (typeof id)) | import("./a6.ts").T>(import("./v14.ts"));
export default async function () {}
