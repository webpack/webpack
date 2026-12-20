import type { A } from "./a.ts";
import type * as B from "./b.ts";
import type C from "./c.ts";
import type from from "./d.ts";
import type C2 = require("./e.ts");
export type { F } from "./f.ts";
import type from "./type-default.ts";
import { type H, i } from "./inline-type.ts";
const x = <T,>(a: T): T => a;
