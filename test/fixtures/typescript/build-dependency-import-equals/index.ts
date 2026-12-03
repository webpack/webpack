import type A = require("./r1.cjs");
const b = require("./r2.cjs");
const c = (b as typeof A).c ? require("./r3.cjs") : null;
