import type T from "./t1.cjs";
import type { U } from "./t2.cjs";
import type A = require("./r1.cjs");
const b = require("./r2.cjs");
const c = (b as typeof A).c ? require("./r3.cjs") : null;
// import type D =
require("./r4.cjs");
import("./r5.cjs");
