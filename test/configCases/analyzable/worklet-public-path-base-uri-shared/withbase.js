import { addWorklet } from "./shared.js";

// Kept on a global, or a minimizer drops the reference and the chunk with it.
globalThis.addWorkletWithBase = addWorklet;
