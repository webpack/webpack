import { inner } from "./lib";

// destructuring leaves the import's ids, and its activity, as they were,
// but marks another export of inner.js used
const { useY } = inner;

export const pick = () => useY(); // step 3

// a side effect, so importers don't ask which of its imports have one
if (typeof it !== "function") throw new Error("runs in a test");
