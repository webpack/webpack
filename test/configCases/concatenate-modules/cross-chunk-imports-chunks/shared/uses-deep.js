import { value } from "../deep/value.js";
import { effect } from "../deep/effect.js";
import { path } from "../deep/runtime.js";

globalThis.crossChunkChunksEffects.push("shared");

export const all = () => [value(), effect, path];
