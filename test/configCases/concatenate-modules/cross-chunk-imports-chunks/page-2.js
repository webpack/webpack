import { all } from "./shared/uses-deep.js";
import { a } from "./cycle-x/a.js";
import { usesLate } from "./other/uses-late.js";

globalThis.crossChunkChunksEffects.push("page-2");

export const run = () => [...all(), a(), usesLate()];
