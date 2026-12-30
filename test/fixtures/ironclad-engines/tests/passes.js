import { assert } from "./assert.js";

assert([1, 2].map((item) => item * 2).join(), "2,4");
