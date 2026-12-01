// after another chunk's effect, so it runs in an init function that takes the runtime
globalThis.crossChunkChunksEffects.push("deep late");

export const late = () => "deep late";
